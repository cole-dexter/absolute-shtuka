# The ramified and unramified parts of the division field

**Restriction to a larger field.** [Wild inertia](../descent/WILD-MARK.md#which-wild-extensions-actually-change-the-test) detects the last level with an unramified lift. Its value is unchanged over every torsion field, but on the field of a single division point the value grows to the larger of the original depth and the division exponent.

**Further result.** On this curve the [full group of equivariant class group maps](../orbits/FIXED-ORBIT.md#a-class-group-test-independent-of-the-division-point) recovers the depth at every prime power without imposing any extra relations on prime classes. The same note gives a uniform vanishing bound for (2) at the first-rank levels.

**Project theorem for the orbit of $3/128$.** The [discriminant of one inverse point](DIVISION-DISCRIMINANT.md) measures nearly all of the weighted contact depth. In its Galois closure we can separate the field of torsion from the translations of the inverse point. The extra layers that the radical misses then have an exact interpretation. They determine the degree of the largest unramified part of the translation extension.

For the marked curve put
$$
 K=\mathbf Q(\zeta_3),\quad \mathcal O=\mathbf Z[\zeta_3],\qquad
 E:y^2=x^3+576,\quad P=(-15/4,183/8).
$$
For a positive integer $M$ prime to $6$ write
$$
 [M]Y_M=P,\qquad F_M=K(E[M]),\qquad N_M=F_M(Y_M).
$$
For $p\mid M$ put $a_p=v_p(M)$, $k_p=v_p(\log_E P)-1$ in the frame $dx/(2y)$, $s_p=\min(a_p,k_p)$, $d_p=a_p-s_p$, and
$$
 S=\prod_{p\mid M} p^{s_p},\qquad
 b_p=\begin{cases}p & p\equiv1\bmod3,\\p^2 & p\equiv2\bmod3.\end{cases}
$$
The [local formula](../orbits/DIVISION-DEPTH.md#an-exact-local-formula) identifies $k_p$ with the divisibility depth of $P$ in $E(\mathbf Q_p)$. The following conclusions use the specified curve and mark.

1. The largest subextension of $N_M/F_M$ unramified at every finite prime is
   $$
   U_M=F_M([M/S]Y_M),\qquad
   \operatorname{Gal}(U_M/F_M)\simeq E[S].
   \tag{1}
   $$
   Its degree is $S^2$. For $M>1$, $N_M$ is the normal closure over $\mathbf Q$ of $\mathbf Q(Y_M)$.
2. For the logarithmic root discriminant restricted to $p\mid M$, the exact relative cost is
   $$
   \boxed{\quad
   D_M(N_M)-D_M(F_M)=
   \sum_{p\mid M}
    \frac{2(b_p^{2d_p}-1)}{(b_p^2-1)b_p^{a_p+d_p-1}}\log p .
   \quad}
   \tag{2}
   $$
   Here $D_M(F_M)=\sum_{p\mid M}(a_p-1/(b_p-1))\log p$. The relative extension has no other contribution to its different, including above 2 and 3.
3. There is a class group test using only reduction orders **away from $6M$**. Let $r_q$ denote the order of $\bar P$ in $E(\mathbf F_q)$ modulo the order-three boundary group. Let $C_M$ be the quotient of $\operatorname{Cl}(F_M)$ by the classes of all primes above rational primes $q\nmid6M$ with $(r_q,M)=1$. Then
   $$
   C_M\simeq E[S]
   \tag{3}
   $$
   compatibly with the action of $\operatorname{Gal}(F_M/K)$. At a split prime one may use just a single CM eigenspace and a smaller field.

For the first-rank product $M_n=\prod_{r_p=n}p^{1+k_p}$, each $d_p=1$. Thus the relative discriminant contribution in (2) is just $2\log p/b_p^{1+k_p}$ per prime. Meanwhile
$$
 \boxed{\quad 2E_n=\log[U_{M_n}:F_{M_n}]=\log\# C_{M_n},
 \qquad E_n=\sum_{r_p=n}k_p\log p .\quad}
 \tag{4}
$$
Even complete control of the relative different permits a large unramified extension. Equation (4) is a reduction of the [fixed-orbit height problem](../orbits/DIVISION-DEPTH.md#the-remaining-estimate-stated-as-a-division-problem), with no upper bound of order $o(n^2)$ established here.

## The local affine tower

Fix $p\mid M$, omit subscripts on $a,b,d,s$, and work over a finite unramified extension $B$ of the completion of $K$ at a place above $p$. We may enlarge $B$ by any finite unramified extension. This preserves inertia and the different in the normalization $v_p(p)=1$. Write $V_j$ for formal $p^j$-torsion and $V_0=0$. Let $\mathcal A$ be the completion of $\mathcal O$ at the chosen prime. It has residue size $b$. Then
$$
 V_j\simeq\mathcal A/p^j,\qquad
 T_j=B(V_j),\qquad
 \operatorname{Gal}(T_j/B)=D_j=(\mathcal A/p^j)^\times,\qquad
 u_j=\#D_j=(b-1)b^{j-1}\quad(j\ge1).
$$
Take $T_0=B$, $u_0=1$. In the split case the displayed torsion is the formal line, corresponding to the embedding acting on the tangent. In the inert case it is all of $E[p^j]$. Indeed the full geometric torsion has rank one over $\mathcal O/p^j$ by complex uniformization. At a split prime the other factor acts through an étale kernel since its generator has unit differential. At an inert prime the special fiber is supersingular. These facts give the description of $V_j$.

For clarity, the ramification computation uses only the following formal group facts. The series $[p]\,(z)$ in an integral parameter has first unit at degree $b$ and linear term $pz$. For a nonzero input of positive valuation $t$, the output valuation is $\min(bt,1+t)$ except possibly at equality. A primitive point of $V_j$ consequently has parameter valuation $1/u_j$. This forces degree at least $u_j$ even over an unramified base. Since the units of $\mathcal A/p^j$ already bound the orbit by $u_j$, its field is $T_j$ and is totally ramified. A primitive parameter is a uniformizer. The polynomial obtained by Weierstrass preparation of $[p^j]\,(z)/[p^{j-1}]\,(z)$ is Eisenstein. Its derivative at the root has valuation $j-1/(b-1)$ by invariance of the differential. Hence
$$
 v_p(\mathfrak D_{T_j/B})=j-\frac1{b-1}.
 \tag{5}
$$
[Formal parameter calculation](../descent/RAMIFIED-DESCENT.md#an-exact-ramification-test) · [Torsion different](DIVISION-DISCRIMINANT.md#a-local-minimum-with-a-torsion-correction)

After making $B$ sufficiently large, the completion of $F_M$ with $B$ adjoined is $T_a$. Prime-to-$p$ torsion is unramified, as are the lifts of the residue torsion in the other CM factor when $p$ splits. The completion of $N_M$ with $B$ adjoined is
$$
 R_{d,a}=T_a(Z_d),\qquad
 [p^d]Z_d=P_0,\qquad Z_j=[p^{d-j}]Z_d,\quad 0\le j\le d,
 \tag{6}
$$
where for $d>0$ one takes $P_0=\exp_E(p^{-s}\log_E P)$ of depth one. All $Z_j$ in (6) are formal. When $d=0$, $R_{0,a}=T_a$.

Indeed the inverse points at the primes of $M$ other than $p$ lie over an unramified extension by finite étaleness. The collection of inverse points for the prime-power factors generates the same field as the inverse points for $M$, by Bézout. For the $p$-power inverse points split off the torsion lift of the reduction of $P$, whose order is prime to $p$. Its $p^a$-division can be chosen in that torsion group. On the formal part a single solution is as in (6), and all others on the curve differ from the chosen solution by $E[p^a]$. This gives the fields claimed.

For $1\le j\le d$ the parameter of $Z_j$ has valuation $1/b^j$. The series $[p^j]\,(z)-z(P_0)$ gives an Eisenstein polynomial of degree $b^j$ with derivative of valuation $j$. Thus $B(Z_j)/B$ is totally ramified and its discriminant exponent is $j b^j$.

In fact $R_{d,a}/B$ is totally ramified Galois with group
$$
 G=H\rtimes D_a,\qquad H=V_d .
 \tag{7}
$$
Here inertia gives the whole group. For $d>0$ consider the affine action on the solutions of (6), choosing $Z_d$ as origin. The pure translations in inertia form a $D_a$-stable subgroup of $V_d$. If their image on $V_1$ under $[p^{d-1}]$ vanished, the inertia cocycle $\sigma Z_1-Z_1$ would factor through $D_a$. On that group any cocycle $c$ in $V_1$ satisfies $2c(g)=(1-g)c(-1)$ since $-1$ is central. Then a torsion translate of $Z_1$ would be inertia-fixed, impossible at parameter valuation $1/b$. Thus the residual translation subgroup is nonzero and is all of $V_1$ since the residue units act transitively. It follows that the translations are all of $V_d$ by Nakayama's lemma. This proves (7), including the case $a>d$.

## Computing all the conductors

We give the calculation directly in terms of lower ramification groups. Write $G_m$, $m\ge0$, for the lower groups of (7), with $G_0=G$. We use the following form of the different formula. For a subgroup $C\subseteq G$ with fixed field $J$,
$$
 v_B(\operatorname{disc}(J/B))=
 \frac1{|C|}\sum_{m\ge0}\bigl(|G_m|-|C\cap G_m|\bigr).
 \tag{8}
$$
Indeed the top extension is totally ramified, so a uniformizer generates its integer ring over either base. Its minimal polynomial derivative is the product of its differences from the other conjugates. The resulting top different exponents over $B$ and $J$ are $\sum_m(|G_m|-1)$ and $\sum_m(|C\cap G_m|-1)$. Subtract and use transitivity of the different, then divide by the relative index $|C|$. This proof works even for a nonnormal $J/B$.

Each $G_m$ is a product $H_m\rtimes D(m)$ of its translation subgroup and its linear projection. Indeed commuting an element with the scalar $-1$ gives twice its translation up to sign, and $2$ acts invertibly on the translations. Normality also implies $H_m=p^{t_m}H$ for some $0\le t_m\le d$, since the units act transitively at each exact order. For a finite set of indices $A$ define
$$
 w(A)=\sum_{m\in A}|G_m|/|G| .
$$

**Translation levels.** The sets $A_j=\{m:t_m<j\}$, $1\le j\le d$, are initial segments. In (8) for $J=B(Z_j)$, the index $[G_m:C\cap G_m]$ is the size $b^{\max(0,j-t_m)}$ of the orbit of $Z_j$. Hence
$$
 j b^j=\sum_{m\ge0}\frac{|G_m|}{|G|}
      \left(b^j-b^{\min(j,t_m)}\right).
$$
Subtract the same formula at $j-1$. The remaining factor in parentheses is $u_j$ on $A_j$ and zero elsewhere. This gives
$$
 w(A_j)=\frac{j b^j-(j-1)b^{j-1}}{u_j}
       =j+\frac1{b-1}.
 \tag{9}
$$

**Linear levels.** For each nontrivial character $\chi$ of $D_a$ put $B(\chi)=\{m:\chi(D(m))\ne1\}$. If $j$ is the least exponent such that $\chi$ factors through $D_j$, then
$$
 w(B(\chi))=j.
 \tag{10}
$$
Here are the details establishing (10). In (8) apply the formula to the fixed field of $\ker\chi$ inside $T_a$, inflating $\chi$ to $G$. Its discriminant exponent is the sum of $w(B(\psi))$ over the nontrivial powers $\psi$ in the cyclic group generated by $\chi$. Indeed the number of powers nontrivial on $D(m)$ is the order of $\chi$ minus that order divided by $|\chi(D(m))|$. This is precisely the factor multiplying $|G_m|/|G|$ in (8). The same computation in $T_a/B$ alone gives the same sum with the lower groups of $D_a$. By induction on the order of $\chi$ the individual weights agree. Proper-order powers are already accounted for, and all generators of the same cyclic character group have identical kernels.

It remains to compute this weight in $T_a/B$. For a primitive point $T\in V_a$, $z(T)$ is a uniformizer. If a unit $u\ne1$ satisfies $v_p(u-1)=r<a$, then
$$
 v_{T_a}\big(z([u]T)-z(T)\big)=u_a/u_{a-r}=b^r
$$
in integer valuation, since formal subtraction differs from parameter subtraction by a unit. Thus at index $0$ the full linear group acts. At $b^{r-1}\le m\le b^r-1$ for $1\le r<a$ the group is the kernel of reduction to $D_r$, of index $u_r$. Thereafter the group is trivial. A character of least exponent $j$ has weight
$$
 1+\sum_{r=1}^{j-1}\frac{b^r-b^{r-1}}{u_r}=j.
$$
This proves (10).

All characters of least exponent $j$ have the same initial segment $B_j$ by positivity of the weights. Put $B_0=\varnothing$ and $B_{a+1}=\mathbf Z_{\ge0}$. On $B_{r+1}\setminus B_r$ the characters trivial on $D(m)$ are exactly those factoring through $D_r$. Therefore $[D_a:D(m)]=u_r$ there, including the cases $r=0,a$. Equations (9) and (10) place $A_j$ strictly between $B_j$ and $B_{j+1}$.

**Relative conductors.** The lower groups over $T_a$ are $H_m$. A character of $H$ of exact order $p^j$ is nontrivial on $H_m$ precisely on $A_j$. Its Artin conductor exponent over $T_a$ is
$$
 \begin{aligned}
 c_j&=\sum_{m\in A_j}\frac{|H_m|}{|H|}
     =\sum_{m\in A_j}\frac{|G_m|}{|G|}[D_a:D(m)]\\
    &=1+\sum_{r=1}^{j-1}u_r+\frac{u_j}{b-1}
     =2b^{j-1}.
 \end{aligned}
 \tag{11}
$$
There are $u_j$ such characters. Summing over nontrivial characters gives the relative different exponent in the top integer valuation, since at each $m$ the total contribution is $|H_m|-1$. Dividing by $[R_{d,a}:B]=b^d u_a$ gives
$$
 v_p(\mathfrak D_{R_{d,a}/T_a})=
 \frac{\sum_{j=1}^d 2u_j b^{j-1}}{b^d u_a}
 =\frac{2(b^{2d}-1)}{(b^2-1)b^{a+d-1}} .
 \tag{12}
$$
The [Lean calculation](../../formal/WeakBreak.lean) checks the numerical deductions in (9), (11) and (12), taking the ramification inputs as hypotheses. The sum is empty when $d=0$. At $d=1$ all nontrivial relative characters have conductor two, and the relative lower groups at indices 0 and 1 equal $H$ while the second group is trivial. Thus the relative extension in this case is weakly ramified, even if $a$ is large. At $d>1$ the larger conductors in (11) are essential.

The local formulas (5) and (12) give (2) since each normalized different is the same at the places over a fixed $p$. At the first-rank level, $a=1+k_p$ and the full normal closure contributes $(a-1/(b-1)+2/b^a)\log p$. The minimum **Galois** realization of the divided formal logarithm locally needs $R_{1,1}$ after unramified extension by the [minimal Galois field argument](../descent/RAMIFIED-DESCENT.md#every-intermediate-field). Its normalized different is $1-1/(b-1)+2/b$. Their difference is
$$
 \left(k_p-\frac{2(1-b^{-k_p})}{b}\right)\log p .
$$
These are local Galois minima. No simultaneous global Galois realization of all the minimal local fields is assumed.

## The global inertia quotient

We spell out the two global image inputs, because degrees alone need not determine an unramified quotient.

**Linear and translation groups.** The CM action over $K$ puts the image on $E[M]$ inside $(\mathcal O/M)^\times$. Inertia at each prime of $K$ above $M$ realizes the entire corresponding unit factor by (5). It is trivial on every other factor, including the other factor over a split rational prime, by good reduction and étaleness. Hence
$$
 \operatorname{Gal}(F_M/K)=(\mathcal O/M)^\times .
$$
In particular this argument supplies the unit factors independently at every higher power.

We use the [rational primitivity calculation](DIVISION-DISCRIMINANT.md#why-every-inverse-point-has-degree-m2). Its finite input on the model $y^2=x^3+9$ is that a possible $p$-division $V$ of $(-15/16,183/64)$ with $p\ge5$ has $x$-height $H<2048$ in multiplicative notation, and only $x=0$ survives the height bounds for $V,2V,4V,8V,16V$. The [integer enumeration](../../scripts/check_average.py) checks these bounds and the surviving points are torsion. Thus $P\notin pE(\mathbf Q)$. Tracing from $K$ gives $P\notin pE(K)$ as well, since $(2,p)=1$.

For $p\mid M$, the translations over $F_M$ on the $p$-divisions of $P$ are nonzero. Otherwise the division cocycle would factor through the abelian linear image, where the central $-1$ argument from (7) would give a $K$-rational $p$-division. The translation image is stable both under the units and under complex conjugation since $P$ is rational. At inert primes it is therefore full. At split primes the independent units force it to be a sum of eigenspaces and conjugation exchanges those spaces, so it is again full. Lifting each projection by Nakayama and combining their coprime orders gives
$$
 \operatorname{Gal}(N_M/F_M)=E[M],\qquad
 \operatorname{Gal}(N_M/K)=E[M]\rtimes(\mathcal O/M)^\times .
 \tag{13}
$$
The affine action uses $Y_M$ as origin. It is faithful, and surjectivity onto the linear group together with all translations gives the semidirect product. For $M>1$ the full torsion field over $\mathbf Q$ contains $K$. Otherwise some element fixing the torsion would interchange $\zeta_3$ and its conjugate, forcing their difference of norm $3$ to kill $E[M]$. All $M$-divisions of $P$ are conjugates by (13), and their differences give all of $E[M]$. This proves the normal closure assertion.

**Inertia at the bad primes.** In fact both 2 and 3 split completely in $N_M/F_M$, meaning that every prime of $F_M$ over either rational prime splits. On the isomorphic model $y^2=x^3+9$, $x(P)=-15/16$ has negative 2-adic valuation. At 3, direct multiplication gives
$$
 x([3]P)=4040707888729/922637091600,\qquad v_3(x([3]P))=-2.
$$
Thus $P$ at 2 and $[3]P$ at 3 belong to the formal subgroup, where $[M]$ is invertible. At 3 use $(3,M)=1$ to recover an $M$-division of $P$ itself. One local inverse point suffices for splitting after adjoining the torsion.

**Inertia elsewhere.** At $q\nmid6M$ the inverse scheme is finite étale over the good local ring, so there is no ramification. At a prime over $p^a\parallel M$, (6) and (7) give the relative inertia group in $E[M]$ exactly. Under the projection to the $p$-part by $[M/p^a]$, it is $V_d$ inside $E[p^a]$. The other projections vanish by the same étaleness. At an inert prime this is all of $E[p^d]$. At a split prime it is one CM summand, and the conjugate prime gives the other. Thus the group generated by all finite inertia groups in $N_M/F_M$ is exactly
$$
 \prod_{p\mid M}E[p^{d_p}]=E[M/S].
$$
Its fixed field is (1), by applying $[M/S]$ to the affine action. This completes the unramified calculation. In particular, if every $k_p\ge a_p$ then **the entire translation extension** is unramified.

## One split prime at a time

Let $p=\pi\bar\pi$ split in $\mathcal O$, take $a\ge1$, and put
$$
 F_{\pi^a}=K(E[\pi^a]),\qquad
 Y_{\pi^a}=[\bar\pi^a]Y_{p^a},\qquad N_{\pi^a}=F_{\pi^a}(Y_{\pi^a}).
$$
Projection of (13) gives the full group $E[\pi^a]\rtimes(\mathcal O/\pi^a)^\times$ over $K$. Over $F_{\pi^a}$ the translation group is cyclic of order $p^a$. Its only possible ramification occurs at $(\pi)$, where the inertia subgroup is $E[\pi^d]$ for $d=a-\min(a,k_p)$. Indeed $\pi^a$ acts étale at $(\bar\pi)$ and the local splitting at 2 and 3 carries over. At $(\pi)$ the complementary isogeny $[\bar\pi^a]$ is invertible on the formal part. Equivalently, project the affine inertia of (7) to this summand. The projection retains the whole relative formal translation subgroup, and the full linear inertia acts faithfully on this same summand.

Consequently the maximum unramified subextension over $F_{\pi^a}$ has degree $p^{\min(a,k_p)}$. Its Galois group is $E[\pi^{\min(a,k_p)}]$, with the unit group acting by the natural CM character. When $k_p\ge a$, class field theory therefore gives a cyclic quotient of order $p^a$ of the class group of a field of degree just $2(p-1)p^{a-1}$ over $\mathbf Q$. The action on this quotient is the specified character. All primes above $6p$ split in the unramified subextension since $P$ is $p^{\min(a,k_p)}$-divisible over $\mathbf Q_p$ and has the required divisions at the bad primes.

We will also need the maximum unramified subextension of the **full** $N_{p^a}$ over this smaller $F_{\pi^a}$. It is the same one. In (13) the group over $F_{\pi^a}$ is
$$
 E[\pi^a]\times
   \big(E[\bar\pi^a]\rtimes(\mathcal O/\bar\pi^a)^\times\big).
$$
At $(\bar\pi)$ inertia acts trivially on the first factor's inverse points and surjects onto the second linear group. Its normal closure contains all translations of the second factor by commuting a lift of $-1$ with translations. It therefore contains that entire second factor. Killing all inertia first forces passage to $N_{\pi^a}$, where the preceding computation applies.

## An exact class group test away from the level

Write $F=F_M$, or take $M=p^a$ split and $F=F_{\pi^a}$. In both cases let $U$ denote the largest unramified subextension of $N_M/F$ computed above. It is abelian. For $q\nmid6M$ consider the condition
$$
                    (r_q,M)=1 .
 \tag{14}
$$
Then
$$
 \boxed{\displaystyle
 \operatorname{Cl}(F)\big/
 \langle[\mathfrak q]:\mathfrak q\mid q,\ q\nmid6M,\ (r_q,M)=1\rangle
 \ \simeq\ \operatorname{Gal}(U/F).}
 \tag{15}
$$
The subgroup in the denominator is unchanged if we take only the $q$ that also split completely in $F_M/\mathbf Q$, still taking **all** primes of $F$ above them. Thus one can use degree-one primes. Even in the one-summand version we use the full $F_M$ for this optional splitting condition.

**First inclusion.** Because $M$ is prime to 3, (14) means that the order of $\bar P$ itself is prime to $M$. It has an $M$-division in its own cyclic subgroup, lifting to a division over $\mathbf Q_q$ by étaleness. Over $F_M$ every inverse point is then locally rational. In the smaller field case, applying $[\bar\pi^a]$ to a rational $p^a$-division produces a $\pi^a$-division over the completion of $K$. Thus all primes in (15) split completely in $U/F$. The Artin map induces a surjection onto the right side, also with the extra splitting condition.

**Control one further digit.** Put $M^+=M\operatorname{rad}(M)$ and $A=N_M F_{M^+}$. The Galois group of $A/N_M$ is the entire kernel
$$
 \ker\big((\mathcal O/M^+)^\times\to(\mathcal O/M)^\times\big).
 \tag{16}
$$
Indeed in (13) for $M^+$ one can prescribe any linear element of this kernel and set the translation equal to zero, using compatible inverse points. Moreover the inertia subgroups of $A/N_M$ generate (16). Locally over $p^a\parallel M$ the extension after unramified enlargement is
$$
 T_{a+1}(Z_d)/T_a(Z_d).
$$
Both fields are totally ramified over $B$ by (7), with degree ratio $u_{a+1}/u_a=b$. Thus inertia realizes the entire kernel on that one formal factor. All other torsion factors are unramified there. At split primes the two places of $K$ supply the two factors independently. This proves the claim and shows that $A/N_M$ has no nontrivial unramified subextension.

**Converse.** Let $J/F$ be the subfield of the Hilbert class field corresponding to the quotient on the left of (15), imposing only the restricted set of splitting primes. The fields are totally imaginary, so no convention at real places is needed. We have $U\subseteq J$. If $J$ were not contained in $N_M$, then $JN_M/N_M$ would be a nontrivial unramified Galois extension. Unramifiedness survives this base change. By (16) it is linearly disjoint from $A$ over $N_M$. Choose an automorphism over $N_M$ nontrivial on $J$ and acting on $E[p^{a+1}]$ as the scalar $1+p^a$ for **each** $p^a\parallel M$. In the split case this prescribes both lines, which is crucial for the order of a rational reduction.

Extend the automorphism to a finite normal closure over $\mathbf Q$. By Chebotarev choose a prime of that closure above a rational $q\nmid6M$, unramified there, with precisely this arithmetic Frobenius. One can select the prime above $q$ to get the chosen representative of the conjugacy class. Then $q$ splits completely in $N_M$, so the reduction of $P$ is $M$-divisible in $E(\mathbf F_q)$. At each $p^a\parallel M$, the prescribed scalar on the next layer gives
$$
 E(\mathbf F_q)[p^\infty]=E[p^a](\overline{\mathbf F}_q).
$$
Indeed the fixed subgroup on $E[p^{a+1}]$ is exactly $E[p^a]$, excluding points of any larger $p$-power order. Multiplication by $M$ kills this entire primary group. Hence the order of $\bar P$ is prime to $M$, proving (14). Since the prime below in $F$ has degree one, its Frobenius in $J/F$ is the chosen nontrivial restriction. This contradicts its required splitting. Therefore $J\subseteq N_M$, and maximality gives $J=U$. This proves (15) for both choices of generators. Equivariance follows from conjugation of Frobenius and the affine action (13).

The established global inputs here are the Hilbert class field theorem and Chebotarev's density theorem, used only for existence of primes. See [Milne, Class Field Theory](https://www.jmilne.org/math/CourseNotes/CFT.pdf) and [Milne, Algebraic Number Theory](https://www.jmilne.org/math/CourseNotes/ANT.pdf).

## What a finite computation can certify

At a split prime one can bound the local excess with a field of a single character. If $A$ is any quotient of $\operatorname{Cl}(F_{\pi^a})$ obtained by killing **some** of the classes allowed in (15), then
$$
 \min(a,k_p)\le v_p(\exp A).
$$
If the right side is below $a$, this bounds $k_p$ itself. For an inert prime use $F_{p^a}$ and the two-dimensional quotient, so $2\min(a,k_p)\le v_p(\#A)$. These tests allow large primes without any hypothesis on their size. They need separate class group information. A large class number by itself does not force an exceptional prime.

On the original orbit put $M=M_n$. Every prime dividing $M$ exceeds $n$ since $3n\le\#E(\mathbf F_p)<3p$. Thus all primes over good $q$ of rank at most $n$ with $q\nmid M$ already give relations in (15). The primes above $M$ also split in $U_M/F_M$. At each such $p$, $P$ has a $p^{k_p}$-division over $\mathbf Q_p$, and the part of $S$ prime to $p$ is coprime to the order of $\bar P$ dividing $3n$. That part is invertible on the formal subgroup, so $P$ admits an $S$-division over $\mathbf Q_p$ by Bézout. Together with the splitting above $6$ this supplies additional classes one can kill in a finite upper-bound calculation.

A proof that the relevant quotients have logarithmic sizes $o(n^2)$ in (4) would settle the qualitative height comparison on this orbit. The local conductor calculation alone supplies no such bound. These conclusions use classical local fields, complex multiplication, Kummer theory and class field theory. They do not identify an unpublished definition of absolute shtuka.
