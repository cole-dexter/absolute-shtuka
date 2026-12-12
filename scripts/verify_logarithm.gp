\\ Optional PARI/GP check. Run gp -fq scripts/verify_logarithm.gp
\\ The rational twist is m*u^3=t*(1-t), with E_m: Y^2=X^3+16*m^2.
\\ Its map to C_1 uses (X,Y) -> (X/c^2,Y/c^3) for c^3=m.
\\ Thus w^2 log_(dt/w^2) = -6*m*u^2 log_(dX/(2Y)) on E_m.

require(ok, msg) = if(!ok, error(msg));

\\ Compute the additive logarithm through a multiple in the formal group.
\\ The short search bound suffices for the examples below (including
\\ additive reduction at 5 and 11). No point counts are assumed.
neronlog(E, P, p) = {
  my(Q, parameter, ell);
  for(n=1,100,
    Q=ellmul(E,P,n);
    if(Q==[0], return(0));
    if(valuation(Q[1],p)<0,
      parameter=-Q[1]/Q[2];
      require(valuation(parameter,p)>0, "formal parameter");
      ell=ellpadiclog(E,p,12,Q);
      require(valuation(ell/parameter-1,p)>=1, "formal log sign or leading coefficient");
      return(ell/n);
    );
  );
  error("no multiple reached the formal group");
};

section(t,m,u,p) = {
  my(E=ellinit([0,16*m^2]),P=[-4*m*u,4*m*(1-2*t)]);
  require(m*u^3==t*(1-t) && ellisoncurve(E,P), "twist or section equation");
  return(-6*m*u^2*neronlog(E,P,p));
};

\\ Test the additive formula in the invariant frame by taking the
\\ sum, with three generally different values of the moving frame u^2.
additivity(m,u,t,p) = {
  my(E=ellinit([0,16*m^2]),P=[-4*m*u,4*m*(1-2*t)]);
  my(Q=elladd(E,ellmul(E,P,2),[0,4*m]), S=elladd(E,P,Q), V=[P,Q,S], logs);
  require(Q!=S && S!=P && Q!=P, "distinct sections");
  logs=vector(3,j,
    my(uj=-V[j][1]/(4*m),tj=(1-V[j][2]/(4*m))/2);
    section(tj,m,uj,p)/uj^2
  );
  require(valuation(logs[1],p)<6 && valuation(logs[2],p)<6, "nonzero logarithms");
  require(valuation(logs[1]+logs[2]-logs[3],p)>=9, "addition in the invariant frame");
};

check_seven(t,m,u,expected) = {
  my(U=section(t,m,u,7),beta=42 /* root divisible by 7 modulo 49 */);
  my(x=Mod(t,49),A=x^2-beta*x+beta,D=beta*x^2-beta*x+1);
  my(delta=Mod(lift(x*(A/D)^3-x)/7,7)/Mod(beta/7,7));
  require((beta^2+beta+7)%49==0 && valuation(U,7)==1, "first-jet precision");
  require(lift(delta)==5 && valuation(U/7-lift(delta),7)>=1, "CM jet and elliptic log");
  require(valuation(U/7-expected,7)>=5, "five digits from map iteration");
  print("t=",t,", U/7 mod 7^5 = ",lift(U/7)%7^5,", mod 49 = ",lift(U/7)%49,", CM discrepancy mod 7 = ",lift(delta));
};

check_contact(t,m,u,p) = {
  my(U=section(t,m,u,p),h,z,L);
  if(valuation(t,p)>0, z="t"; h=valuation(t,p); L=U/t,
    if(valuation(1-t,p)>0, z="1-t"; h=valuation(1-t,p); L=-U/(1-t),
      require(valuation(t,p)<0, "point has no contact");
      z="1/t"; h=-valuation(t,p); L=-U/t));
  require(valuation(L,p)==0 && valuation(L-3,p)>=1, "logarithmic pairing");
  print("p=",p,", z=",z,", t=",t,", depth=",h,", dlog(z)(U) mod p = ",lift(L)%p);
};

run_checks() = {
  check_seven(3/128,6,5/32,2392);
  check_seven(1/9,9,2/9,754);
  additivity(6,5/32,3/128,7);
  additivity(9,2/9,1/9,7);
  check_contact(125/128,6,5/32,5);
  check_contact(3/128,6,5/32,5);
  check_contact(128/125,6,-4/25,5);
  forprime(p=5,11,
    if(p==7,next);
    my(m=p*(1-p));
    check_contact(p,m,1,p);
    check_contact(1-p,m,1,p);
    check_contact(1/p,m,-1/p,p);
  );
  print("Invariant-frame additivity and all logarithmic readings verified.");
};
iferr(run_checks(), err, print(err); quit(1));
quit(0);
