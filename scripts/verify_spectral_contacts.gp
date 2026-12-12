\\ Run with gp -fq -s 192M scripts/verify_spectral_contacts.gp.
\\ All examples use maximal orders computed independently by PARI/GP.
checkpair(a,b,base,d1,d2,d12,expected) = {
  my(e=(a-1)*(b-1));
  \\ D1^b D2^a / (D12 Dbase^(ab)) = exp(e [F:Q] C_*).
  if(d1^b*d2^a != d12*base^(a*b)*expected^e, error("mixed different"));
}

\\ x = 3/128, x(1-x) = 375 * 2^(-14). Clear denominators by nth powers.
rationaldisc(n) = {
  my(T=x^n-375*2^((-14)%n));
  if(!polisirreducible(T),error("unexpected decomposition"));
  abs(nfdisc(T));
}

\\ x=2 over F=Q(cuberoot 10), f=-2. The unique prime over 2 has
\\ residue degree one, ramification index three and contact order three.
cubicdisc(n) = {
  my(tuple=polcompositum(x^3-10,x^n+2));
  if(#tuple!=1 || poldegree(tuple[1])!=3*n, error("unexpected decomposition"));
  abs(nfdisc(tuple[1]));
}

runchecks() = {
  my(D=abs(nfdisc(x^3-10)), da, db, dab);
  if(D!=300,error("base discriminant"));
  da=rationaldisc(11); db=rationaldisc(13); dab=rationaldisc(143);
  checkpair(11,13,1,da,db,dab,30);
  if(dab!=30^142*143^143,error("degree 143 discriminant"));
  print("x=3/128 over Q, levels 11 and 13: log 30");
  da=cubicdisc(5); db=cubicdisc(7); dab=cubicdisc(35);
  checkpair(5,7,D,da,db,dab,2);
  print("x=2 over Q(cuberoot 10), levels 5 and 7: log 2 / 3");
  checkpair(3,5,D,cubicdisc(3),da,cubicdisc(15),1);
  print("Same point, levels 3 and 5: zero, as 3 divides the contact order");
}
iferr(runchecks(),err,print(err);quit(1))
quit(0)
