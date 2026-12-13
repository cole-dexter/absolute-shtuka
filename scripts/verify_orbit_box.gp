\\ Exact elimination for the unoriented orbit tensors. Run with gp -fq.
\\ A ratio and a second ratio agree up to inversion iff this expression vanishes.
matchup(a,b) = (a-b)*(a*b-1);
ratios(r,s) = {
  my(A=((r*s+1)*r^2-r)/(r-1),B=r-A,d=vector(7));
  d[1]=0;d[2]=1;d[3]=r;d[4]=r*s;
  for(k=4,6,d[k+1]=A/d[k]+B/d[k]^2-d[k-1]);
  my(v=[(r*s-1)/(r*s^2*(r-1)),r^2*s^2*(r-1)*(s-1)/(r*s-1)^3,
        -(r*s-1)^3*(r^2*s-2*r*s+1)/(r^3*s*(s-1)^3)]);
  if(v!=vector(3,i,d[i+4]/d[i+3]),error("ratio formula"));
  return(v);
};
clean(f,t) = {
  if(!f,return(0));
  my(h=gcd(f,t*(t-1)));
  while(poldegree(h)>0,f=f/h;h=gcd(f,t*(t-1)));
  return(f/pollead(f));
};
checks() = {
  my(R=ratios(x,y),branches=[y,-y^3+2*y^2+1/y,y+1,(2*y^3+2*y^2+y+1)/(y*(y^2+y+1))]);
  for(i=1,6,
    my(r,s,rr,ss,M,tests=[]);
    if(i<=4,
      M=x^2-branches[i]*x+1;
      if(i<=2,r=y;rr=y;s=x;ss=1/x, r=x;rr=1/x;s=y;ss=y);
    ,
      r=if(i==5,y^3,y);s=y^(-2);rr=1/r;ss=1/s;
    );
    my(f=ratios(r,s),g=ratios(rr,ss));
    for(j=1,3,
      my(h=numerator(matchup(f[j],g[j])));
      if(i<=4,
        \\ The test vanishes at both symbols z and 1/z, which are distinct.
        \\ Thus both coefficients of the linear remainder must vanish.
        h=h%M;
        h=gcd(numerator(polcoef(h,0,x)),numerator(polcoef(h,1,x)));
      );
      tests=concat(tests,clean(h,y));
    );
    if(tests[1]!=0,error("fourth ratio in branch ",i));
    my(h=clean(gcd(tests[2],tests[3]),y));
    my(expct=if(i<=2,y^2-y-1,if(i<=4,y+1,y^2+1)));
    if(h!=expct,error("unexpected gcd in branch ",i,": ",h));
    my(fac=factor(tests[2]));
    for(k=1,matsize(fac)[1],if(poldegree(fac[k,1])==1 && subst(fac[k,1],y,-1)!=0,
       error("rational root in branch ",i)));
    print("Branch ",i,"    R5 factors: ",fac,"    common with R6: ",h);
  );
};
iferr(checks(),err,print(err);quit(1));
quit(0);
