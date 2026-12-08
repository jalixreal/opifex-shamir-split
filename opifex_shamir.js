#!/usr/bin/env node
const crypto = require("crypto");

// GF(2^8) with AES polynomial x^8 + x^4 + x^3 + x + 1 (0x11b)
function gfMul(a, b) {
  let p = 0;
  for (let i = 0; i < 8; i++) {
    if (b & 1) p ^= a;
    const hi = a & 0x80;
    a = (a << 1) & 0xff;
    if (hi) a ^= 0x1b;
    b >>= 1;
  }
  return p;
}

function gfPow(a, e) {
  let r = 1;
  while (e > 0) {
    if (e & 1) r = gfMul(r, a);
    a = gfMul(a, a);
    e >>= 1;
  }
  return r;
}

function gfInv(a) {
  if (a === 0) throw new Error("Sıfırın tersi yok");
  return gfPow(a, 254);
}

function splitSecret(secretBuf, n, k) {
  const shares = Array.from({ length: n }, (_, i) => ({ x: i + 1, data: Buffer.alloc(secretBuf.length) }));
  for (let idx = 0; idx < secretBuf.length; idx++) {
    const coeffs = [secretBuf[idx], ...crypto.randomBytes(k - 1)];
    for (const s of shares) {
      let y = 0;
      let xp = 1;
      for (const c of coeffs) {
        y ^= gfMul(c, xp);
        xp = gfMul(xp, s.x);
      }
      s.data[idx] = y;
    }
  }
  return shares.map((s) => `${s.x.toString(16).padStart(2, "0")}:${s.data.toString("hex")}`);
}

function combineShares(shareStrs) {
  const parsed = shareStrs.map((s) => {
    const [xh, dh] = s.trim().split(":");
    return { x: parseInt(xh, 16), data: Buffer.from(dh, "hex") };
  });
  const len = parsed[0].data.length;
  const out = Buffer.alloc(len);
  for (let idx = 0; idx < len; idx++) {
    let val = 0;
    for (let i = 0; i < parsed.length; i++) {
      let num = 1;
      let den = 1;
      for (let j = 0; j < parsed.length; j++) {
        if (i === j) continue;
        num = gfMul(num, parsed[j].x);
        den = gfMul(den, parsed[i].x ^ parsed[j].x);
      }
      val ^= gfMul(parsed[i].data[idx], gfMul(num, gfInv(den)));
    }
    out[idx] = val;
  }
  return out;
}

const [cmd, ...rest] = process.argv.slice(2);
if (cmd === "split" && rest.length >= 3) {
  const n = Number(rest[0]);
  const k = Number(rest[1]);
  const secret = rest.slice(2).join(" ");
  const shares = splitSecret(Buffer.from(secret, "utf8"), n, k);
  shares.forEach((s) => console.log(s));
} else if (cmd === "combine" && rest.length >= 2) {
  console.log(combineShares(rest).toString("utf8"));
} else {
  console.log("\x1b[95m  OPİFEX SHAMIR SPLIT\x1b[0m — Kullanım:\n    split <N> <K> <gizli_metin>\n    combine <parca1> <parca2> ...");
}
