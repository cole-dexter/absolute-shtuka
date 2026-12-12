\\ gp -fq scripts/verify_return_tests.gp
\\ E: y^2=x^3+9.  H is the generator, not its double.
default(parisize,64000000);
K=nfinit(x^2+x+1); w=Mod(x,x^2+x+1);
E=ellinit([0,9]); H=[3,6];
Eta=-3-2*w; Beta=3+4*w; B=-5*Beta;
check(ok,msg)=if(!ok,error(msg));
constant(u)=polcoef(lift(u),0);
linear(u)=polcoef(lift(u),1);
evaluate(u,z)=constant(u)+linear(u)*z;
cm(C,u,z)=elladd(C,ellmul(C,H,constant(u)),ellmul(C,[3*z,6],linear(u)));

\\ eta is associated to 2-w.  For a nonzero point in its kernel,
\\ x(2V)=w*x(V) and the doubling formula give F_eta=x^3-a.
a=36*(2+w)/(1-4*w);
value(C,u,z)=cm(C,u,z)[1]^3-evaluate(a,z);
difference(C,z)=value(C,B,z)*value(C,1,z)/(value(C,-5,z)*value(C,Beta,z));

main()={
  my(q=7577,r=(q+1)/18,c=5^144,p=27031,zp=Mod(17448,p));
  check(norm(Eta)==7 && Eta==(-1-w)*(2-w) && norm(Beta)==13,"CM factors");
  check(a==(72+108*w)/7,"kernel polynomial");
  check(isprime(p) && zp^2+zp+1==0,"split witness");
  my(C=ellinit([0,9],p),V=cm(C,B,zp));
  check(ellorder(C,V)==7 && ellmul(C,V,2)==[zp*V[1],V[2]],"kernel generator");
  for(i=1,6,
    my(W=ellmul(C,V,i));
    check(W[1]^3==evaluate(a,zp),"kernel root");
  );
  check(cm(C,Eta*B,zp)==[0] && cm(C,Eta*B,zp^2)!=[0],"ideal orientation");
  \\ The order is prime to 3, so it also gives the order modulo T.
  check(ellorder(C,H)==455 && valuation(ellmul(E,H,455)[1],p)==-2,"rank or depth");

  \\ Compute the two differences in K, then independently over F_(q^2).
  my(Y=difference(E,w));
  forprime(l=2,13,
    my(L=idealprimedec(K,l));
    for(j=1,#L,check(idealval(K,Y,L[j])==0,"bad or old place"));
  );
  my(L=idealprimedec(K,p));
  for(j=1,2,
    check(idealval(K,Y,L[j])==(idealval(K,w-lift(zp),L[j])>0),"witness valuation");
  );
  check(isprime(q) && q%216==17 && isprime(r) && r>=11 && gcd(r,6)==1,"test prime");
  check(znorder(Mod(c,9*r))==35,"scalar order");
  my(z=ffgen(Mod(1,q)*(x^2+x+1),'z),A=ellinit([0,9],z));
  my(U=value(A,c,z)/value(A,1,z),D=difference(A,z));
  check(D==evaluate(Y,z) && D==1626+271*z,"residue of the exact difference");
  for(t=2,3,
    my(e=(q^2-1)/t);
    check(U!=0 && U^e!=1,"constant scalar test");
    check(D!=0 && D^e!=1,"vanishing mixed difference");
  );
  print("F_eta at q=",q," (r=",r,"): scalar order 35, nonzero scalar and mixed tests for t=2,3.");
  print("H at p=",p,": first rank 455=7*5*13, infinity label, normalized depth 1.");
};
iferr(main(),err,print(err);quit(1));
quit(0);
