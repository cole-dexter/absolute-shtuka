\\ gp -fq scripts/verify_rank_certificates.gp
\\ Finite prime and radical certificates for RANK-CERTIFICATES.md.
\\ The hints were found with PARI/GP, GMP-ECM and CADO-NFS. Recheck every divisor.

\\ Cross-check the descent, then enumerate the height-bound candidates
\\ on the scaled equation y^2 = x^3 + 9.
verify_generator() = {
  my(E=ellinit([0,9]),T=[0,3],H=[3,6],rank=ellrank(E));
  if(rank[1]!=1 || rank[2]!=1 || elltors(E)[1]!=3,error("rank or torsion"));
  if(3^3*73*72^4>=8^12,error("height cutoff"));
  my(candidates=List());
  for(b=1,2,for(a=-7,7,
    if(gcd(a,b)==1 && issquare(a^3+9*b^6),listput(candidates,a/b^2));
  ));
  my(expected=Set([0,H[1],elladd(E,H,T)[1],ellsub(E,H,T)[1]]));
  if(Set(Vec(candidates))!=expected,error("generator candidates"));
  print("Rank 1, torsion order 3. Scaled x-coordinates below height log 8: ",expected);
};

factor_hints() = {
  my(hints=vector(42,i,[]));
  hints[9] = [1610657];
  hints[11] = [189751319];
  hints[12] = [1411667];
  hints[13] = [6691541, 312266779423, 849145673];
  hints[14] = [2661119, 2138387];
  hints[15] = [94497229349, 8006089409, 6072007741];
  hints[16] = [598668047, 15606659120399];
  hints[17] = [16847270205763763, 71764586963, 397102775939, 129650467];
  hints[18] = [1059749, 654119156609, 26996329];
  hints[19] = [9871943, 47586109, 1732711774831, 62936607928303,
               20968799376899809, 7180649897];
  hints[20] = [6710192160481, 3014734122462061, 1303537129199, 2241498193201,
               302122141, 181956413699];
  hints[21] = [464627280224420207, 17591869, 3484185820996728833];
  hints[22] = [1154152052818556257038436612979, 7284448528633, 717952833875189514862789, 470778940145053,
               582859839068839399189];
  hints[24] = [1161624817, 476246363759, 2445736285799, 5873024680176889,
               16430473, 14615406067445857, 169392634803008561272967, 1363939273,
               2437797309049];
  hints[26] = [192775237598583894833885922718673,
               9094758933940954161889, 59673041, 1019407427, 57490871638357,
               205189873754098273];
  hints[28] = [602305811087870607279230372391409,
               19744357, 13773817, 3234481, 2090509,
               21997647673, 303791510401, 65337354207721];
  hints[30] = [49675141,318859291,321336451,2923227736848830339,31463646079171507291,
    407426028778149190975786543156700461,
    380209855382869746605194647212768832612054410829890888064915945179251];
  hints[32] = [34414916638352449,204236713501635361,208663701020523743,720222322508044131169,
    3569453668342579300864703,49185050934686270827343423,275883994861792264262659441057,
    3506810488899209767370237800934259007393,
    8036463925221262593967117718045076196487397649172693256578418656272351416943321042228897];
  hints[34] = [5188333,229380761,59114523554492041,14174403994121449780393,
    117178486050729805793327282071,2346473381528216182247958079752731,
    2572616501791481757278617879059106212148487430929947];
  hints[36] = [34098193,129078793,226403857,124745795389,38204697532069,470936232220141,
    168143653742728427,119355991839717200119333,2400778011361738461694316099,
    891447568356175908448403559673,1453710491103940520729339583073,
    3009726861728008658279103222982201,29027727626384864875041902132850133,
    1193615943689053973394196605887258290146834055563317830481632924954192780567632264025423609093,
    1554719264107247429529717065770952750091792701094426280754477330792157480722582073988921894871043709];
  hints[38] = [2025279856947128749061,
               124466390277918751, 6139417, 455962984231526806591, 1029647,
               1033751, 62525395989523, 2269857394501393];
  hints[40] = [2077081,2582003159,1312298256188639,88627776900026279,
    15981420804852922975972079,4442238420267653608675618801,51089468961276209905361017561];
  hints[42] = [1091348302073967631, 69872420425594175678899,
               203910319, 39273740083, 2367842787084639223, 16279957492343,
               333626238020629, 5917627, 59180491, 28311736483,
               388220491, 34280414029, 38071729, 87280507,
               1453380606343, 2238152747419, 183410243820835474056645401];
  return(hints);
};

strip(a,b) = {
  my(g);
  while((g=gcd(a,b))>1, a/=g);
  return(a);
};

orbit(E,U,N) = {
  my(seen=6,rows=vector(N),heights=vector(N));
  for(n=1,N,
    my(t=(1-ellmul(E,U,n)[2]/24)/2,a=numerator(t),c=denominator(t));
    my(v=abs([a,c-a,c]),root);
    heights[n]=vecmax(v);
    for(i=1,3,
      if(!ispower(strip(v[i],seen),3,&root),error("noncube at rank ",n));
      v[i]=root;
    );
    rows[n]=v;
    seen*=vecprod(v);
  );
  return([rows,heights]);
};

\\ Split the H-rank m by gcd with CM poles. Correctness of the bounds
\\ uses only exact reconstruction and pairwise coprimality of the pieces.
split_cm(E,H,m,labels) = {
  my(z=Mod(x,x^2+x+1),rot=[z*H[1],H[2]],T=[0,24]);
  my(out=List(),left=vecprod(labels));
  for(a=1,2*m,for(b=0,a\2,
    if(a^2-a*b+b^2 != m*gcd(a,b),next());
    my(R=elladd(E,ellmul(E,H,a),ellmul(E,rot,b)));
    for(j=-1,1,
      my(S=elladd(E,R,ellmul(E,T,j)),d=denominator(lift(S[1]),1));
      for(i=1,3,
        my(v=gcd(gcd(left,labels[i]),d));
        if(v>1,listput(out,v);left/=v);
      );
    );
  ));
  if(left!=1,error("incomplete CM split at rank ",m));
  return(Vec(out));
};

certify(m,parts,hints) = {
  my(full=vecprod(parts),seen=1,distinct=1,count=0,unknown=List());
  for(i=1,#hints,
    if(full%hints[i] || !isprime(hints[i]),error("invalid hint at rank ",m));
  );
  for(i=1,#parts,
    my(c=parts[i],small=factor(c,10^6));
    if(gcd(c,seen)!=1,error("overlap at rank ",m));
    seen*=c;
    for(j=1,matsize(small)[1],
      my(p=small[j,1]);
      if(p<10^6,
        if(!isprime(p),error("composite small factor"));
        distinct*=p; count++; c=strip(c,p);
      );
    );
    for(j=1,#hints,
      my(p=hints[j]);
      if(c%p==0,distinct*=p; count++; c=strip(c,p));
    );
    if(c>1,
      if(isprime(c),distinct*=c; count++,
        if(ispower(c),error("perfect power residual at rank ",m));
        listput(unknown,c);
      );
    );
  );
  my(U=vecprod(Vec(unknown)),excess=full/(distinct*U));
  if(excess!=if(m==21,181,1),error("unexpected known excess at H-rank ",m));
  if((m<=22 || (m<=32 && m%2==0)) && U!=1,error("unresolved H-rank ",m));
  return([distinct,count,Vec(unknown)]);
};

\\ Exact floor in thousandths. Verify rounding by integer comparisons.
ratio_floor(a,b) = {
  my(u=a^1000,d=logint(u,b),v=b^d);
  if(v>u || v*b<=u,error("incorrect floor"));
  return(d);
};

verify() = {
  verify_generator();
  my(E=ellinit([0,576]),P=[-15/4,183/8],H=[12,48],hints=factor_hints());
  if(ellmul(E,H,2)!=P,error("doubling"));
  my(data=orbit(E,P,21),A=data[1],B=orbit(E,H,42)[1]);
  my(results=vector(42),residual=1,bound=10^8,step=500000);
  for(m=1,42,
    if(m>21 && m%2,next());
    my(v=split_cm(E,H,m,B[m]));
    if(vecprod(v)!=vecprod(B[m]),error("CM split product"));
    results[m]=certify(m,v,hints[m]);
    residual*=vecprod(results[m][3]);
  );
  if(valuation(B[21][1],181)!=2,error("181 at H"));
  forstep(i=1,bound,step,
    if(gcd(residual,vecprod(primes([i,i+step-1])))!=1,error("small residual factor"));
  );
  my(radlo=vector(21),viewer=readstr("docs/orbit-certificates.js"));
  if(#viewer!=25,error("viewer table length"));
  print("n   proved primes   residual digits   exp(E_n) >=   E_n/W_n <= (per mille)   log R_n/log H_n >= (per mille)");
  for(n=1,21,
    my(odd=n%2,fromH=if(odd,[B[n][2],B[n][1],B[n][3]],[1,1,1]));
    if(A[n]!=vector(3,j,fromH[j]*B[2*n][j]),error("label transport at rank ",n));
    my(v=results[2*n],D=v[1],count=v[2],C=v[3],M=vecprod(A[n]));
    if(odd,D*=results[n][1];count+=results[n][2]);
    my(K=M/(D*vecprod(C)));
    if(K!=if(n==21,181,1),error("known excess at P"));
    radlo[n]=D*bound^(2*#C);
    my(R=6); fordiv(n,d,R*=radlo[d]);
    my(low=ratio_floor(R,data[2][n]),high=1000-ratio_floor(radlo[n],M));
    if(n==21 && (low<859 || high>160 || count<48),error("rank 21 certificate"));
    if(viewer[3+n]!=Str("  ",[count,#C,high],if(n==21,"",",")),
       error("viewer certificate mismatch at ",n));
    print(n,"   ",count,"   ",apply(c->#digits(c),C),"   ",K,"   ",high,"   ",low);
  );
};

iferr(verify(),err,print(err);quit(1));
quit(0);
