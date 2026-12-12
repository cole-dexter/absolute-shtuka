\\ Run from the repository root with gp -fq scripts/verify_localization.gp
\\ Verify inputs for RATIONAL-LOCALIZATION.md without constructing a class field.

test_at(E,U,p,N,ord,probe,unit) = {
  if(E.disc%p==0 || N%p==0 || ellcard(E,p)!=N,error("reduction"));
  if(ellorder(ellinit([E.a1,E.a2,E.a3,E.a4,E.a6],p),U,N)!=ord,error("order"));
  my(V=ellmul(E,U,ord),x=V[1],y=V[2]);
  if(valuation(x,p)!=-4 || valuation(y,p)!=-6,error("depth"));
  my(z=-x/y, digit=lift(Mod(z/(ord*p^2),p)));
  if(digit!=unit,error("leading digit"));
  if(E.disc%probe==0 || probe==p || kronecker(ellap(E,probe)^2-4*probe,p)!=-1,
    error("irreducibility witness"));
  print("p=",p,"; order ",ord,"; #E=",N,"; log(U)/p^2 mod p=",digit,
        "; irreducible Frobenius at ",probe)
};

verify() = {
  my(C=ellinit([0,9]),E=ellinit([0,0,1,-1,0]),U=[0,0]);
  if(ellglobalred(C)[1]!=972 || ellglobalred(C)[3]!=9 || ellrootno(C)!=-1,
     error("CM inputs"));
  if(ellap(C,17)!=0 || ellmul(C,[3,6],2)!=[-15/16,183/64],error("CM mark"));
  test_at(C,[-15/16,183/64],181,189,63,17,119);

  my(red=ellglobalred(E));
  if(E.disc!=37 || red[1]!=37 || red[3]!=1 || ellap(E,37)!=-1 || ellrootno(E)!=-1,
     error("37.a1 local data"));
  if(ellan(E,3)!=[1,-2,-3] || ellmul(E,U,16)[1]!=480106/4225,
     error("37.a1 BSD inputs"));
  if(ellrank(E)[1..2]!=[1,1] || elltors(E)[1]!=1,error("rank or torsion"));
  test_at(E,U,179,162,81,2,20);
  test_at(E,U,593,599,599,3,5)
};
iferr(verify(),err,print(err);quit(1));
quit(0);
