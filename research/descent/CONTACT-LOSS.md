# A sparse sequence of contact ideals tolerates polynomial errors

[One bit per prime](PRIME-PROFILE.md) · [The contact tensor](../foundations/INTRINSIC-TENSOR.md#the-tensor-of-first-contacts) · [A quadratic-scale comparison](../orbits/JOINT-CONTACTS.md)

**Project deduction from established results.** On products of elliptic curves and tori up to geometric isogeny, we can test marked maps using contact ideals at a fixed sparse list of multiples. The test works even after an unknown **polynomial factor** of error in each ideal, interpreted by the logarithmic distance below. This result uses the classical support problem, adelic open image and Chebotarev. No global height inequality or tensor comparison is assumed. It is an infinite test with no finite stopping bound.

## Which multiples and which errors?

Use positive-dimensional connected semiabelian varieties over a number field $K$ geometrically isogenous to products of abelian varieties and tori. A mark has Zariski dense integer multiples over $\bar K$. Write $(G,P)$ and $(G',Q)$ for two such objects. A marked map is a group homomorphism over $K$ with $f(P)=Q$. It is unique if it exists. For the strongest estimate take the **source** geometrically isogenous to a product of elliptic curves and a torus. There is no such dimension restriction on the target.

On a common good open with the marks extending, write $J_n(P)$ for the nonzero integral ideal cutting out equality of $[n]P$ and zero. At a prime $v$ write $m_v(n,P)$ for the order of this ideal. In particular $m_v(n,P)>0$ exactly when the reduction order $r_v(P)$ divides $n$. At positive integers $i,j$ measure the directed loss
$$
     L(P,i\,;\,Q,j)=\frac{1}{[K:\mathbf Q]}\!
       \sum_v (m_v(i,P)-m_v(j,Q))_+\log Nv
      =\frac{\log\mathrm N(J_i(P)/\gcd(J_i(P),J_j(Q)))}{[K:\mathbf Q]} .
$$
Here the quotient is ideal division and gcd means ideal sum. No factorization is required in the last expression. Taking the reduced supports instead of the full ideals gives another valid test. Good models and sections spread after omitting finitely many places. On any such fixed open the stated growth alternatives hold. At an additional fixed good place the order, when positive, is at most $O_v(1+\log n)$ by passing to a fixed multiple in a formal logarithm neighborhood. Thus the bounded-error formulation is also independent of such omissions.

Set $D_k=\operatorname{lcm}(1,\ldots,k)$ and for each rational prime $\ell$ let
$$
                  n_{\ell,k}=D_k/\ell^{v_\ell(D_k)}.
$$
For fixed $\ell$, $\log n_{\ell,k}\sim k$ by the prime number theorem. For a nonnegative integer $a$ use $Q_a=[\ell^a]Q$. The following alternatives hold as $k\to\infty$, with $n=n_{\ell,k}$.

* If a map sends $P$ to $[c]Q_a$ for some positive $c$ prime to $\ell$, then $L(P,n\,;\,Q_a,n^2)=0$ eventually on a suitable good open.
* Otherwise
  $$
                       L(P,n\,;\,Q_a,n^2)/\log n\longrightarrow+\infty .
                                                                        \tag{1}
  $$

In the first case $c\mid n$ eventually. A homomorphism taking $[n]P$ to $[n^2]Q_a$ is $[n/c]f$. It sends the identity to the identity, so the intersection length cannot decrease. This also proves the test for reduced supports in that case.

Thus the least $a$ passing the test at $\ell$ gives exactly the exponent valuation of the kernel in [the multiplier formula](PRIME-PROFILE.md#measuring-the-exact-multiplier). If no $a$ passes, no nonzero multiple is possible. Taking $a=0$ for **all** $\ell$ tests for a marked map. Indeed the achievable multipliers form an ideal of $\mathbf Z$, and the only ideal containing a unit locally at every prime is $\mathbf Z$. In this last all-prime test one may even use $L(P,n\,;\,Q,n)$ throughout. A genuine marked map works at equal levels and the lower bound below works at any target level prime to $\ell$.

An error in the list for $P$ is measured by the symmetric distance between the true ideal and the observed one at each $i$, namely the sum of the normalized absolute order differences times $\log Nv$. The positive-part triangle inequality shows that changing both lists by distances $O(\log(2i))$ changes either test by $O(\log n)$ for fixed $\ell,a$, since the target level is $n$ or $\ell^a n^2$. This includes multiplication and division by arbitrary ideals of norm polynomial in the index. Consequently bounded loss divided by $\log n$ versus (1) is unchanged. This permits new errors at each level and requires no matching between the error sets.

## Why one multiple collects so many failures

If there is no such map, the [support argument](PRIME-PROFILE.md#measuring-the-exact-multiplier), using [Perucca, Theorem 3.1](https://arxiv.org/pdf/0712.2812#page=5), gives a positive-density Chebotarev set with
$$
                     \ell\nmid r_v(P),\qquad \ell\mid r_v(Q_a).          \tag{2}
$$
We may first pass to a fixed number field $F$ splitting the chosen isogeny decomposition of the source, its torus, and all CM endomorphisms of its elliptic factors. A map over the larger field with the specified multiple would descend by uniqueness. Reduction orders at good places are unchanged by residue extension. A lower bound for the normalized weight of these witnesses upstairs gives one downstairs, since sums of local residue degrees over any lower place are at most $[F:K]$. We may enlarge $F$ further to force complete splitting of the underlying rational primes in a prescribed finite Galois extension, by counting absolute degree-one places of $F$ only.

Let the density in (2) upstairs be $\delta>0$. Fix an arbitrarily large real $R\ge1$ and count primes of absolute degree one and norm $\le Rk$. We show that, as $k$ grows for fixed $R$, all but a set of weight less than $\delta Rk/2$ have source reduction exponent dividing $D_k$, even among all these primes before restricting to the witnesses. All densities and weights in the following argument are over the fixed field $F$. Use ordinary log prime weights before dividing by its degree.

Consider each factor separately, with group size $s_v=\#E(k_v)$ or $Nv-1$. For all large $k$ in this range $s_v\le4Rk$ by Hasse. If it has a prime factor $q\ge4R$ with $v_q(s_v)=1$ and $q\le k$, then
$$
                       s_v=q(s_v/q)\mid D_k .
$$
Both factors are at most $k$ and they are coprime. For every tolerance $\gamma>0$ there is a **fixed finite** list of such auxiliary primes $q\ge4R$ for which the failure to have any one of them to exponent exactly one has density $<\gamma$.

Here are details for the last assertion.

* For a non-CM elliptic factor use Serre's open image theorem, for instance [Lombardo, Theorem 1.1](https://arxiv.org/pdf/1403.3813#page=1). Outside a finite list, any finite set of the auxiliary prime-square components has full product image. Indeed the closed adelic image has finite index, hence contains a principal congruence subgroup. The proportion of matrices in $\mathrm{GL}_2(\mathbf F_q)$ with distinct eigenvalues $1,t$, $t\ne0,1$, is $(q-2)/(q-1)^2$ by the diagonal centralizer. Conditional on such a matrix the fraction of lifts to $q^2$ with $v_q(\det(1-g))=1$ is $1-1/q$, by the nonzero linear derivative of the determinant at a rank-one matrix. This gives a probability at least $1/(2q)$ for $q\ge3$.
* For a CM elliptic factor use the adelic CM theorem, for instance [Lombardo, Theorem 1.5](https://arxiv.org/pdf/1506.04734#page=4). One can replace it by an isogenous curve with maximal CM order over a fixed further extension, including the isogeny and its kernel in the fixed decomposition. Use only split auxiliary primes outside a fixed finite set. The image on these factors contains the full product of the two unit coordinates. Requiring the first coordinate congruent to 1 exactly modulo $q$ and the second different from 1 modulo $q$ gives probability $(q-2)/(q(q-1))$. These split primes have divergent reciprocal sum.
* For a split torus use $s_v=Nv-1$ for each copy. The cyclotomic image is open and the probability of the exact valuation is $1/q$ away from the finite exceptional list.

These computations use $s_v=\det(1-\mathrm{Frob}_v)$ on the Tate module in the elliptic cases. Finitely many primes of excluded residue characteristic have no influence. Within one factor the product of the failure probabilities can be made as small as desired by the divergent sum of reciprocals. Chebotarev for this **fixed** finite extension gives the resulting density and log prime weights. We never assume independence between different elliptic factors, or between these tests and (2). Take $\gamma$ small enough and add all failure bounds.

For an isogeny from the source to this product, let $d$ kill its finite kernel. Away from finitely many primes the order of every source reduction point divides $d\cdot\operatorname{lcm}_j s_{j,v}$. To absorb $d$, for each fixed $q\mid d$ and each factor omit the places with $v_q(s_{j,v})$ above a fixed sufficiently large threshold. These have arbitrarily small density. Indeed $\det(1-g)=0$ has measure zero in each of the open images at $q$. One may average over the open scalar subgroup, since $\det(1-tg)$ has only finitely many roots in $t$ and Haar measure has no atoms. The same proof works for a torus. Finite-level Chebotarev then applies, and the powers of $q$ available in $D_k$ tend to infinity. This proves the claimed bound on the discarded weight, choosing the finite tolerances with slack.

On the remaining witnesses the source order divides $n_{\ell,k}$, whereas no target level prime to $\ell$ works. Their weight is at least $\delta Rk/3$ for all sufficiently large $k$. Each contributes one or more layers to the directed loss. Since $R$ can be taken arbitrarily large **before** $k$ tends to infinity, this proves (1). No uniform Chebotarev error bound is needed. The limit can be extremely slow.

## A version without an elliptic decomposition

For an arbitrary source of dimension $g$ in the indicated support-problem class, the same argument up to (2) gives a lower bound
$$
                         L(P,n\,;\,Q_a,n^2)\gg k^{1/g}
$$
in the failure case. Use just the places of norm $\le c_g k^{1/g}$, since the group order is then at most $k$ by the Weil bounds and the torus order bound. The preservation case is unchanged on a suitable good open. Thus errors $o((\log n)^{1/g})$ are permitted there. We have not deduced the stronger polynomial-factor tolerance for general simple abelian factors.

The comparison uses orders **at the same places** of the two lists. Total norms alone cannot remember that pairing. Mutual bounded loss determines the marked isomorphism class, hence also the [least field and intermediate maps](PRIME-PROFILE.md#least-field-and-intermediate-fields) by conjugating the lists. For elliptic sources this gives a scale far below the quadratic log height of an orbit. It does not estimate the proportion of that height coming from repeated prime factors.

[Finite schedule and matrix checks](../../scripts/check_contact_loss.py)
