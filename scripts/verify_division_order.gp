\\ Reconstruct F from its invariant differential, then factor the inverse
\\ polynomial and compute CRT matrices. Run gp -fq scripts/verify_division_order.gp
default(parisize,256000000);
check(ok,msg)=if(!ok,error(msg));

quotient(p)={
  my(B=if(p%3==1,p,p^2),h=(B-1)/3,pi0=-p+O(p^42));
  if(B==p,
    my(a=ellap(ellinit([0,9],p)),roots=polrootspadic(x^2-a*x+p,p,42));
    pi0=if(valuation(roots[1],p)==1,roots[1],roots[2])
  );
  my(U=sum(i=0,2*h,binomial(-2/3,i)*(-x)^i/(3*i+1))+O(x^(2*h+1)));
  my(g=x*U^3,H=subst(serreverse(g),x,pi0^3*g));
  my(W=pi0*(H/(pi0^3*x))^(1/3));
  my(A=matrix(h,h,i,j,polcoef(W,h+i-j)),b=vector(h,i,-polcoef(W,h+i))~);
  my(c=matsolve(A,b),D=1+sum(i=1,h,c[i]*x^i));
  my(F=x*Polrev(vector(h+1,i,polcoef(W*D,i-1)))^3/D^3);
  check(padicprec(numerator(F),p)>=12 && padicprec(denominator(F),p)>=12,"map precision");
  my(m=p^12,f=lift(Mod(lift(numerator(F)),m)),d=lift(Mod(lift(denominator(F)),m)));
  check(poldegree(f)==B && poldegree(d)==B-1,"map degree");
  check((f-x^B)%p==0 && (d-1)%p==0,"reduction");
  check((subst(f,x,1-x)*d-subst(d,x,1-x)*(d-f))%m==0,"permutation");
  return([f,d]);
};


fiber(p,F,j,m,actual)={
  my(B=poldegree(F[1]),r=B^j,s=min(j,m-1),modulus=p^12);
  my(t=Mod(if(actual,3/128,1/2+p^m),modulus),center=t);
  for(a=1,12,center=subst(F[1],x,center)/subst(F[2],x,center));
  check(valuation(lift(center-t),p)==m,"depth at fixed center");
  my(u=x+center,v=1);
  for(a=1,j,
    my(g=sum(i=0,B,polcoef(F[1],i)*u^i*v^(B-i)));
    v=sum(i=0,B-1,polcoef(F[2],i)*u^i*v^(B-i));
    u=g
  );
  my(G=lift((u-t*v)/polcoef(u,r)));
  check(poldegree(G)==r && (G-x^r)%p==0,"shifted fiber");
  my(fac=factorpadic(G,p,7)[,1],crt=matrix(r,r),offset=0,tr=r);
  check(#fac==s+1,"number of factors");
  check((prod(i=1,#fac,lift(fac[i]))-G)%p^6==0,"factor product");
  for(a=1,#fac,
    my(h=lift(fac[a]),e=poldegree(h),b=Mod(1,h));
    check(e==1 || valuation(polcoef(h,0),p)==1,"Eisenstein");
    check(polcoef(h,e)==1 && (h-x^e)%p==0,"distinguished");
    for(i=1,r,
      my(y=lift(b));
      for(l=1,e,crt[offset+l,i]=lift(Mod(polcoef(y,l-1),p^5)));
      if(i<=e,tr=gcd(tr,trace(b)));
      b=Mod(lift(Mod(lift(b*x),p^5)),h)
    );
    offset+=e
  );
  check(offset==r && valuation(tr,p)==j-s,"trace ideal");
  my(sn=matsnf(mathnfmodid(crt,p^5)));
  for(a=1,s+1,
    check(sum(i=1,r,valuation(sn[i],p)>=a)==if(a<=s,B^(j-a),0),"Smith count")
  );
  print(if(actual,"mark","model")," p=",p,", j=",j,", m=",m,", degrees ",
        vector(#fac,i,poldegree(fac[i])),", trace v=",valuation(tr,p),", max Smith v=",s);
};

run()={
  my(F=quotient(7));
  fiber(7,F,2,1,1);
  for(m=1,4,fiber(7,F,2,m,0));
  F=quotient(5);
  for(m=1,2,fiber(5,F,1,m,0));
  fiber(163,quotient(163),1,1,1);
  fiber(181,quotient(181),1,2,1);
  print("All inverse fiber checks passed.");
};
iferr(run(),err,print(err);quit(1))
