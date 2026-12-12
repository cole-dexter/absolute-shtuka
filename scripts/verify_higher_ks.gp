\\ Run gp -fq scripts/verify_higher_ks.gp
\\ E_A: y^2+y=x^3+A*x. Compare two different questions at p=53.
\\   (i) Does [p] kill the fixed mark (0,0) modulo p^d?
\\  (ii) Does [p^2] kill a lift of a generator of the etale p^2-torsion
\\       of the special fiber, over the unramified degree-p extension?
\\ The second test is independent of that lift through d=3, since
\\ multiplication by p^2 takes the formal kernel into level 3.

\\ Compute f_n=psi_n for n odd, psi_n/psi_2 for n even. In these
\\ coordinates psi_2=2y+1. In the odd recurrence one term contains
\\ psi_2^4; in the even recurrence all powers of psi_2 cancel.
divpoly(n) = {
  my(v, m=n\2);
  if(mapisdefined(cache,n,&v),return(v));
  if(n%2,
    my(a=divpoly(m+2)*divpoly(m)^3,b=divpoly(m-1)*divpoly(m+1)^3);
    v=if(m%2,a-w*b,w*a-b),
    v=divpoly(m)*(divpoly(m+2)*divpoly(m-1)^2-divpoly(m-2)*divpoly(m+1)^2)
  );
  mapput(cache,n,v);
  return(v)
};

\\ For n equal to the exact reduction order, adjacent division values
\\ are units. Then x([n]P) = x(P) - psi_(n-1)*psi_(n+1)/psi_n^2
\\ gives v(z([n]P))=v(psi_n), where z=-x/y at the origin.
\\ Return this valuation capped at d, and the top digit of z for the
\\ one-digit scans where its lower digits vanish.
reading(A,X,Y,n,p,d) = {
  local(cache=Map(),w=(2*Y+1)^4);
  my(one=Mod(1,p^d));
  if(Y^2+Y!=X^3+A*X || valuation(liftall(w),p)!=0,error("bad point"));
  mapput(cache,0,0);
  mapput(cache,1,one);
  mapput(cache,2,one);
  mapput(cache,3,3*X^4+6*A*X^2+3*X-A^2*one);
  mapput(cache,4,2*X^6+10*A*X^4+10*X^3-10*A^2*X^2-2*A*X-(1+2*A^3)*one);
  my(v=divpoly(n),a=divpoly(n-1),b=divpoly(n+1));
  if(valuation(liftall(a*b),p)!=0,error("adjacent nonunit"));
  my(t=min(d,valuation(liftall(v),p)));
  if(d>3 || t<d-1,return([t,[]]));

  \\ For odd n put D=f_(n+2)*a^2-f_(n-2)*b^2, with a=f_(n-1),
  \\ b=f_(n+1). The standard y formula on the completed square gives
  \\ (2*y([n]P)+1)*v^3 = (2*Y+1)*D. Thus z([n]P) equals
  \\ 2*(2*Y+1)*v*a*b/D modulo v^3. Find the residue digit by
  \\ cross-multiplication in the extension ring, checking it lies in F_p.
  my(num=2*(2*Y+1)*v*a*b,den=divpoly(n+2)*a^2-divpoly(n-2)*b^2);
  if(valuation(liftall(den),p)!=0,error("nonunit denominator"));
  my(digits=select(j->num==p^(d-1)*j*den,[0..p-1]));
  if(#digits!=1,error("digit outside base field"));
  return([t,digits[1]])
};

\\ Artin-Schreier polynomial F=u^p-u-1: Frobenius sends u to u+1,
\\ so its roots form one p-cycle and Z_p[u]/F is unramified of degree p.
generator(p,F) = {
  my(a=ffgen(Mod(1,p)*F,'u), E=ellinit([0,0,1,-1,0],a));
  my(E0=ellinit([0,0,1,-1,0],p),U=[0,0]);
  if(ellcard(E0)!=p || ellorder(E0,U,p)!=p,error("base reduction"));
  my(b=2,c=1);
  for(i=2,p,my(t=c-p*b); b=c; c=t);
  my(N=p^p+1-c);
  if(valuation(N,p)!=2,error("extension order"));
  my(X=4*a+1,Y=ellordinate(E,X)[1],G=ellmul(E,[X,Y],N/p^2));
  if(ellmul(E,G,p)==[0] || ellmul(E,G,p^2)!=[0],error("wrong generator"));
  G=ellmul(E,G,elllog(E,U,ellmul(E,G,p),p));
  if(ellmul(E,G,p)!=U,error("inconsistent choice of generator"));
  print("Special point G2 from x=4u+1 by cofactor projection and scaling, [53]G2=",ellmul(E,G,p));
  return(G)
};

\\ Keep x fixed and Hensel lift y. The inverse derivative modulo p
\\ already corrects the residual by at least one digit per step.
lift_reading(A,G,F,p,d,dx=0) = {
  my(one=Mod(1,p^d),X=Mod(one*(liftall(G[1].pol)+p*dx),F));
  my(Y=Mod(one*liftall(G[2].pol),F),B=Mod(one*liftall((1/(2*G[2]+1)).pol),F));
  my(W=X^3+A*X);
  for(i=1,d-1,Y-=B*(Y^2+Y-W));
  return(reading(A,X,Y,p^2,p,d))
};

\\ Independent check with the Hilbert class polynomial of discriminant
\\ 1^2 - 4*53. The root above j=31 is simple modulo 53.
class_depth(A,H,p) = valuation(subst(H,x,ellinit([0,0,1,A,0]).j),p);

check() = {
  my(p=53,F='u^p-'u-1,G=generator(p,F),H=polclass(-211));
  if(subst(H,x,31)%p!=0 || subst(deriv(H),x,31)%p==0,error("class polynomial"));
  my(rows=[-1,1271,105204,7549054,133294]);
  my(expected=[[1,1,1],[2,2,2],[3,2,2],[4,2,2],[2,3,3]]);
  print("A: [mark depth v(z([53]U)), lifted depth v(z([53^2]P2)) capped at 3, v(H(j(E_A)))]");
  for(i=1,#rows,
    my(A=rows[i],R=lift_reading(A,G,F,p,3));
    my(row=[reading(A,0,0,p,p,6)[1],R[1],class_depth(A,H,p)]);
    print(A,": ",row);
    if(row!=expected[i],error("unexpected depths for A=",A));
    if(lift_reading(A,G,F,p,3,1)!=R,error("changed lift for A=",A))
  );

  \\ Test every next digit, including all failures. At d=2 the mark
  \\ detects the same lift. At d=3 the two surviving digits differ.
  for(d=2,3,
    my(base=if(d==2,-1,1271),marks=List(),torsion=List(),cm=List());
    for(j=0,p-1,
      my(A=base+p^(d-1)*j,M=reading(A,0,0,p,p,d),R=lift_reading(A,G,F,p,d));
      if(M[2]!=(if(d==2,27,35)-21*j)%p || R[2]!=(if(d==2,27,33)-21*j)%p,
         error("wrong formal parameters for A=",A));
      if(M[1]==d,listput(marks,j));
      if(R[1]==d,listput(torsion,j));
      if(class_depth(A,H,p)>=d,listput(cm,j))
    );
    print("A=",base,"+53^",d-1,"*j mod 53^",d,": mark ",Vec(marks),
          ", lifted torsion ",Vec(torsion),", class polynomial ",Vec(cm));
    if(Vec(marks)!=[if(d==2,24,37)] || Vec(torsion)!=[if(d==2,24,47)] ||
       Vec(cm)!=Vec(torsion),error("unexpected surviving digits"))
  );
  print("First digits both 27-21*j. Second digits 35-21*j (mark) and 33-21*j (lifted torsion).");
  my(J=lift(Mod(ellinit([0,0,1,133294,0]).j,p^3)));
  if(J!=27591,error("wrong j-invariant"));
  print("A=133294 has j(E_A)=",J," mod 53^3.");
};
iferr(check(),err,print(err);quit(1));
quit(0);
