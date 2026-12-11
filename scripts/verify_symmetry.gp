\\ Run from the repository root with gp -fq scripts/verify_symmetry.gp.
\\ Test the small-degree cover, finite normalization, and the wild tower.

require(condition, description) = {
  if (!condition, error(description));
}

check_triple(a, c) = {
  my(b = c-a, abc = a*b*c, factors = factor(abc));
  my(radical = 1, capped = 1, m = 1, t = 1);
  for (i = 1, matsize(factors)[1],
    my(p = factors[i,1], h = factors[i,2]);
    radical *= p;
    capped *= p^min(h,3);
    m *= p^(h%3);
    t *= p^(h\3);
  );
  require(abc == m*t^3, "cube-free decomposition");
  require(denominator(radical^6/abc^2) == (abc/capped)^2, "clearing the inverse");
  my(point = [-4*m*t/c, 4*m*(1-2*a/c)]);
  require(ellisoncurve(ellinit([0,16*m^2]),point), "point on the twist");
  require(point[1]^3/m^2 == -64*a*b/c^2, "fixed curve coordinate");
  if (m == 1, return(1));
  my(field = nfinit(x^3-m), contact_norm = 1);
  for (i = 1, matsize(factors)[1],
    my(places = idealprimedec(field, factors[i,1]));
    for (j = 1, #places, contact_norm *= idealnorm(field,places[j]));
  );
  \\ Exponentiate three times the difference B_L - log R.
  my(cost = abs(field.disc)*contact_norm/radical^3);
  require(cost == 1 || cost == 3 || cost == 27, "cubic discriminant correction");
  return(cost);
}

check_multiples() = {
  my(curve = ellinit([0,576]), point = [-8,8]);
  require(ellorder(curve,point) == 0, "point of infinite order");
  require(ellmul(curve,point,3)[1] == -2516/441, "nonintegral third multiple");
  my(parameters = [1/3,4913/55566,82055855698/18292184877327]);
  for (i = 1, #parameters,
    my(multiple = ellmul(curve,point,2*i-1), parameter = (24-multiple[2])/48);
    require(parameter == parameters[i], "parameter in the visualizer");
    require(check_triple(numerator(parameter),denominator(parameter)) == 27, "twist six");
  );
  require(ellisoncurve(curve,[-15/4,183/8]), "point for the original triple");
}

check_wild_tower(p,n) = {
  my(d = p^n, field = nfinit(x^d-p), primes = idealprimedec(field,p));
  require(abs(field.disc) == d^d*p^(d-1), "absolute discriminant in radical tower");
  require(#primes == 1 && primes[1][3] == d, "total ramification");
  my(delta = idealval(field,field.diff,primes[1]));
  require(delta - (d-1) == idealval(field,d,primes[1]), "primitive rescaled map");
}

run_checks() = {
  my(count = 0, costs = []);
  for (c = 2, 36,
    for (a = 1, c-1,
      if (gcd(a,c) == 1,
        costs = setunion(costs,[check_triple(a,c)]);
        count++;
      );
    );
  );
  require(costs == [1,3,27], "all three correction factors occur");
  require(check_triple(3,128) == 27, "original triple");
  check_multiples();
  forprime (p = 2, 3, for (n = 1, 3, check_wild_tower(p,n)));
  print(count, " primitive triples through c=36, cubic costs ", costs,
        ", three multiples and six wild extensions verified.");
}

iferr(run_checks(), failure, print(failure); quit(1))
quit(0)
