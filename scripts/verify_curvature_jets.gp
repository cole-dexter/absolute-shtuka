\\ gp -fq scripts/verify_curvature_jets.gp
\\ Sixfold quotient and higher coefficients in ODD-DIGIT.md.
\\ x denotes X=z^3. Use the positive primitive W=atanh(3z^3/(2Y)).
default(parisize,128000000);
check(ok,msg)=if(!ok,error(msg));
congruent(u,v,p,m,msg)={
  check(padicprec(u,p)>=m && padicprec(v,p)>=m,Str("precision: ",msg));
  check(valuation(u-v,p)>=m,msg);
};

\\ As in verify_hypergeometric.gp, pi=a+c*zeta with positive valuation.
generator(p,prec)={
  if(p%3==2,return([-p+O(p^prec),-p,0,0]));
  my(tr=ellap(ellinit([0,9],p)),c);
  check(issquare((4*p-tr^2)/3,&c),"CM discriminant");
  my(a=(tr+c)/2,roots=polrootspadic(x^2+x+1,p,prec));
  for(i=1,#roots,
    my(r=roots[i],al=a+c*r);
    if(valuation(al,p)==1,return([al,a,c,r]))
  );
  error("no positive-valuation generator");
};

cm_image(E,Q,data)={
  my(U=ellmul(E,Q,data[2]));
  if(!data[3],return(U));
  return(elladd(E,U,ellmul(E,[data[4]*Q[1],Q[2]],data[3])));
};
parameter(Q)=(3-Q[2])/6;

\\ Build both connection entries over Q from their original expressions.
\\ Check the central coefficients of a and the entire partial fraction
\\ identity for zYb independently of the subsequent coefficient extraction.
connection(q)={
  my(Y=sqrt(1-4*z^3+O(z^(3*q+1))),a=(1+2*z/(1+Y))/Y);
  my(b=deriv(log((2*Y+3*z^3)/(2*Y-3*z^3)),z)/2);
  for(j=0,q,check(polcoef(a,3*j)==binomial(2*j,j),"holomorphic projection"));
  my(kernel=4+1/(2*(1-9*z^3/2))-9/(2*(1+z^3/2)));
  check(serprec(Y*b,z)>=3*q && z*Y*b==kernel+O(z^(3*q+1)),"partial fractions");
  return([a,Y*b,intformal(b,z)]);
};

\\ Recover Phi from the holomorphic projection of a. Keep three extra
\\ coefficients past the largest predicted degree to test the cutoff.
sixfold(p,prec,pi,a,q)={
  my(G=sum(j=0,q-1,(1+O(p^prec))*polcoef(a,3*j)*x^j/(3*j+1))+O(x^q));
  my(T=x*G^3,Phi=subst(serreverse(T),x,pi^3*T));
  check(serprec(Phi,x)>=q+1,"compositional precision");
  return(Phi);
};

jet_test(p,m,prec)={
  my(B=if(p%3==1,p,p^2),J=(B-1)/6,D=B+(m-1)*J,qmax=D+3);
  my(data=generator(p,prec),entries=connection(qmax));
  my(Phi=sixfold(p,prec,data[1],entries[1],qmax));
  for(j=0,qmax,
    my(c=polcoef(Phi,j));
    check(padicprec(c,p)>=m && valuation(c,p)>=0,"Phi coefficients");
    congruent(c,j==B,p,1,"special fiber");
  );
  \\ Compute the coefficient on the z-line using the actual Y*b series.
  my(product=subst(truncate(Phi)-x,x,z^3)*entries[2]);
  check(serprec(product,z)>=3*qmax,"short jet product");
  my(E=ellinit([0,9],O(p^prec)),R=[6+O(p^prec),-15+O(p^prec)]);
  my(n=ellcard(ellinit([0,9],p)),logR=ellpadiclog(E,p,m+4,ellmul(E,R,n))/n);
  my(d=valuation(logR,p),g=parameter(cm_image(E,R,data)),jet);
  check(1<=d && d<m && padicprec(logR,p)>d,"elliptic log precision");
  congruent(g-3,18*logR,p,d+1,"CM displacement versus logarithm");
  my(target=-(2*g-3)*(g-3)/(9*g^2));
  for(i=1,m,
    my(L=B+(i-1)*J,C=truncate(Phi+O(x^(L+1))));
    for(j=L+1,qmax,congruent(polcoef(Phi,j),0,p,i,"tail beyond degree bound"));
    congruent(subst(C,x,-2),-2,p,i,"fixed value at -2");
    congruent(subst(C,x,2/9)-2/9,target,p,i,"reciprocal of the mark");
    for(q=L+1,L+3,
      jet=2*(2/9)^q*polcoef(product,3*q-1);
      congruent(jet,target,p,i,"normalized jet versus CM action");
      check(min(i,valuation(jet,p))==min(i,d),"depth test");
      if(i>d,congruent(jet,-2*logR/3,p,d+1,"jet versus elliptic log"));
    );
  );
  \\ At changed marks [p^j]R the reciprocal coordinate stays unramified
  \\ even at 5. Check the degree bounds against actual CM multiplication.
  for(j=0,m-d,
    my(Q=ellmul(E,R,p^j),t=parameter(Q),u=parameter(cm_image(E,Q,data)));
    check(valuation(t,p)==0 && valuation(t-1,p)==0 && valuation(t-2,p)==0,"reciprocal branch");
    for(i=1,m,
      my(C=truncate(Phi+O(x^(B+(i-1)*J+1))));
      congruent(subst(C,x,t*(1-t)),u*(1-u),p,i,"CM image");
      my(v=(t-1)/t^2,w=subst(C,x,v));
      congruent(w,(u-1)/u^2,p,i,"reciprocal CM image");
      check(min(i,valuation(w-v,p))==min(i,d+j),"changed mark depth");
    );
  );
  \\ Relate the jet to the ratio in the positive logarithmic frame.
  my(psi12=polcoef(entries[1],p-1),psi13=polcoef(entries[1]*entries[3],p-1));
  check(valuation(psi12,p)==0 && valuation(psi13,p)>=0,"curvature ratio");
  congruent(27*jet/p,-4*psi13/psi12,p,1,"first digit versus curvature");
  my(lead=lift(jet/p^d)%p);
  if(p==181,check(d==2 && lead==81 && lift(logR/p^2)%p==150,"rank 21"));
  print("p=",p,", m=",m,", degree bound=",D,", v=",d,", leading jet digit=",lead);
};

run_checks()={
  jet_test(5,8,100);
  jet_test(7,8,80);
  jet_test(11,4,80);
  jet_test(163,3,30);
  jet_test(181,3,30);
};
iferr(run_checks(),err,print(err);quit(1));
quit(0);
