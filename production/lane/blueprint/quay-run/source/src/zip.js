// A small zip writer and CRC-32, enough to hand over a set of text files as one download.
// Files are deflated where the browser has CompressionStream and stored as they are where it has not.
const TABLE = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
export function crc32(bytes, crc = 0) { let c = ~crc >>> 0; for (let i = 0; i < bytes.length; i++) c = TABLE[(c ^ bytes[i]) & 255] ^ (c >>> 8); return ~c >>> 0; }
export const utf8 = (text) => new TextEncoder().encode(text);
export const hex8 = (n) => (n >>> 0).toString(16).padStart(8, '0');
// One short fingerprint for a whole set of telemetry: the CRC-32 of each file's text, combined in run order.
// Two runs of the same drives give the same digest only if every row of every file is identical.
export function digestOf(files) { return hex8(crc32(utf8(files.map((f) => f.name + ':' + hex8(crc32(utf8(f.text)))).join('\n')))); }

async function deflate(bytes) {
  if (typeof CompressionStream === 'undefined') return null;
  try { const out = await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer(); return new Uint8Array(out); } catch (e) { return null; }
}
// files: [{ name, text }]. Returns a Uint8Array holding the zip.
export async function zip(files) {
  const now = new Date(), time = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1), date = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  const parts = [], central = []; let offset = 0;
  for (const f of files) {
    const name = utf8(f.name), raw = utf8(f.text), crc = crc32(raw), packed = await deflate(raw), use = packed && packed.length < raw.length, data = use ? packed : raw;
    const head = new DataView(new ArrayBuffer(30));
    head.setUint32(0, 0x04034b50, true); head.setUint16(4, 20, true); head.setUint16(6, 0x0800, true); head.setUint16(8, use ? 8 : 0, true); head.setUint16(10, time, true); head.setUint16(12, date, true);
    head.setUint32(14, crc, true); head.setUint32(18, data.length, true); head.setUint32(22, raw.length, true); head.setUint16(26, name.length, true); head.setUint16(28, 0, true);
    parts.push(new Uint8Array(head.buffer), name, data);
    const c = new DataView(new ArrayBuffer(46));
    c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, use ? 8 : 0, true); c.setUint16(12, time, true); c.setUint16(14, date, true);
    c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, raw.length, true); c.setUint16(28, name.length, true); c.setUint32(42, offset, true);
    central.push(new Uint8Array(c.buffer), name);
    offset += 30 + name.length + data.length;
  }
  let csize = 0; for (const p of central) csize += p.length;
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, csize, true); end.setUint32(16, offset, true);
  const all = parts.concat(central, [new Uint8Array(end.buffer)]); let total = 0; for (const p of all) total += p.length;
  const out = new Uint8Array(total); let o = 0; for (const p of all) { out.set(p, o); o += p.length; }
  return out;
}
