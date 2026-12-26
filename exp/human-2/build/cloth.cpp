// The cloth machine. Small steps, one pass each (XPBD, Macklin 2019): stretch along warp and weft, shear, bending that keeps
// a memory of old creases, a moving body to rest on, and cloth that does not pass through itself.
// usage: cloth job.bin out.bin      (job written by garment.py)
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <cmath>
#include <vector>
#include <algorithm>
#include <numeric>
#include <omp.h>
using namespace std; typedef float F; typedef vector<F> VF; typedef vector<int> VI;
struct V3 { F x, y, z; };
static inline V3 operator+(V3 a, V3 b) { return {a.x + b.x, a.y + b.y, a.z + b.z}; }
static inline V3 operator-(V3 a, V3 b) { return {a.x - b.x, a.y - b.y, a.z - b.z}; }
static inline V3 operator*(V3 a, F s) { return {a.x * s, a.y * s, a.z * s}; }
static inline F dot(V3 a, V3 b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
static inline V3 cross(V3 a, V3 b) { return {a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x}; }
static inline F len(V3 a) { return sqrtf(dot(a, a)); }
struct Job { FILE* f; template <class T> vector<T> arr() { int n; if (fread(&n, 4, 1, f) != 1) { fprintf(stderr, "short job\n"); exit(2); } vector<T> a(n); if (n && fread(a.data(), sizeof(T), n, f) != (size_t)n) { fprintf(stderr, "short job\n"); exit(2); } return a; } };
// colouring: no two members of a colour share a point
static void colour(int nc, int k, const VI& idx, int nv, vector<VI>& out) {
    vector<unsigned long long> used(nv, 0); out.clear();
    for (int c = 0; c < nc; c++) { unsigned long long u = 0; for (int j = 0; j < k; j++) if (idx[c * k + j] >= 0) u |= used[idx[c * k + j]]; int q = 0; while (q < 63 && (u >> q & 1)) q++; if ((int)out.size() <= q) out.resize(q + 1); out[q].push_back(c); for (int j = 0; j < k; j++) if (idx[c * k + j] >= 0) used[idx[c * k + j]] |= 1ull << q; }
}
struct Grid { F h; int N; VI start, item; vector<unsigned> key; static unsigned hash(int x, int y, int z) { return (unsigned)(x * 73856093) ^ (unsigned)(y * 19349663) ^ (unsigned)(z * 83492791); }
    void build(const V3* p, int n, F cell) { h = cell; N = 1; while (N < 2 * n) N *= 2; start.assign(N + 1, 0); item.resize(n); key.resize(n);
        #pragma omp parallel for schedule(static)
        for (int i = 0; i < n; i++) key[i] = hash((int)floorf(p[i].x / h), (int)floorf(p[i].y / h), (int)floorf(p[i].z / h)) & (N - 1);
        for (int i = 0; i < n; i++) start[key[i]]++; int s = 0; for (int i = 0; i <= N; i++) { s += start[i]; start[i] = s; } for (int i = n - 1; i >= 0; i--) item[--start[key[i]]] = i; } };
// nearest point of a triangle, as weights
static V3 nearest(V3 p, V3 a, V3 b, V3 c) { V3 ab = b - a, ac = c - a, ap = p - a; F d1 = dot(ab, ap), d2 = dot(ac, ap); if (d1 <= 0 && d2 <= 0) return {1, 0, 0}; V3 bp = p - b; F d3 = dot(ab, bp), d4 = dot(ac, bp); if (d3 >= 0 && d4 <= d3) return {0, 1, 0};
    F vc = d1 * d4 - d3 * d2; if (vc <= 0 && d1 >= 0 && d3 <= 0) { F v = d1 / (d1 - d3); return {1 - v, v, 0}; } V3 cp = p - c; F d5 = dot(ab, cp), d6 = dot(ac, cp); if (d6 >= 0 && d5 <= d6) return {0, 0, 1};
    F vb = d5 * d2 - d1 * d6; if (vb <= 0 && d2 >= 0 && d6 <= 0) { F w = d2 / (d2 - d6); return {1 - w, 0, w}; } F va = d3 * d6 - d5 * d4; if (va <= 0 && (d4 - d3) >= 0 && (d5 - d6) >= 0) { F w = (d4 - d3) / ((d4 - d3) + (d5 - d6)); return {0, 1 - w, w}; }
    F q = 1 / (va + vb + vc); return {1 - vb * q - vc * q, vb * q, vc * q}; }

int main(int ac, char** av) {
    if (ac < 3) return 1; Job J{fopen(av[1], "rb")}; if (!J.f) return 1; FILE* fo = fopen(av[2], "wb");
    auto P = J.arr<F>();                                    // numbers, see garment.py
    int k = 0; const F frame = P[k++]; const int sub = (int)P[k++]; const F g = P[k++], thick = P[k++], selfd = P[k++], mu = P[k++], muself = P[k++], damp = P[k++], idamp = P[k++], yield = P[k++], creep = P[k++], maxcrease = P[k++], air = P[k++]; const int every = (int)P[k++], warm = (int)P[k++], bodyEvery = (int)P[k++]; const F compressSoft = P[k++], calm = P[k++], cling = (int)P.size() > k ? P[k++] : 0, swing = (int)P.size() > k ? P[k++] : 0;
    auto x0 = J.arr<F>(); auto mass = J.arr<F>(); auto tri = J.arr<int>(); auto Dm = J.arr<F>(); auto ts = J.arr<F>();   // Dm: 4 numbers a triangle (inverse rest frame); ts: warp, weft, shear softness, already divided by area
    auto edge = J.arr<int>(); auto eb = J.arr<F>();          // hinge: a b (edge) c d (tips); eb: rest angle, stiffness
    auto pin = J.arr<int>(); auto pinw = J.arr<F>();         // buttons: pairs of points held together: i j ; rest distance, softness
    auto rest = J.arr<F>();                                  // flat places, for telling true contacts from neighbours: u v panel
    auto bt = J.arr<int>(); auto bx = J.arr<F>(); auto bth = J.arr<F>(); auto bmu = J.arr<F>();       // the body: triangles, places for every frame, extra thickness per point, grip per point
    auto fix = J.arr<int>(); auto fixw = J.arr<F>();         // points held to the body: cloth point, body triangle ; weights 3 + offset along normal + softness
    auto col = J.arr<int>();                                 // per cloth point: which part of the body it may touch (bit mask); per body triangle its bit
    auto opt = J.arr<int>();                                 // 0: write every n-th frame, 1: first written frame
    auto lp = J.arr<int>(); auto lt = J.arr<int>(); auto lg = J.arr<F>(); // layers: pairs (cloth point, groups it lies on) ; per cloth triangle the groups it belongs to ; gap, grip
    auto box = J.arr<F>();                                  // things that stand still: middle 3, half sizes 3, turn, rounding
    int n = mass.size(), nt = tri.size() / 3, ne = edge.size() / 4, np = pin.size() / 2, nbt = bt.size() / 3, nbv = bmu.size(), nf = nbv ? bx.size() / (3 * nbv) : 1; const bool thf = nbv && (int)bth.size() > nbv; VF bt0(nbv); if (!thf) bt0 = bth; vector<V3> x(n), xp(n), v(n, V3{0, 0, 0}); memcpy(x.data(), x0.data(), n * 12); VF w(n); for (int i = 0; i < n; i++) w[i] = mass[i] > 0 ? 1 / mass[i] : 0;
    vector<VI> ct, ce; colour(nt, 3, tri, n, ct); colour(ne, 4, edge, n, ce); VF th0(ne), kb(ne), th00(ne); for (int e = 0; e < ne; e++) { th0[e] = th00[e] = eb[2 * e]; kb[e] = eb[2 * e + 1]; }
    // neighbours for inner damping
    vector<char> hit(n, 0); vector<V3> hn(n), hv(n);
    VI trunk, tnear(n, -1); if (swing > 0 && nbv && !col.empty()) { vector<char> on(nbv, 0); for (int t = 0; t < nbt; t++) if ((col[n + t] & 1) && !(col[n + t] & 14)) for (int a = 0; a < 3; a++) if (bmu[bt[3 * t + a]] > .99f) on[bt[3 * t + a]] = 1; int c = 0; for (int i = 0; i < nbv; i++) c += on[i]; const int every_ = max(c / 160, 1); c = 0; for (int i = 0; i < nbv; i++) if (on[i] && c++ % every_ == 0) trunk.push_back(i); fprintf(stderr, "trunk points %d\n", (int)trunk.size()); }
    vector<VI> nb(n); for (int t = 0; t < nt; t++) for (int a = 0; a < 3; a++) { int i = tri[3 * t + a], j = tri[3 * t + (a + 1) % 3]; nb[i].push_back(j); nb[j].push_back(i); } VI ns(n + 1, 0), ni; for (int i = 0; i < n; i++) { sort(nb[i].begin(), nb[i].end()); nb[i].erase(unique(nb[i].begin(), nb[i].end()), nb[i].end()); ns[i + 1] = ns[i] + nb[i].size(); for (int j : nb[i]) ni.push_back(j); }
    const F dt = frame / sub, idt2 = 1 / (dt * dt); vector<V3> B(nbv), Bp(nbv), Bn(nbv); VI ctri(n, -1); vector<V3> cb(n); const int MAXC = 12; VI pc(n * MAXC), pn(n, 0); Grid G, GB; vector<V3> cen(nbt); VF crad(nbt); double T0 = omp_get_wtime(), tB = 0, tS = 0, tC = 0; int fr0 = opt.size() > 1 ? opt[1] : 0; int skip = opt.size() ? opt[0] : 1; auto body = [&](F t, vector<V3>& o) { int a = max(0, min((int)t, nf - 1)), b = min(a + 1, nf - 1); F s = min(max(t - a, 0.f), 1.f); const V3 *A = (V3*)&bx[(size_t)a * nbv * 3], *C = (V3*)&bx[(size_t)b * nbv * 3]; 
        #pragma omp parallel for schedule(static)
        for (int i = 0; i < nbv; i++) { o[i] = A[i] * (1 - s) + C[i] * s; if (thf) bt0[i] = bth[(size_t)a * nbv + i] * (1 - s) + bth[(size_t)b * nbv + i] * s; } };
    vector<int> lti; for (int t = 0; t < (int)lt.size(); t++) if (lt[t]) lti.push_back(t); int nlt = lti.size(), nlp = lp.size() / 2; vector<V3> lcen(nlt); VF lrad(nlt); VI ltri(nlp, -1); Grid GL; double tL = 0; const F lgap = lg.size() ? lg[0] : 0, lmu = lg.size() > 1 ? lg[1] : 0;
    if (nbv) body(0, B); int step = 0; F maxr = 0; long self = 0;
    for (int f = -warm; f < nf - 1 || f == -warm; f++) {
        for (int s = 0; s < sub; s++, step++) {
            Bp = B; if (nbv) body(max(0.f, f + (s + 1) / (F)sub), B); F slow = f < 0 ? calm : 0;
            #pragma omp parallel for schedule(static)
            for (int i = 0; i < n; i++) { if (w[i] == 0) { xp[i] = x[i]; continue; } V3 a = v[i]; a.y -= g * dt; F q = 1 - (air + slow) * dt; a = a * q; F l = len(a); if (l > 9) a = a * (9 / l); v[i] = a; xp[i] = x[i]; x[i] = x[i] + a * dt; }
            double t1 = omp_get_wtime();
            // which piece of the body is nearest: looked up now and then
            if (nbv && step % bodyEvery == 0) {
                if (step % (bodyEvery * 8) == 0 || GB.item.empty()) { maxr = 0; for (int t = 0; t < nbt; t++) { V3 a = B[bt[3 * t]], b = B[bt[3 * t + 1]], c = B[bt[3 * t + 2]]; cen[t] = (a + b + c) * (1 / 3.f); crad[t] = max(len(a - cen[t]), max(len(b - cen[t]), len(c - cen[t]))); } VF r2 = crad; nth_element(r2.begin(), r2.begin() + nbt * 98 / 100, r2.end()); maxr = r2[nbt * 98 / 100]; GB.build(cen.data(), nbt, max(maxr + .02f, .03f)); }
                #pragma omp parallel for schedule(dynamic, 512)
                for (int i = 0; i < n; i++) { V3 p = x[i]; F best = 1e9; int bi = -1; V3 bb{0, 0, 0}; if (ctri[i] >= 0) { int t = ctri[i]; V3 q = nearest(p, B[bt[3 * t]], B[bt[3 * t + 1]], B[bt[3 * t + 2]]); V3 c = B[bt[3 * t]] * q.x + B[bt[3 * t + 1]] * q.y + B[bt[3 * t + 2]] * q.z; best = dot(p - c, p - c); bi = t; bb = q; }
                    int X = (int)floorf(p.x / GB.h), Y = (int)floorf(p.y / GB.h), Z = (int)floorf(p.z / GB.h); int m = col.empty() ? -1 : col[i];
                    for (int dx = -1; dx <= 1; dx++) for (int dy = -1; dy <= 1; dy++) for (int dz = -1; dz <= 1; dz++) { unsigned h = Grid::hash(X + dx, Y + dy, Z + dz) & (GB.N - 1); for (int q0 = GB.start[h]; q0 < GB.start[h + 1]; q0++) { int t = GB.item[q0]; if (m != -1 && !(col[n + t] & m)) continue; F d = len(p - cen[t]) - crad[t]; if (d > 0 && d * d > best) continue; V3 q = nearest(p, B[bt[3 * t]], B[bt[3 * t + 1]], B[bt[3 * t + 2]]); V3 c = B[bt[3 * t]] * q.x + B[bt[3 * t + 1]] * q.y + B[bt[3 * t + 2]] * q.z; F e = dot(p - c, p - c); if (e < best) { best = e; bi = t; bb = q; } } }
                    ctri[i] = best < .0036f ? bi : -1; cb[i] = bb; }
            }
            double t2 = omp_get_wtime(); tB += t2 - t1;
            // which points of the cloth are close to each other
            if (selfd > 0 && step % every == 0 && f >= -warm + 0) { F reach = selfd * 1.5f; G.build(x.data(), n, reach);
                #pragma omp parallel for schedule(dynamic, 512)
                for (int i = 0; i < n; i++) { int c = 0; V3 p = x[i]; int X = (int)floorf(p.x / G.h), Y = (int)floorf(p.y / G.h), Z = (int)floorf(p.z / G.h);
                    for (int dx = -1; dx <= 1; dx++) for (int dy = -1; dy <= 1; dy++) for (int dz = -1; dz <= 1; dz++) { unsigned h = Grid::hash(X + dx, Y + dy, Z + dz) & (G.N - 1); for (int q = G.start[h]; q < G.start[h + 1] && c < MAXC; q++) { int j = G.item[q]; if (j == i) continue; V3 d = x[j] - p; F l = dot(d, d); if (l > reach * reach) continue; F du = rest[3 * i] - rest[3 * j], dv = rest[3 * i + 1] - rest[3 * j + 1]; if (rest[3 * i + 2] == rest[3 * j + 2] && du * du + dv * dv < 2.2f * selfd * selfd) continue; bool near = false; for (int a = ns[i]; a < ns[i + 1] && !near; a++) { int m = ni[a]; if (m == j) near = true; else for (int b = ns[m]; b < ns[m + 1]; b++) if (ni[b] == j) { near = true; break; } } if (near) continue; bool dup = false; for (int a = 0; a < c; a++) if (pc[i * MAXC + a] == j) dup = true; if (!dup) pc[i * MAXC + c++] = j; } }
                    pn[i] = c; }
            }
            double t3 = omp_get_wtime(); tS += t3 - t2;
            #pragma omp parallel
            {
                // weave: warp, weft, shear
                for (auto& C : ct) {
                    #pragma omp for schedule(static)
                    for (int q = 0; q < (int)C.size(); q++) { int t = C[q], a = tri[3 * t], b = tri[3 * t + 1], c = tri[3 * t + 2]; F wa = w[a], wb = w[b], wc = w[c]; const F* D = &Dm[4 * t]; 
                        for (int m = 0; m < 3; m++) { V3 e1 = x[b] - x[a], e2 = x[c] - x[a]; V3 fu = e1 * D[0] + e2 * D[2], fv = e1 * D[1] + e2 * D[3]; F Cc; V3 gb, gc; F al = ts[3 * t + m] * idt2;
                            if (m == 0) { F l = len(fu) + 1e-9f; Cc = l - 1; if (Cc < 0) al *= compressSoft; V3 u = fu * (1 / l); gb = u * D[0]; gc = u * D[2]; } else if (m == 1) { F l = len(fv) + 1e-9f; Cc = l - 1; if (Cc < 0) al *= compressSoft; V3 u = fv * (1 / l); gb = u * D[1]; gc = u * D[3]; } else { Cc = dot(fu, fv); gb = fv * D[0] + fu * D[1]; gc = fv * D[2] + fu * D[3]; }
                            V3 ga = (gb + gc) * -1.f; F W = wa * dot(ga, ga) + wb * dot(gb, gb) + wc * dot(gc, gc) + al; if (W < 1e-12f) continue; F l = -Cc / W; x[a] = x[a] + ga * (l * wa); x[b] = x[b] + gb * (l * wb); x[c] = x[c] + gc * (l * wc); } }
                }
                // bending with a memory
                for (auto& C : ce) {
                    #pragma omp for schedule(static)
                    for (int q = 0; q < (int)C.size(); q++) { int e = C[q], i0 = edge[4 * e], i1 = edge[4 * e + 1], i2 = edge[4 * e + 2], i3 = edge[4 * e + 3]; V3 ed = x[i1] - x[i0]; F L = len(ed); if (L < 1e-7f) continue; V3 n1 = cross(x[i2] - x[i0], x[i2] - x[i1]), n2 = cross(x[i3] - x[i1], x[i3] - x[i0]); F a1 = dot(n1, n1), a2 = dot(n2, n2); if (a1 < 1e-16f || a2 < 1e-16f) continue; n1 = n1 * (1 / a1); n2 = n2 * (1 / a2); // Bridson 2003
                        F il = 1 / L; V3 g2 = n1 * L, g3 = n2 * L; V3 g0 = n1 * (dot(x[i2] - x[i1], ed) * il) + n2 * (dot(x[i3] - x[i1], ed) * il); V3 g1 = n1 * (-dot(x[i2] - x[i0], ed) * il) + n2 * (-dot(x[i3] - x[i0], ed) * il);
                        V3 N1 = n1 * sqrtf(a1), N2 = n2 * sqrtf(a2); F co = dot(N1, N2), si = dot(cross(N1, N2), ed) * il; F th = atan2f(si, co); F Cc = th - th0[e]; if (Cc > 3.14159265f) Cc -= 6.2831853f; if (Cc < -3.14159265f) Cc += 6.2831853f;
                        F W = w[i0] * dot(g0, g0) + w[i1] * dot(g1, g1) + w[i2] * dot(g2, g2) + w[i3] * dot(g3, g3); F al = idt2 / kb[e]; F l = -Cc / (W + al); F big = max(max(w[i0] * w[i0] * dot(g0, g0), w[i1] * w[i1] * dot(g1, g1)), max(w[i2] * w[i2] * dot(g2, g2), w[i3] * w[i3] * dot(g3, g3))) * l * l; if (big > 1e-6f) l *= sqrtf(1e-6f / big); x[i0] = x[i0] + g0 * (-l * w[i0]); x[i1] = x[i1] + g1 * (-l * w[i1]); x[i2] = x[i2] + g2 * (-l * w[i2]); x[i3] = x[i3] + g3 * (-l * w[i3]);
                        if (creep > 0) { F d = Cc; F y = yield; if (fabsf(d) > y) { F m = (fabsf(d) - y) * creep * dt; th0[e] += d > 0 ? m : -m; F r = th0[e] - th00[e]; if (r > maxcrease) th0[e] = th00[e] + maxcrease; if (r < -maxcrease) th0[e] = th00[e] - maxcrease; } } }
                }
            }
            for (int p = 0; p < np; p++) { int a = pin[2 * p], b = pin[2 * p + 1]; V3 d = x[b] - x[a]; F l = len(d) + 1e-9f; F Cc = l - pinw[2 * p]; if (Cc <= 0) continue; F q = Cc / (w[a] + w[b] + pinw[2 * p + 1] * idt2) / l; x[a] = x[a] + d * (q * w[a]); x[b] = x[b] - d * (q * w[b]); }
            for (int p = 0; p < (int)fix.size() / 2; p++) { int a = fix[2 * p], t = fix[2 * p + 1]; const F* q = &fixw[5 * p]; V3 A = B[bt[3 * t]], Bb = B[bt[3 * t + 1]], C = B[bt[3 * t + 2]]; V3 nn = cross(Bb - A, C - A); nn = nn * (1 / (len(nn) + 1e-12f)); V3 to = A * q[0] + Bb * q[1] + C * q[2] + nn * q[3]; F r = w[a] / (w[a] + q[4] * idt2); x[a] = x[a] + (to - x[a]) * r; }
            // cloth on cloth
            if (selfd > 0) {
                static vector<V3> dx; dx.assign(n, V3{0, 0, 0});
                #pragma omp parallel for schedule(static) reduction(+ : self)
                for (int i = 0; i < n; i++) { if (!pn[i]) continue; V3 d{0, 0, 0}; for (int a = 0; a < pn[i]; a++) { int j = pc[i * MAXC + a]; V3 r = x[i] - x[j]; F l = len(r); if (l >= selfd || l < 1e-9f) continue; F W = w[i] + w[j]; if (W == 0) continue; d = d + r * ((selfd - l) / l * w[i] / W * .7f); V3 rv = (x[i] - xp[i]) - (x[j] - xp[j]); V3 nn = r * (1 / l); V3 tv = rv - nn * dot(rv, nn); F tl = len(tv); if (tl > 1e-9f) { F m = min(muself * (selfd - l) / tl, .5f); d = d - tv * (m * w[i] / W); } self++; } F l = len(d); if (l > .0015f) d = d * (.0015f / l); dx[i] = d; }
                #pragma omp parallel for schedule(static)
                for (int i = 0; i < n; i++) if (pn[i]) x[i] = x[i] + dx[i];
            }
            // known layers: collar on yoke, left front on right front, sleeve beside trunk
            if (nlt && nlp) { double t5 = omp_get_wtime();
                if (step % 4 == 0) {
                    #pragma omp parallel for schedule(static)
                    for (int q = 0; q < nlt; q++) { int t = lti[q]; V3 a = x[tri[3 * t]], b = x[tri[3 * t + 1]], c = x[tri[3 * t + 2]]; lcen[q] = (a + b + c) * (1 / 3.f); lrad[q] = max(len(a - lcen[q]), max(len(b - lcen[q]), len(c - lcen[q]))); }
                    GL.build(lcen.data(), nlt, .022f);
                    #pragma omp parallel for schedule(dynamic, 256)
                    for (int k = 0; k < nlp; k++) { V3 p = x[lp[2 * k]]; int m = lp[2 * k + 1]; F best = .00048f; int bi = -1; int X = (int)floorf(p.x / GL.h), Y = (int)floorf(p.y / GL.h), Z = (int)floorf(p.z / GL.h);
                        for (int dx = -1; dx <= 1; dx++) for (int dy = -1; dy <= 1; dy++) for (int dz = -1; dz <= 1; dz++) { unsigned h = Grid::hash(X + dx, Y + dy, Z + dz) & (GL.N - 1); for (int q0 = GL.start[h]; q0 < GL.start[h + 1]; q0++) { int q = GL.item[q0], t = lti[q]; if (!(lt[t] & m)) continue; F d = len(p - lcen[q]) - lrad[q]; if (d > 0 && d * d > best) continue; V3 A = x[tri[3 * t]], Bb = x[tri[3 * t + 1]], C = x[tri[3 * t + 2]]; V3 w3 = nearest(p, A, Bb, C); V3 c = A * w3.x + Bb * w3.y + C * w3.z; F e = dot(p - c, p - c); if (e < best) { best = e; bi = t; } } }
                        ltri[k] = bi; }
                }
                for (int k = 0; k < nlp; k++) { int t = ltri[k]; if (t < 0) continue; int i = lp[2 * k], a = tri[3 * t], b = tri[3 * t + 1], c = tri[3 * t + 2]; if (i == a || i == b || i == c) continue; V3 A = x[a], Bb = x[b], C = x[c]; V3 q = nearest(x[i], A, Bb, C); V3 p = A * q.x + Bb * q.y + C * q.z; V3 nn = cross(Bb - A, C - A); nn = nn * (1 / (len(nn) + 1e-12f)); V3 r = x[i] - p; F sd = dot(r, nn); V3 side = r - nn * sd; if (len(side) > .004f) continue; if (sd >= lgap) continue; F W = w[i] + w[a] * q.x * q.x + w[b] * q.y * q.y + w[c] * q.z * q.z; if (W <= 0) continue; F push = min(lgap - sd, .0015f), l = push / W; x[i] = x[i] + nn * (l * w[i]); x[a] = x[a] - nn * (l * w[a] * q.x); x[b] = x[b] - nn * (l * w[b] * q.y); x[c] = x[c] - nn * (l * w[c] * q.z);
                    V3 rv = (x[i] - xp[i]) - ((x[a] - xp[a]) * q.x + (x[b] - xp[b]) * q.y + (x[c] - xp[c]) * q.z); V3 tv = rv - nn * dot(rv, nn); F tl = len(tv); if (tl > 1e-9f) { F m = min(lmu * push / tl, 1.f) / W; x[i] = x[i] - tv * (m * w[i]); x[a] = x[a] + tv * (m * w[a] * q.x); x[b] = x[b] + tv * (m * w[b] * q.y); x[c] = x[c] + tv * (m * w[c] * q.z); } }
                tL += omp_get_wtime() - t5; }
            // what he sits on
            for (int k = 0; k + 8 <= (int)box.size(); k += 8) { const F* o = &box[k]; const F cs = cosf(o[6]), sn = sinf(o[6]), R = o[7];
                #pragma omp parallel for schedule(static)
                for (int i = 0; i < n; i++) { if (w[i] == 0) continue; V3 r = x[i] - V3{o[0], o[1], o[2]}; V3 l{r.x * cs - r.z * sn, r.y, r.x * sn + r.z * cs}; V3 q{fabsf(l.x) - o[3] + R, fabsf(l.y) - o[4] + R, fabsf(l.z) - o[5] + R}; V3 e{max(q.x, 0.f), max(q.y, 0.f), max(q.z, 0.f)}; F le = len(e), dist = le + min(max(q.x, max(q.y, q.z)), 0.f) - R; F push = .0025f - dist; if (push <= 0) continue;
                    V3 u; if (le > 1e-6f) u = e * (1 / le); else if (q.y >= q.x && q.y >= q.z) u = {0, 1, 0}; else if (q.x > q.z) u = {1, 0, 0}; else u = {0, 0, 1}; u.x *= l.x < 0 ? -1 : 1; u.y *= l.y < 0 ? -1 : 1; u.z *= l.z < 0 ? -1 : 1; V3 g{u.x * cs + u.z * sn, u.y, -u.x * sn + u.z * cs}; push = min(push, .004f); x[i] = x[i] + g * push; V3 rv = x[i] - xp[i]; V3 tv = rv - g * dot(rv, g); F tl = len(tv); if (tl > 1e-9f) x[i] = x[i] - tv * min(.5f * push / tl, 1.f); } }
            // the body
            if (nbv) {
                #pragma omp parallel for schedule(static)
                for (int i = 0; i < n; i++) { int t = ctri[i]; if (t < 0 || w[i] == 0) continue; int a = bt[3 * t], b = bt[3 * t + 1], c = bt[3 * t + 2]; V3 A = B[a], Bb = B[b], C = B[c]; V3 q = nearest(x[i], A, Bb, C); V3 p = A * q.x + Bb * q.y + C * q.z; V3 nn = cross(Bb - A, C - A); nn = nn * (1 / (len(nn) + 1e-12f)); V3 r = x[i] - p; F l = len(r), sd = dot(r, nn); V3 u = sd > 0 && l > 1e-6f ? r * (1 / l) : nn; F d = sd > 0 ? l : sd; F th = thick + bt0[a] * q.x + bt0[b] * q.y + bt0[c] * q.z; if (d >= th) continue; F push = min(th - d, .003f); x[i] = x[i] + u * push; hit[i] = 1; hn[i] = u; {V3 q1 = p - (Bp[a] * q.x + Bp[b] * q.y + Bp[c] * q.z); hv[i] = q1 * (1 / dt);}
                    V3 pv = p - (Bp[a] * q.x + Bp[b] * q.y + Bp[c] * q.z); V3 rv = (x[i] - xp[i]) - pv; V3 tv = rv - u * dot(rv, u); F tl = len(tv); F m0 = mu * (bmu[a] * q.x + bmu[b] * q.y + bmu[c] * q.z); if (tl > 1e-9f) { F m = min(m0 * push / tl, 1.f); x[i] = x[i] - tv * m; } }
            }
            #pragma omp parallel for schedule(static)
            for (int i = 0; i < n; i++) v[i] = (x[i] - xp[i]) * (1 / dt);
            // wool does not bounce: pushed off him it keeps his speed, no more
            if (nbv) {
                #pragma omp parallel for schedule(static)
                for (int i = 0; i < n; i++) if (hit[i]) { hit[i] = 0; F vn = dot(v[i] - hv[i], hn[i]); if (vn > 0) v[i] = v[i] - hn[i] * vn; } }
            // heavy cloth eats its own swing: what hangs from the trunk is slowed towards the trunk's speed (friction inside the wool)
            if (!trunk.empty()) { const F q1 = 1 - expf(-swing * dt); const bool look = step % 12 == 0 || tnear[0] < -1;
                #pragma omp parallel for schedule(static)
                for (int i = 0; i < n; i++) { if (w[i] == 0 || !(col[i] & 1)) continue; if (look || tnear[i] < 0) { F best = 1e9; for (int j : trunk) { V3 r = x[i] - B[j]; F d = dot(r, r); if (d < best) { best = d; tnear[i] = j; } } } int j = tnear[i]; V3 pv = (B[j] - Bp[j]) * (1 / dt); v[i] = v[i] + (pv - v[i]) * q1; } }
            // a lined jacket on a jumper does not swing freely: near him it takes on his speed
            if (cling > 0 && nbv) {
                #pragma omp parallel for schedule(static)
                for (int i = 0; i < n; i++) { int t = ctri[i]; if (t < 0 || w[i] == 0) continue; int a = bt[3 * t], b = bt[3 * t + 1], c = bt[3 * t + 2]; V3 q = cb[i]; V3 p = B[a] * q.x + B[b] * q.y + B[c] * q.z; V3 pv = (p - (Bp[a] * q.x + Bp[b] * q.y + Bp[c] * q.z)) * (1 / dt); F near = 1 - min(max((len(x[i] - p) - .015f) / .045f, 0.f), 1.f); v[i] = v[i] + (pv - v[i]) * (1 - expf(-cling * near * dt)); } }
            // heavy wool does not tremble: neighbours share their speed
            if (idamp > 0 && step % 2 == 0) { static vector<V3> v2; v2.resize(n);
                #pragma omp parallel for schedule(static)
                for (int i = 0; i < n; i++) { V3 a{0, 0, 0}; int c = ns[i + 1] - ns[i]; for (int q = ns[i]; q < ns[i + 1]; q++) a = a + v[ni[q]]; v2[i] = c ? v[i] + (a * (1.f / c) - v[i]) * idamp : v[i]; }
                v.swap(v2); }
            tC += omp_get_wtime() - t3;
        }
        int ff = f + 1; if (ff >= fr0 && (ff - fr0) % skip == 0) fwrite(x.data(), 12, n, fo);
        if ((f + warm) % 30 == 0) { double st = 0, mx = 0; int c = 0, mt = 0; for (int t = 0; t < nt; t += 3) { V3 e1 = x[tri[3 * t + 1]] - x[tri[3 * t]], e2 = x[tri[3 * t + 2]] - x[tri[3 * t]]; const F* D = &Dm[4 * t]; double a = len(e1 * D[0] + e2 * D[2]), b = len(e1 * D[1] + e2 * D[3]); st += a + b - 2; c += 2; if (max(a, b) > mx) { mx = max(a, b); mt = t; } } fprintf(stderr, "frame %d/%d  %.1fs  stretch mean %.2f%% most %.2f at triangle %d  layers %.1f near body %.1f near self %.1f solve %.1f  touches %ld\n", f, nf, omp_get_wtime() - T0, st / c * 100, mx, mt, tL, tB, tS, tC, self); self = 0; if (!(st == st)) return 3; }
    }
    // the creases it has kept, for the next job
    int tag = -7; fwrite(&tag, 4, 1, fo); fwrite(th0.data(), 4, ne, fo); fclose(fo); return 0;
}
