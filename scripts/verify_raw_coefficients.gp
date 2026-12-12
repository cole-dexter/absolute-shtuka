\\ Two raw coefficients versus the elliptic logarithm, RAW-COEFFICIENTS.md.
\\ Run gp -fq scripts/verify_raw_coefficients.gp
default(parisize,128000000);
check(ok,msg)=if(!ok,error(msg));
good(u,p,d)=padicprec(u,p)>=d && valuation(u,p)>=d;

\\ Approximate U(h) from the rational sum without a Frobenius input.
raw(h,p)={
  my(w=1+O(p^32),a=w,b=w,s=O(p^32));
  for(k=1,h,
    w*=(h-k+1)/(h+k);
    a*=2; b/=2;
    if(k%2,s+=w*(a-b)/k)
  );
  return(s);
};
J(h,t)={
  my(w=t/t,s=log(t),a=1,b=1);
  for(k=1,h,
    w*=-(h-k+1)/(h+k);
    a*=t; b/=t;
    s+=w*(a-b)/k
  );
  return(s);
};

\\ Direct expansion of the connection in X=z^3, projecting a onto 1/y.
from_series(h)={
  my(y=sqrt(1-4*x+O(x^(h+1))));
  my(W=log((2*y+3*x)/(2*y-3*x))/2);
  return(polcoef(W/y,h));
};
image(E,Q,p)={
  if(p%3==2,return(ellmul(E,Q,-p)));
  my(tr=ellap(ellinit([0,9],p)),c);
  check(issquare((4*p-tr^2)/3,&c),"CM discriminant");
  my(a=(tr+c)/2,roots=polrootspadic(x^2+x+1,p,48));
  for(i=1,#roots,
    my(zeta=roots[i]);
    if(valuation(a+c*zeta,p)==1,
      return(elladd(E,ellmul(E,Q,a),ellmul(E,[zeta*Q[1],Q[2]],c)))
    )
  );
  error("CM generator");
};
tau(Q)=(3-Q[2])/6;

run(p,rmax)={
  my(f=if(p%3==1,1,2),B=p^f,E=ellinit([0,9],O(p^54)));
  my(R=[6+O(p^54),15+O(p^54)],N=ellcard(ellinit([0,9],p)));
  my(L=ellpadiclog(E,p,18,ellmul(E,R,N))/N,k=valuation(L,p)-1);
  check(k==(p==181),"independent reference depth");
  my(h0=0,C0=1,u0=0,two=2+O(p^38));
  for(r=1,rmax,
    my(h=(B^r-1)/3,C=binomial(2*h,h),d=1+f*(r-1));
    my(u=raw(h,p),a=C*(u-u0/B));
    check(valuation(C,p)==r*(f-1),"carry count");
    if(f==2,check(valuation(C/(p*C0)+1,p)>=4*r-2,"unit factorial congruence"));
    check(padicprec(a,p)>=d && min(d,valuation(a,p))==min(k,d),"raw depth");
    my(K=-9/2+O(p^36),rho=B*C0/C*K^(h-h0));
    my(decoded=2*B*C0*(u-u0/B)/(9*p*(1-rho)*K^h0));
    check(good(decoded+L/p,p,d),"full logarithm from raw coefficients");
    my(tr=if(f==2,-2*p,ellap(ellinit([0,9],p))));
    check(good(rho^2-tr*rho+B,p,d+1),"Frobenius scalar reconstruction");
    if(h<=200,check(good(from_series(h)-C*u,p,d+2),"Taylor coefficient"));
    my(tors=J(h,two),prev=J(h0,two));
    check(good(C*(tors-prev/B),p,d),"torsion congruence");
    for(j=0,if(r==rmax,3,0),
      \\ Extra tests change the mark. Its reduction stays fixed, while
      \\ the elliptic logarithm gains exactly j powers of p.
      my(mult=p^j*lift(chinese(1/Mod(p^j,N),Mod(1,p))),Q=ellmul(E,R,mult));
      my(t=tau(Q),Ft=tau(image(E,Q,p)),jt=J(h,t));
      check(padicprec(Ft-t,p)>k+j+1 && valuation(Ft-t,p)==k+j+1,"displacement");
      check(good(C*(jt-J(h0,Ft)/B),p,d),"primitive congruence");
      my(test=C*(jt-tors-(J(h0,t)-prev)/B));
      check(padicprec(test,p)>=d && min(d,valuation(test,p))==min(k+j,d),"shifted mark");
      if(!j,check(good(test-2*a,p,d+2),"odd projection"))
    );
    if(r==rmax,print("p=",p,", r=",r,", h=",h,", precision=",d,", k=",k,", raw=",a+O(p^d),", log/p=",decoded+O(p^d)));
    u0=u; C0=C; h0=h;
  );
};
run(5,3)
run(7,5)
run(11,2)
run(13,4)
run(17,2)
run(163,2)
run(181,2)

\\ RATIONAL-CURVATURE.md (4). Decode F(t) one digit at a time from J alone,
\\ then check the actual CM image on the varying twist and the logarithm.
twist(p,r,t0)={
  my(f=if(p%3==1,1,2),B=p^f,d=1+f*(r-1),h=(B^r-1)/3,h0=(B^(r-1)-1)/3);
  if(valuation(t0*(1-t0),p)!=0 || valuation(t0,p)!=0,return(0));
  my(t=t0+O(p^40),K=(1-t)^2/t,C=binomial(2*h,h),C0=binomial(2*h0,h0));
  my(rho=B*C0/C*K^(h-h0),target=J(h,t),J0=J(h0,t),s=-36*t*(1-t));
  my(decoded=2*t*B*C0*(target-J0/B)/(s*p*(1-rho)*K^h0));
  my(v=t,unit=C/(B*C0)*K^h0/t);
  for(j=1,d,
    my(err=C*(target-J(h0,v)/B));
    check(good(err,p,j-1),"input precision in inversion");
    v+=lift(err/unit+O(p^(j+1)))+O(p^38)
  );
  check(good(C*(target-J(h0,v)/B),p,d),"primitive inversion");
  my(s0=-36*t0*(1-t0),E0=ellinit([0,9*s0^2],p),N=ellcard(E0));
  my(E=ellinit([0,9*s0^2],O(p^54)),Q=[s,(3-6*t)*s],I);
  if(f==2,
    I=ellmul(E,Q,-p);
    check(good(rho+p,p,d+1),"inert scalar"),
    my(tr=p+1-N,c);
    check(issquare((4*p-tr^2)/3,&c),"CM discriminant on twist");
    my(a=(tr+c)/2,roots=polrootspadic(x^2+x+1,p,44));
    for(i=1,#roots,
      my(zeta=roots[i]);
      if(valuation(a+c*zeta,p)==1,
        check(good(rho-(a+c*zeta),p,d+1),"ordinary scalar");
        I=elladd(E,ellmul(E,Q,a),ellmul(E,[zeta*Q[1],Q[2]],c))
      )
    )
  );
  check(good(v-(3-I[2]/s)/6,p,d+1),"twisted CM image");
  my(Z=ellmul(E,Q,N),L=if(#Z==1,0,ellpadiclog(E,p,14,Z)/N));
  check(good(decoded-L/p,p,d),"twisted log");
  return(1)
};
twists()={
  my(count=0);
  forprime(p=5,31,
    my(r=if(p%3==1,if(p<19,3,2),if(p<13,2,1)));
    for(i=1,7,count+=twist(p,r,[3/128,3,1/9,-7/11,17/5,184,5/8][i]))
  );
  print("Twisted Frobenius and logarithm checks: ",count," good pairs.")
};
twists()
