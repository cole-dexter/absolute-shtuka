\\ gp -fq scripts/verify_reciprocity.gp
\\ H=(3,6), P=2H on y^2=x^3+9. Arithmetic Frobenius has zero
\\ differential at the chosen place. The three labels are indexed by d.
default(parisize,64000000);
w=Mod(x,x^2+x+1);
K=nfinit(x^2+x+1);
E=ellinit([0,9]);
H=[3,6];
T=[0,3];
units=[1,-1,w,-w,w^2,-w^2];

check(cond,msg)=if(!cond,error(msg));
ca(u)=polcoef(lift(u),0);
cb(u)=polcoef(lift(u),1);
enorm(u)=ca(u)^2-ca(u)*cb(u)+cb(u)^2;
cm(E,R,u,z)={
  if(R==[0] || cb(u)==0,return(ellmul(E,R,ca(u))));
  return(elladd(E,ellmul(E,R,ca(u)),ellmul(E,[z*R[1],R[2]],cb(u))));
};
frobenius(q)={
  if(q%3==2,return(-q));
  my(t=q+1-ellcard(ellinit([0,9],q)),b);
  check(issquare((4*q-t^2)/3,&b),"CM trace");
  my(a=(t+b)/2,alpha=a+b*w);
  check(enorm(alpha)==q && a%1==0,"CM generator");
  return(alpha);
};
place(p,alpha)={
  my(V=idealprimedec(K,p));
  for(i=1,#V,if(idealval(K,alpha,V[i])==1,return(V[i])));
  error("no matching prime");
};
splitroot(q,alpha)={
  my(z=-Mod(ca(alpha),q)/cb(alpha));
  check(z^2+z+1==0 && ca(alpha)+cb(alpha)*z==0,"orientation");
  return(z);
};

\\ For u=(a+b*w)/d the ideal (d,d*u) is spanned by the columns
\\ of the displayed matrix. Certify a generator by equality of norms.
denideal(u)={
  my(d=denominator(lift(u),1),a=ca(d*u),b=cb(d*u));
  my(I=mathnf([d,0,a,-b;0,d,b,a-b]),G=mattranspose(I)*[2,-1;-1,2]*I);
  my(m=I*qflllgram(G),g=m[1,1]+w*m[2,1]);
  check(enorm(g)==abs(matdet(I)),"ideal generator");
  return(d/g);
};

\\ The primitive quotient of x-denominator ideals is a square. Its
\\ unique generator congruent to 1 at pi is beta^2. Recover beta by
\\ solving (a+b*w)^2 exactly, with the sign again fixed by pi.
recover(g,v)={
  check(denominator(lift(g),1)==1,"nonintegral denominator ratio");
  my(matches=select(u->idealval(K,g*u-1,v)>=1,units));
  check(#matches==1,"unit normalization");
  my(r=g*matches[1],c,b,a);
  check(issquare(enorm(r),&c),"square norm");
  check(issquare((2*c-2*ca(r)+cb(r))/3,&b),"second coefficient");
  if(b,a=(cb(r)+b^2)/(2*b),check(issquare(ca(r),&a),"first coefficient"));
  my(z=a+b*w);
  if(idealval(K,z-1,v)<1,z=-z);
  check(idealval(K,z-1,v)>=1 && z^2==r,"square root sign");
  return(z);
};

\\ Separate check by actually factoring the small examples. The candidate
\\ list comes from x(pi^s P_d). Recheck the reductions, Frobenius at q,
\\ and depth independently by rational multiplication by p^s.
byprimes(p,s,pi,U,V,top)={
  my(f=factor(denominator(lift(top[1]),1)),bH=1,bP=1,n=p^s);
  my(xn=ellmul(E,V,n)[1],found=List());
  for(i=1,matsize(f)[1],
    my(q=f[i,1]);
    if(q<5 || q==p || valuation(V[1],q)<0,next);
    check(isprime(q),"prime factor");
    my(C=ellinit([0,9],q));
    if(ellmul(C,V,n/p)==[0],next);
    check(ellmul(C,V,n)==[0],"reduction order");
    my(m=-valuation(xn,q)/2,al=frobenius(q),count=0);
    check(m>=1 && denominator(m)==1,"depth");
    for(j=1,if(q%3==1,2,1),
      my(alpha=if(j==1,al,conj(al)),z);
      if(q%3==1,z=splitroot(q,alpha),check(cb(pi)==0,"inert q for split pi"));
      if(cm(C,V,pi^s,z)!=[0],next);
      check(cm(C,V,alpha,z)==V*Mod(1,q),"Frobenius on P_d");
      bP*=alpha^m; count++;
      if(cm(C,U,pi^s,z)==[0],bH*=alpha^m);
    );
    check(count>0,"no prime above candidate");
    listput(found,q);
  );
  print("  actual q = ",Vec(found));
  return([bH,bP]);
};

trial(p,s,d,do_factor)={
  my(pi=frobenius(p),v=place(p,pi),U=elladd(E,H,ellmul(E,T,d)),V=ellmul(E,U,2));
  my(A=cm(E,U,pi^(s-1),w),B=cm(E,U,pi^s,w),A2=ellmul(E,A,2),B2=ellmul(E,B,2));
  my(X=denideal(B[1])/denideal(A[1]),Y=denideal(B2[1])/denideal(A2[1]));
  my(exc=(p==5 && d==-1),ratio=B[2]/A[2]);
  if(exc,Y/=pi^2;ratio/=pi);
  my(betaH=recover(X,v),betaP=recover(Y,v),u=betaP/betaH^4);
  check(u==ratio,"ordinate quotient");
  my(Ep=ellinit([0,9],p),m=ellorder(Ep,H));
  my(W=ellmul(E,H,m),k=-valuation(W[1],p)/2-1);
  check(k==if(p==181,1,0),"base depth");
  check(idealval(K,u-1,v)==if(exc,2*s,s+k),"difference valuation");
  my(digit);
  if(!exc,
    my(L=-W[1]/W[2]/m,c=3*U[1]^2/U[2]);
    check(idealval(K,u-1+c*pi^(s-1)*L,v)>=s+k+1,"shared leading digit");
    my(r=if(p%3==1,2*ca(pi)-cb(pi),-1));
    digit=lift(Mod(-L/p^(1+k)*r^(1+k),p));
    check(idealval(K,(u-1)/(c*pi^(s+k))-digit,v)>=1,"printed digit");
    if(p==181,check(digit==71,"digit at 181")),
    digit="exception"
  );
  if(p%3==1,
    my(z=splitroot(p,pi));
    check(cm(Ep,U,pi,z)==U*Mod(1,p),"Frobenius choice");
  );
  forprime(q=2,3,
    my(placeq=idealprimedec(K,q)[1]);
    for(j=1,2,
      my(R=if(j==1,A,B));
      check(idealval(K,R[2],placeq)==idealval(K,U[2],placeq),"bad y");
      check(idealval(K,R[1],placeq)>=0,"bad x");
      check(idealval(K,if(j==1,A2,B2)[1],placeq)==idealval(K,V[1],placeq),"bad 2R");
    );
  );
  print("p=",p," s=",s," d=",d," k=",k," v_pi(betaP/betaH^4-1)=",idealval(K,u-1,v),", shared digit=",digit);
  if(do_factor,
    check(byprimes(p,s,pi,U,V,B2)==[betaH,betaP],"Frobenius products");
    if(s==1 && p<=7,print("  betaH = ",lift(betaH),", betaP = ",lift(betaP)));
  );
};
run_checks()={
  check(ellmul(E,H,2)==[-15/16,183/64],"initial point");
  check(cm(E,H,1-w,w)[1]==-7/(3*w),"bad 3 translate");
  for(j=1,9,
    my(p=[5,7,13,7,11,5,7,181,181][j],s=[1,1,1,2,1,2,3,1,2][j]);
    for(d=-1,1,trial(p,s,d,j<=3));
  );
};
iferr(run_checks(),err,print(err);quit(1));
quit(0);
