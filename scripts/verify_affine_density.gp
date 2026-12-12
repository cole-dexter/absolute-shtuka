\\ Run gp -fq scripts/verify_affine_density.gp
\\ Held-out E: y^2+y=x^3-445*x, mark U=(0,0). Use the SAME primes
\\ q<=100000, q not dividing 30*Delta for all three division levels.
\\ Count solutions of [p]R=U and of [p]R=[p]U in E(F_q) independently.
\\ Separate sign check on A=-1 uses 5<=q<=100000 outside 37.
\\ Model totals are rational numbers given by densities times sample size.
\\ Chebotarev is asymptotic. No finite discrepancy threshold is imposed.

\\ Every root of the numerator of x([p]R) corresponds to exactly one
\\ preimage of U. The opposite lift maps to -U, distinct from U. Thus
\\ Frobenius fixes a root exactly when it fixes that preimage point.
root_count(f,q) = {
  my(g=Mod(f,q));
  return(poldegree(gcd(g,lift(Mod('x,g)^q)-'x)))
};

\\ The linear control's fiber is U+E[p]. Its cardinality over F_q
\\ comes from the invariant factors of the actual reduced group.
torsion_count(factors,p) = prod(j=1,#factors,gcd(factors[j],p));

\\ Bins are 0, 1, p, p^2 fixed points. For a given fixed line there
\\ are p*(p-1) matrices fixing it pointwise, one of them the identity.
\\ For fixed-space dimension d a uniform affine shift is solvable
\\ with probability p^(-d), then has exactly p^d solutions.
frequencies(p) = {
  my(G=(p^2-1)*(p^2-p),lines=(p+1)*(p*(p-1)-1));
  my(linear=[0,G-lines-1,lines,1]/G);
  my(affine=[0,linear[2],linear[3]/p,linear[4]/p^2]);
  affine[1]=1-vecsum(affine);
  if(vecsum(affine)!=1 || vecsum(linear)!=1,error("frequency sum"));
  return([affine,linear])
};

\\ Failure to divide at SOME p-power level in a finite group is equivalent
\\ to p dividing the point order. Use the limiting affine density.
order_rate(p) = p*(p^3-p-1)/((p-1)^2*(p+1)*(p^2+p+1));

check() = {
  my(E=ellinit([0,0,1,-445,0]),limit=100000,levels=[2,3,5]);
  my(polys=apply(p->ellxn(E,p)[1],levels));
  my(aff=matrix(3,4),lin=matrix(3,4),total=0,none=0);
  my(hits=[0,0,0],joint_order=0);
  if(E.disc!=31*37*1777*2767,error("discriminant"));
  for(i=1,3,if(poldegree(polys[i])!=levels[i]^2,error("degree")));
  forprime(q=2,limit,
    if((30*E.disc)%q==0,next);
    my(Eq=ellinit(E[1..5],q),miss=1);
    my(factors=ellgroup(Eq),size=prod(j=1,#factors,factors[j]));
    my(r=ellorder(Eq,[0,0],size));
    if(r%30==0,joint_order++);
    total++;
    for(i=1,3,
      my(p=levels[i],bins=[0,1,p,p^2]);
      my(a=root_count(polys[i],q),b=torsion_count(factors,p));
      if(!setsearch(bins,a) || !setsearch(bins,b) || b==0 || (a && a!=b),
         error("unexpected fiber sizes at q=",q,", p=",p,": ",[a,b]));
      aff[i,setsearch(bins,a)]++;
      lin[i,setsearch(bins,b)]++;
      if(r%p==0,hits[i]++,if(a==0,error("miss despite coprime order")));
      if(a,miss=0)
    );
    none+=miss
  );
  print("A=-445, U=(0,0), good q<=100000 outside 2,3,5: ",total);
  for(i=1,3,
    my(p=levels[i],freq=frequencies(p));
    if(vecsum(aff[i,])!=total || vecsum(lin[i,])!=total,error("sample size"));
    print("p=",p,", bins ",[0,1,p,p^2]);
    print("  U      observed ",aff[i,],", model ",total*freq[1]);
    print("  [p]U   observed ",lin[i,],", model ",total*freq[2]);
    print("  p divides point order: observed ",hits[i],
          ", model ",total*order_rate(p),", density ",order_rate(p))
  );
  \\ The product is the prediction for a full affine image modulo 30.
  \\ The discriminant character has conductor prime to 30.
  my(joint=prod(i=1,3,frequencies(levels[i])[1][1]));
  print("No division of U at any of 2,3,5: observed ",none,
        ", model ",total*joint,", density ",joint);
  my(joint_rate=prod(i=1,3,order_rate(levels[i])));
  print("30 divides point order: observed ",joint_order,
        ", model ",total*joint_rate,", density ",joint_rate)
};
\\ On E_{-1}, the discriminant 37 determines the sign of the linear
\\ permutation of the three nonzero 2-torsion points by (q/37).
\\ Even permutations fix either 0 or 3 of those points, odd ones fix 1.
\\ The fractions below condition on the observed size of each sign class.
sign_check() = {
  my(E=ellinit([0,0,1,-1,0]),f=ellxn(E,2)[1],counts=matrix(2,3));
  if(E.disc!=37,error("sign discriminant"));
  forprime(q=5,100000,
    if(q==37,next);
    my(s=kronecker(q,37),i=if(s==1,1,2),bins=[0,1,2,4]);
    my(a=root_count(f,q),b=torsion_count(ellgroup(E,q),2));
    if(!setsearch(bins,a) || !setsearch(bins,b) || !b || (a && a!=b),
       error("wrong half fiber at q=",q));
    if((s==-1)!=(b==2),error("wrong sign of the linear action at q=",q));
    counts[i,1]++;
    if(a==0,counts[i,2]++);
    if(b==4,counts[i,3]++)
  );
  print("A=-1, 5<=q<=100000, q!=37, conditional on (q/37):");
  for(i=1,2,
    my(rate=if(i==1,1/4,1/2));
    print("  ",if(i==1,"even","odd")," sign, q count ",counts[i,1],
          ", full E[2] ",counts[i,3],", no half ",counts[i,2],
          ", conditional model ",rate*counts[i,1]," (rate ",rate,")")
  )
};
iferr(check();sign_check(),err,print(err);quit(1));
quit(0);
