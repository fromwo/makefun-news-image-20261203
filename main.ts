// World News - Thursday, 3 December 2026.
// Sums up 3 December 2026 world news in one 1024x1024 PNG image.
// Pure Node.js standard library. No network, no external images, no
// randomness, no clock: the same input always produces the same bytes.
// Run with no arguments:  node main.ts
// Writes the image to the absolute path /output/entry.png.
import * as fs from 'node:fs';

const W = 1024;
const H = 1024;

// ---------------------------------------------------------------------------
// 5x7 bitmap font. Each glyph is seven rows; each row is a 5-bit number
// (bit 4 is the leftmost pixel). Only the characters used by the image
// are listed; anything else renders as a blank.
// ---------------------------------------------------------------------------
const FONT = {
  'A': [0x0e, 0x11, 0x11, 0x1f, 0x11, 0x11, 0x11],
  'B': [0x1e, 0x11, 0x11, 0x1e, 0x11, 0x11, 0x1e],
  'C': [0x0e, 0x11, 0x10, 0x10, 0x10, 0x11, 0x0e],
  'D': [0x1e, 0x11, 0x11, 0x11, 0x11, 0x11, 0x1e],
  'E': [0x1f, 0x10, 0x10, 0x1e, 0x10, 0x10, 0x1f],
  'F': [0x1f, 0x10, 0x10, 0x1e, 0x10, 0x10, 0x10],
  'G': [0x0e, 0x11, 0x10, 0x17, 0x11, 0x11, 0x0f],
  'H': [0x11, 0x11, 0x11, 0x1f, 0x11, 0x11, 0x11],
  'I': [0x0e, 0x04, 0x04, 0x04, 0x04, 0x04, 0x0e],
  'J': [0x07, 0x02, 0x02, 0x02, 0x02, 0x12, 0x0c],
  'K': [0x11, 0x12, 0x14, 0x18, 0x14, 0x12, 0x11],
  'L': [0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x1f],
  'M': [0x11, 0x1b, 0x15, 0x15, 0x11, 0x11, 0x11],
  'N': [0x11, 0x19, 0x15, 0x13, 0x11, 0x11, 0x11],
  'O': [0x0e, 0x11, 0x11, 0x11, 0x11, 0x11, 0x0e],
  'P': [0x1e, 0x11, 0x11, 0x1e, 0x10, 0x10, 0x10],
  'Q': [0x0e, 0x11, 0x11, 0x11, 0x15, 0x12, 0x0d],
  'R': [0x1e, 0x11, 0x11, 0x1e, 0x14, 0x12, 0x11],
  'S': [0x0f, 0x10, 0x10, 0x0e, 0x01, 0x01, 0x1e],
  'T': [0x1f, 0x04, 0x04, 0x04, 0x04, 0x04, 0x04],
  'U': [0x11, 0x11, 0x11, 0x11, 0x11, 0x11, 0x0e],
  'V': [0x11, 0x11, 0x11, 0x11, 0x11, 0x0a, 0x04],
  'W': [0x11, 0x11, 0x11, 0x15, 0x15, 0x1b, 0x11],
  'X': [0x11, 0x11, 0x0a, 0x04, 0x0a, 0x11, 0x11],
  'Y': [0x11, 0x11, 0x0a, 0x04, 0x04, 0x04, 0x04],
  'Z': [0x1f, 0x01, 0x02, 0x04, 0x08, 0x10, 0x1f],
  'a': [0x00, 0x00, 0x0e, 0x01, 0x0f, 0x11, 0x0f],
  'b': [0x10, 0x10, 0x1e, 0x11, 0x11, 0x11, 0x1e],
  'c': [0x00, 0x00, 0x0e, 0x11, 0x10, 0x11, 0x0e],
  'd': [0x01, 0x01, 0x0f, 0x11, 0x11, 0x11, 0x0f],
  'e': [0x00, 0x00, 0x0e, 0x11, 0x1f, 0x10, 0x0e],
  'f': [0x06, 0x09, 0x08, 0x1e, 0x08, 0x08, 0x08],
  'g': [0x00, 0x0f, 0x11, 0x11, 0x0f, 0x01, 0x0e],
  'h': [0x10, 0x10, 0x1e, 0x11, 0x11, 0x11, 0x11],
  'i': [0x04, 0x00, 0x0c, 0x04, 0x04, 0x04, 0x0e],
  'j': [0x02, 0x00, 0x06, 0x02, 0x02, 0x12, 0x0c],
  'k': [0x10, 0x10, 0x12, 0x14, 0x18, 0x14, 0x12],
  'l': [0x0c, 0x04, 0x04, 0x04, 0x04, 0x04, 0x0e],
  'm': [0x00, 0x00, 0x1a, 0x15, 0x15, 0x15, 0x15],
  'n': [0x00, 0x00, 0x1e, 0x11, 0x11, 0x11, 0x11],
  'o': [0x00, 0x00, 0x0e, 0x11, 0x11, 0x11, 0x0e],
  'p': [0x00, 0x00, 0x1e, 0x11, 0x1e, 0x10, 0x10],
  'q': [0x00, 0x00, 0x0f, 0x11, 0x0f, 0x01, 0x01],
  'r': [0x00, 0x00, 0x16, 0x19, 0x10, 0x10, 0x10],
  's': [0x00, 0x00, 0x0f, 0x10, 0x0e, 0x01, 0x1e],
  't': [0x08, 0x08, 0x1c, 0x08, 0x08, 0x09, 0x06],
  'u': [0x00, 0x00, 0x11, 0x11, 0x11, 0x13, 0x0d],
  'v': [0x00, 0x00, 0x11, 0x11, 0x11, 0x0a, 0x04],
  'w': [0x00, 0x00, 0x11, 0x15, 0x15, 0x15, 0x0a],
  'x': [0x00, 0x00, 0x11, 0x0a, 0x04, 0x0a, 0x11],
  'y': [0x00, 0x00, 0x11, 0x11, 0x0f, 0x01, 0x0e],
  'z': [0x00, 0x00, 0x1f, 0x02, 0x04, 0x08, 0x1f],
  '0': [0x0e, 0x11, 0x13, 0x15, 0x19, 0x11, 0x0e],
  '1': [0x04, 0x0c, 0x04, 0x04, 0x04, 0x04, 0x0e],
  '2': [0x0e, 0x11, 0x01, 0x06, 0x08, 0x10, 0x1f],
  '3': [0x1f, 0x02, 0x04, 0x02, 0x01, 0x11, 0x0e],
  '4': [0x02, 0x06, 0x0a, 0x12, 0x1f, 0x02, 0x02],
  '5': [0x1f, 0x10, 0x1e, 0x01, 0x01, 0x11, 0x0e],
  '6': [0x06, 0x08, 0x10, 0x1e, 0x11, 0x11, 0x0e],
  '7': [0x1f, 0x01, 0x02, 0x04, 0x08, 0x08, 0x08],
  '8': [0x0e, 0x11, 0x11, 0x0e, 0x11, 0x11, 0x0e],
  '9': [0x0e, 0x11, 0x11, 0x0f, 0x01, 0x02, 0x0c],
  ' ': [0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00],
  '.': [0x00, 0x00, 0x00, 0x00, 0x00, 0x0c, 0x0c],
  ',': [0x00, 0x00, 0x00, 0x00, 0x0c, 0x04, 0x08],
  ':': [0x00, 0x0c, 0x0c, 0x00, 0x0c, 0x0c, 0x00],
  ';': [0x00, 0x0c, 0x0c, 0x00, 0x0c, 0x04, 0x08],
  '!': [0x04, 0x04, 0x04, 0x04, 0x04, 0x00, 0x04],
  '?': [0x0e, 0x11, 0x01, 0x06, 0x04, 0x00, 0x04],
  "'": [0x04, 0x04, 0x08, 0x00, 0x00, 0x00, 0x00],
  '"': [0x0a, 0x0a, 0x00, 0x00, 0x00, 0x00, 0x00],
  '-': [0x00, 0x00, 0x00, 0x0e, 0x00, 0x00, 0x00],
  '/': [0x01, 0x02, 0x02, 0x04, 0x08, 0x08, 0x10],
  '(': [0x02, 0x04, 0x08, 0x08, 0x08, 0x04, 0x02],
  ')': [0x08, 0x04, 0x02, 0x02, 0x02, 0x04, 0x08],
  '&': [0x0c, 0x12, 0x14, 0x08, 0x15, 0x12, 0x0d],
  '%': [0x19, 0x1a, 0x02, 0x04, 0x08, 0x15, 0x13],
  '+': [0x00, 0x04, 0x04, 0x1f, 0x04, 0x04, 0x00],
  '=': [0x00, 0x00, 0x1f, 0x00, 0x1f, 0x00, 0x00],
  '$': [0x04, 0x0f, 0x14, 0x0e, 0x05, 0x1e, 0x04],
  '#': [0x0a, 0x0a, 0x1f, 0x0a, 0x1f, 0x0a, 0x0a],
  '*': [0x00, 0x15, 0x0e, 0x1f, 0x0e, 0x15, 0x00],
  '_': [0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x1f],
  '@': [0x0e, 0x11, 0x17, 0x15, 0x16, 0x10, 0x0e],
  '[': [0x0e, 0x08, 0x08, 0x08, 0x08, 0x08, 0x0e],
  ']': [0x0e, 0x02, 0x02, 0x02, 0x02, 0x02, 0x0e],
  '<': [0x02, 0x04, 0x08, 0x10, 0x08, 0x04, 0x02],
  '>': [0x08, 0x04, 0x02, 0x01, 0x02, 0x04, 0x08],
  '~': [0x00, 0x00, 0x09, 0x16, 0x00, 0x00, 0x00],
  '`': [0x08, 0x04, 0x00, 0x00, 0x00, 0x00, 0x00],
  '^': [0x04, 0x0a, 0x11, 0x00, 0x00, 0x00, 0x00],
  '{': [0x06, 0x08, 0x08, 0x1e, 0x08, 0x08, 0x06],
  '}': [0x0c, 0x02, 0x02, 0x0f, 0x02, 0x02, 0x0c],
  '|': [0x04, 0x04, 0x04, 0x04, 0x04, 0x04, 0x04],
  '\\': [0x10, 0x08, 0x08, 0x04, 0x02, 0x02, 0x01],
};
const BLANK_GLYPH = [0, 0, 0, 0, 0, 0, 0];

// ---------------------------------------------------------------------------
// Pixel buffer (RGB) and drawing helpers.
// ---------------------------------------------------------------------------
const PIX = new Uint8Array(W * H * 3);

function fillRect(x, y, w, h, color) {
  const x0 = Math.max(0, x);
  const y0 = Math.max(0, y);
  const x1 = Math.min(W, x + w);
  const y1 = Math.min(H, y + h);
  for (let yy = y0; yy < y1; yy++) {
    let p = (yy * W + x0) * 3;
    for (let xx = x0; xx < x1; xx++) {
      PIX[p] = color[0];
      PIX[p + 1] = color[1];
      PIX[p + 2] = color[2];
      p += 3;
    }
  }
}

function drawGlyph(ch, x, y, scale, color) {
  const g = FONT[ch] || BLANK_GLYPH;
  for (let r = 0; r < 7; r++) {
    const row = g[r];
    if (row === 0) continue;
    for (let c = 0; c < 5; c++) {
      if (row & (16 >> c)) {
        fillRect(x + c * scale, y + r * scale, scale, scale, color);
      }
    }
  }
}

function textWidth(s, scale) {
  if (s.length === 0) return 0;
  return s.length * 6 * scale - scale;
}

function drawText(s, x, y, scale, color) {
  let cx = x;
  for (let i = 0; i < s.length; i++) {
    drawGlyph(s[i], cx, y, scale, color);
    cx += 6 * scale;
  }
}

function drawTextCentered(s, cx, y, scale, color) {
  drawText(s, cx - Math.floor(textWidth(s, scale) / 2), y, scale, color);
}

// Greedy word wrap. Returns lines that each fit in maxWidth pixels.
function wrapText(s, maxWidth, scale) {
  const words = s.split(' ');
  const lines = [];
  let cur = '';
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const trial = cur === '' ? w : cur + ' ' + w;
    if (textWidth(trial, scale) <= maxWidth || cur === '') {
      cur = trial;
    } else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur !== '') lines.push(cur);
  return lines;
}

// ---------------------------------------------------------------------------
// Checksums: CRC-32 (PNG chunks) and Adler-32 (zlib stream).
// ---------------------------------------------------------------------------
const CRC_TABLE = new Int32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  CRC_TABLE[n] = c;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function adler32(buf) {
  let a = 1;
  let b = 0;
  for (let i = 0; i < buf.length; i++) {
    a = (a + buf[i]) % 65521;
    b = (b + a) % 65521;
  }
  return ((b << 16) | a) >>> 0;
}

// ---------------------------------------------------------------------------
// DEFLATE compressor: LZ77 matching + fixed Huffman codes (RFC 1951).
// One final block, no dynamic tables, so the output is fully deterministic.
// ---------------------------------------------------------------------------
const LEN_BASE = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258];
const LEN_EXTRA = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
const DIST_BASE = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577];
const DIST_EXTRA = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];

function lengthCode(len) {
  for (let i = LEN_BASE.length - 1; i >= 0; i--) {
    if (len >= LEN_BASE[i]) return i;
  }
  return 0;
}

function distCode(d) {
  for (let i = DIST_BASE.length - 1; i >= 0; i--) {
    if (d >= DIST_BASE[i]) return i;
  }
  return 0;
}

// Fixed Huffman code for a literal/length symbol, bit-reversed for LSB output.
function litCode(sym) {
  if (sym < 144) return [0x30 + sym, 8];
  if (sym < 256) return [0x190 + (sym - 144), 9];
  if (sym < 280) return [sym - 256, 7];
  return [0xc0 + (sym - 280), 8];
}

function reverseBits(code, len) {
  let r = 0;
  for (let i = 0; i < len; i++) {
    r = (r << 1) | ((code >> i) & 1);
  }
  return r;
}

function deflateFixed(data) {
  const out = [];
  let bitBuf = 0;
  let bitCnt = 0;
  function putBits(value, count) {
    bitBuf |= value << bitCnt;
    bitCnt += count;
    while (bitCnt >= 8) {
      out.push(bitBuf & 0xff);
      bitBuf >>>= 8;
      bitCnt -= 8;
    }
  }
  function putCode(code, len) {
    putBits(reverseBits(code, len), len);
  }
  function putLit(sym) {
    const c = litCode(sym);
    putCode(c[0], c[1]);
  }

  // Block header: BFINAL=1, BTYPE=01 (fixed Huffman).
  putBits(1, 1);
  putBits(1, 2);

  // LZ77 with a 3-byte hash chain.
  const n = data.length;
  const head = new Int32Array(32768);
  head.fill(-1);
  const prev = new Int32Array(n);
  function hashAt(i) {
    return ((data[i] << 10) ^ (data[i + 1] << 5) ^ data[i + 2]) & 0x7fff;
  }

  let i = 0;
  while (i < n) {
    let bestLen = 0;
    let bestDist = 0;
    if (i + 3 <= n) {
      const h = hashAt(i);
      let cand = head[h];
      let steps = 0;
      while (cand !== -1 && steps < 32) {
        const dist = i - cand;
        if (dist > 32768) break;
        let len = 0;
        while (len < 258 && i + len < n && data[cand + len] === data[i + len]) len++;
        if (len >= 3 && len > bestLen) {
          bestLen = len;
          bestDist = dist;
          if (len >= 258) break;
        }
        cand = prev[cand];
        steps++;
      }
      prev[i] = head[h];
      head[h] = i;
    }
    if (bestLen >= 3) {
      const li = lengthCode(bestLen);
      putLit(257 + li);
      const extra = bestLen - LEN_BASE[li];
      if (LEN_EXTRA[li] > 0) putBits(extra, LEN_EXTRA[li]);
      const di = distCode(bestDist);
      putCode(di, 5);
      const dextra = bestDist - DIST_BASE[di];
      if (DIST_EXTRA[di] > 0) putBits(dextra, DIST_EXTRA[di]);
      for (let k = 1; k < bestLen; k++) {
        const j = i + k;
        if (j + 3 <= n) {
          const h = hashAt(j);
          prev[j] = head[h];
          head[h] = j;
        }
      }
      i += bestLen;
    } else {
      putLit(data[i]);
      i++;
    }
  }
  putLit(256); // end of block
  if (bitCnt > 0) out.push(bitBuf & 0xff);
  return new Uint8Array(out);
}

// ---------------------------------------------------------------------------
// PNG encoder: 8-bit RGB, one filtered scanline per row (Sub filter),
// single zlib stream (header 0x78 0x01, fixed-Huffman DEFLATE, Adler-32).
// ---------------------------------------------------------------------------
function pngChunk(type, data) {
  const out = new Uint8Array(12 + data.length);
  const dv = new DataView(out.buffer);
  dv.setUint32(0, data.length);
  out[4] = type.charCodeAt(0);
  out[5] = type.charCodeAt(1);
  out[6] = type.charCodeAt(2);
  out[7] = type.charCodeAt(3);
  out.set(data, 8);
  const crc = crc32(out.subarray(4, 8 + data.length));
  dv.setUint32(8 + data.length, crc);
  return out;
}

function encodePNG() {
  const stride = W * 3;
  const raw = new Uint8Array(H * (stride + 1));
  for (let y = 0; y < H; y++) {
    const rowStart = y * (stride + 1);
    raw[rowStart] = 1; // Sub filter
    const src = y * stride;
    for (let x = 0; x < stride; x++) {
      const left = x >= 3 ? PIX[src + x - 3] : 0;
      raw[rowStart + 1 + x] = (PIX[src + x] - left) & 0xff;
    }
  }
  const comp = deflateFixed(raw);
  const zlib = new Uint8Array(2 + comp.length + 4);
  zlib[0] = 0x78;
  zlib[1] = 0x01;
  zlib.set(comp, 2);
  const ad = adler32(raw);
  const off = 2 + comp.length;
  zlib[off] = (ad >>> 24) & 0xff;
  zlib[off + 1] = (ad >>> 16) & 0xff;
  zlib[off + 2] = (ad >>> 8) & 0xff;
  zlib[off + 3] = ad & 0xff;

  const ihdr = new Uint8Array(13);
  const dv = new DataView(ihdr.buffer);
  dv.setUint32(0, W);
  dv.setUint32(4, H);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // color type RGB
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const sig = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const parts = [sig, pngChunk('IHDR', ihdr), pngChunk('IDAT', zlib), pngChunk('IEND', new Uint8Array(0))];
  let total = 0;
  for (let i = 0; i < parts.length; i++) total += parts[i].length;
  const png = new Uint8Array(total);
  let p = 0;
  for (let i = 0; i < parts.length; i++) {
    png.set(parts[i], p);
    p += parts[i].length;
  }
  return png;
}

// ---------------------------------------------------------------------------
// The six stories, verified against AP / AFP / Reuters reporting
// of 2-3 December 2026.
// ---------------------------------------------------------------------------
const CREAM = [246, 241, 231];
const INK = [26, 26, 26];
const NAVY = [20, 38, 63];
const RED = [179, 38, 30];
const GREY = [107, 107, 107];
const CARD_LINE = [216, 210, 196];
const WHITE = [255, 255, 255];
const BODY = [58, 58, 58];

const STORIES = [
  {
    num: '01',
    tag: 'US IMMIGRATION',
    accent: [31, 78, 121],
    title: 'US halts immigration bids from 19 nations',
    summary: 'Washington paused green-card and citizenship processing for people from 19 countries already under travel curbs, citing security after the attack on National Guard troops.',
    source: 'REUTERS',
    date: '2 DEC 2026',
  },
  {
    num: '02',
    tag: 'MIDDLE EAST',
    accent: [14, 107, 92],
    title: 'Lebanon, Israel hold first direct talks in decades',
    summary: 'Civilian envoys from Lebanon and Israel met at the UN force headquarters in Naqoura, a first direct encounter in decades under the year-old ceasefire mechanism.',
    source: 'AFP',
    date: '3 DEC 2026',
  },
  {
    num: '03',
    tag: 'HONG KONG',
    accent: [179, 38, 30],
    title: 'Hong Kong fire toll reaches 159',
    summary: 'Police said 159 bodies were found after searching all seven burnt towers at Wang Fuk Court, with about 30 people still missing after the Tai Po blaze.',
    source: 'AFP',
    date: '3 DEC 2026',
  },
  {
    num: '04',
    tag: 'AVIATION',
    accent: [36, 70, 107],
    title: 'MH370 search to resume on 30 December',
    summary: 'Malaysia said Ocean Infinity will restart the deep-sea hunt for flight MH370 in the southern Indian Ocean, more than 11 years after the jet vanished.',
    source: 'REUTERS',
    date: '3 DEC 2026',
  },
  {
    num: '05',
    tag: 'UK JUSTICE',
    accent: [91, 45, 142],
    title: 'UK to scrap jury trials for lesser crimes',
    summary: 'Ministers tabled plans to end jury trials for offences likely to draw under three years, aiming to cut a Crown Court backlog of nearly 80,000 cases.',
    source: 'REUTERS',
    date: '2 DEC 2026',
  },
  {
    num: '06',
    tag: 'US POLITICS',
    accent: [140, 74, 0],
    title: 'Senate passes Epstein files bill',
    summary: 'The US Senate passed a bill letting states and victims sue for the release of Epstein files and sent it to President Trump for signature.',
    source: 'AP',
    date: '3 DEC 2026',
  },
];

function drawCard(s, x0, y0, w, h) {
  fillRect(x0, y0, w, h, WHITE);
  // Border.
  fillRect(x0, y0, w, 1, CARD_LINE);
  fillRect(x0, y0 + h - 1, w, 1, CARD_LINE);
  fillRect(x0, y0, 1, h, CARD_LINE);
  fillRect(x0 + w - 1, y0, 1, h, CARD_LINE);
  // Accent bar.
  fillRect(x0 + 1, y0 + 1, w - 2, 6, s.accent);
  // Category pill.
  const pillW = textWidth(s.tag, 1) + 16;
  fillRect(x0 + 18, y0 + 22, pillW, 20, s.accent);
  drawText(s.tag, x0 + 26, y0 + 28, 1, WHITE);
  // Story number, right side.
  drawText(s.num, x0 + w - 18 - textWidth(s.num, 3), y0 + 22, 3, [200, 194, 180]);
  // Title, up to 3 lines.
  const titleLines = wrapText(s.title, w - 36, 2).slice(0, 3);
  for (let i = 0; i < titleLines.length; i++) {
    drawText(titleLines[i], x0 + 18, y0 + 60 + i * 18, 2, INK);
  }
  // Summary, up to 4 lines, fixed slot so cards align.
  const sumLines = wrapText(s.summary, w - 36, 1).slice(0, 4);
  for (let i = 0; i < sumLines.length; i++) {
    drawText(sumLines[i], x0 + 18, y0 + 126 + i * 12, 1, BODY);
  }
  // Divider and source footer.
  fillRect(x0 + 18, y0 + h - 46, w - 36, 1, CARD_LINE);
  drawText('SOURCE: ' + s.source, x0 + 18, y0 + h - 32, 1, GREY);
  const dateW = textWidth(s.date, 1);
  drawText(s.date, x0 + w - 18 - dateW, y0 + h - 32, 1, GREY);
}

function draw() {
  fillRect(0, 0, W, H, CREAM);
  // Header.
  drawText('THE WORLD IN ONE IMAGE', 28, 26, 1, RED);
  drawText('WORLD NEWS', 28, 44, 6, NAVY);
  const dateStr = 'THURSDAY, 3 DECEMBER 2026';
  drawText(dateStr, W - 28 - textWidth(dateStr, 2), 62, 2, INK);
  fillRect(28, 100, W - 56, 2, NAVY);
  drawText('Six stories shaping the world today', 28, 112, 2, BODY);
  // Grid: 2 columns x 3 rows.
  const gx = 28;
  const gy = 140;
  const cw = 476;
  const ch = 268;
  const gap = 16;
  for (let i = 0; i < STORIES.length; i++) {
    const col = i % 2;
    const row = Math.floor(i / 2);
    drawCard(STORIES[i], gx + col * (cw + gap), gy + row * (ch + gap), cw, ch);
  }
  // Footer.
  const foot = 'Sources: AP - AFP - Reuters  |  Drawn entirely in code; no photographs.';
  drawTextCentered(foot, Math.floor(W / 2), 992, 1, GREY);
}

draw();
const png = encodePNG();
fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.png', png);
console.log('wrote /output/entry.png ' + png.length + ' bytes');
