\\ Run gp -fq scripts/verify_average.gp
\\ Average excess over primitive starting fractions for three rational
\\ multiplications and the conjugate pair of norm-seven comparisons.
forms() = {
  return([[x+1,x-2,2*x-1],
          [x^3+3*x^2-6*x+1,x^3-6*x^2+3*x+1,x^2-x+1],
          [x^4+10*x^3-12*x^2+4*x-2,x^4-14*x^3+24*x^2-14*x+1,
           2*x^4-4*x^3+12*x^2-10*x-1],
          [x^4+x^3+6*x^2-14*x+7,x^4-5*x^3+15*x^2-5*x+1,7*x^4-14*x^3+6*x^2+x+1]])
};

predictions(fs,limit) = {
  my(ans=vector(#fs),disc=poldisc(x*(1-x)*prod(i=1,#fs,prod(j=1,3,fs[i][j]))));
  if(disc!=2^32*3^847*7^7,error("bad discriminant"));
  forprime(p=5,limit,
    for(i=1,#fs,
      if(p==7 && i==4,next);
      my(roots=sum(j=1,3,#polrootsmod(fs[i][j],p)));
      ans[i]+=roots*log(p)/(p^2-1)
    )
  );
  print("series through ",limit," = ",ans);
  print("tail at most ",12*(log(limit)+1)/limit/(1-limit^(-2)))
};

excess(k,seven) = {
  my(f=factor(abs(k)),e=1);
  for(i=1,matsize(f)[1],
    my(p=f[i,1]);
    if(p>=5 && (!seven || p!=7),e*=p^(f[i,2]-1))
  );
  return(e)
};

sample(fs,limit) = {
  my(total=0,sums=vector(4),hits=vector(4),degrees=apply(v->apply(poldegree,v),fs));
  for(c=2,limit,
    for(a=1,c-1,
      if(gcd(a,c)!=1 || 2*a==c,next);
      total++;
      for(i=1,#fs,
        my(z=prod(j=1,3,excess(c^degrees[i][j]*subst(fs[i][j],x,a/c),i==4)));
        if(z>1,sums[i]+=log(z);hits[i]++)
      )
    );
    if(setsearch([50,100,200,400,800],c),
       print("X=",c,", sample=",total,", hits=",hits,", means=",sums/total))
  )
};
iferr(default(realprecision,12);predictions(forms(),100000);sample(forms(),800),err,print(err);quit(1));
quit(0);
