\\ gp -fq scripts/verify_hypergeometric.gp
\\ Compare the reversed universal series with the actual CM map at several levels.
default(parisize,128000000);
check(cond,msg)=if(!cond,error(msg));
parameter(R)=(3-R[2])/6;

\\ Write pi = a + c*zeta with v_p(pi) = 1. For inert p use [-p].
generator(p,prec)={
  if(p%3==2,return([-p+O(p^prec),-p,0,0]));
  my(tr=ellap(ellinit([0,9],p)),c);
  check(issquare((4*p-tr^2)/3,&c),"CM discriminant");
  my(a=(tr+c)/2,roots=polrootspadic(x^2+x+1,p,prec));
  for(i=1,#roots,
    my(z=roots[i],al=a+c*z);
    if(valuation(al,p)==1,return([al,a,c,z]))
  );
  error("no positive-valuation generator");
};

cm_image(E,Q,data)={
  my(U=ellmul(E,Q,data[2]));
  if(!data[3],return(U));
  return(elladd(E,U,ellmul(E,[data[4]*Q[1],Q[2]],data[3])));
};

series_test(p,m,prec)={
  my(b=if(p%3==1,p,p^2),J=(b-1)/3,L=b+(m-1)*J,data=generator(p,prec));
  my(A=1+O(p^prec),G=A);
  for(j=1,L-1,
    A*=(3*j-1)/(3*j);
    G+=A*x^j/(3*j+1);
  );
  my(th=x*(G+O(x^L))^3,s=subst(serreverse(th),x,data[1]^3*th));
  check(serprec(s,x)>=L+1,"short formal composition");
  for(i=0,L,
    my(c=polcoef(s,i));
    check(padicprec(c,p)>=m && valuation(c,p)>=0,"coefficient precision or integrality");
    check(valuation(c-(i==b),p)>=1,"special fiber");
  );
  my(C=truncate(s),E=ellinit([0,9],O(p^prec)),R=[6+O(p^prec),-15+O(p^prec)]);
  my(n=ellcard(ellinit([0,9],p)),logR=ellpadiclog(E,p,12,ellmul(E,R,n))/n);
  my(d=valuation(logR,p),z=subst(C,x,3));
  check(d+1<=m && padicprec(logR,p)>d,"need another digit of log");
  check(valuation(z-3,p)==d && valuation(z-3-18*logR,p)>d,"leading digit");
  if(p==181,check(d==2 && lift((z-3)/p^2)%p==166 && lift(logR/p^2)%p==150,"181"));
  \\ Increase the depth on purpose by changing the mark to [p^j]R.
  for(j=0,m-d,
    my(Q=ellmul(E,R,p^j),t=parameter(Q),v=parameter(cm_image(E,Q,data)));
    check(valuation(t,p)==0 && valuation(t-1,p)==0,"branch point");
    for(i=1,m,
      my(B=truncate(C+O(x^(b+(i-1)*J+1))),w=subst(B,x,t));
      check(padicprec(w,p)>=i && padicprec(v,p)>=i,"point precision");
      check(valuation(w-v,p)>=i,"truncated polynomial versus CM action");
      check(min(i,valuation(w-t,p))==min(i,j+d),"truncated depth");
    );
  );
  print("p=",p,", m=",m,", degree bound=",L,", tested depths ",d," through ",m);
};

run_checks()={
  series_test(5,8,100);
  series_test(7,8,80);
  series_test(11,4,80);
  series_test(181,3,18);
};
iferr(run_checks(),err,print(err);quit(1));
quit(0);
