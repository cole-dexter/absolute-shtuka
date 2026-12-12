# The missing local rank in a class group bound

**A check on a possible shortcut to the orbit estimate.** A published-paper trail leads to a preprint inequality that would force the relevant class group component to vanish at 181. That prime has a verified extra layer on our orbit. Here we identify the term responsible, give a direct contradiction to the inequality **as printed in the specified preprint**, and check two examples without complex multiplication. The discrepancy matters because an incorrect subtraction of one would remove the entire obstruction in rank one.

The mathematical results below are our derivations using classical Kummer and Selmer theory. The sources and the scope of the comparison are specified below. No claim about priority, later corrections or the contents of paywalled versions is intended.

## An exact formula over the rationals

Let $E/\mathbf Q$ be an elliptic curve, $p\ge5$ a prime of good reduction, and let $a\ge1$. Put $A=E[p^a]$, $L=\mathbf Q(A)$, $\Gamma=\operatorname{Gal}(L/\mathbf Q)$ and
$$
 B_a=\operatorname{Hom}_{\Gamma}(\operatorname{Cl}(L),A).
$$
Assume

1. $\Gamma$ contains $-I$ on $A$,
2. $E(\mathbf Q_p)[p]=0$,
3. $E(\mathbf Q_\ell)[p]=0$ at each bad prime $\ell$.

Then the usual Kummer identification of local Selmer values gives
$$
 \boxed{\quad
 B_a\simeq\ker\bigl(\operatorname{Sel}_{p^a}(E/\mathbf Q)
     \xrightarrow{\ \operatorname{loc}_p\ }E(\mathbf Q_p)/p^a E(\mathbf Q_p)\bigr).
 \quad} \tag{1}
$$
In particular at $a=1$,
$$
 \dim B_1=\operatorname{rank} E(\mathbf Q)
       +\dim\mathrm{Sh}(E/\mathbf Q)[p]
       -\dim\operatorname{im}(\operatorname{loc}_p).
 \tag{2}
$$
Here $\mathrm{Sh}$ is the Tate–Shafarevich group and dimensions are over $\mathbf F_p$. The last dimension can be **zero or one**. The target has dimension one. Surjectivity is a further condition on the global classes.

Suppose also that $\mathrm{Sh}(E/\mathbf Q)[p^\infty]=0$ and the rational rank is $r\ge1$. Take generators $U_i$ of the free quotient and let $b$ be the minimum of their local divisibility depths, with depth of $U$ defined by the largest $j$ with $U\in p^jE(\mathbf Q_p)$. Then
$$
 \boxed{\qquad B_a\simeq(\mathbf Z/p^a)^{r-1}
                  \oplus\mathbf Z/p^{\min(a,b)}.\qquad} \tag{3}
$$
Indeed the Kummer sequence gives the source $(\mathbf Z/p^a)^r$. The pro-$p$ completion of the local group is free of rank one since the formal group is open of rank one and there is no local $p$-torsion. A one-row Smith reduction gives (3). A change of free generators leaves $b$ unchanged. In rank zero with the same vanishing of $\mathrm{Sh}[p]$ the group is zero.

On our CM curve $y^2=x^3+576$ the [fixed mark](../marks/RANK-CERTIFICATES.md) is twice a generator. For every $p\ge5$ we have $b=k_p$ by the [local calculation](../orbits/DIVISION-DEPTH.md#an-exact-local-formula). The hypotheses hold by the [CM image](DISCRIMINANT-TOWER.md#the-global-inertia-quotient) and the [bad-place and BSD calculations](../orbits/FIXED-ORBIT.md#why-the-class-group-formula-is-exact). Consequently $B_a$ is cyclic of order $p^{\min(k_p,a)}$. Over the CM base $K=\mathbf Q(\zeta_3)$ we computed a group of order $p^{2\min(k_p,a)}$. The field $L$ is the same. Equivariance over $\mathbf Q$ additionally imposes complex conjugation.

## Proof of the local condition

Inflation-restriction identifies $H^1(\mathbf Q,A)$ with the equivariant continuous homomorphisms from the absolute Galois group of $L$ to $A$. Indeed $H^1(\Gamma,A)$ and $H^2(\Gamma,A)$ vanish by the central scalar $-I$. Conjugation by a group element acts trivially on cohomology, whereas this scalar acts as negation. By class field theory the subgroup $B_a$ consists of maps unramified at all finite primes. Odd order removes any ambiguity at real places.

At a good prime $\ell\ne p$, $L$ is unramified, so this condition agrees with unramifiedness over $\mathbf Q_\ell$ and therefore with the local Kummer condition. Finite étale division gives the containment and counting the kernel and cokernel of Frobenius minus one gives equality of sizes. At a bad prime the entire $H^1(\mathbf Q_\ell,A)$ vanishes. Indeed the invariants are zero, the Cartier dual is $A$ by the Weil pairing, and local duality and the Euler characteristic formula at $\ell\ne p$ give the assertion.

At $p$, a restricted map unramified over $L_w$ takes values fixed by the decomposition group. This follows because conjugation by the local absolute Galois group is trivial on the residue Galois quotient. By hypothesis 2 the values vanish. Thus (1) follows once we verify that restriction on $H^1$ is injective here, or equivalently
$$
 H^1(D,A)=0,\qquad D=\operatorname{Gal}(L_w/\mathbf Q_p).
$$

**Supersingular reduction.** On $E[p]$, inertia is transitive on nonzero vectors. All these vectors are formal and the valuation of a nonzero parameter is $1/(p^2-1)$ by the height-two multiplication series. This forces the orbit size over the maximal unramified extension. The wild inertia image is a normal $p$-group and has a nonzero fixed vector by orbit counting, hence fixes the entire module by transitivity. The remaining tame image is cyclic and transitive. Its involution acts without nonzero fixed vectors and so equals $-I$. Any lift of $-I$ modulo $p$ to $D$ has a power equal to $-I$ modulo $p^a$ since the congruence kernel is a $p$-group and $p$ is odd. The central scalar argument applies.

**Ordinary reduction.** The connected and étale parts put $D$ in upper triangular form over $R=\mathbf Z/p^a$. Its diagonal characters are $\chi_{\rm cyc}\psi^{-1}$ and $\psi$ with $\psi$ unramified. These follow from ordinary good reduction and the Weil pairing. Inertia surjects onto the diagonal pairs $(t,1)$, $t\in R^\times$. Fix a lift with $t-1$ a unit and diagonalize it by an upper triangular change of basis. Commuting this diagonal matrix with any element of $D$ with rows $(x,z)$ and $(0,y)$ yields a pure upper translation of parameter $(t-1)z/y$. Taking powers gives the translation of parameter $z/y$. Thus $D$ contains the diagonal part of every element.

If $\psi$ is nontrivial mod $p$, choose an element with second diagonal entry $u\not\equiv1\bmod p$. Adjust the first diagonal by inertia to obtain the scalar $uI$, which proves vanishing. Otherwise the translation subgroup must contain a unit parameter, since a diagonal image modulo $p$ would fix the second basis vector, violating hypothesis 2. So $D$ contains the full translation group $U\simeq R$. The invariants $A^U$ form the first line. The diagonal quotient acts there through a character nontrivial mod $p$, giving $H^1(D/U,A^U)=0$. For $U$ generated by translation by 1, the norm on $A$ is zero since $p$ is odd, so $H^1(U,A)$ is the quotient by the first line. The action of $\operatorname{diag}(t,1)$ on this cohomology is $t^{-1}$ by conjugation on the generator. Hence $H^1(U,A)^{D/U}=0$. Inflation-restriction completes the proof, including the anomalous case allowed by hypothesis 2.

For the cohomological inputs see [Milne, Arithmetic Duality Theorems, I.2, Theorems 2.1 and 2.8](https://www.jmilne.org/math/Books/ADTnot.pdf#page=34). For comparison, [Prasad–Shekhar, arXiv v1, Lemmas 4.1–4.2 and Theorem 4.1](https://arxiv.org/pdf/1912.12928v1#page=9) study the prime level with different hypotheses.

## A version-specific source check

[Ray–Weston, arXiv:2204.09757v2, Theorem 2.3, p. 5](https://arxiv.org/pdf/2204.09757v2#page=5) give an upper bound with right side
$$
 \operatorname{rank} E(\mathbf Q)+\dim\mathrm{Sh}(E/\mathbf Q)[p]-1+\#I.
$$
Theorem 2.3 prints $\operatorname{Hom}$ without the subscript $G$ of Theorem 2.1. We test the smaller equivariant group. A nonzero map there contradicts a zero upper bound under either reading. Their Theorem 2.1 assumes good reduction at the odd prime, Tamagawa numbers away from $p$ prime to $p$, and no local $p$-torsion at $p$. They assume irreducibility in Section 2. The set $I$ in their Definition 2.2 only includes multiplicative primes having nonzero local $p$-torsion. In the three examples below all these hypotheses hold and $I$ is empty. The displayed right side is zero. In each example (2) gives dimension **one**, contradicting this upper bound under the printed hypotheses.

This check refers to the linked arXiv version. It cites Prasad–Shekhar. The available [Prasad–Shekhar preprint, Theorem 4.1, pp. 10–11](https://arxiv.org/pdf/1912.12928v1#page=10) has an upper bound by the Selmer dimension plus a bad-prime term, with **no subtraction of one**, and includes an extra ramification hypothesis in the ordinary case. The theorem numbers differ between these references. We could inspect the public preprints but did not verify the full journal texts ([Ray–Weston](https://doi.org/10.1017/S1446788724000156), [Prasad–Shekhar](https://doi.org/10.2140/pjm.2021.312.203)). This comparison makes no assertion that either journal version has the same issue.

### Three concrete tests

Use the indicated minimal models, with $U$ the mark. Write $N=\#E(\mathbf F_p)$, $m=\operatorname{ord}(\bar U)$, $z=-x/y$ and $d=z([m]U)/(mp^2)\bmod p$.

| Curve | $U$ | $p$ | $N$ | $m$ | $d$ | Prime testing irreducibility |
|---|---|---:|---:|---:|---:|---:|
| $y^2=x^3+9$ | $(-15/16,183/64)$ | 181 | 189 | 63 | 119 | 17 |
| $y^2+y=x^3-x$ | $(0,0)$ | 179 | 162 | 81 | 20 | 2 |
| $y^2+y=x^3-x$ | $(0,0)$ | 593 | 599 | 599 | 5 | 3 |

Run `gp -fq scripts/verify_localization.gp`. The [exact verifier](../../scripts/verify_localization.gp) uses rational chord arithmetic, computes the valuations $(-4,-6)$ of the two coordinates at $[m]U$, and checks that the Frobenius polynomial at the last prime has nonsquare discriminant mod $p$. This also verifies irreducibility directly. The first row uses the scaled differential on the minimal model, explaining the factor of two between 119 and [the digit 150](../orbits/DIVISION-DEPTH.md#an-exact-local-formula) modulo 181.

Since $p\nmid N$, each $U$ has local divisibility depth exactly one by the formal logarithm. In particular a local $p$-division exists and the target of localization modulo $p$ receives zero from the generator. All the global hypotheses can be checked as follows.

* **The CM row.** The bad primes 2 and 3 are additive. The Tamagawa product is 9. The mark is twice a generator and the $p$-primary Tate–Shafarevich group vanishes by [the fixed curve calculation](../orbits/FIXED-ORBIT.md#checking-the-bsd-input).
* **The two non-CM rows.** The [curve 37.a1](../orbits/NON-CM.md) has discriminant 37, Tamagawa product one and nonsplit multiplicative reduction at 37. Its reduction group of nonsingular points there has order 38. Hence the local group has no $p$-torsion for the two primes. The [full image calculation](../benchmarks/NONCM-IMAGE.md) gives $-I$ at every $p$-power, and [the height argument](../marks/PRIMITIVE-MARK.md#the-rational-height-calculation) proves indivisibility of $U$. The rank and Tate–Shafarevich input is justified below.

There is a short independent proof of **nonvanishing**. The Kummer class of the rational mark is nonzero by global indivisibility. It stays nonzero over the torsion field by the central scalar argument. At $p$ it is locally zero, at every other good prime it is unramified by étaleness, and at the bad primes it is zero by local divisibility. The resulting nonzero equivariant unramified homomorphism surjects onto $E[p]$ by irreducibility. This argument only needs the lower bound one. It does not require the proof of the local restriction isomorphism in (1).

### Rank and BSD check for 37.a1

The conductor is 37 and the root number is $-1$. For $c=2\pi/\sqrt{37}\in(1,1.04)$ and $E_1(t)=\int_t^\infty e^{-v}dv/v$, use the [split Mellin integral](../orbits/FIXED-ORBIT.md#checking-the-bsd-input). Then
$$
 L'(E,1)/2=\sum_{j\ge1}(a_j/j)E_1(cj).
$$
We have $a_1=1,a_2=-2,a_3=-3$, and $|a_j|\le2j$. The absolute tail after the first term is at most
$$
 e^{-2}/2+e^{-3}/3+e^{-4}/(2(1-e^{-1}))<0.10.
$$
The first term is between $e^{-c}/(c+1)>0.17$ and $e^{-1}$. For the lower bound use Jensen's inequality for $1/(c+t)$ under the exponential density $e^{-t}$ on $[0,\infty)$. Thus $0<L'(E,1)<1$.

[Creutz–Miller, Theorem 1.1](https://arxiv.org/pdf/1105.4018#page=2) gives rank one and full BSD. The torsion is trivial. Since $x([16]U)=480106/4225$, the [duplication inequality](../marks/PRIMITIVE-MARK.md#the-rational-height-calculation) gives regulator at least $(\log480106-\log(2)/3)/256>0.05$. Integrating both branches over $x\ge1$ gives real period at least $2\int_1^\infty(2x^{3/2})^{-1}dx=2$. Consequently $\#\mathrm{Sh}(E/\mathbf Q)<10$, which suffices for both primes.

## What remains of the density argument?

The examples above are finite. They do not contradict the density assertion of [Ray–Weston v2, Theorem 5.1](https://arxiv.org/pdf/2204.09757v2#page=13), which also excludes CM. They do prevent applying the cited pointwise upper bound in its proof.

For a fixed **non-CM** curve of rational rank one with finite Tate–Shafarevich group, outside finitely many primes the only condition above still to check is local $p$-torsion at $p$. Indeed Serre's open image theorem supplies the global image condition and the bad local groups have only finitely many prime-to-residue-characteristic torsion primes. The anomalous primes have density zero by Serre's theorem, so we may restrict to $p\nmid\#E(\mathbf F_p)$ for a density-one statement. By (3), on this set the nonvanishing of $B_1$ is **equivalent** to the elliptic Wieferich condition for a generator. Thus in rank one proving the claimed density by this route still requires a density-zero result for those exceptional primes.

Even granting such a density for our CM mark would leave the fixed-orbit problem open. The weight at rank $n$ is a sum over primes with one specified reduction order, and involves all the higher layers in (3). A count of exceptional primes up to $X$ with no control on their ranks, sizes and depths cannot simply be substituted for that sum.
