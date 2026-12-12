# What the interpolation determinants measure at a rank

**Project result.** The complete linear systems on the elliptic quotient give an exact test of a determinant approach to the [missing height inequality](../orbits/DIVISION-DEPTH.md). All their determinantal ideals on consecutive multiples can be calculated, including the intermediate minors. Their sizes measure full depth.

There is a sharp limitation to using those sizes. On the **same curve** we construct two families of local points, one point at each good prime. Both satisfy the same [mass estimates for every CM ideal and every label](../ranks/IDEAL-MASS.md) as the rational mark. Even their first-contact masses can match the rational mark to any prescribed inverse polynomial accuracy at all sufficiently large ranks. In one family the excess vanishes. In the other it accounts for asymptotically all the weight, with practically all the weight at primes whose logarithms are of order $(\log n)^2$.

The local points in this construction are chosen separately. There is no assertion that they are the completions of one rational point. This is a test of the information in the estimates. It preserves the elliptic group, its CM action, the local lifts, and the asymptotics of these determinants. It does not preserve the exact global integers or the archimedean coordinates of the rational orbit.

## All determinantal ideals

Take $E:Y^2=X^3+576$, $B=\{O,(0,\pm24)\}$, and the [quotient](../ranks/CM-CUTOFF.md) $\phi:E\to E'=E/B$. Use $P=(-15/4,183/8)$, or more generally one nontorsion $P_p\in E(\mathbf Q_p)$ at each $p\ge5$. Write $Q_p=\phi(P_p)$ and
$$
 r_p=\operatorname{ord}(\bar Q_p),\qquad
 e_p=v_p(\ell(P_p))=1+k_p,
$$
using the invariant differential as in the [local formula](../orbits/DIVISION-DEPTH.md#an-exact-local-formula). Assume each rank has finite support. Define integers
$$
 B_d=\prod_{r_p\mid d}p^{e_p+v_p(d)}.
$$
For the rational mark these are the square roots of the good parts of the denominators of $x([d]Q)$, by the formal logarithm. In particular all $B_d$ can be defined for either kind of input.

Fix $m\ge1$ and $b>m$. Over $\mathbf Z_p$ take the complete system of sections of $\mathcal L=\mathcal O(b[O])$ on the good elliptic model of $E'$. Evaluate in the fibers at
$$
 O,\ Q_p,\ [2]Q_p,\dots,[m-1]Q_p.
$$
Use integral bases for the sections and fibers. Write $\Delta_j$ for the positive integer prime to $6$ whose $p$-valuation is the minimum valuation of the $j$-rowed minors. With $\Delta_0=1$,
$$
 \boxed{\displaystyle
 \Delta_j=\prod_{d=1}^{j-1} B_d^{\,j-d},\qquad
 \frac{\Delta_j}{\Delta_{j-1}}=\prod_{d=1}^{j-1}B_d
 \quad(1\le j\le m).}
 \tag{1}
$$
The second expression gives the individual Smith factors. Both formulas are independent of $b$ in this range.

**Proof.** Select $j$ evaluation points and let $Z$ be the sum of their sections as an effective Cartier divisor, retaining intersections. The restriction to $\mathcal L|_Z$ is onto. Indeed $\mathcal L(-Z)$ has positive degree on the special fiber, so its first cohomology vanishes by genus one duality there, and over $\mathbf Z_p$ by the reduction exact sequence and Nakayama. The index in the direct sum of the individual fibers has valuation equal to the sum of the pairwise intersection lengths. To see this add a section $S$ to $Z_0$. The kernel of restriction from $Z_0+S$ to $Z_0$ is $\mathcal L(-Z_0)|_S$. In the fiber at $S$ the index of this kernel has length $S\cdot Z_0$. These divisors are finite over the base, so the lengths add on global sections. Thus the fixed-row maximal minors generate an ideal of exactly that valuation.

For indices $i<i'$ the intersection length is zero unless $r_p\mid i'-i$. Otherwise it equals $e_p+v_p(i'-i)$ by translation, the formal logarithm and $p\nmid r_p$. Hence the row cost is $e_p$ times the number of pairs equal modulo $r_p$, plus the pair counts modulo $r_pp^a$ for all $a\ge1$. For each modulus separately, the sum of $\binom c2$ over residue class sizes $c$ is minimized by sizes differing by at most one. Consecutive indices minimize all the costs simultaneously. Among $0,\ldots,j-1$ there are $j-d$ pairs at difference $d$, proving (1).

In particular the ratio $\Delta_{d+1}\Delta_{d-1}/\Delta_d^2$ recovers $B_d$ exactly. With exact integers one could factor them. We address what remains if one estimates their logarithmic sizes instead.

**[Direct check](../../scripts/check_fixed_orbit.py).** At a prime of rank $r$ the $j$-th Smith valuation is $a e_p+v_p(a!)$, where $a=\lfloor(j-1)/r\rfloor$. For $m=25$, $b=26$ we also computed the matrix on the rational orbit. For $x=A/C^2$, $y=D/C^3$ in lowest terms the row consists of $A^u D^v C^{26-2u-3v}$ for $v\in\{0,1\}$, $2u+3v\le26$. At the origin take a one in the $x^{13}$ column and zeros elsewhere. Pivoting on an entry of minimum valuation and clearing its row and column modulo $p^{70}$ gave all 25 predicted valuations at each of
$$
 5,7,11,13,17,19,23,31,37,43,73,97,181.
$$
At $181$ there are 21 zeros followed by four twos. At $5$ the last valuation is $24+v_5(24!)=28$, testing the return correction.

## Matching the local weights

Let $K=\mathbf Q(\zeta_3)$, $\mathcal O=\mathbf Z[\zeta_3]$, $\lambda=1-\zeta_3$. Fix the same generators $\alpha_I$ as in [the ideal calculation](../ranks/IDEAL-MASS.md#the-three-labels-within-one-ideal). For any family of local points define
$$
 D(I,S)=\tfrac12
 \sum_{\substack{\mathfrak p\mid p,\ p\ge5\\
 \operatorname{Ann}_{\mathcal O}(\bar Q_p)=I,\ [\alpha_I]\bar P_p=S}}
 e_p\log N\mathfrak p,\qquad S\in B.
$$
The reductions and CM action here are at the indicated place of $K$. Write $D_0$ for the values from the rational point. An ideal of additive exponent $n$ has $n\le NI\le n^2$, and there are $n^{o(1)}$ such ideals. The [mass estimate](../ranks/IDEAL-MASS.md) implies that for all sufficiently large $n$ every allowed pair $(I,S)$ has $D_0(I,S)\gg\sqrt n$. The excluded pairs are $\lambda\mid I$, $S=O$, which cannot occur for any reduction.

**Assertion.** Fix $A>2$. Each of the following two choices can be made with
$$
 D(I,S)=D_0(I,S)+O_A(n^{-A})
 \tag{2}
$$
uniformly for all sufficiently large $n$.

* Every $e_p=1$.
* With $W_n=\sum_{r_p=n}e_p\log p$ and $E_n=\sum_{r_p=n}(e_p-1)\log p$,
  $$
  W_n-E_n\ll_A n^{o(1)}(\log n)^2,\qquad E_n/W_n\longrightarrow1.
  $$
  Except for $n^{o(1)}\log n$ weight at each rank, the contributing primes have $\log p\sim C_A(\log n)^2$, for a sufficiently large fixed $C_A$. At prime ranks there are boundedly many such primes. Some then have $e_p\gg_A n^2/(\log n)^2$.

Here and below $n^{o(1)}$ can absorb the number of ideals. For either choice (2) gives $W_n=W_n^{\rm rational}+O_A(n^{-A+o(1)})$. The first-contact parts of $\log B_d$ are divisor sums of these weights. The remaining terms $\sum_{r_p\mid d}v_p(d)\log p$ lie between $0$ and $\log d$. It follows that
$$
 \log B_d=\log B_d^{\rm rational}+O_A(\log(2d)),\qquad
 \log\Delta_j=\log\Delta_j^{\rm rational}+O_A(j^2\log(2j)).
$$
In particular both families pass the estimate $\log B_d=\hat h_{E'}(Q)d^2+O(\log^2(2d))$ from the [height calculation](../ranks/IDEAL-MASS.md#the-exact-ideal-and-the-estimate). The leading term of $\log\Delta_j$ is $\hat h_{E'}(Q)(j^4-j^2)/12$.

### A starting assignment at every prime

At a split prime the special Frobenius is a CM element $\pi$ of norm $p$. The $\mathcal O$-module $E(\mathbf F_p)$ is isomorphic to $\mathcal O/(\pi-1)$. Indeed its order is prime to $p$ and it is the kernel of $\pi-1$, so this follows from the rank-one CM torsion module in characteristic zero by prime-to-$p$ reduction. The order-three subgroup is the kernel of $\lambda$. Choose $\bar P_p$ generating $E(\mathbf F_p)$ over $\mathcal O$. Then $I=\operatorname{Ann}(\bar Q_p)$ satisfies $(\pi-1)=(\lambda)I$. Each $I$ allows at most six values of $\pi$ by the unit group.

At an inert prime $E(\mathbf F_p)$ is cyclic of order $p+1$. Cubing is bijective, and the smaller invariant factor divides both $p-1$ and $p+1$ by the Weil pairing. Full two-torsion is impossible by that same bijectivity. Choose a generator. The rank is $(p+1)/3$, so for each rank at most one inert prime occurs.

Give every point depth $e_p=1$. Any prescribed positive depth can be realized in a fixed residue disk. Lift the reduction to prime-to-$p$ torsion by Hensel and add a formal point of logarithm $p^{e_p}$. This uses the same good invariant frame throughout.

The resulting weight per ideal is $O(\log(2n))$, since the starting rank of each prime is at least $(\sqrt p-1)/\sqrt 3$ by Hasse and the two-generator bound for the quotient group. At split primes the generator of the cyclic CM module has additive order equal to the group exponent. This assignment leaves almost all of each target weight to fill.

### Replacing points in increasing order of rank

Conjugation acts on pairs by
$$
 (I,S)\mapsto
 (\bar I,[\alpha_{\bar I}/\bar\alpha_I]S).
$$
The ratio is a unit. Target weights and starting weights agree on each conjugation orbit. A split prime realizing one member contributes its full $e_p\log p$ to the sum over the orbit, shared equally if there are two members.

Choose a sufficiently large starting rank and process all larger ranks in increasing order. For each allowed orbit of pairs, let $T$ be its total target weight less the weight still present from the starting assignment. Previously moved primes are at smaller ranks. We have $\sqrt n\ll T\ll n^2$ for large $n$. Choose
$$
 e=1\quad\text{in the first construction},\qquad
 e=\left\lfloor\frac{T}{C_A(\log n)^2}\right\rfloor
 \quad\text{in the second}.
$$
Take a fresh split prime $p$ with all of $E[3n]$ rational over $\mathbf F_p$ and
$$
 T/e\le\log p\le T/e+n^{-A-3}.
 \tag{3}
$$
The supply of such primes is justified below. Their starting ranks exceed $n$ by the preceding Hasse bound. Never move a previously used prime again. Hence completed ranks stay fixed and each prime gets a final assignment.

To realize a pair, use any reduction witnessing the positive rational weight for that pair. Its point is killed by $3n$, since its image modulo $B$ has order $n$. Its residue characteristic is prime to $3n$. Lift to geometric $3n$-torsion and reduce at the chosen split prime. Finite étale reduction transports the CM action, annihilator and label, and the full torsion is rational at this new prime. Lift within the disk to depth $e$ as above. The other place over $p$ automatically supplies the conjugate pair. The error in the orbit weight is $\le e n^{-A-3}=O(n^{-A-1})$. This proves (2). In the second construction the unmoved primes have total weight at most $n^{o(1)}\log n$ per rank and there is only one added prime per orbit of pairs, giving the assertions about excess.

## Prime supply for (3)

We include the quantitative detail because existence of infinitely many completely split primes for each fixed $n$ alone would not control their sizes.

The field $K(E[4])$ is abelian over $K$, since the CM action is defined there and the torsion is free of rank one over $\mathcal O/4$. Take a fixed ray modulus $\mathfrak f$ for it by Artin reciprocity, and let $\mathfrak q=(12n)\mathfrak f$. A degree-one prime ideal in the principal ray class modulo $\mathfrak q$ has a generator $\varpi\equiv1\bmod\mathfrak q$. Its special Frobenius is an associate of $\varpi$ or $\bar\varpi$, since its norm is $p$. The Frobenius is trivial on $E[4]$, forcing the unit to be $1$ because the six units are distinct modulo $4$. Thus it is also trivial on $E[3n]$. Here we use the [split Frobenius calculation](../foundations/FROBENIUS.md#from-one-map-to-all-good-primes) and the [CM torsion module](../benchmarks/CM-TORSION.md#two-frobenius-maps-bound-all-torsion).

Put $X=\exp(T/e)$ and $h=n^{-A-3}$. It suffices to find more than $n^3$ degree-one prime ideals of this class with norm in $[X,Xe^h]$. There are at most $n^{1+o(1)}$ primes previously moved. Use [Kai, Theorem 2.3.2](https://arxiv.org/pdf/2209.11816#page=9) for finite ray characters and average by orthogonality. For $Y=X,Xe^h$ the sum of $\log N\mathfrak p$ up to $Y$ in the principal class is
$$
 \frac{Y-\mathbf1_{\rm exc}Y^\beta/\beta}{|\operatorname{Cl}_{\mathfrak q}|}
 +O_K(Y\exp(-c_K\sqrt{\log Y})).
$$
Here $\beta$ is a possible exceptional real zero. The norm $N\mathfrak q\ll n^2$ is within the theorem's range by making $C_A$ large. The ray group has size $O(n^2)$.

For completeness, $1-\beta\gg n^{-3}$ suffices and follows from classical estimates as follows. The exceptional character is quadratic. Use its primitive character $\chi$ of conductor $\mathfrak g\mid\mathfrak q$, with the same real zero in $(3/4,1)$ for large $n$ since omitted Euler factors do not vanish there. Its quadratic extension $F/K$ has $|D_F|=|D_K|^2N\mathfrak g\ll n^2$ by the conductor-discriminant formula. The analytic class number formula applied to $\zeta_F/\zeta_K$ gives $L(1,\chi)\gg n^{-1}$. Indeed the class number is at least one, the roots of unity are bounded in degree four and the regulator is bounded below. In this totally imaginary quartic case the unit rank is one and the last assertion follows from Northcott's theorem for a fundamental unit.

Also $|L'(s,\chi)|\ll n^2$ on $3/4\le s\le1$. To check this directly, write the ideal character sum up to $t$ as one sixth of the sum over nonzero lattice points $z\in\mathcal O$ in the disk $|z|\le\sqrt t$. The periodic character $\chi((z))$ extended by zero has mean zero modulo $\mathfrak g$ because $K$ has class number one and $\chi$ is nontrivial. Counting each coset of the scaled hexagonal lattice $\mathfrak g$ by area with boundary error $O(1+\sqrt{t/N\mathfrak g})$ bounds the sum by $O(n^2+n\sqrt t)$. Partial summation, also after differentiation, gives the asserted derivative bound. The mean value theorem proves the claim on $1-\beta$.

On subtracting at the two endpoints the main term is therefore $\gg Xh n^{-5}$, since its numerator has derivative at least $1-Y^{\beta-1}\gg n^{-3}$ when the exceptional term occurs. The error is smaller for sufficiently large fixed $C_A$ as $\log X\ge C_A(\log n)^2$. Prime ideals of higher residue degree cost $O(\sqrt X\log X)$ here. This proves the required supply.

## Consequence for the reconstruction

Even granting the unrestricted determinant size estimates and resolving the contacts down to their CM labels leaves an almost full range of possible excess in the local model. In particular, an inverse-power improvement in the accuracy of the **first-contact masses** alone would still admit the second construction. The rational orbit has an additional constraint. **All these points come from one global section.** A proof could exploit that constraint or use estimates sensitive to the prime support. The desired upper bound on the true $E_n$ remains open.
