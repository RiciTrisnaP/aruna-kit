/**
 * Plays the part of an Aruna device + phone app: builds the result record, signs it with the
 * device key from scripts/.devices.json (what the secure element does), and uploads it to
 * /api/results (what the app does over the internet).
 *
 *   npm run device -- ARN-B-000101 [--hpv1618] [--other] [--invalid] [--tamper] [--run N]
 *
 * --tamper changes the record after signing, to show that the server refuses it.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createPrivateKey, sign } from "node:crypto";

const args = process.argv.slice(2);
const serial = args.find((a) => !a.startsWith("--"));
const flag = (f: string) => args.includes(f);
const runArg = args.indexOf("--run");
const site = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

const devices = JSON.parse(readFileSync(join(__dirname, ".devices.json"), "utf8"));
const dev = devices.find((d: { serial: string }) => d.serial === serial);
if (!dev) {
  console.error(`Unknown serial. Known: ${devices.map((d: { serial: string }) => d.serial).join(", ")}`);
  process.exit(1);
}

const record = JSON.stringify({
  v: 1, serial, fw: "1.4.0", lot: "L2701",
  run: runArg >= 0 ? Number(args[runArg + 1]) : Math.floor(Date.now() / 1000) % 100000,
  ch: { hpv1618: flag("--hpv1618"), poolA: flag("--other"), poolB: false, ctrl: !flag("--invalid") },
  raw: [812, 790, 801, 455, 830],
});
const signature = sign("sha256", Buffer.from(record), { key: createPrivateKey(dev.privateKeyPem), dsaEncoding: "ieee-p1363" })
  .toString("base64");
const sent = flag("--tamper") ? record.replace('"hpv1618":true', '"hpv1618":false').replace('"ctrl":true', '"ctrl":false') : record;

async function main() {
  const res = await fetch(`${site}/api/results`, {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ record: sent, signature }),
  });
  console.log(res.status, await res.text());
}
main();
