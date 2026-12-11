/**
 * Add a test account with its own kits, and optionally a signed result on each kit.
 *
 *   npm run account -- <email> <password> [--name "Nama Lengkap"] [--results negatif,lain,1618] [--variant ble|nfc]
 *
 * - The account is created if the email is new; if it already exists it is kept (password unchanged)
 *   and the new kits are added to it.
 * - One kit is made per item in --results (default: negatif,lain,1618), registered to the account,
 *   with the next free serial (ARN-B-0001xx for ble, ARN-N-0002xx for nfc).
 *   Items: negatif | lain (other high-risk HPV) | 1618 (HPV 16/18) | invalid | kosong (kit without a result).
 * - Each result is signed with the kit's device key and uploaded to NEXT_PUBLIC_SITE_URL/api/results,
 *   exactly like the phone app, so the site issues a real certificate code (printed at the end).
 * - Device keys are appended to scripts/.devices.json and kit cards written to scripts/kit-cards/,
 *   so `npm run device` keeps working for these kits too.
 *
 * DATABASE_URL and NEXT_PUBLIC_SITE_URL come from .env: the account goes into that database and the
 * results to that site, so both must point at the same place (e.g. the Vercel database and the Vercel URL).
 */
import { PrismaClient } from "@prisma/client";
import { createHash, createPrivateKey, generateKeyPairSync, randomBytes, sign } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import bcrypt from "bcryptjs";
import QRCode from "qrcode";

const db = new PrismaClient();
const site = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const B32 = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const secret = () => Array.from(randomBytes(16), (b) => B32[b % B32.length]).join("");
const sha = (s: string) => createHash("sha256").update(s).digest("hex");

const KINDS = {
  negatif: { hpv1618: false, poolA: false, ctrl: true, label: "Negatif" },
  lain: { hpv1618: false, poolA: true, ctrl: true, label: "HPV risiko tinggi lain" },
  "1618": { hpv1618: true, poolA: false, ctrl: true, label: "HPV 16/18" },
  invalid: { hpv1618: false, poolA: false, ctrl: false, label: "Tidak valid" },
  kosong: null,
} as const;
type Kind = keyof typeof KINDS;

const args = process.argv.slice(2);
const opt = (name: string) => {
  const i = args.indexOf(name);
  return i >= 0 ? args.splice(i, 2)[1] : undefined;
};
const name = opt("--name");
const variant = opt("--variant") ?? "ble";
const kinds = (opt("--results") ?? "negatif,lain,1618").split(",").map((s) => s.trim()) as Kind[];
const [rawEmail, password] = args;

async function main() {
  const email = rawEmail?.trim().toLowerCase();
  if (!email || !password) throw new Error('Usage: npm run account -- <email> <password> [--name "Nama"] [--results negatif,lain,1618]');
  if (password.length < 8) throw new Error("Password minimal 8 karakter (sama dengan aturan daftar di situs)");
  if (variant !== "ble" && variant !== "nfc") throw new Error("--variant harus ble atau nfc");
  const bad = kinds.filter((k) => !(k in KINDS));
  if (bad.length) throw new Error(`Hasil tidak dikenal: ${bad.join(", ")}. Pilihan: ${Object.keys(KINDS).join(", ")}`);

  let user = await db.user.findUnique({ where: { email } });
  if (user) {
    console.log(`Akun ${email} sudah ada: kit ditambahkan ke akun itu (password tidak diubah)`);
  } else {
    const fallback = email.split("@")[0].replace(/[^a-z]+/gi, " ").trim() || "Pengguna Aruna";
    user = await db.user.create({
      data: { email, name: name ?? fallback, passwordHash: await bcrypt.hash(password, 12) },
    });
    console.log(`Akun dibuat: ${email} (nama di sertifikat: ${user.name})`);
  }

  // next free serials for this variant
  const prefix = variant === "ble" ? "ARN-B-" : "ARN-N-";
  const base = variant === "ble" ? 100 : 200;
  const taken = await db.kit.findMany({ where: { serial: { startsWith: prefix } }, select: { serial: true } });
  let next = Math.max(base, ...taken.map((k) => Number(k.serial.slice(prefix.length)) || 0)) + 1;

  const devicesFile = join(__dirname, ".devices.json");
  const devices: Record<string, unknown>[] = existsSync(devicesFile) ? JSON.parse(readFileSync(devicesFile, "utf8")) : [];
  const cards = join(__dirname, "kit-cards");
  mkdirSync(cards, { recursive: true });

  const made: { serial: string; kind: Kind; code?: string; error?: string }[] = [];
  for (const kind of kinds) {
    const serial = `${prefix}${String(next++).padStart(6, "0")}`;
    const { publicKey, privateKey } = generateKeyPairSync("ec", { namedCurve: "prime256v1" });
    const s = secret();
    await db.kit.create({
      data: {
        serial, variant, lot: "L2701", secretHash: sha(s),
        publicKeyPem: publicKey.export({ type: "spki", format: "pem" }).toString(),
        ownerId: user.id, registeredAt: new Date(),
      },
    });
    const url = `${site}/k/${serial}#${s}`;
    await QRCode.toFile(join(cards, `${serial}.png`), url, { margin: 2, width: 480 });
    const privateKeyPem = privateKey.export({ type: "pkcs8", format: "pem" }).toString();
    devices.push({ serial, variant, secret: s, cardUrl: url, privateKeyPem });
    writeFileSync(devicesFile, JSON.stringify(devices, null, 2));

    const ch = KINDS[kind];
    if (!ch) { made.push({ serial, kind }); continue; }
    // the record the device signs at the end of its (single) run, uploaded like the phone app does
    const record = JSON.stringify({
      v: 1, serial, fw: "1.4.0", lot: "L2701", run: 1,
      ch: { hpv1618: ch.hpv1618, poolA: ch.poolA, poolB: false, ctrl: ch.ctrl }, raw: [812, 790, 801, 455, 830],
    });
    const signature = sign("sha256", Buffer.from(record), { key: createPrivateKey(privateKeyPem), dsaEncoding: "ieee-p1363" })
      .toString("base64");
    const res = await fetch(`${site}/api/results`, {
      method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ record, signature }),
    });
    const body = await res.json().catch(() => ({}));
    made.push(res.ok ? { serial, kind, code: body.certificate } : { serial, kind, error: `${res.status} ${body.error ?? ""}` });
  }

  console.log(`\n${email}`);
  for (const m of made) {
    const label = KINDS[m.kind]?.label ?? "tanpa hasil";
    console.log(`  ${m.serial}  ${label.padEnd(24)} ${m.code ?? m.error ?? "-"}`);
  }
  if (made.some((m) => m.error)) process.exitCode = 1;
}

main().finally(() => db.$disconnect());
