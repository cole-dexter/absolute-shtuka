\\ Check the Gaussian example independently via fractional ideals.
K = nfinit(y^2+1);
iG = Mod(y,y^2+1);
E = ellinit([0,-2],K);
T = elladd(E,[3,5],[1,iG]);
if (T != [2-5*iG/2,(-5+23*iG)/4], error("wrong point"));

away(n) = n/(2^valuation(n,2)*3^valuation(n,3));
readnorms(n) = {
  my(u=ellmul(E,T,n)[1], v=subst(lift(u),y,-iG));
  my(A=idealnumden(K,u)[2], B=idealnumden(K,v)[2]);
  my(C=idealadd(K,A,B));
  my(h=away(idealnorm(K,A)),r=away(idealnorm(K,C)),N,g);
  if (h != away(idealnorm(K,B)), error("norm conjugation"));
  if (!issquare(h,&N) || !ispower(r,4,&g),error("wrong ideal powers"));
  if (N%(g^2) != 0, error("common contribution"));
  [n,N,g]
};

{for (n=1,64,
  my(row=readnorms(n));
  if (n==4 && row != [4,6021521744773,23],error("rank four"));
  if (n==8 && row[3] != 414023,error("rank eight"));
  print(row)
);}
