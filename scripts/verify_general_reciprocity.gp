\\ gp -fq scripts/verify_general_reciprocity.gp
\\ The equation and points are those in GENERAL-RECIPROCITY.md.
default(parisize,64000000);
K=nfinit(x^2+x+1);
w=Mod(x,x^2+x+1); lambda=1-w;
E=ellinit([0,9]); T=[0,3]; P=[-15/16,183/64];
Hlist=[[3,6],[-2,-1],[6,-15]];
g=-3-2*w; h=-1-4*w;
v2=idealprimedec(K,2)[1];

check(b,msg)=if(!b,error(msg));
ca(u)=polcoef(lift(u),0);
cb(u)=polcoef(lift(u),1);
cm(C,A,u,z)={
  if(A==[0] || !cb(u),return(ellmul(C,A,ca(u))));
  return(elladd(C,ellmul(C,A,ca(u)),ellmul(C,[A[1]*z,A[2]],cb(u))));
};
isinB(A)=A==[0] || A[1]==0;
boundary(A)=(A[2]-3)/(A[2]+3);
product(a,R,e)={
  my(B=lambda^a*prod(i=1,#R,R[i]^e[i]),f=1);
  for(mask=0,2^#R-1,
    my(D=B/prod(i=1,#R,if(bittest(mask,i-1),R[i],1)));
    f*=boundary(cm(E,P,D,w))^((-1)^hammingweight(mask));
  );
  return(f);
};
ordrank(C)={
  my(r=ellorder(C,P));
  if(r%3==0 && isinB(ellmul(C,P,r/3)),r/=3);
  return(r);
};
alpha(V)={
  my(q=V[1],b,t,a,u);
  if(q%3==2,return(-q));
  t=q+1-ellcard(ellinit([0,9],q));
  check(issquare((4*q-t^2)/3,&b),"bad Frobenius trace");
  a=(t+b)/2;u=a+b*w;
  if(idealval(K,u,V)==0,u=conj(u));
  check(idealval(K,u,V)==1 && norm(u)==q,"Frobenius direction");
  return(u);
};
trial(a,R,e,doFactor)={
  my(A=lambda^a*prod(i=1,#R,R[i]^e[i]),F=product(a,R,e));
  my(W=7+sum(i=1,#R,if(R[i]==-2,3*(e[i]-1),idealval(K,R[i]^3-1,v2))));
  check(idealval(K,F-1,v2)==W,"wrong 2-adic digit");
  if(!doFactor,print("  N(I)=",norm(A)," v2(F-1)=",W," (digit only)");return(F));
  my(L=idealfactor(K,F),f=1,pr=List());
  for(i=1,matsize(L)[1],
    my(V=L[i,1],q=V[1],u=alpha(V),z,C,r,Z,sgn,m);
    check(q>=5 && isprime(q),"bad prime in signed product");
    r=ordrank(ellinit([0,9],q));
    if(q%3==1,z=-Mod(ca(u),q)/cb(u); C=ellinit([0,9],q),
      z=ffgen(Mod(1,q)*(x^2+x+1),'z); C=ellinit([0,9],z));
    Z=cm(C,P,A,z);
    check(Z!=[0] && Z[1]==0,"missing finite label");
    sgn=if(Z[2]==3,1,-1);
    check(Z[2]==3*sgn,"wrong label");
    my(old=idealval(K,A,V),B=A);
    for(j=1,#R,if(idealval(K,R[j],V),B/=R[j]^e[j]));
    check(isinB(cm(C,P,B,z)),"old place test");
    if(a,check(!isinB(cm(C,P,B/lambda,z)),"imprimitive above 3"));
    for(j=1,#R,if(!idealval(K,R[j],V),check(!isinB(cm(C,P,B/R[j],z)),"imprimitive factor")));
    m=if(old,1,-valuation(ellmul(E,P,3*r)[1],q)/2);
    check(m>=1 && L[i,2]==3*sgn*m,"wrong depth");
    f*=u^(3*sgn*m);listput(pr,q);
  );
  check(f==F,"signed product mismatch");
  print("  N(I)=",norm(A)," v2(F-1)=",W," primes=",Vec(pr));
  return(F);
};
seed(j)={
  my(q=[73,14109103,968311][j],z=[-9,-2086090,429506][j],H=Hlist[j]);
  check(isprime(q) && (z^2+z+1)%q==0,"bad seed");
  my(V=idealprimedec(K,q));
  for(i=1,2,
    my(ord=if(idealval(K,w-z,V[i])>0,1,0));
    for(b=1,3,
      my(Z=cm(E,H,g^b,w));
      check(idealval(K,Z[2],V[i])==ord,"wrong valuation at seed");
    );
  );
  print("  H=",H," seed=",q," verified at powers 1,2,3");
};
\\ Check the actual residue ratios. Use a small exponent 144 to
\\ supply finite examples of orders prime to 6.
residue(j,t)={
  my(H=Hlist[j]);
  forprime(r=11,20000,
    my(q=6*r-1);
    if(!isprime(q),next);
    my(c=Mod(1,r)*g^144,m=r^2-1);
    forprime(l=2,3,while(m%l==0 && c^(m/l)==1,m/=l));
    if(gcd(m,6)!=1,next);
    my(z=ffgen(Mod(1,q)*(x^2+x+1),'z),C=ellinit([0,9],z));
    my(U=cm(C,H,g^144,z)[2]/H[2]);
    if(U^((q^2-1)/t)==1,next);
    my(Y=cm(C,H,g*h,z)[2]*H[2]/(cm(C,H,g,z)[2]*cm(C,H,h,z)[2]));
    if(Y^((q^2-1)/t)==1,next);
    my(F=cm(E,H,g*h,w)[2]*H[2]/(cm(E,H,g,w)[2]*cm(E,H,h,w)[2]));
    check(Y==ca(F)+z*cb(F),"residue mismatch");
    check(c^m==1 && gcd(m,6)==1,"order test");
    print("  H=",H," t=",t," inert q=",q," r=",r," order divides ",m);
    return(q);
  );
  error("no residue test found");
};
main()={
  check(norm(g)==7 && norm(h)==13 && g==w*(1+3*w),"orientations");
  print("Signed products");
  trial(0,[-2],[1],1);trial(0,[-2],[3],1);
  trial(1,[],[],1);trial(2,[],[],1);trial(3,[],[],1);
  trial(0,[g],[1],1);trial(0,[h],[1],1);
  trial(1,[g],[1],1);trial(0,[-2,g],[1,1],1);
  trial(0,[-5],[1],1);trial(0,[g,h],[1,1],0);
  my(F=trial(0,[g,conj(h)],[1,1],0),V=idealprimedec(K,13));
  for(i=1,2,
    my(old=idealval(K,conj(h),V[i]));
    check(idealval(K,F,V[i])==-3*old,"old rank correction");
  );
  my(C=ellinit([0,9],13));
  check(ordrank(C)==7 && isinB(cm(C,P,g,Mod(-4,13))),"old rank at 13");
  check(!isinB(cm(C,P,g,Mod(3,13))),"opposite orientation at 13");
  print("  at 13: rank 7, correction -3 in one orientation only");
  print("Nonconstant tests");
  for(j=1,3,seed(j));
  print("All six non-power tests at rank 91");
  for(j=1,3,for(t=2,3,residue(j,t)));
  my(X=ellmul(E,P,273)[1]);
  for(j=1,3,
    my(p=[9847003,3181,2744692394029][j],A=ellinit([0,9],p));
    check(isprime(p) && p%3==1 && ordrank(A)==91,"actual new split prime");
    check(ellmul(A,P,91)==ellmul(A,T,[0,1,-1][j]),"actual rank label");
    check(valuation(X,p)==-2,"actual rank depth");
  );
  print("General reciprocity checks passed.");
};
iferr(main(),err,print(err);quit(1));
quit(0);
