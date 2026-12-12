\\ Run gp -fq scripts/verify_ramified_descent.gp.
\\ The degree-2401 division polynomial at 7 needs more than the default stack.
default(parisize, 32000000);

require(ok, msg) = if(!ok, error(msg));

\\ x([n]Y)=x(P) gives one coordinate per division point since P != -P.
\\ Make the polynomial in w=1/x(Y) monic. Positive slopes select the
\\ formal points. At level one we also check the local factor discriminant.
division_check(E,P,p,h,i) = {
  my(n=p^i, e=n^h, v=ellxn(E,n), g=polrecip(v[1]-P[1]*v[2]));
  require(poldegree(g)==n^2, "division degree");
  g/=pollead(g);
  require(valuation(g,p)==0, "monic integral polynomial");
  my(slopes=newtonpoly(g,p), pos=select(t->t>0,slopes));
  require(#slopes==n^2 && vecmin(slopes)>=0 && #pos==e && Set(pos)==[2/e],
          "formal division slopes");
  print("p=",p,", level ",i,", positive valuation ",2/e," with multiplicity ",e);
  if(i==1,
    my(F=g);
    if(e<n^2,
      \\ The positive part modulo p is w^e, coprime to the other factor.
      \\ Lift this factorization exactly modulo p^(2*e+1) before computing
      \\ the discriminant. This precision detects valuation 2*e-1.
      my(m=2*e+1,u=lift(Mod(1,p^m)*g),a='x^e,c=lift(Mod(1,p)*u)\a);
      require(c%('x)!=0, "nonformal factor is a unit at zero");
      my(L=polhensellift(u,[a,c],p,m));
      F=L[1];
      require(poldegree(F)==e && valuation(F-a,p)>0 &&
              valuation(F*L[2]-u,p)>=m, "Hensel factor");
    );
    my(d=valuation(poldisc(F),p));
    require(d==2*e-1, "first formal factor discriminant");
    print("p=",p,", first monic w-factor discriminant valuation ",d);
  );
};

run_checks() = {
  my(E=ellinit([0,576]),U=[-15/4,183/8],P=ellmul(E,U,3));
  require(ellisoncurve(E,U) && P!=[0], "marked point");
  forprime(p=5,7,
    my(Ep=ellinit([0,576],p), h=if(p==5,2,1));
    require(ellorder(Ep,U)==3 && ellcard(Ep)==if(p==5,6,9), "reduction");
    require(valuation(P[1],p)==-2 && valuation(-P[1]/P[2],p)==1 &&
            valuation(ellpadiclog(E,p,10,P),p)==1, "depth one");
    for(i=1,2,division_check(E,P,p,h,i));
  );
  \\ The full logarithm lattice can already contain a unit at the base.
  my(C=ellinit([0,0,1,-1,0]),V=[0,0],q=53,Cq=ellinit([0,0,1,-1,0],q));
  require(ellcard(Cq)==q && ellorder(Cq,V)==q, "anomalous reduction");
  my(R=ellmul(C,V,q),z=-R[1]/R[2],x0=ellpadiclog(C,q,10,R)/q);
  require(valuation(R[1],q)==-2 && valuation(z/q-27,q)>=1 &&
          padicprec(x0,q)>0 && valuation(x0-27,q)>=1, "anomalous log unit");
  print("p=53, log of the nonformal point is 27 mod 53.");
};
iferr(run_checks(), err, print(err); quit(1));
quit(0);
