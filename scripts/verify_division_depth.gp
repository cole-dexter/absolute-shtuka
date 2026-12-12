\\ Optional PARI/GP check: gp -fq scripts/verify_division_depth.gp
\\ E: y^2=x^3+576; P=(-15/4,183/8). All primes >=5 are good.

\\ Evaluate normalized division polynomials at P by binary recursion.
\\ For odd n, f_n=psi_n. For even n, f_n=psi_n/(2y) as a polynomial.
\\ These integral recurrences also work when p divides 2y.
normalized_division(n) = {
  my(v,m=n\2);
  if(mapisdefined(division_cache,n,&v),return(v));
  if(n%2,
    v=if(m%2,1,fourth_power)*normalized_division(m+2)*normalized_division(m)^3
      -if(m%2,fourth_power,1)*normalized_division(m-1)*normalized_division(m+1)^3,
    v=normalized_division(m)*(normalized_division(m+2)*normalized_division(m-1)^2
      -normalized_division(m-2)*normalized_division(m+1)^2)
  );
  mapput(division_cache,n,v);
  return(v);
};

division_value(n,p,depth) = {
  local(division_cache=Map(),fourth_power);
  my(x=Mod(-15/4,p^depth), y=Mod(183/8,p^depth), b=576);
  fourth_power=(2*y)^4;
  mapput(division_cache,0,0); mapput(division_cache,1,1); mapput(division_cache,2,1);
  mapput(division_cache,3,3*x^4+12*b*x);
  mapput(division_cache,4,2*(x^6+20*b*x^3-8*b^2));
  return(normalized_division(n)*if(n%2,1,2*y));
};

report_hit(p,n) = {
  my(E=ellinit([0,576],p),P=[Mod(-15/4,p),Mod(183/8,p)],k=ellorder(E,P),r=k);
  if(k%3==0,
    my(Q=ellmul(E,P,k/3));
    if(Q[1]==0,r=k/3);
  );
  my(Ep=ellinit([0,576],O(p^30)),Pp=[-15/4+O(p^30),183/8+O(p^30)]);
  my(T=ellmul(Ep,Pp,n),L=ellpadiclog(Ep,p,12,T)/n,d=valuation(L,p));
  if(d<2 || padicprec(L,p)<=d,error("logarithm lacks verified digits"));
  if(division_value(n,p,d)!=0 || division_value(n,p,d+1)==0,error("division depth and log disagree"));
  my(mark=lift(ellmul(E,P,r)));
  print("p=",p,", #E=",n,", ord(P)=",k,", quotient order=",r,", [r]P=",mark);
  print("v_p(log P)=",d,", log(P)/p^",d," mod p = ",lift(L/p^d)%p);
  if(p==181,
    my(Erat=ellinit([0,576]),Prat=[-15/4,183/8]);
    for(j=1,3,
      my(S=ellmul(Erat,Prat,j*r),t=(1-S[2]/24)/2,z=[1-t,t,1/t][j]);
      if(valuation(z,p)!=3*d,error("exact boundary depth"));
      print("[",j*r,"]P: depth ",valuation(z,p)," at ",["1","0","infinity"][j]);
    );
  );
};

run_search(limit) = {
  my(count=0,hits=List());
  forprime(p=5,limit,
    my(n=ellcard(ellinit([0,576],p)),value=division_value(n,p,2));
    if(n%p==0,error("anomalous prime: divisibility by p must be accounted for"));
    if(lift(value)%p!=0,error("reduction order check failed"));
    \\ Since nP reduces to O and P does not, psi_(n-1),psi_(n+1) are
    \\ units. The multiplication formula then gives v_p(-X/Y)(nP)=v_p(psi_n).
    if(value==0,listput(hits,p);report_hit(p,n));
    count++;
  );
  print(count," good primes from 5 through ",limit,"; hits = ",Vec(hits));
};
iferr(run_search(1000000),err,print(err);quit(1));
quit(0);
