\\ Run gp -fq scripts/verify_non_cm.gp
\\ E_A: y^2+y=x^3+A*x, P=(0,0). Main curve A=-1 has discriminant 37.
\\ On completing the square, Y=y+1/2 and psi_2(P)=1. Thus ordinary
\\ division polynomials evaluated at P obey the following integral recursion.

division(n) = {
  my(v,m=n\2);
  if(mapisdefined(cache,n,&v),return(v));
  if(n%2,
    v=division(m+2)*division(m)^3-division(m-1)*division(m+1)^3,
    v=division(m)*(division(m+2)*division(m-1)^2-division(m-2)*division(m+1)^2)
  );
  mapput(cache,n,v);
  return(v);
};

division_value(A,n,p,d) = {
  local(cache=Map());
  my(one=Mod(1,p^d));
  mapput(cache,0,0);
  mapput(cache,1,one);
  mapput(cache,2,one);
  mapput(cache,3,-A^2*one);
  mapput(cache,4,(-1-2*A^3)*one);
  return(division(n));
};

\\ [n]P reduces to O for n=2r, with r=ord([2]P mod p).
\\ Both adjacent psi values are then units. The identity
\\ x(nP)=-psi_(n-1)*psi_(n+1)/psi_n^2 gives v_p(z(nP))=v_p(psi_n).
\\ Here z=-x/y. The formal log has the same valuation for p>=5.
excess(A,r,p) = {
  my(d=2,value=division_value(A,2*r,p,d));
  if(lift(value)%p!=0,error("bad reduction order"));
  while(value==0,
    d++;
    if(d>16,error("increase division precision"));
    value=division_value(A,2*r,p,d)
  );
  return(d-2);
};

\\ Independently verify selected rows with a p-adic logarithm and exact
\\ rational multiplication. At a finite branch x^3+A*x+1/4=(y+1/2)^2.
check_row(A,p,N,m,r,k,unit) = {
  my(E=ellinit([0,0,1,A,0]),P=[0,0],Ep=ellinit([0,0,1,A,0],p));
  if(ellcard(Ep)!=N || ellorder(Ep,P,N)!=m || m/gcd(m,2)!=r,error("order"));
  if(excess(A,r,p)!=k,error("wrong division depth"));
  my(Q=ellmul(E,P,2*r),t=-Q[1]/Q[2],L=ellpadiclog(E,p,12,Q)/(2*r));
  my(v=1+k-valuation(2*r,p));
  if(valuation(t,p)!=1+k || valuation(L,p)!=v || padicprec(L,p)<=v,error("log depth"));
  if(lift(L/p^v)%p!=unit || valuation(L*(2*r)/t-1,p)<1,error("log leading term"));
  my(B=lift(ellmul(Ep,P,r)),X=ellmul(E,P,r)[1]);
  my(h=if(B==[0],-valuation(X,p),valuation(X^3+A*X+1/4,p)));
  if(h!=2*(1+k),error("branch depth"));
  print("A=",A,", p=",p,", N=",N,", ord(P)=",m,", r=",r,", [r]P mod p=",B,
        ", k=",k,", v(log P)=",v,", leading unit=",unit,", branch depth=",h);
};

scan(limit) = {
  my(count=0,hits=List(),anomalies=List(),divisible=List());
  forprime(p=5,limit,
    if(p==37,next);
    my(E=ellinit([0,0,1,-1,0],p),N=ellcard(E),m=ellorder(E,[0,0],N),r=m/gcd(m,2));
    my(k=excess(-1,r,p),local_depth=k);
    if(N%p==0,
      \\ For this mark, reduction already prevents a p-division.
      if(N!=p || r!=p,error("unexpected anomalous reduction"));
      listput(anomalies,p);
      local_depth=0,
      \\ For p not dividing N, the reduction group is p-divisible and
      \\ multiplication by N transports the division test to the formal group.
      if(r%p==0,error("unexpected p-part of the reduction order"))
    );
    if(k>0,listput(hits,[p,k]));
    if(local_depth>0,listput(divisible,[p,local_depth]));
    count++;
  );
  print(count," good primes from 5 through ",limit,". Positive excess [p,k] = ",Vec(hits));
  print("Positive local division depths = ",Vec(divisible));
  print("Anomalous primes = ",Vec(anomalies));
  if(limit==100000 && (count!=9589 || #anomalies!=14 ||
      Vec(hits)!=[[179,1],[593,1]] || Vec(divisible)!=Vec(hits)),error("unexpected scan"));
};

\\ f(A)=psi_53(P) is polynomial in A. The first difference modulo 53^2
\\ certifies the derivative modulo 53. Hensel then works at every depth.
check_lifts() = {
  my(p=53,A=-1,base=lift(division_value(-1,p,p,2))/p);
  my(slope=lift(division_value(-1+p,p,p,2))/p-base);
  if(base!=13 || slope!=37,error("first difference"));
  print("psi_53(P) / 53 at A=-1+53*u is 13+37*u mod 53.");
  for(j=1,12,
    my(b=lift(division_value(A,p,p,j+1))/p^j);
    if(denominator(b)!=1,error("lost root in Hensel recursion"));
    A+=p^j*lift(Mod(-b/slope,p));
    if(A%p!=p-1 || division_value(A,p,p,j+1)!=0,error("Hensel lift"));
    \\ These twelve least positive representatives also have the next
    \\ digit nonzero. The general argument can choose another representative.
    if(excess(A,p,p)!=j,error("unexpected next digit"));
    if(j<=3,print("A=",A,", r=53, excess=",j,", local division depth=0"))
  );
};

\\ Fixed curve, varying rational marks. The first log unit of T can be
\\ checked without a p-adic library, via its exact formal parameter.
check_fixed_curve() = {
  my(p=53,A=1271,E=ellinit([0,0,1,A,0]),U=[0,0],V=[2,50]);
  my(Ep=ellinit([0,0,1,A,0],p),T=ellsub(E,V,ellmul(E,U,4)));
  if(!ellisoncurve(E,V) || lift(ellmul(Ep,U,4))!=V,error("reduction of V"));
  my(R=ellmul(E,U,p),zT=-T[1]/T[2],zR=-R[1]/R[2]);
  if(valuation(zT,p)!=1 || lift(Mod(zT/p,p))!=49,error("formal unit of T"));
  if(valuation(zR,p)!=2 || lift(Mod(zR/p^2,p))!=35,error("formal unit of [53]U"));
  my(L=ellpadiclog(E,p,20,T),M=ellpadiclog(E,p,20,R)/p,xi=-M/L);
  if(padicprec(xi,p)<8,error("insufficient precision"));
  my(indices=[0,22,711,56891,4820955,91616246]);
  for(j=1,#indices,
    my(n=indices[j]);
    if(valuation(n-xi,p)!=j-1 || valuation(M+n*L,p)!=j,error("varying mark depth"))
  );
  print("Fixed A=1271, marks U+n(V-4U) for n=",indices," have k=1,...,6 respectively.");
};

checks() = {
  check_row(-1,5,8,8,4,0,3);
  check_row(-1,7,9,9,9,0,4);
  check_row(-1,13,16,16,8,0,8);
  check_row(-1,179,162,81,81,1,20);
  check_row(-1,593,599,599,599,1,5);

  \\ At 53, neither mark can be divided by 53, even though k changes.
  check_row(-1,53,53,53,53,0,27);
  check_row(1271,53,53,53,53,1,35);
  my(lifts=select(j->excess(-1+53*j,53,53)>0,vector(53,i,i-1)));
  if(lifts!=[24] || -1+53*lifts[1]!=1271,error("anomalous lift"));

  \\ Conversely P'=[53]P on A=-1 is 53-divisible but its r'=1, k'=0.
  \\ No second division exists. For all Q, [53]Q is formal, so log Q
  \\ is 53-integral, whereas v(log P')=1.
  my(E=ellinit([0,0,1,-1,0]),Q=ellmul(E,[0,0],53));
  if(valuation(Q[1],53)!=-2 || valuation(ellpadiclog(E,53,12,Q),53)!=1,
     error("changed mark failed"));
  print("At 53, exactly one lift A=-1+53*j has k>0 for 0<=j<53, namely j=24.");
  print("A=-1, P'=[53]P has r'=1, k'=0, local division depth 1.");
  check_lifts();
  check_fixed_curve();
  scan(100000);
};
iferr(checks(),err,print(err);quit(1));
quit(0);
