#define PI (3.1415926535897932f)
#include "car.h"
#include "unreal_axes.h"
// a point on the car (her left front lamp) by way of the browser's sums, and by way of Unreal's place and turn: the same spot?
int main() { CarNumbers n; n.read(Json::load("js/handling.json")["car"]); town::Town t; Car c(n, &t); c.place(-60, -29, 1.2); c.startEngine(true); c.setSpeed(9); double worst = 0; for (int i = 0; i < 2400; i++) { c.step(1.0 / 120, { .6, 0, 0, i > 900 && i < 1000 ? 1.0 : 0, std::sin(i / 90.0) }); const V3 a = c.toWorld(.6, .7, 2.1), o = c.toWorld(0, 0, 0); const UeV A = toUe(a.x, a.y, a.z), O = toUe(o.x, o.y, o.z), L = toUe(.6, .7, 2.1), R = rotate(toUe(c.q[0], c.q[1], c.q[2], c.q[3]), L); worst = std::max(worst, std::fabs(O.X + R.X - A.X) + std::fabs(O.Y + R.Y - A.Y) + std::fabs(O.Z + R.Z - A.Z)); } printf("most apart %.1e cm; missing:%s\n", worst, Json::faults().c_str()); }
