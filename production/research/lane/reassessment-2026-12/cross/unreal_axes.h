// From the browser's axes to Unreal's, as our own module already does it (CrimeProbe.cpp ToUE): X = x * 100, Y = z * 100, Z = y * 100, centimetres. Swapping two axes turns a right-handed world into a left-handed one, so a turn changes its sign as well.
#pragma once
#include "base.h"
struct UeV { double X, Y, Z; }; struct UeQ { double X, Y, Z, W; };
inline UeV toUe(double x, double y, double z) { return { x * 100, z * 100, y * 100 }; }
inline UeQ toUe(double x, double y, double z, double w) { return { -x, -z, -y, w }; }
inline UeV rotate(const UeQ& q, const UeV& v) { const double tx = 2 * (q.Y * v.Z - q.Z * v.Y), ty = 2 * (q.Z * v.X - q.X * v.Z), tz = 2 * (q.X * v.Y - q.Y * v.X); return { v.X + q.W * tx + q.Y * tz - q.Z * ty, v.Y + q.W * ty + q.Z * tx - q.X * tz, v.Z + q.W * tz + q.X * ty - q.Y * tx }; }
