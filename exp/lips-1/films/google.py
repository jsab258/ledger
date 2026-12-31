"""Google's own film reader (GNM prediction, the mesh regressor, Apache 2.0) without its large surroundings: a film of a face -> the 383 numbers that move this very head, picture by picture.
Its numbers belong to GNM 4, his head is GNM 3: net of points and all 383 movements are the same in both files, only the names differ.
weights (1.9 GB): https://huggingface.co/google/gmr-v4/resolve/main/v4_0/tflite/gmr_head/model.tflite
usage: google.py model.tflite face_landmarker.task film.mp4 out.npz [every: 1]          out: E (pictures, 383), I (253), t (seconds)
       google.py test out.npz said.json way          how much of the drawn man's true mouth it saw; needs HUMAN_WORK"""
import sys, os, json, time, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE + '/../ruler', HERE + '/../../human-1/build']
def read(model, task, film, every=1):
    import cv2, mediapipe as mp; from mediapipe.tasks import python as TP; from mediapipe.tasks.python import vision as V; from ai_edge_litert.interpreter import Interpreter
    net = Interpreter(model_path=model, num_threads=os.cpu_count()); run = net.get_signature_runner('inference'); find = V.FaceLandmarker.create_from_options(V.FaceLandmarkerOptions(base_options=TP.BaseOptions(model_asset_path=task), running_mode=V.RunningMode.VIDEO, num_faces=1))
    c = cv2.VideoCapture(film); fps = c.get(cv2.CAP_PROP_FPS); i = -1; E, I, t = [], [], []
    while True:
        ok, im = c.read(); i += 1
        if not ok: break
        if i % every: continue
        rgb = cv2.cvtColor(im, cv2.COLOR_BGR2RGB); r = find.detect_for_video(mp.Image(image_format=mp.ImageFormat.SRGB, data=rgb.copy()), int(i * 1000 / fps)); h, w = im.shape[:2]
        if not r.face_landmarks: continue
        p = np.array([[q.x * w, q.y * h] for q in r.face_landmarks[0]]); a, b = p.min(0), p.max(0); s = (b - a).max() * 1.2; m = (a + b) / 2          # the face, a fifth larger, square, 252 points wide
        A = np.array([[252 / s, 0, 126 - m[0] * 252 / s], [0, 252 / s, 126 - m[1] * 252 / s]], np.float32); face = cv2.warpAffine(cv2.GaussianBlur(rgb, (0, 0), max(.01, s / 252 * .45)), A, (252, 252), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
        o = run(color_image=face[None]); E.append(o['expression.coefficients'][0]); I.append(o['identity.coefficients'][0]); t.append(i / fps)
    find.close(); return np.array(E), np.mean(I, 0), np.array(t)
def test(out, said, way):
    import man, ruler; z = np.load(out); g = np.load(os.path.join(man.SRC, 'gnm_head_v3.npz')); M = ruler.Mouth(); d = json.load(open(said)); Q = [dict(q['w']) for q in d['body']]
    for q, m in zip(Q, d['ways'][way]):
        for a, v in m.items(): q[a] = q.get(a, 0) + v
    T = M.track(Q); at = np.round(z['t'] * d['fps']).astype(int); at = np.minimum(at, len(Q) - 1); X = lambda v: (g['template_vertex_positions'][v] + np.tensordot(z['I'], g['vertex_identity_basis'][:, v], 1) + np.tensordot(z['E'], g['expression_basis'][:, v], 1)) * 1000
    U, D = X(M.iu), X(M.il); c = np.abs(M.P[M.iu, 0]) < 8; gap = np.array([(u[:, 1] - np.interp(u[:, 0], l[:, 0], l[:, 1]))[c].mean() for u, l in zip(U, D)]); wide = np.linalg.norm(U[:, -1] - U[:, 0], axis=1)
    for n, a, b in (('narrowing', T['width'][at], wide), ('opening', np.maximum(T['gap'][at], 0), gap)): print('%-10s sees %.2f of it, agreement %.2f' % (n, np.polyfit(a, b, 1)[0], np.corrcoef(a, b)[0, 1]))
if __name__ == '__main__':
    if sys.argv[1] == 'test': test(*sys.argv[2:5])
    else: t0 = time.time(); E, I, t = read(*sys.argv[1:4], every=int(sys.argv[5]) if len(sys.argv) > 5 else 1); np.savez(sys.argv[4], E=E, I=I, t=t); print('%d pictures, %.2f s each' % (len(E), (time.time() - t0) / max(1, len(E))))
