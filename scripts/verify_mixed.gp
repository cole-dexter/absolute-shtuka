\\ Run gp -fq scripts/verify_mixed.gp
\\ E: y^2 = x^3 + 576. Project H=(12,48) onto its 2-primary
\\ component after reduction at every good q <= 10^6, then double.
\\ Counts and group calculations are exact. Log weights use GP reals.
\\ The limiting model is printed for comparison, with no tolerance test.

prediction(b) = [4^(1-b)/15, 2^(1-b)/3];

\\ Check the two geometric sums independently on units a=x+y*zeta
\\ modulo 2^n. For split Frobenius use u=v_2(a-1), giving a module
\\ of size 4^u. For inert Frobenius use u=v_2(1-N(a)), with cyclic
\\ group of size 2^u. Cap u at n in each finite enumeration.
model(n) = {
  my(m=2^n,hist=matrix(2,n+1),total=0);
  for(x=0,m-1,for(y=0,m-1,
    my(norm=x*x-x*y+y*y);
    if(norm%2==0,next);
    total++;
    hist[1,1+valuation(gcd([x-1,y,m]),2)]++;
    hist[2,1+valuation(gcd(norm-1,m),2)]++
  ));
  if(total!=3*4^(n-1),error("unit count"));
  for(i=1,2,
    my(g=if(i==1,4,2));
    for(j=1,n,
      if(sum(k=j,n,hist[i,k+1])!=total/((g-1)*g^(j-1)),
         error("unit filtration at ",[i,j]))
    );
    for(b=0,3,
      \\ Uniform shift: 1-g^(b-u) of the module survives [2^b] if u>b.
      \\ In the tail u>=n, E[g^(-u)] = g^(-n)*g/(g+1).
      my(mass=sum(j=b+1,n-1,hist[i,j+1]*(1-g^(b-j))));
      mass+=hist[i,n+1]*(1-g^(b-n)*g/(g+1));
      if(mass/total!=prediction(b)[i],error("model sum at ",[i,b]))
    )
  )
};

check(limit) = {
  my(E=ellinit([0,576]),H=[12,48],T=ellinit(E,11));
  if(!ellisoncurve(E,H) || ellap(E,7)!=-1 || ellap(E,13)!=-7,
     error("point or Frobenius traces"));
  if(ellorder(T,H)!=12 || lift(ellmul(T,H,6))!=[6,0],error("reduction at 11"));
  my(total=[0,0],hits=matrix(4,2),weights=vector(4),mass=0);
  forprime(q=5,limit,
    my(F=ellinit(E,q),r=ellorder(F,H),v=valuation(r,2),odd=r>>v);
    my(i=q%3,w=log(q));
    total[i]++; mass+=w;
    \\ The CRT coefficient is 1 modulo 2^v and 0 modulo odd.
    my(c=if(v,odd*lift(Mod(odd,2^v)^(-1)),0),P=ellmul(F,H,c));
    if(c%odd || (c-1)%2^v,error("projection at ",q));
    for(b=0,3,
      my(order=2^max(v-b,0));
      if((P!=[0])!=(v>b) || ellorder(F,P,2^v)!=order,
         error("mixed order at ",[q,b]));
      if(P!=[0],hits[b+1,i]++; weights[b+1]+=w);
      P=ellmul(F,P,2)
    )
  );
  print("5 <= q <= ",limit,", [split, inert] counts ",total);
  for(b=0,3,
    my(pred=prediction(b));
    print("b=",b,", nonzero ",hits[b+1,],", conditional predictions ",pred);
    printf("  total %d/%d, log-weighted %.10f, predicted %s\n",
           vecsum(hits[b+1,]),vecsum(total),weights[b+1]/mass,Str(vecsum(pred)/2))
  )
};

iferr(model(6);check(10^6),err,print(err);quit(1));
