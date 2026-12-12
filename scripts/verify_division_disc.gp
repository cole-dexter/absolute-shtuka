\\ Run gp -fq scripts/verify_division_disc.gp
\\ Test the good-prime part using absolute field discriminants independently
\\ computed by PARI from the irreducible division polynomials.
default(parisize,128000000);

test(b,Q,p,k) = {
  my(E=ellinit([0,b]), Ep=ellinit([0,b],p),r=ellorder(Ep,Q));
  if(!ellisoncurve(E,Q) || E.disc%p==0 || r%p==0,error("input"));
  my(T=ellmul(E,Q,r));
  if(valuation(-T[1]/T[2],p)!=1+k,error("incorrect formal depth"));
  my(height=if(p%3==1,1,2), B=p^height);
  my(pred=p^2*(1-2*min(k,1)/B));
  my(v=ellxn(E,p),g=v[1]-Q[1]*v[2]);
  g=g/content(g);
  if(poldegree(g)!=p^2 || !polisirreducible(g),error("division field"));
  my(actual=abs(nfdisc(g)));
  if(valuation(actual,p)!=pred,error("different mismatch"));
  foreach(factor(actual)[,1],r0,
    if(r0!=p && E.disc%r0,error("unexpected ramified prime")));
  print("b=",b,", p=",p,", k=",k,", predicted ",pred,
        ", computed ",valuation(actual,p),", polynomial ",valuation(poldisc(g),p))
};

run() = {
  test(576,[-15/4,183/8],5,0);
  test(576,[-15/4,183/8],7,0);
  test(624,[1,25],5,1);
  test(2400,[1,49],7,1);
};
iferr(run(),err,print(err);quit(1));
quit(0);
