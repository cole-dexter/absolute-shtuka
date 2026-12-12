\\ Run gp -fq scripts/verify_order_bits.gp
\\ One bit per prime on E_-445. Use the same good primes as the division
\\ test. For decoding, expose only the prime and the target order parity.
\\ The decoder compares with P_j = U + [2j]V for 0 <= j < 32.


\\ Encode a synthetic target using direct point orders. The candidate
\\ calculation below independently projects to the 2-primary subgroup.
encode(E,j,limit) = {
  my(out=List(),P=elladd(E,[0,0],ellmul(E,[-17,51],2*j)));
  forprime(q=2,limit,
    if((30*E.disc)%q==0,next);
    my(F=ellinit(E[1..5],q));
    my(T=if(denominator(P[1])%q==0,[0],P*Mod(1,q)));
    listput(out,[q,ellorder(F,T)%2])
  );
  return(Vec(out))
};

decode(E,data) = {
  my(bins=vector(6),diff=vector(6),first=vector(6),masks=vector(6,i,2^32-1));
  my(firstUnique=0,all=2^32-1,parities=vector(32));
  my(classes=vector(32,i,all));
  for(i=1,#data,
    my(q=data[i][1],bit=data[i][2],F=ellinit(E[1..5],q),ab=ellgroup(F));
    my(size=prod(k=1,#ab,ab[k]),n=valuation(size,2));
    if(!n,if(!bit,error("even order in an odd group"));next);
    my(cyclic=sum(k=1,#ab,ab[k]%2==0)==1);
    my(R=ellmul(F,[0,0],size>>n),S=ellmul(F,[-17,51],2*(size>>n)),mask=0);
    for(j=1,32,
      parities[j]=(R==[0]);
      if(parities[j]==bit,mask+=2^(j-1));
      R=elladd(F,R,S)
    );
    \\ In parallel partition all 32 candidates by their observed words.
    for(j=1,32,
      classes[j]=bitand(classes[j],if(parities[j]==bit,mask,2^32-1-mask))
    );
    all=bitand(all,mask);
    if(!all,error("no compatible candidate at q=",q));
    if(!firstUnique && hammingweight(all)==1,firstUnique=q);
    if(cyclic && n<=6,
      bins[n]++;
      masks[n]=bitand(masks[n],mask);
      if(parities[1]!=parities[2],diff[n]++;if(!first[n],first[n]=q));
      \\ P_0 vs P_1 always agree if the 2-part has order 2.
      if(n==1 && parities[1]!=parities[2],error("first bit"));
      \\ Check all 32 profiles repeat with the predicted period.
      for(j=1,32-2^(n-1),
        if(parities[j]!=parities[j+2^(n-1)],error("period at q=",q)))
    )
  );
  print("sample: ",#data,", first unique at ",firstUnique);
  for(n=1,6,
    my(rate=2/2^n*(1-2/2^n));
    print("cyclic order ",2^n,", primes ",bins[n],", U vs U+2V: ",diff[n],
          ", density x count ",rate*bins[n],", first witness ",first[n],
          ", candidates from this stratum ",hammingweight(masks[n]))
  );
  print("decoded index: ",if(hammingweight(all)==1,valuation(all,2),-1));
  print("distinct order-parity profiles: ",#Set(classes));
  my(tied=select(j->hammingweight(classes[j+1])>1,vector(32,i,i-1)));
  print("unresolved indices: ",tied);
  return([all,firstUnique,tied])
};

certificate(E,firstUnique) = {
  my(F=ellinit(E[1..5],firstUnique));
  if(firstUnique!=66239 || ellgroup(F)!=[65856] ||
     ellorder(F,[0,0])!=32928 || ellorder(F,[-17,51])!=21952 ||
     ellorder(F,elladd(F,[0,0],ellmul(F,[-17,51],26)))!=1029,
     error("one-prime certificate"))
};

\\ Follow-up, separate from the original sample. At primes where 64
\\ does not divide the group size, the difference [32]V has odd order.
separate(E,tied) = {
  if(tied!=[12,28],error("expected one pair"));
  forprime(q=100001,1000000,
    my(F=ellinit(E[1..5],q),size=ellcard(F));
    if(size%64,next);
    my(orders=apply(j->ellorder(F,elladd(F,[0,0],ellmul(F,[-17,51],2*j)),size),tied));
    if(orders[1]%2!=orders[2]%2,
      print("first separating prime ",q,", group ",ellgroup(F),", orders ",orders);
      return(q)
    )
  );
  error("pair still unresolved")
};

test() = {
  my(E=ellinit([0,0,1,-445,0]),j=13);
  if(E.disc!=31*37*1777*2767,error("curve"));
  my(data=encode(E,j,100000));
  my(result=decode(E,data));
  if(#data!=9585 || result[1]!=2^j,error("decoding failed"));
  certificate(E,result[2]);
  if(separate(E,result[3])!=220147,error("separating prime"))
};
iferr(test(),err,print(err);quit(1));
quit(0);
