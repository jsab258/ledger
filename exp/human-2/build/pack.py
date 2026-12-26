"""One small box for all numbers: a list of names, then the raw arrays."""
import numpy as np, json, struct, os
class Box:
    def __init__(s): s.a = {}; s.meta = {}
    def add(s, name, arr, kind=None):
        """kind: f32 f16 u16 u32 u8 i16 or q16 (squeezed into 16 bits with its own scale) or q8"""
        arr = np.asarray(arr); info = {}
        if kind in ('q16', 'q8'):
            lo, hi = float(arr.min()), float(arr.max()); m = 65535 if kind == 'q16' else 255
            info = dict(lo=lo, hi=hi); arr = np.round((arr - lo) / max(hi - lo, 1e-12) * m).astype(np.uint16 if m > 255 else np.uint8)
        elif kind in ('s16', 's8'):
            k = float(np.abs(arr).max()) or 1.0; m = 32767 if kind == 's16' else 127; info = dict(k=k / m); arr = np.round(arr / k * m).astype(np.int16 if m > 127 else np.int8)
        elif kind: arr = arr.astype({'f32': np.float32, 'f16': np.float16, 'u16': np.uint16, 'u32': np.uint32, 'u8': np.uint8, 'i16': np.int16}[kind])
        s.a[name] = (arr, info)
    def save(s, path):
        off = 0; idx = {}; out = []
        for n, (a, info) in s.a.items():
            b = a.tobytes(); pad = -len(b) % 8; idx[n] = dict(o=off, n=int(a.size), t=a.dtype.name, s=list(a.shape), **info); out.append(b + b'\0' * pad); off += len(b) + pad
        h = json.dumps(dict(meta=s.meta, arrays=idx)).encode(); h += b' ' * (-(len(h) + 8) % 8)
        with open(path, 'wb') as f: f.write(b'MAN1' + struct.pack('<I', len(h)) + h + b''.join(out))
        return os.path.getsize(path)
def rgbe(im):
    m = im.max(2); e = np.ceil(np.log2(np.maximum(m, 1e-12))); k = np.where(m > 1e-12, 255.0 / 2.0 ** e, 0); return np.concatenate([np.clip(np.round(im * k[..., None]), 0, 255), np.clip(e + 128, 0, 255)[..., None]], 2).astype(np.uint8)
