\\ gp -fq scripts/verify_cross_rank.gp
\\ Recompute the first ten primitive ranks and all interactions, independently
\\ of the divisor hints in verify_rank_certificates.gp.

strip(u,v) = {
  my(d);
  while((d=gcd(u,v))>1,u/=d);
  return(u);
};

check_pair(E,n,p,q) = {
  my(N=ellcard(E,q),split=(q%3==1));
  if(N%(3*n) || n%p==0,error("rank order constraint"));
  if(!split,
    if(N!=q+1,error("inert trace"));
    if(ellcard(ellinit([0,576],ffgen(q^2)))!=(q+1)^2,error("inert residue degree"));
  );
  my(hit=if(split,(q-1)%p==0 && N%p^2==0,(q+1)%p==0));
  if(split && (q-1)%p==0 && ((N%p==0)!=hit),error("split CM criterion"));
  if(hit,print("rank ",n,": p=",p,", q=",q,", residue degree ",if(split,1,2)));
  return(if(hit,p^if(split,2,1),1));
};

verify() = {
  my(E=ellinit([0,576]),P=[-15/4,183/8],seen=6);
  my(expected=[1,11,1,1,29,1,13^2,47,1,1]);
  for(n=1,#expected,
    my(t=(1-ellmul(E,P,n)[2]/24)/2,a=numerator(t),c=denominator(t));
    my(L=abs([a,c-a,c]),pr=List(),M=1);
    for(j=1,3,
      my(r,R=strip(L[j],seen));
      if(!ispower(R,3,&r),error("bad cube"));
      M*=r;
      my(A=factor(r));
      for(i=1,matsize(A)[1],
        if(A[i,2]!=1 || !isprime(A[i,1]),error("prime or multiplicity"));
        listput(pr,A[i,1]);
      );
    );
    if(vecprod(Vec(pr))!=M || #Set(Vec(pr))!=#pr,error("prime product"));
    seen*=M;
    my(product=1);
    for(i=1,#pr,for(j=1,i-1,
      my(p=min(pr[i],pr[j]),q=max(pr[i],pr[j]));
      if((q-if(q%3==1,1,-1))%p==0,product*=check_pair(E,n,p,q));
    ));
    if(product!=expected[n],error("interaction product at ",n));
  );
  print("Checked every pair through rank ",#expected,".");
};

iferr(verify(),err,print(err);quit(1));
quit(0);
