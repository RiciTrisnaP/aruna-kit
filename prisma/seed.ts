/**
 * Test data for local development: a demo account and a few kits made "at the factory".
 *
 * Each kit gets an ECDSA P-256 key pair (standing in for the secure element's key) and a kit-card
 * secret. The server keeps only the public key and the secret's SHA-256, like production would.
 * The private keys and secrets go to scripts/.devices.json (git-ignored) for the device simulator,
 * and a kit-card QR image per kit goes to scripts/kit-cards/ (git-ignored).
 *
 * The demo account's email and password come from DEMO_EMAIL / DEMO_PASSWORD in .env.
 *
 *   npm run db:seed
 */
import { PrismaClient } from "@prisma/client";
import { createHash, generateKeyPairSync, randomBytes } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import bcrypt from "bcryptjs";
import QRCode from "qrcode";

const db = new PrismaClient();
const site = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const B32 = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const secret = () => Array.from(randomBytes(16), (b) => B32[b % B32.length]).join("");
const sha = (s: string) => createHash("sha256").update(s).digest("hex");

async function main() {
  const email = process.env.DEMO_EMAIL, password = process.env.DEMO_PASSWORD;
  if (!email || !password) throw new Error("Set DEMO_EMAIL and DEMO_PASSWORD in .env first");

  await db.certificate.deleteMany();
  await db.testResult.deleteMany();
  await db.kit.deleteMany();
  await db.user.deleteMany({ where: { email } });

  const demo = await db.user.create({
    data: { email, name: "Pengguna Demo", passwordHash: await bcrypt.hash(password, 12) },
  });

  const kits = [
    { serial: "ARN-B-000101", variant: "ble", owned: true },   // already registered to the demo account
    { serial: "ARN-B-000102", variant: "ble", owned: false },  // to register by QR in the browser
    { serial: "ARN-N-000201", variant: "nfc", owned: true },   // also registered: one kit gives one result
  ];
  const devices: Record<string, unknown>[] = [];
  const cards = join(__dirname, "..", "scripts", "kit-cards");
  mkdirSync(cards, { recursive: true });
  for (const k of kits) {
    const { publicKey, privateKey } = generateKeyPairSync("ec", { namedCurve: "prime256v1" });
    const s = secret();
    await db.kit.create({
      data: {
        serial: k.serial, variant: k.variant, lot: "L2701", secretHash: sha(s),
        publicKeyPem: publicKey.export({ type: "spki", format: "pem" }).toString(),
        ...(k.owned ? { ownerId: demo.id, registeredAt: new Date() } : {}),
      },
    });
    const url = `${site}/k/${k.serial}#${s}`;
    await QRCode.toFile(join(cards, `${k.serial}.png`), url, { margin: 2, width: 480 });
    devices.push({ serial: k.serial, variant: k.variant, secret: s, cardUrl: url,
      privateKeyPem: privateKey.export({ type: "pkcs8", format: "pem" }).toString() });
  }
  writeFileSync(join(__dirname, "..", "scripts", ".devices.json"), JSON.stringify(devices, null, 2));
  console.log(`Seeded the demo account and ${kits.length} kits; kit cards in scripts/kit-cards/, device keys in scripts/.devices.json`);
}

main().finally(() => db.$disconnect());
