\\ gp -fq scripts/verify_unramified.gp
\\ Compute the relative FIELD discriminant of two degree-seven extensions
\\ of the degree-twelve field of a single CM torsion line.
default(parisize,128000000);

check_curve() = {
  my(E=ellinit([0,9]));
  my(red=ellglobalred(E));
  if(red[1]!=972 || red[3]!=9 || ellrootno(E)!=-1,error("BSD inputs"));
  if(ellmul(E,[3,6],4)[1]!=497145/238144,error("regulator input"));
  if(ellan(E,12)!=[1,0,0,0,0,0,-1,0,0,0,0,0],error("initial L series"));
  print("y^2=x^3+9 has conductor 972, sign -1 and expected coefficients through 12")
};

check_line(b,P,k) = {
  my(E=ellinit([0,b]), E7=ellinit([0,b],7), r=ellorder(E7,P));
  my(D=ellmul(E,P,r));
  if(!ellisoncurve(E,P) || E.disc%7==0 || r%7==0 ||
     valuation(-D[1]/D[2],7)!=k+1,error("bad formal depth"));

  \\ T is killed by pi=2-w. Write X(T)^3=C, z=Y(T)/X(T).
  my(w0=Mod(t,t^2+t+1),C=(8+4*w0)*b/(1-4*w0),A=(C+b)^3/C^2);
  if(A!=81*b*(4-w0)/112,error("torsion identity"));
  my(pol=subst(minpoly(A,y),y,y^6),F,z);
  if(poldegree(pol)!=12 || !polisirreducible(pol),error("torsion field"));
  [F,z]=nfinit(pol,3);
  if(b==576,
    my(B=bnfinit(F,1));
    if(B.no!=3 || !bnfcertify(B),error("class number"));
    print("Original curve, certified class number of F is 3")
  );
  my(w=4-112*z^6/(81*b), X=(z^2)/(1+b/((8+4*w)*b/(1-4*w))), T);
  T=[X,z*X];
  if(w^2+w+1!=0 || !ellisoncurve(E,T) || ellmul(E,T,2)!=[w*X,z*X],
     error("wrong eigenspace"));

  \\ Addition of [2]R and -[w]R. Compute x([pi]R) as a function of x(R).
  my(u=x*(x^3-8*b)/(4*(x^3+b)));
  my(v=9*x^4*(x-u)^2/(4*(x^3+b)*(u-w*x)^2)-u-w*x);
  my(g=numerator(v-P[1]),den=denominator(P[1]));
  if(poldegree(g)!=7,error("wrong degree"));
  g=den^7*subst(g/pollead(g),x,x/den);
  for(i=0,7,if(denominator(nfalgtobasis(F,polcoef(g,i)))!=1,error("non-integral")));
  if(matsize(nffactor(F,g))[1]!=1,error("reducible"));
  my(rel=rnfdisc(F,g)[1],expected=if(k==0,7^12,1));
  if(idealnorm(F,rel)!=expected,error("relative discriminant"));
  print("b=",b,", k_7=",k,", [F:Q]=12, relative degree 7, discriminant norm ",expected)
};

run() = {
  check_curve();
  check_line(576,[-15/4,183/8],0);
  check_line(2400,[1,49],1)
};
iferr(run(),err,print(err);quit(1));
quit(0);
