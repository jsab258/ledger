#include "car.hpp"
int main(){ CarNumbers n; n.read(Json::load("js/handling.json")["car"]); town::Town t; Car c(n,&t); printf("%zu %g\n", sizeof c, (double)c.y);}
