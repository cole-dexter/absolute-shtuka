# Separating a contact by cubic descent

**Project derivation for independent review.** Three-descent gives a further factorization on our [fixed orbit](../orbits/DIVISION-DEPTH.md). For a prime index, even one inert in the CM field, a single label of a single half-rank contains **two disjoint sets of primes**, each carrying a full auxiliary height. One set consists entirely of primes split in the CM field. Over the CM field itself there are three sets of places. We can track these through ideal division and count their costs separately.

Write $W_n=\log R_n$ for the log radical of the full primitive triple, $L_n=2\log n$ and $J_n=\log L_n$. We obtain
$$
 \boxed{\quad
 W_n \ge
 \begin{cases}
    (7-o(1))L_nJ_n & \text{all indices},\\
    (11-o(1))L_nJ_n & \text{split prime indices},\\
    (21/2-o(1))L_nJ_n & \text{composite indices}.
 \end{cases}
 \quad} \tag{1}
$$
At every sufficiently large index we also force a split first contact at the label $O$. Even counting **split primes alone** at this label, including returns, we get coefficient 1 unconditionally by [a separate construction](#split-primes-alone-at-every-rank).

Here and below split means congruent to $1\bmod 3$ for a rational prime. At prime indices these bounds hold even after removing all the old primes, which have rank one. We use [the rational determinant](../heights/SPACED-RESIDUES.md#results) and [its Eisenstein extension](SHARP-SECTORS.md#a-finite-place-estimate-in-the-eisenstein-field). A lower bound on this scale leaves the [global height problem](../orbits/FIXED-ORBIT.md#what-remains-to-bound) open.

## A rational factorization

Use
$$
 E:y^2=x^3+9,\quad H=(3,6),\quad P=[2]H,\quad
 T=(0,3),\quad B_0=\{O,T,-T\},\quad h_0=\hat h(H).
$$
The original triple is obtained from $t([n]P)$ with $t=(1-y/3)/2$. At $p\ge5$ let $r_p(H)$ be the order of $\bar H$ modulo $B_0$ and $m_p=v_p(\ell_E(H))$ for $dx/(2y)$. Thus $m_p$ is also the normalized first depth for $P$. By [the local formula](../orbits/DIVISION-DEPTH.md#an-exact-local-formula) $p\mid R_n$ precisely when $r_p(H)\mid 2n$, and $p>r_p(H)$.

Take a positive integer $d$ prime to 3. Choose $b=\pm d$ with $b\equiv1\bmod3$. The elementary descent function $y-3$ has divisor $3[T]-3[O]$. We will prove below that
$$
          y([b]H)-3=3U_b^3,\qquad U_b\in\mathbf Q .
$$
In particular
$$
       y([b]H)=3(U_b+1)(U_b^2-U_b+1).
$$
Consider the group of good primes having $r_p(H)=2d$ and $[2d]\bar H=O$. These are exactly the primes where $\bar H$ has order $2d$, since $3\nmid 2d$. The point $[b]\bar H$ is a nonzero two-torsion point there, and $y([b]H)$ has valuation $m_p$ as $p>2d$. Writing $U_b=A/B$ in lowest terms with $B>0$, each such prime divides exactly one of
$$
                      A+B,\qquad A^2-AB+B^2 .
$$
Any prime $p\ge5$ dividing the second integer is split, since $-A/B$ is a primitive cube root of unity in its residue field.

Here are the two auxiliary parameters. In the last column $\rho(s)=\prod_{\ell\mid s}(1-\ell^{-2})$ over distinct prime factors and $d_{\rm odd}=d/2^{v_2(d)}$. The column gives the main term of the sum of $m_p\log p$ within the specified group, with error $o(d^2)$.

| Factor | Parameter $z$ | $h(z)$ up to $O(1)$ | Main term of the exact weight |
| --- | --- | ---: | ---: |
| $A+B$ | $-U_b$ | $h_0d^2$ | $h_0d^2\rho(d_{\rm odd})$ |
| $A^2-AB+B^2$ | $(U_b+1)^2/(3U_b)$ | $2h_0d^2$ | $2h_0d^2\rho(d_{\rm odd})$ |

The heights follow from the degree-three map $y$ and the displayed cube identity. We prove the last column by ideal inversion below, including a finer division of both weights by CM ideal. At the indicated primes $v_p(z-1)=m_p$ in the appropriate row. Both positive primitive triples, obtained from the numerator, denominator and their difference, have support inside $R_n$ whenever $d\mid n$. Indeed any contributing good prime requires $[b]\bar H$ to be $O$, $T$ or a nonzero two-torsion point, so $[2d]\bar H\in B_0$. Both 2 and 3 already divide $R_n$.

For example, when $d=n$ is a large prime and $W_n=o(L_n^2/J_n)$, each row separately costs at least $(1-o(1))L_nJ_n$ in distinct log weight. Apply [the individual exponent bound (2)](../heights/SPACED-RESIDUES.md#results) to each triple and sum over its row. The other five groups in [the half-rank sum](../heights/SPACED-RESIDUES.md#on-the-fixed-orbit) are disjoint from this group and still supply coefficient 5. This already gives the 7 of (1) at prime indices. It also forces at least one split contact in the indicated group at **every sufficiently large** index $d$ prime to 3, from the positive second weight alone, without a size assumption on the radical. The latter conclusion allows all such contacts to have repeated factors.

### Why this label?

For $3\nmid d$, the points used to treat all three labels at half-rank $2d$ can be written, up to negation, as $[b]Q$ with $Q=H,H+T,H-T$. Their starting ordinates are $6,-1,-15$. The three values of $y(Q)-3$ are $3,-4,-18$. Only the first is 3 times a rational cube. For the other two the equation $y([b]Q)=0$ in the analogous parameter would require a cube root of $3/4$ or $1/6$. Neither cubic has a rational root, and a quadratic extension cannot supply one either. The choice of the opposite sign gives the inverse cube class since $(y-3)(-y-3)=-x^3$. The class of 3 and its inverse are both distinct from those of $-4,-18$ and their inverses. This explains the scope of this particular factorization.

## Choosing the cube roots compatibly

Let $K=\mathbf Q(\zeta)$ for a primitive cube root of unity, $\mathcal O=\mathbf Z[\zeta]$, $\lambda=1-\zeta$. The CM action $[\zeta](x,y)=(\zeta x,y)$ fixes $B_0=E[\lambda]$. For each nonzero $g\in\mathcal O$ with $g\equiv1\bmod\lambda$ there is a rational function $R_g$ over $K$ satisfying
$$
            R_g(Q)^3=\frac{y([g]Q)-3}{y(Q)-3}. \tag{2}
$$
Indeed the divisor on the right is three times
$$
       [g]^*([T]-[O])-([T]-[O]).
$$
The latter divisor has class zero, since the dual endomorphism on $\operatorname{Pic}^0 E$ acts as $[\bar g]$ and $\bar g$ fixes $T$. A principal divisor defined over $K$ has a generating function over $K$ by descent, or by base change for its one-dimensional space of sections. The ratio on the right is regular and nonzero at $O$, with value $g^{-3}$ by the tangent action. Scaling the generator to have value $1/g$ there therefore gives (2). For an ordinary integer $g$ the same argument works over $\mathbf Q$. Evaluating at $H$ proves the rational cube identity above.

For $g$ odd, meaning $(2)\nmid(g)$, we impose a different normalization if needed. The function $R_g$ is invariant under $[\zeta]$, since its cube is invariant and its value at $O$ is nonzero. Multiplication by $g$ permutes the nonzero two-torsion points. At all three such points the cube in (2) is 1 and $R_g$ has the same value because $[\zeta]$ acts transitively. Scale by a cube root of unity to arrange
$$
                R_g(W)=1\quad(W\in E[2]\setminus\{O\}).
$$
For a rational odd $g$ the function over $\mathbf Q$ already satisfies this, by evaluation at the real two-torsion point. For odd $g,h\equiv1\bmod\lambda$ we now have
$$
              R_{gh}(Q)=R_h([g]Q)\,R_g(Q),
$$
by cubing and evaluating at a nonzero two-torsion point. In particular $R_{\zeta^j}=1$ for every $j$.

For any ideal $D$ prime to $\lambda$ choose a generator $g$ congruent to 1 modulo $\lambda$, possible by choice of sign. The remaining choices differ by a cube root of unity. Write $g=(-2)^e a$ with $a$ odd. Let $V_e$ be the unique rational cube root of $(y([(-2)^e]H)-3)/3$. Set
$$
                 U_g=R_a([(-2)^e]H)V_e.
$$
It is independent of the remaining generator choice. We have
$$
   U_g^3=\frac{y([g]H)-3}{3},\qquad
   U_{gh}=R_h([g]H)U_g\quad
             (h\text{ odd},\ h\equiv1\bmod\lambda). \tag{3}
$$
This construction accommodates all powers of 2 and agrees with the rational root when $D$ is generated by an integer.

**Compatibility at a prime.** At any $w\mid p\ge5$ where $[g]\bar H$ is a nonzero two-torsion point,
$$
                        U_{gh}\equiv U_g\pmod w .
$$
In fact $R_h$ is a unit in the local ring of the good model at this reduction point. The numerator and denominator of its cube in (2) are units there, since the morphism $[h]$ extends on the good model and carries that point to nonzero two-torsion. The local ring is normal so $R_h$ and its inverse are regular there. Evaluate along the unramified two-torsion lift to see that its residue is 1. This includes primes dividing the norm of $h$.

## The weight at each ideal and each cube root

Use the [ideal notation and prime weights](SHARP-SECTORS.md#a-formula-for-all-index-factorizations). At $w\mid p\ge5$ let
$$
 I_w=\operatorname{Ann}_{\mathcal O}(\overline{\phi(H)}),
                  \qquad \phi:E\longrightarrow E/B_0 .
$$
For $D=(g)$ prime to $\lambda$ write
$$
     \eta(D)=\prod_{\mathfrak q\mid D,\ \mathfrak q\nmid(2)}
                        (1-1/N\mathfrak q).
$$
Here $N$ is absolute ideal norm and the product uses distinct prime ideals. In particular $\eta((2)D)=\eta(D)$. For $\xi\in\{1,\zeta,\zeta^2\}$ consider
$$
 C(D,\xi)=\sum_{\substack{I_w=(2)D,\ [2g]\bar H=O\\ U_g\equiv-\xi\bmod w}}
                       m_p\log Nw .
$$
For every $\alpha>0$ we claim, uniformly,
$$
             C(D,\xi)=2h_0\,ND\,\eta(D)+O_\alpha((ND)^\alpha). \tag{4}
$$
In this expression and the proof $ND$ denotes $N(D)$. The factor 2 reflects the unnormalized sum over places of $K$.

**The full weight before inversion.** The canonical height and (3) give
$$
                      h(U_g+\xi)=h_0 ND+O(1).
$$
Compute this height from the poles of $1/(U_g+\xi)$. At a good place a positive order of $U_g+\xi$ requires $[g]\bar H$ to be nonzero two-torsion. The three roots are distinct in the residue field. Therefore the order at that place equals the order of $y([g]H)$ by (3), namely $m_p+\operatorname{ord}_w(g)$. Here $y$ has a simple zero with unit differential and the isometric formal logarithm after subtracting the torsion lift is $g\ell_E(H)$.

At the complex place and the places over 2 and 3 the cost is $O(\log^2(2ND))$ in total. To see this, at each such place
$$
  \log^+\frac1{|U_g+\xi|}
     \le \log^+\frac1{|y([g]H)|}+O(1)
     \le \tfrac12\log^+|x([2g]H)|+O(1).
$$
The first inequality follows by bounding the other two linear factors when $|U_g+\xi|<1$. For the second, $y$ has simple zeros precisely at the nonzero two-torsion points and $x\circ[2]$ has a double pole there. Apply compactness off their neighborhoods. The [fixed-point logarithm bounds in the ideal height proof](IDEAL-MASS.md#the-exact-ideal-and-the-estimate) apply to the fixed mark $H$ and multiplier $2g$. They use David's estimate at infinity and the formal logarithm at the two bad primes. Thus, after removing the terms $\operatorname{ord}_w(g)\log Nw$ which cost at most $\log ND$,
$$
      \sum_{U_g\equiv-\xi\bmod w,\ p\ge5}m_p\log Nw
                   =2h_0 ND+O(\log^2(2ND)).
$$

**Inversion.** If $[g]\bar H$ is nonzero two-torsion then $I_w\mid (2)D$ and $I_w\nmid D$. Since 2 is inert, $I_w=(2)D'$ for $D'\mid D$ with $D/D'$ odd. Take $D'=(g')$, choosing the same congruence modulo $\lambda$ as above. The multiplier $g/g'$ fixes $B_0$. Hence $[2g']\bar H=O$, and $[g']\bar H$ is nonzero two-torsion by exactness of $I_w$. Conversely these conditions at $D'$ give nonzero two-torsion at $D$ since $g/g'$ is odd. By (3) and its local compatibility the same $\xi$ occurs at both ideals. Consequently the last sum equals
$$
               \sum_{D'\mid D,\ D/D'\ {\rm odd}} C(D',\xi).
$$
Ideal Möbius inversion over the odd factors proves (4), since the number of ideal divisors is $(ND)^{o(1)}$. In particular the possible factor $(2)$ is omitted from the totient product even when $D$ is even. As $ND\,\eta(D)\gg\sqrt{ND}$ the error is relatively $o(1)$ for large norms.

### Returning to rational ranks

Let $r(D)$ denote the additive exponent of $\mathcal O/D$. Then $r((2)D)=2r(D)$ by the Smith factors of the lattice. For $3\nmid d$ and $r(D)=d$ we have $D\mid(d)$, with $(d)/D$ odd since 2 is inert. Thus $[2g]\bar H=O$ at $I_w=(2)D$ is equivalent to $[2d]\bar H=O$, and $U_g$ and $U_b$ have the same branch at $w$. Furthermore,
$$
         \sum_{r(D)=d} ND\,\eta(D)=d^2\rho(d_{\rm odd}).
$$
Indeed $ND\,\eta(D)$ is $\#(\mathcal O/D)^\times$ multiplied by $4/3$ when $d$ is even and unchanged otherwise. The sum of the unit counts over these ideals is $d^2\prod_{\ell\mid d}(1-\ell^{-2})$ by [the ideal count](IDEAL-MASS.md#how-many-new-primes-are-forced). This also follows by counting elements of additive order $d$ in $\mathcal O/(d)$ according to their annihilator.

Sum (4) over these ideals. The number of terms is $d^{o(1)}$. For $\xi=1$, divide by the field degree two to count rational primes once. For the quadratic factor combine $\xi=\zeta,\zeta^2$ and again divide by two. This proves both rational weights in the table, with errors $O_\alpha(d^\alpha)$ for every $\alpha>0$ after choosing a smaller exponent in (4).

## Counting the extra distinct primes

Here is the sharper general estimate. Write $m=n/3^{v_3(n)}$. Use the products $\mathcal P_K,\mathcal P_{\mathbf Q}$ of [the earlier coefficient formula](SHARP-SECTORS.md#a-formula-for-all-index-factorizations). Explicitly, for all ideals include the factor $2/3$ at $\lambda$ in $\eta$, keeping weight 1 at $(2)$ and $1-1/N\mathfrak q$ elsewhere. Then
$$
 \mathcal P_K(M)=\sum_{D\mid(M)}\eta(D),
       \qquad \mathcal P_{\mathbf Q}(M)=\sum_{d\mid M}\eta((d)).
$$
Along every sequence with $W_n=o(L_n^2/J_n)$,
$$
 \boxed{\quad
 W_n\ge (1-o(1))L_nJ_n
  \left\{\frac34\big(\mathcal P_K(2n)+\mathcal P_{\mathbf Q}(2n)\big)
     +\frac12\mathcal P_K(m)\frac{\log m}{\log n}\right\}.
 \quad} \tag{5}
$$
The error is relative to the whole expression. In particular when the coefficient in braces stays bounded the resulting asymptotic lower bound is unconditional. Any sequence violating it by a fixed fraction would have $W_n=O(L_nJ_n)$.

### The estimate for a single branch

Take $D=(g)\mid(m)$ with $r(D)\ge n^\epsilon$ for fixed $0<\epsilon<1/2$. Focus on $I=(2)D$, label $O$ at the generator $2g$. Use a separate parameter
$$
                         z=-U_g/\xi
$$
for each $\xi$. Its height $H_z=h_0ND+O(1)$ satisfies $\log H_z=\log ND+O(1)\asymp_\epsilon L_n$. At the places of $C(D,\xi)$, $p>2r(D)$, so $g$ is a unit and $\operatorname{ord}_w(z-1)=m_p$. In particular $\log Nw\ge(\log H_z)/3$ for large $n$ since $ND\le r(D)^2$.

We check [the two support hypotheses (2)](SHARP-SECTORS.md#a-finite-place-estimate-in-the-eisenstein-field). At any good place where $z$ is a nonunit, $[g]\bar H$ is $T$ or $O$, hence $I_w\mid D$ and $p\mid R_n$. The support sum of $\log Nw$ is therefore $\le 2W_n$. At both reductions the absolute order of $y-3$ is three times the formal parameter order. By (3),
$$
                 |\operatorname{ord}_w z|=m_p+\operatorname{ord}_w g .
$$
We have $m_p\log p\ll p^2$ from the original triple at its first rank, which is less than $p$, and $\operatorname{ord}_w(g)\log Nw\le\log ND$. This proves the second hypothesis too, uniformly for these parameters.

The Eisenstein estimate gives
$$
                  m_p\le (2+o(1))\frac{h_0 ND}{(\log ND) J_n}.
$$
Thus (4) forces at least $(1-o(1))\eta(D)(\log ND)J_n$ in distinct log norms in **each** of the three sets of places. For $D=(d)$ generated by an integer and $\xi=1$, double this lower bound by using the rational estimate for $z=-U_b$ instead, as in the first row of the table. This is valid for the individual exponents at the places of $K$ as all good primes are unramified.

### Accounting for overlaps

We replace only the contribution of label $O$ at these ideals in [the earlier sum (8)](SHARP-SECTORS.md#from-weighted-mass-to-a-distinct-prime-bound). All entries here include the field-degree normalization, in units of $\eta(D)(\log ND)J_n$ up to relative $o(1)$. The use of $\log ND$ in place of $\log N((2)D)$ affects only that error.

| Ideal $I=(2)D$, label $O$ | Former cost | New cost | Gain |
| --- | ---: | ---: | ---: |
| $D$ generated by a rational integer | $1$ | $(2+1+1)/2=2$ | $1$ |
| Other $D$ | $1/2$ | $(1+1+1)/2=3/2$ | $1$ |

The three branches partition the original places. The improved bounds use these places once, leaving every other ideal and label untouched. Summing over places first and dividing by two handles conjugate ideals as well as degree-two primes.

Thus the extra term is, up to relative $o(1)$,
$$
        J_n\sum_{\substack{D\mid(m)\\r(D)\ge n^\epsilon}}
                                    \eta(D)\log ND .
$$
Without the cutoff the sum after $J_n$ is $\mathcal P_K(m)(\log m+O(\log\log(3m)))$ by [the weighted divisor calculation](SHARP-SECTORS.md#the-two-weighted-divisor-sums). The omitted terms cost at most $2\epsilon\log n\cdot\mathcal P_K(m)$ since $ND\le r(D)^2$. Here $\mathcal P_K(m)\le\mathcal P_K(2n)$. Letting $\epsilon$ decrease to zero after taking limits proves (5), including when $m$ stays bounded.

## Uniform consequences

For $n=\ell^a$ with $a$ fixed and $\ell$ prime tending to infinity, (5) gives the following unconditional leading lower coefficients of $L_nJ_n$, with $o(1)$ losses.

| Index | $\mathcal P_K(2n)$ in the limit | $\mathcal P_{\mathbf Q}(2n)$ in the limit | Coefficient |
| --- | ---: | ---: | ---: |
| Inert $\ell$, $n=\ell^a$ | $2(a+1)$ | $2(a+1)$ | $7(a+1)/2$ |
| Split $\ell$, $n=\ell^a$ | $2(a+1)^2$ | $2(a+1)$ | $(a+1)(4a+7)/2$ |
| Inert $\ell$, $n=2\ell$ | $6$ | $6$ | $11$ |
| Split $\ell$, $n=2\ell$ | $12$ | $6$ | $35/2$ |

For the remaining composite indices we may restrict to $W_n\le11L_nJ_n$. The [rational divisor bound (7)](../heights/SPACED-RESIDUES.md#on-the-fixed-orbit) alone gives coefficient at least $(3/2-o(1))S_n$ with
$$
 S_n=\tau(2n)
   \prod_{\ell^a\parallel n,\ \ell\ {\rm odd\ prime}}
        \left(1-\frac{a}{(a+1)\ell^2}\right).
$$
For $\tau(2n)\ge9$, $S_n\ge72/\pi^2>7$. For $\tau(2n)=8$ the unbounded possibilities are $n=\ell^3$, $4\ell$ or $\ell q$ for distinct odd primes in the last case. At least one odd prime tends to infinity, and the other factor if present is at least $17/18$, so $S_n\ge8(17/18-o(1))>7$. If $\tau(2n)<8$ the only unbounded composite families are $\ell^2$ and $2\ell$ for odd primes $\ell$, already covered by the table. This proves (1).

**Counting just first contacts.** When $3\nmid n$ and $W_n=o(L_n^2/J_n)$, use the two rational rows at $d=n$ and [the other half-rank groups](../heights/SPACED-RESIDUES.md#on-the-fixed-orbit). Counting only $r_p(P)=n$ gives
$$
       \sum_{r_p(P)=n}\log p
        \ge \left((4+3\,\mathbf 1_{n\ {\rm odd}})\rho(n_{\rm odd})
                    -o(1)\right)L_nJ_n .
$$
Indeed half-rank $2n$ always occurs and now contributes four groups. Half-rank $n$ gives three more if $n$ is odd. In the finer [first-rank ideal sum](SHARP-SECTORS.md#comparison-and-first-ranks) the extra term is $(1-o(1))J_n\sum_{r(D)=n}\eta(D)\log ND$ for $3\nmid n$. At growing split prime powers $n=\ell^a$ with fixed $a$ this raises the first-rank coefficient from $9(a+1)/2$ to $6a+5$, under the same full-radical hypothesis. Indeed the two local exponents with maximum $a$ have total sum $3a^2+a$ over all choices. At $a=1$ the only old rank is one, so the full and first-rank coefficients in (1) agree unconditionally at prime indices.

These estimates leave a bounded coefficient at inert prime indices. They do not show that $W_n/(L_nJ_n)$ grows without bound at every index.

## Finite checks

Run [the Python check](../../scripts/check_cubic_sectors.py) with `python3 scripts/check_cubic_sectors.py`. It checks both rational auxiliary triples and their branch gcds at all 56 indices $d\le84$ coprime to 3. Direct group orders at good primes through 997 give 32 linear and 46 quadratic branch hits including returns. For $h=2\zeta-1$ and $s=1+2\zeta$ the chord law gives
$$
               R_h(Q)=\frac{81+(27-9s)y+s y^2}
                               {81-(3+2s)y^2}.
$$
The test evaluates the cube identity and the composed multipliers $h,\bar h$ with product 7 over split residue fields through 499, checking 664 compositions and 66 normalizations at two-torsion points. It also checks the embeddings for all 46 quadratic-branch hits and the order formula for the three six-torsion hits in the same range in [the split-prime proof below](#split-primes-alone-at-every-rank). These finite checks cover the indexing and arithmetic. The asymptotic weights and estimates use the arguments above.

## Split primes alone, at every rank

We can remove the small-radical hypothesis when counting a particular subset of **split** primes. The full radical of the original triple could be arbitrarily large in this argument.

Let $\mathcal A_n$ be the good primes with
$$
          r_p(H)=2n,\qquad [2n]\bar H=O,
$$
imposing one further condition when $3\nmid n$ that the prime belong to the quadratic branch $A^2-AB+B^2$ above with $d=n$. Put
$$
     \mathcal B_n=\coprod_{\substack{e\mid n\\(n/e,6)=1}}\mathcal A_e,\qquad
     G_n=\min\{2\log n,\ 2\log\ell_0\},
$$
where $\ell_0$ is the smallest prime divisor of $n$ outside $\{2,3\}$, taken as infinity if absent. Every prime in $\mathcal A_n$ has $r_p(P)=n$. All primes in $\mathcal B_n$ are split and have $[n]\bar P=O$. We claim
$$
 \boxed{\begin{aligned}
   \sum_{p\in\mathcal A_n}m_p\log p
      &=2h_0n^2\prod_{\ell\mid n,\ \ell\nmid 6}(1-\ell^{-2})
                               +O_\alpha(n^\alpha),\\
   \sum_{p\in\mathcal A_n}\log p
      &\ge (1-o(1))G_n\log G_n,\\
   \sum_{p\in\mathcal B_n}\log p
      &\ge (1-o(1))L_n J_n .
 \end{aligned}} \tag{6}
$$
The first statement holds for every $\alpha>0$. In particular **every sufficiently large rank** has a split first contact at label $O$ in the indicated half-rank. The second bound can always be combined with the elementary $\log p>\log(2n)$ there. A split prime may have arbitrary normalized depth in this calculation.

The device is a parameter whose **own finite divisor** at good primes has support only in $\mathcal B_n$. Its difference from 1 detects every prime of the same set at some place above that prime. Other places of the difference from 1 need no support bound.

### When 3 does not divide the index

Put $a=\sqrt[3]{3}$ real and $F=K(a)$, of degree 6 over $\mathbf Q$. Use the dual 3-isogeny from
$$
    E':Y^2=X^3-243,\qquad
    \widehat\phi(X,Y)=
       \left(\frac{X^3-972}{9X^2},
                    \frac{Y(X^3+1944)}{27X^3}\right)\in E .
$$
The standard formula can also be checked by substitution. This degree-three map takes the origin to the origin. The point
$$
     H'=(9+9a+3a^2,\ 27(a^2+a+2))
$$
is on $E'$ and maps to $H$. Thus $\hat h(H')=h_0/3$. Take $b=\pm n$ congruent to $1\bmod 3$ and $(X,Y)=[b]H'$. Then
$$
       U_b=\frac{Y-27}{3aX}
$$
by cubing, using $(Y-27)^3=Y(X^3+1944)-81X^3$, and comparing in the real embedding.

Write $w_i=3a^2\zeta^i$ for $i=0,1,2$, the roots of $X^3=243$. Take the parameter
$$
     z=\frac{X+2w_0}{X-w_2}\cdot\frac{w_1-w_2}{w_1+2w_0}.
$$
Its height is $H_z=(2/3)h_0 n^2+O(1)$. All differences $w_i-w_j$ for $i\ne j$ and $-2w_0-w_i$ are units at good places. At any good place with $z$ a nonunit, either $X$ reduces to $w_2$ and $Y$ to zero, or $X$ reduces to $-2w_0$ and $Y$ to $\pm27\sqrt{-3}$. In the former case $U_b$ reduces to $-\zeta^{-2}$ and in the latter to $(1\mp\sqrt{-3})/2$. All are roots of $U^2-U+1$. Thus $p\mid A^2-AB+B^2$. The good prime divisors of this integer are exactly $\mathcal B_n$, by the odd-multiplier compatibility in (3) and the order of $[b]\bar H$ being two. The absolute order of $z$ at a nonunit is at most $2(m_p+v_p(n))$ since the last quotient on $E'$ has zero and pole orders at most two and $\widehat\phi$ is étale at good primes.

Conversely take $p\in\mathcal B_n$. The point $[b]\bar H$ has order two. The three conjugates of $H'$ over $K$ are the entire fiber of $H$ under $\widehat\phi$. They are distinct by the formula for $H'$ and remain distinct after reduction and multiplication by $b$, since their differences are nonzero kernel points of order three. Therefore the three images of $[b]H'$ in a fixed algebraic residue field above $p$ exhaust the fiber of $[b]\bar H$. Exactly one point of that fiber has order two, since $\widehat\phi$ induces an isomorphism on two-torsion. Choose the embedding giving this reduction. Then $X$ reduces to some $w_i$ and $Y$ to zero, so $U_b$ reduces to $-\zeta^{-i}$. Hence $i\ne0$. We can exchange $\zeta$ and $\zeta^2$ while fixing $a$ to arrange $i=1$. At the resulting place $w$,
$$
          \operatorname{ord}_w(z-1)
          =\operatorname{ord}_w(X-w_1)
          =2v_p(y([b]H))=2(m_p+v_p(n)).
$$
Indeed $X-w_1$ has a double zero, and $y\circ\widehat\phi$ a simple zero with unit leading term there. The field $F$ is unramified at all good primes.

### When 3 divides the index

Now let $d=n/3$ and $Q=[d]H$. Consider the set of geometric torsion points
$$
    \mathcal D=\{W+S:\ W\in E[2]\setminus\{O\},
                           \ S\in E[3]\setminus B_0\}.
$$
It has 18 points of exact order six, with nine distinct abscissas $\beta_0,\dots,\beta_8$. The 3-division polynomial is $3x(x^3+36)$, so $x(S)^3=-36$ and $y(S)^2=-27$. The abscissas $x(W)$ are cube roots of $-9$. All points are defined over
$$
             F=K(\sqrt[3]{9},\sqrt[3]{36}),\qquad [F:\mathbf Q]=18.
$$
Indeed the two cube classes are independent over $K$, as seen from their valuations above 2 and 3. This gives degree nine over $K$ and independent cyclic permutations of the two triples of cube roots. The nine abscissas form one orbit over $K$, since $x(W+S)$ depends exactly on $W$ and the pair $\{\pm S\}$. The set is also stable over $\mathbf Q$. At every good prime $F$ is unramified and the nine roots are integral and distinct by prime-to-$p$ torsion reduction.

At $p\ge5$ the condition $\bar Q\in\mathcal D$ is exactly $p\in\mathcal B_n$. In one direction, if $\bar Q$ has order six then $\bar H$ has order $2e$ with $e\mid n$ and $(n/e,6)=1$, by the order formula for $[n/3]\bar H$. The unique subgroup of order three generated by $[2]\bar Q$ is different from $B_0$, so the order modulo $B_0$ is still $2e$. Conversely the same order calculation at $p\in\mathcal A_e$ with $(n/e,6)=1$ gives order six for $\bar Q$ and $[2]\bar Q\notin B_0$. In either case $[2]\bar Q$ is rational over $\mathbf F_p$ with ordinate squared $-27$, forcing $p$ split.

Put $f(x)=\prod_{i=0}^8(x-\beta_i)\in\mathbf Q[x]$. Explicitly, substituting the duplication formula in $x([2]Q)^3+36$ and removing the three abscissas of the nonzero three-torsion outside $B_0$ gives
$$
 f(x)=\frac{x^3(x^3-72)^3+2304(x^3+9)^3}{x^3+36}
             =x^9+2052x^6+3888x^3+46656 .
$$
The function $f(x(Q))$ has height $18h_0d^2+O(1)$. At good primes it has positive order precisely on $\mathcal B_n$, with value $m_p+v_p(d)$ there. Indeed the abscissa is unramified at these order-six points and the corresponding difference has the formal depth of $Q$ after subtracting the torsion lift. At infinity and at 2 and 3 the cost of the zeros is $O(\log^2(2n))$, since their local log proximities are bounded above by $\tfrac12\log^+|x([6]Q)|+O(1)$ by the same pole comparison used for (4). It follows that
$$
           \sum_{p\in\mathcal B_n} m_p\log p
                     =2h_0 n^2+O(\log^2(2n)).
$$
Inverting over the factors prime to 6 proves the first line of (6) for $3\mid n$. For $3\nmid n$ it was proved in the rational table.

To obtain the full factor of two in the local order, fix $S\in E[3]\setminus B_0$ and write $u_0,u_1,u_2$ for the abscissas of the nonzero two-torsion points. Put $x_*=x(Q-S)$ and use
$$
     z=\frac{x_*-u_1}{x_*-u_2}\cdot\frac{u_0-u_2}{u_0-u_1}.
$$
Its height is $H_z=2h_0d^2+O(1)$ since torsion translation preserves canonical height. Every good place with $z$ a nonunit lies over $\mathcal B_n$ and the absolute order is $2(m_p+v_p(d))$. For every prime in $\mathcal B_n$ some place has $\bar Q=\bar S+(u_0,0)$ by transitivity on $\mathcal D$ over $\mathbf Q$. Indeed complex conjugation supplies the additional change of sign on $y(S)$ beyond the orbit over $K$. There $\operatorname{ord}_w(z-1)=2(m_p+v_p(d))$ by the double zero of $x_*-u_0$. In both constructions we have the same cost
$$
                      [F:\mathbf Q]H_z=4h_0n^2+O(1).
$$

### Retaining just the first contacts

Put $L=\log n$, $J=\log L$ here. If $G_n<L/(20J)$, existence from the first line of (6) and $p>2n$ already give the second line. Otherwise the part of $n$ prime to 6 has $O(J)$ prime factors with multiplicity. Its divisor count is $L^{O(1)}$ and the product in (6) is $1-o(1)$.

We can suppose $\sum_{p\in\mathcal A_n}\log p\le3LJ$, since a larger sum suffices. In the [determinant with discarded divisors, (3)](EXACT-SECTORS.md#the-approximation-with-discarded-divisors) take $G=G_n$. Retain all places over 2 and 3 and the nonzero orders over $\mathcal A_n$. Their number is $O(J)$ since $p>2n$ in the latter set, and the sum of their log norms is $O(LJ)$. At all discarded places the sum of absolute orders times log norms is
$$
 \ll \log n+
    \sum_{\substack{e\mid n,\ e<n\\(n/e,6)=1}}e^2
                   \ll H_z e^{-G_n}L^{O(1)}.
$$
Here use the first line of (6) at the smaller ranks and $n/e\ge\ell_0$ if any occur. These are fixed fields and $\log H_z=2L+O(1)$, so the remaining hypotheses hold. Every target $p\in\mathcal A_n$ has a place $w$ as above with $\log Nw\ge L$ and $\operatorname{ord}_w(z-1)=2m_p$. Thus
$$
               m_p\le(2+o(1))\frac{h_0n^2}{G_n\log G_n}.
$$
Combining with the first line gives the second line of (6).

### A chain of distinct ranks

Finally remove from $n$ its prime factors outside 6, one at a time in increasing order with multiplicity. Let $n=n_0>n_1>\dots>n_k$ be this chain, ending at the part supported on 2 and 3, possibly 1. The sets $\mathcal A_{n_i}$ are disjoint subsets of $\mathcal B_n$. The quantities $G_{n_i}$ are twice the logarithms of the successive removed primes, followed by $2\log n_k$ at the last step. Thus they sum to $L_n$, taking $G_1=0$.

If $k>12J_n$, at least half of the first $k$ indices satisfy $\log n_i\ge\tfrac12\log n$, by the increasing order of the removed primes. One contact from each suffices for the third line. Otherwise, fix a small $\delta>0$ and omit bounded ranks below the threshold for the second line with coefficient $1-\delta$. Their total $G$ is bounded in terms of $\delta$. For the remaining at most $12J_n+1$ terms with sum $M=L_n-O_\delta(1)$, convexity gives
$$
         \sum G_{n_i}\log G_{n_i}
                    \ge M\log(M/(12J_n+1))=(1-o(1))L_nJ_n .
$$
Summing and then letting $\delta$ decrease to zero proves (6).
