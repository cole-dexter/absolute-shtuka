\\ Run gp -fq -s 256M scripts/verify_frobenius_shift.gp
\\ Weighted orders of the actual formal CM maps in FROBENIUS-SHIFT.md.
require(ok, message) = if(!ok, error(message));

check(p, levels) = {
  my(E=ellinit([0,576]), a=ellap(E,p), b=if(p%3==1,p,p^2));
  my(prec=b^levels+1, alpha=-p, L=ellformallog(E,prec), D=ellformalexp(E,prec));
  if(b==p,
    \\ At split primes alpha^j*L is integral through degree p^j.
    \\ The inverse series has denominator dividing i! in degree i.
    my(roots=polrootspadic('x^2-a*'x+p,p,ceil(prec/(p-1))+6));
    alpha=lift(select(t->valuation(t,p)==1,roots)[1]),
    require(a==0,"inert trace")
  );
  my(tests=0);
  for(j=1,levels,
    my(deg=b^j, z=subst(D,'x,alpha^j*L+O('x^(deg+1))));
    my(ord=vector(deg,i,min(j+1,valuation(polcoef(z,i),p))));
    require(ord[1]==j && ord[deg]==0 && vecmin(ord)==0,"endpoints");
    require(lift(Mod(polcoef(z,deg),p))==1,"Frobenius leading term");
    for(h=1,5,for(u=0,j-1,forstep(delta=-1,1,1,
      my(e=h*b^u*(b-1)+delta);
      my(actual=vecmin(vector(deg,i,i*h+e*ord[i])));
      my(target=h, torsion=vecmin(vector(j+1,i,(j+1-i)*e+(b^(i-1)-1)*h)));
      for(i=1,j,target=min(b*target,target+e));
      require(actual==target && actual==h+torsion,"shift at critical radius");
      tests++;
    )));
  );
  print("p=",p,", top degree ",b^levels,", ",tests," weighted orders verified");
};

check(7,3);
check(13,2);
check(5,2);
