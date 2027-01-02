// 读模型文件：有压小的版本、浏览器又会解压，就读小的（手机上少下一大半），否则读原来的
import PACKED from './packed.js';
export async function getBin(url) {
  const name = url.split('/').pop();
  if (PACKED[name] && typeof DecompressionStream === 'function') try {
    const r = await fetch(url.replace(/\.bin$/, '.z.bin')); if (r.ok) return unpack(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  } catch (e) { /* 读原来的 */ }
  return (await fetch(url)).arrayBuffer();
}
function unpack(buf) {
  const b = new Uint8Array(buf), hl = new DataView(buf).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + hl))), out = new Uint8Array(H.n), used = []; let q = 4 + hl;
  for (const [o, n, c, w] of H.s) { const A = w === 4 ? new Uint32Array(n * c) : w === 2 ? new Uint16Array(n * c) : new Uint8Array(n * c);
    for (let k = 0; k < c; k++) { let v = 0;
      if (w === 1) for (let i = 0, j = k; i < n; i++, j += c) { const z = b[q + i]; v = (v + ((z >>> 1) ^ -(z & 1))) & 255; A[j] = v; }
      else if (w === 2) { const q1 = q + n; for (let i = 0, j = k; i < n; i++, j += c) { const z = b[q + i] | b[q1 + i] << 8; v = (v + ((z >>> 1) ^ -(z & 1))) & 65535; A[j] = v; } }
      else { const q1 = q + n, q2 = q1 + n, q3 = q2 + n; for (let i = 0, j = k; i < n; i++, j += c) { const z = (b[q + i] | b[q1 + i] << 8 | b[q2 + i] << 16 | b[q3 + i] << 24) >>> 0; v = (v + ((z >>> 1) ^ -(z & 1))) >>> 0; A[j] = v; } }
      q += n * w; }
    out.set(new Uint8Array(A.buffer), o); used.push([o, o + n * c * w]); }
  used.sort((x, y) => x[0] - y[0]); let p = 0; for (const [s, e] of [...used, [H.n, H.n]]) { if (s > p) { out.set(b.subarray(q, q + s - p), p); q += s - p; } p = Math.max(p, e); }
  return out.buffer;
}
