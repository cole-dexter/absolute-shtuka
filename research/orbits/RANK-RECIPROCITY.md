# A Frobenius congruence between ranks

**Project derivation on the fixed orbit.** At 181 the original mark has one extra layer of local divisibility. That forces a congruence on products of Frobenius elements from **other primes** at rank 181, and separately at each rank $181^s$. There are three such products at each rank, one for each label. They recover the original depth at 181 and even the same next nonzero digit after normalization.

The same calculation works with any prime $p\ge7$ in place of 181. In particular **every power of 7 has a new split prime at each label whose normalized depth is prime to 7**. At these primes the CM Frobenius also satisfies an exact divisibility test. We prove the congruence using a quotient of ordinates and the divisor of the $y$-coordinate. It gives restrictions on contact multiplicities. It does not bound their total excess or identify an unpublished construction.

[The general product formula](GENERAL-RECIPROCITY.md) extends the signed calculation to every nontrivial CM ideal. The [counting argument](../ranks/NEAR-RANKS.md) uses a different function to test one label at a time, for the generator as well as its double.

## Points, labels and the choice of Frobenius

Scale the original model by $(X,Y)=(4x,8y)$. Write
$$
 E:y^2=x^3+9,\qquad H=(3,6),\qquad
 P=[2]H=(-15/16,183/64),\qquad T=(0,3).
$$
The parameter is $t=(1-y/3)/2$. The boundary group $B=\{T,-T,O\}$ has labels $0,1,\infty$. For $d=0,1,-1$ put
$$
 H_d=H+[d]T,\qquad P_d=[2]H_d=P+[2d]T.
$$
The three halves in that order are $(3,6),(-2,-1),(6,-15)$. For $q\ge5$ let $r_q$ be the order of $\bar P$ modulo $B$ and put
$$
 k_q=v_q(\ell_q(P))-1,\qquad \eta=dx/(2y).
$$
Here $\ell_q$ is the logarithm in the frame $\eta$. This is the [usual depth](DIVISION-DEPTH.md#an-exact-local-formula) since scaling the model changes the differential by a unit at $q$. All three $\ell_q(H_d)$ equal $\ell_q(H)=\ell_q(P)/2$. We use the [rational half of the mark](../marks/RANK-CERTIFICATES.md#checking-the-generator) and the fact that $\bar P$ has order prime to $q$.

Take $K=\mathbf Q(\zeta)$, $\zeta^2+\zeta+1=0$, $\mathcal O=\mathbf Z[\zeta]$. The action $[\zeta](x,y)=(\zeta x,y)$ acts on the tangent by $\zeta$. For each place $v\mid q\ge5$ let $\alpha_v\in\mathcal O$ lift the endomorphism raising coordinates to the **residue cardinality** power.

* If $q$ splits, $\alpha_v$ has norm $q$, trace $q+1-\#E(\mathbf F_q)$ and **reduces to zero at $v$**. Indeed Frobenius commutes with the CM action on this special fiber, hence belongs to the quadratic field by the centralizer property of the endomorphism algebra. It is integral, so it belongs to the full CM ring acting on the original curve. Its zero differential puts it in the chosen prime ideal. The conjugate of $\alpha_v$ generates the other prime.
* If $q$ is inert, the residue cardinality is $q^2$. The trace of the $q$-power Frobenius is zero since cubing permutes $\mathbf F_q$. Its square gives $\alpha_v=-q$.

Thus $(\alpha_v)=v$ in either case. Since $T$ is fixed by Frobenius and its annihilator is $(1-\zeta)$, every $\alpha_v$ is $1$ modulo $1-\zeta$. This choice fixes the unit ambiguity in a prime generator. In particular at $7$ the two possibilities are $1+3\zeta$ and its conjugate. The first corresponds to $\zeta\mapsto2\bmod7$.

## The exact congruence

Fix a place over $p\ge5$ and let $\pi$ be its Frobenius generator as just defined. Use $v_\pi(\pi)=1$, so $v_\pi(p)=1$. For $s\ge1$ and $R=H_d$ or $P_d$, put
$$
 \beta_s(R)=
 \prod_{\substack{v\mid q,\ q\ge5,\ q\ne p\\
              \operatorname{Ann}_{\mathcal O}(\bar R\ {\rm at}\ v)=(\pi^s)}}
       \alpha_v^{\,1+k_q},
 \qquad
 U_{s,d}=\frac{\beta_s(P_d)}{\beta_s(H_d)^4}.
 \tag{1}
$$
The products are finite since these are poles of $x([\pi^s]R)$ modulo good primes. They count **places of $K$**. Each factor $\alpha_v$ is $1\bmod\pi^s$ since it fixes $\bar R$ and the annihilator is exact. The places for $H_d$ are a subset of those for $P_d$ since 2 is prime to $\pi$.

These factors come from one rank. A point with annihilator $(\pi^s)$ has ordinary order $p^s$, since $(\pi^s)\cap\mathbf Z=(p^s)$. Hence at every place in (1)
$$
                  r_q=p^s,\qquad [p^s]\bar P=[-2dp^s]T .
 \tag{2}
$$
Here passing to the quotient by $B$ preserves the order of $\bar P_d$. Varying $d$ gives each of the three labels once. For split $p$, (1) selects a specific CM annihilator within the label. In this case $q$ must split as well. At an inert $q$, the $q$-power Frobenius fixes each rational reduction and conjugates the CM action, so the annihilator would be conjugation-stable.

**Theorem.** Let $R_j=[\pi^j]H_d$, $j\ge0$. Except for $(p,d)=(5,-1)$,
$$
 \boxed{\qquad
 U_{s,d}=\frac{y(R_s)}{y(R_{s-1})},\qquad
 v_\pi(U_{s,d}-1)=s+k_p .
 \qquad}
 \tag{3}
$$
In particular $k_p>0$ if and only if $\beta_s(P_d)\equiv\beta_s(H_d)^4\bmod\pi^{s+1}$. For $p\ge7$ each label, independently, gives the same answer. There is also agreement of the leading digits. For $c_d=3x(H_d)^2/y(H_d)$ we have
$$
 \boxed{\qquad
 \frac{U_{s,d}-1}{c_d\pi^{s+k_p}}
       \equiv -\frac{\ell_p(H)}{\pi^{1+k_p}}
       \not\equiv0\pmod\pi .
 \qquad}
 \tag{4}
$$
At the exceptional pair the exact replacements are
$$
 U_{s,-1}=\frac{y(R_s)}{\pi\, y(R_{s-1})},\qquad
 v_\pi(U_{s,-1}-1)=2s\quad(\pi=-5).
 \tag{5}
$$
Here $k_5=0$ and (3)–(4) still hold at the other two labels.

## The divisor calculation

At a finite place $v$ put $b_v(R)=\max(0,-v(x(R))/2)$ in integer valuation. For $v\mid q\ge5$ we have
$$
                v(y(R))=b_v([2]R)-4b_v(R)
 \tag{6}
$$
for a nontorsion point. For a formal point of depth $m$, doubling preserves $m$ and $v(y)=-3m$. For integral coordinates a positive $y$-valuation means reduction to nonzero two-torsion. In the duplication formula $x([2]R)=9x(R)^4/(4y(R)^2)-2x(R)$ the numerator of the first term is then a unit. This proves (6) in all cases.

For $R=H_d,P_d$ and $q\ne p$, the difference
$$
 b_v([\pi^s]R)-b_v([\pi^{s-1}]R)
$$
vanishes unless the annihilator of $\bar R$ is exactly $(\pi^s)$. Indeed if the earlier reduction is already zero, $[\pi]$ acts invertibly on the formal group at $v$. Otherwise the first vanishing at this step forces the exact ideal by prime factorization. In that case the difference is $1+k_q$, since the formal logarithm is isometric over the unramified local base and $\pi$ is a unit there. Summing (6) with signs at the two successive levels proves equality of the fractional ideals of the products and ordinate quotient away from $6p$.

At the chosen place above $p$ the reductions of all $R_j$ equal $\bar H_d$ because we chose the Frobenius at the specified place. This proves that the ordinates are units there except when $(p,d)=(5,-1)$. At the other prime over a split $p$, the reduction of $H_d$ has order prime to $p$ by the residue group order bound. Multiplication by $\pi^j$ preserves its order since $\bar\pi^j\pi^j=p^j$. It cannot become the identity or a two-torsion point since $H_d$ has integral coordinates and unit ordinate there. This also excludes any contribution from that other prime.

### Checking the bad places

We check the coordinates on the displayed model, even at a place where it need not be minimal. For an integral point $A$ and a point $Z$ in the formal disk at infinity, the expansions in $z=-x(Z)/y(Z)$ begin
$$
 x(A+Z)=x(A)+2y(A)z+O(z^2),\qquad
 y(A+Z)=y(A)+3x(A)^2z+O(z^2).
 \tag{7}
$$
The coefficients are integral even when $A$ meets a singular point of the reduced cubic. Indeed $x(Z)=z^{-2}(1+O(z^6))$ and $y(Z)=-x(Z)/z$ follow by solving the equation with unit leading term. The chord formula only inverts the unit series $z^2(x(Z)-x(A))$ after removing powers of $z$. The negative terms cancel. Thus (7) does not require an addition law on the singular points of the special fiber.

* **Above 2.** Write $\pi^j\equiv\zeta^i\bmod2$ using $\mathbf F_4^\times$. Both endomorphisms fix $T$, so $R_j-[\zeta^i]H_d$ is an integral CM multiple of $[2]H=P$. Its parameter has valuation at least two because $x(P)=-15/16$ and the integral CM action preserves the formal filtration. Therefore $y(R_j)\equiv y(H_d)\bmod4$ by (7). In order $d=0,1,-1$ the valuations are $1,0,0$ throughout.
* **Above 3.** Write $\lambda=1-\zeta$ and $v_\lambda(3)=2$. A chord computation gives $x([\lambda]H)=-7/(3\zeta)$, so $[\lambda]H$ is formal. Since $\pi^j\equiv1\bmod\lambda$ and $[\pi^j]T=T$, the difference $R_j-H_d$ is formal. For $d=1$ the ordinate remains a unit by (7). For $d=0,-1$ we have $v_\lambda(x(H_d))=v_\lambda(y(H_d))=2$. Equation (7) gives $v_\lambda(x(R_j))\ge2$, and $y(R_j)^2=x(R_j)^3+9$ then gives $v_\lambda(y(R_j))=2$.

Thus both bad places cancel from the ordinate quotient.

## Reading the local digit

For $(p,d)\ne(5,-1)$ the coordinates $x(H_d),y(H_d)$ are units at $\pi$. The point $D=R_s-R_{s-1}$ is formal there with
$$
             \log_E D=\pi^{s-1}(\pi-1)\ell_p(H).
$$
Its parameter therefore has valuation $s+k_p$ and agrees with the logarithm modulo the next power of $\pi$. Apply (7) at $R_{s-1}$ and use $R_{s-1}\equiv H_d$ at this place. This yields
$$
 \frac{y(R_s)}{y(R_{s-1})}-1
    \equiv -c_d\pi^{s-1}\ell_p(H)\pmod{\pi^{s+k_p+1}}.
$$
In particular the ordinate quotient is $1\bmod\pi$. By the preceding ideal calculation it agrees with (1) up to a global unit. Both quantities are $1\bmod\pi$ and reduction is injective on the six units of $\mathcal O$ at $p\ge5$. This proves (3) and (4), including the choice of sign.

### A correction at 5

At $p=5,d=-1$, the point $H_{-1}=(6,-15)$ reduces to nonzero two-torsion. Its double has formal depth one by (6), also verifying $k_5=0$. Lift this reduction to $D_2=(x_0,0)\in E(\mathbf Q_5)[2]$ by Hensel. Since $\pi=-5$ fixes $D_2$, write $R_{s-1}=D_2+\exp_E(t)$ with $v_5(t)=s$. The parameter for $R_s$ in these logarithmic coordinates is $\pi t$.

The analytic ordinate $Y(t)=y(D_2+\exp_E(t))$ is odd and satisfies
$$
                 Y(t)=3x_0^2t+6x_0^3t^3+\cdots .
$$
Indeed differentiation is given by $x'=2y,\ y'=3x^2$. Every derivative at zero is integral, so the coefficient of $t^m$ has valuation at least $-v_5(m!)$. For $m\ge5$ we have $(m-1)s-v_5(m!)>2s$ by $v_5(m!)\le(m-1)/4$. Hence
$$
 \frac{Y(\pi t)}{\pi Y(t)}-1
        \equiv 2x_0(\pi^2-1)t^2\pmod{5^{2s+1}} .
$$
Its valuation is exactly $2s$. The missing factor $\pi$ removes the valuation one of the raw quotient at the place excluded from (1). The same ideal and unit argument now proves (5).

## One prime at every label

For a place in the product for $P_d$ its exponent in $U_{s,d}$ is $(1+k_q)$ or $-3(1+k_q)$ according as it is absent from or present in the product for $H_d$. In either case the factor $1$ or $-3$ is a $p$-unit. For $p\ge7$, every $s\ge1$ and **each** $d$ there is a place in (1) with
$$
 \boxed{\qquad
       v_p(1+k_q)+v_\pi(\alpha_v-1)-s\le k_p .
 \qquad} \tag{8}
$$
Both summands $v_p(1+k_q)$ and $v_\pi(\alpha_v-1)-s$ are nonnegative. Indeed $\alpha_v\equiv1\bmod\pi^s$ and raising it to a nonzero integer power $m$ adds exactly $v_p(m)$ to its distance valuation from 1 by the binomial theorem. If every factor violated (8), the product would be $1\bmod\pi^{s+k_p+1}$, contradicting (3). This also proves that the product cannot be empty. The two ordinary cases at $5$ have the same result, and the exceptional case has right side $s$ by (5).

For $k_p=0$ the witnessing prime satisfies both $p\nmid(1+k_q)$ and $\alpha_v\not\equiv1\bmod\pi^{s+1}$. When $p$ splits the three witnesses are split primes. They are distinct because (2) gives distinct labels. When $p$ is inert, one may group the conjugate places first. The two Frobenius elements over a split $q$ multiply to $q$ and both places occur with equal exponents. An inert $q$ contributes $-q$. Thus one may replace $v_\pi(\alpha_v-1)$ in (8) by
$$
                       v_p(q-\chi_K(q)),
$$
where $\chi_K(q)=1$ for split $q$ and $-1$ for inert $q$. For instance every rank $11^s$ has a prime at each label with $11\nmid 1+k_q$ and $v_{11}(q-\chi_K(q))=s$.

A related test uses the first digit of the product directly. If $\epsilon_v$ is $1$ or $-3$ as above, then away from (5)
$$
 \sum_{v\ \text{for }P_d}
       \epsilon_v(1+k_q)\frac{\alpha_v-1}{\pi^s}
     \equiv -c_d\frac{\ell_p(H)}{\pi}\pmod\pi .
 \tag{9}
$$
This follows by expanding (1) modulo $\pi^{s+1}$ and using (4). Thus the three weighted Frobenius sums all vanish precisely at a locally divisible $P$ at $p$. At $p=181$ they vanish for every $s$, and (4) determines the next digit of the **product**. At $s=1$ that next digit need not be given by a linear sum since cross terms may already contribute.

The [odd-depth theorem](../ranks/SPLIT-COUNT.md) fixes a modulus for the depths and varies a large prime multiplier. Here we can hold the prime fixed and take every power, with a simultaneous condition on Frobenius. Neither result forces $k_q=0$. In particular $p\nmid 1+k_q$ still allows $k_q=1$.

## Reproducing the products

Run `gp -fq scripts/verify_reciprocity.gp`. The [verifier](../../scripts/verify_reciprocity.gp) checks the direction of the split Frobenius, both bad places, the quotient of ordinates, the exact valuations and the common digit in (4). For $s=1$, $p=5,7,13$, it factors the relevant denominators, verifies annihilators over the residue fields and computes the exponents independently by rational multiplication by $p^s$. Here are some of the results. Each list records the rational primes supporting the denominator product $\beta_s(P_d)$ at the chosen prime $\pi$.

| $\pi$ | $d$ | $q$ | $\beta_1(H_d)$ | $\beta_1(P_d)$ | $v_\pi(U_{1,d}-1)$ |
| --- | ---: | --- | --- | --- | ---: |
| $-5$ | $-1$ | $26309,734969629321$ | $-26309$ | $-19336315977806189$ | 2 |
| $-5$ | $0$ | $271,3449,14879,2263171$ | $-3449$ | $31474120159374811$ | 1 |
| $1+3\zeta$ | $-1$ | $13,19,968311$ | $7+18\zeta$ | $16009+1152\zeta$ | 1 |
| $1+3\zeta$ | $0$ | $67,73,103,547$ | $-9-2\zeta$ | $1125+17134\zeta$ | 1 |
| $1+3\zeta$ | $1$ | $127,14109103$ | $-13-7\zeta$ | $31991-16009\zeta$ | 1 |

**Without large factorizations.** For $R=H_d$ or $P_d$, form the quotient of the denominator ideals of $x([\pi^s]R)$ and $x([\pi^{s-1}]R)$. Away from $6p$ this is $(\beta_s(R)^2)$ by the proof of (6). At the bad places the verifier checks that the denominators cancel, and for $p=5,d=-1,R=P_d$ it removes the extra $\pi^2$. If $x=(a+b\zeta)/c$, the denominator ideal is $(c)/(c,a+b\zeta)$. The script computes an integral basis of $(c,a+b\zeta)$, reduces it and certifies a generator by equality of norms. To recover $\beta_s(R)$ it chooses the unique associate of the resulting square generator congruent to $1\bmod\pi$, takes an exact square root and fixes the sign by the same condition. This method uses the abscissas to compute the product and compares it to the ordinates. It does not identify every individual prime factor in the large cases.

The checks cover all three labels for
$$
             p^s=5,5^2,7,7^2,7^3,11,13,181,181^2 .
$$
At $\pi=4+15\zeta$ of norm 181, all three valuations are 2 for $s=1$ and 3 for $s=2$. **All six normalized leading digits are 71.** Independently, the verifier computes $k_p$ and the digit of $\ell_p(H)$ using the formal parameter of $[m]H$ for $m$ its reduction order, prime to $p$. Here $m=63$ and $\ell_{181}(H)/181^2\equiv150\bmod181$. Since $181/\pi=\bar\pi\equiv-7\bmod\pi$, the prediction in (4) is $-150\cdot49\equiv71\bmod181$. Thus the same extra layer detected at [rank 21](DIVISION-DEPTH.md#an-exact-local-formula) constrains the Frobenius products at ranks 181 and 32761.

**Scope.** These congruences connect weighted products at a prime-power rank to a local divisibility depth at a different rank. Opposing powers in the quotient can cancel. The congruences give no upper bound of order $o(n^2)$ on the [missing excess](FIXED-ORBIT.md#what-remains-to-bound).
