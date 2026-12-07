/* =========================================================
   cripto.js — matemáticas y codificaciones (sin interfaz)
   ========================================================= */
'use strict';
const AL26 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const AL27 = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
const mod = (a, m) => ((a % m) + m) % m;
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a; }
function egcd(a, b) { if (b === 0) return [a, 1, 0]; const [g, x, y] = egcd(b, a % b); return [g, y, x - Math.floor(a / b) * y]; }
function inv(a, m) { const [g, x] = egcd(mod(a, m), m); return g === 1 ? mod(x, m) : null; }
function factor(n) { const f = []; let d = 2; while (d * d <= n) { while (n % d === 0) { f.push(d); n /= d; } d++; } if (n > 1) f.push(n); return f; }
function factorMap(n) { const m = new Map(); factor(n).forEach(p => m.set(p, (m.get(p) || 0) + 1)); return m; }
function phi(n) { let r = n; for (const p of factorMap(n).keys()) r = r / p * (p - 1); return r; }
function isPrimeSmall(n) { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; }
function factorStr(n) { const m = factorMap(n); return [...m].map(([p, e]) => e > 1 ? `${p}<sup>${e}</sup>` : `${p}`).join('·'); }

/* ---- BigInt ---- */
const B = x => BigInt(x);
function bmod(a, m) { a = B(a); m = B(m); return ((a % m) + m) % m; }
function bpow(b, e, m) { b = bmod(b, m); e = B(e); m = B(m); let r = 1n; if (m === 1n) return 0n; while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return r; }
function bgcd(a, b) { a = B(a); b = B(b); if (a < 0n) a = -a; if (b < 0n) b = -b; while (b) { [a, b] = [b, a % b]; } return a; }
function begcd(a, b) { let [or, r] = [B(a), B(b)], [os, s] = [1n, 0n], [ot, t] = [0n, 1n]; while (r) { const q = or / r; [or, r] = [r, or - q * r]; [os, s] = [s, os - q * s]; [ot, t] = [t, ot - q * t]; } return [or, os, ot]; }
function binv(a, m) { const [g, x] = begcd(bmod(a, m), B(m)); return g === 1n ? bmod(x, m) : null; }
function millerRabin(n) {
  n = B(n); if (n < 2n) return false;
  const small = [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n];
  for (const p of small) { if (n === p) return true; if (n % p === 0n) return false; }
  let d = n - 1n, s = 0; while (d % 2n === 0n) { d /= 2n; s++; }
  for (const a of small) {
    let x = bpow(a, d, n); if (x === 1n || x === n - 1n) continue;
    let ok = false; for (let i = 0; i < s - 1; i++) { x = x * x % n; if (x === n - 1n) { ok = true; break; } }
    if (!ok) return false;
  }
  return true;
}
function smallFactorB(n, lim = 200000) { n = B(n); for (let d = 2n; d <= B(lim) && d * d <= n; d++) if (n % d === 0n) return d; return null; }

/* ---- bytes / codificaciones ---- */
const enc = new TextEncoder(), dec = new TextDecoder('utf-8', { fatal: false });
const strToBytes = s => Array.from(enc.encode(s));
const bytesToStr = b => dec.decode(new Uint8Array(b));
const latin = b => b.map(x => String.fromCharCode(x)).join('');
const bytesToHex = b => b.map(x => x.toString(16).padStart(2, '0')).join('');
function hexToBytes(h) { h = h.replace(/^0x/i, '').replace(/[^0-9a-f]/gi, ''); if (h.length % 2) h = '0' + h; const o = []; for (let i = 0; i < h.length; i += 2) o.push(parseInt(h.substr(i, 2), 16)); return o; }
function bytesToB64(b) { return btoa(latin(b)); }
function b64ToBytes(s) { s = s.replace(/\s+/g, ''); s += '='.repeat((4 - s.length % 4) % 4); const t = atob(s); return Array.from(t, c => c.charCodeAt(0)); }
const printable = b => b.every(x => x >= 32 && x < 127);
const vis = b => b.map(x => (x >= 32 && x < 127) ? String.fromCharCode(x) : '·').join('');

/* ---- SHA-256 (implementación propia, funciona sin internet) ---- */
function sha256(bytes) {
  const K = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
  let H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  const l = bytes.length * 8, m = bytes.slice(); m.push(0x80); while ((m.length % 64) !== 56) m.push(0);
  for (let i = 7; i >= 0; i--) m.push(Math.floor(l / Math.pow(2, i * 8)) & 255);
  const r = (x, n) => (x >>> n) | (x << (32 - n)), W = new Array(64);
  for (let o = 0; o < m.length; o += 64) {
    for (let i = 0; i < 16; i++) W[i] = (m[o + 4 * i] << 24) | (m[o + 4 * i + 1] << 16) | (m[o + 4 * i + 2] << 8) | m[o + 4 * i + 3];
    for (let i = 16; i < 64; i++) { const s0 = r(W[i - 15], 7) ^ r(W[i - 15], 18) ^ (W[i - 15] >>> 3), s1 = r(W[i - 2], 17) ^ r(W[i - 2], 19) ^ (W[i - 2] >>> 10); W[i] = (W[i - 16] + s0 + W[i - 7] + s1) | 0; }
    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) { const S1 = r(e, 6) ^ r(e, 11) ^ r(e, 25), ch = (e & f) ^ (~e & g), t1 = (h + S1 + ch + K[i] + W[i]) | 0, S0 = r(a, 2) ^ r(a, 13) ^ r(a, 22), mj = (a & b) ^ (a & c) ^ (b & c), t2 = (S0 + mj) | 0; h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0; }
    H = H.map((v, i) => (v + [a, b, c, d, e, f, g, h][i]) | 0);
  }
  return H.map(v => (v >>> 0).toString(16).padStart(8, '0')).join('');
}

/* ---- AES: S-box y operaciones de una ronda (reales) ---- */
const SBOX = [99,124,119,123,242,107,111,197,48,1,103,43,254,215,171,118,202,130,201,125,250,89,71,240,173,212,162,175,156,164,114,192,183,253,147,38,54,63,247,204,52,165,229,241,113,216,49,21,4,199,35,195,24,150,5,154,7,18,128,226,235,39,178,117,9,131,44,26,27,110,90,160,82,59,214,179,41,227,47,132,83,209,0,237,32,252,177,91,106,203,190,57,74,76,88,207,208,239,170,251,67,77,51,133,69,249,2,127,80,60,159,168,81,163,64,143,146,157,56,245,188,182,218,33,16,255,243,210,205,12,19,236,95,151,68,23,196,167,126,61,100,93,25,115,96,129,79,220,34,42,144,136,70,238,184,20,222,94,11,219,224,50,58,10,73,6,36,92,194,211,172,98,145,149,228,121,231,200,55,109,141,213,78,169,108,86,244,234,101,122,174,8,186,120,37,46,28,166,180,198,232,221,116,31,75,189,139,138,112,62,181,102,72,3,246,14,97,53,87,185,134,193,29,158,225,248,152,17,105,217,142,148,155,30,135,233,206,85,40,223,140,161,137,13,191,230,66,104,65,153,45,15,176,84,187,22];
const xtime = x => ((x << 1) ^ (x & 0x80 ? 0x1b : 0)) & 0xff;
function mixCol(c) { const [a0, a1, a2, a3] = c, t = a0 ^ a1 ^ a2 ^ a3; return [a0 ^ t ^ xtime(a0 ^ a1), a1 ^ t ^ xtime(a1 ^ a2), a2 ^ t ^ xtime(a2 ^ a3), a3 ^ t ^ xtime(a3 ^ a0)]; }

/* ---- transposición columnar (método del docente) ---- */
function ordenClave(clave) { return [...clave].map((ch, i) => [ch, i]).sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] - b[1]).map(x => x[1]); }
function transponer(msg, clave) { const k = clave.length, ord = ordenClave(clave); let out = ''; for (const c of ord) for (let i = c; i < msg.length; i += k) out += msg[i]; return out; }

/* ---- TCR ---- */
function crt(rs, ms) { let N = ms.reduce((a, b) => a * b, 1), x = 0; rs.forEach((r, i) => { const Ni = N / ms[i]; x += r * Ni * inv(Ni % ms[i], ms[i]); }); return mod(x, N); }

/* ---- generador seudoaleatorio con semilla (para los dibujos ECB/CBC) ---- */
function fnv(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
