# When primes of one rank interact

**Project derivation.** At rank 2 the [prime-power test](FIXED-ORBIT.md#a-class-group-test-independent-of-the-division-point) gives only trivial groups. Yet over the **combined** torsion field there are exactly $11^2$ equivariant maps from the class group into the torsion. The primes 11 and 131 interact. We give an exact local correction, bounds on the global correction and a range where its logarithm has a power saving.

Write $E:y^2=x^3+576$, $P=(-15/4,183/8)$, $K=\mathbf Q(\zeta_3)$,
$M=M_n=\prod_{r_p=n}p^{a_p}$ with $a_p=1+k_p$ as in the [local formula](DIVISION-DEPTH.md#an-exact-local-formula). Define $F=K(E[M])$, $G=\operatorname{Gal}(F/K)$ and
$$
 \mathcal H_M=\operatorname{Hom}_G(\operatorname{Cl}(F),E[M]).
$$
In contrast to the [restricted quotient](../division/DISCRIMINANT-TOWER.md#the-global-inertia-quotient), this uses the full class group.

## The local test

For distinct $p,q\mid M$ put $N_q=\#E(\mathbf F_q)$. Let $f_q=1$ at split $q$ and $2$ at inert $q$, and $g_q=2/f_q$. Set
$$
 t_{pq}=\max\{0\le j\le a_p:E[p^j]\subset E(\mathbf F_{q^{f_q}})\}
 =
 \begin{cases}
 \min(a_p,v_p(q-1),\lfloor v_p(N_q)/2\rfloor)&q\text{ split},\\
 \min(a_p,v_p(q+1))&q\text{ inert}.
 \end{cases}
$$
At split $q$ the CM Frobenius $\pi$ has norm $q$. For split $p$, let $r,s$ be the valuations of $\pi-1$ in the two factors over $p$. They sum to $v_p(N_q)$. If $r\ne s$, then $v_p(q-1)=\min(r,s)$, and if equal the valuation is at least their common value. At inert $p$ there is one valuation, half of $v_p(N_q)$. Thus the displayed minimum tests divisibility of $\pi-1$ by $p^j$ in the CM ring. In particular at split $q$, $p\mid q-1$ and $p\mid N_q$ already imply $p^2\mid N_q$. At inert $q$, the trace is zero and **Frobenius over the residue field of $K$ is $-q$**, since the residue degree is two.

Write $J_p=\prod_{q\mid M,\ q\ne p}p^{g_q t_{pq}}$, $J=\prod_{p\mid M}J_p$. Then
$$
 \boxed{\quad
 \prod_{p\mid M}\max(p^{k_p},J_p)
 \ \le\ \sqrt{\#\mathcal H_M}\ \le\
 e^{E_n}J .\quad} \tag{1}
$$
In particular when $E_n=0$ the answer is exactly $J^2$ maps. When $J=1$ it is exactly $\exp(2E_n)$.

**Proof.** For fixed $p$ put $A=E[p^{a_p}]$. Use the [descent and BSD calculation](FIXED-ORBIT.md#why-the-class-group-formula-is-exact) there. The same inflation-restriction proof works over $F$ since the abelian image still contains an element acting by $-1$ on $A$. The $p$-component of $\mathcal H_M$ is a Selmer group $\mathcal S$ in $H^1(K,A)$. Its local condition is zero at places over $p$, and the usual Kummer condition away from $M$. At $v\mid q\mid M$, $q\ne p$, we must allow classes whose ramification disappears over $F$.

Indeed $A$ is unramified at $v$. The [formal inertia calculation](../division/DISCRIMINANT-TOWER.md#the-local-affine-tower) at $q$ gives inertia order $(q^{f_q}-1)q^{f_q(a_q-1)}$ in $F/K$. The added classes modulo the unramified condition are precisely the equivariant homomorphisms from this inertia quotient to $A$. Surjectivity onto allowed inertia homomorphisms follows from the residue Galois group having cohomological dimension one. The $p$-part of tame inertia is cyclic, with residue Frobenius acting by $q^{f_q}$, hence trivially on this quotient. The image of a generator can therefore be any point of $A$ fixed by Frobenius and killed by $q^{f_q}-1$. This group is $E[p^{t_{pq}}]$ by the valuation calculation above, which truncates both split lines equally. The local size factors over all such places multiply to $J_p^2$.

Let $\mathcal U$ be the usual Selmer group and $\mathcal U_{\rm rel}$ the group with unrestricted conditions over $p$ and usual ones elsewhere. Use the Weil pairing to identify the dual module with $A$ and write $\mathcal S^*$ for the Selmer group with orthogonal local conditions. Then
$$
 \mathcal U\subseteq\mathcal S^*\subseteq\mathcal U_{\rm rel}.
$$
For the first inclusion, the usual Selmer group consists entirely of Kummer classes of CM multiples of $P$ by the single-prime calculation. All vanish locally at $v\mid q$ above. Indeed $[3n]\bar P=O$, $p\nmid3n$, and multiplication by $p$ is invertible on the formal kernel there.

Apply the Greenberg–Wiles order formula from Poitou–Tate duality, comparing to the self-dual usual condition. The ratio of a Selmer group order to its dual order changes by the product of the local condition size ratios. At $p$ the product of usual local sizes is $p^{2a_p}$ by the logarithm, which is also $\#\mathcal U$. Thus
$$
 \#\mathcal S=J_p^2[\mathcal S^*:\mathcal U].
$$
Applying the same formula with just the zero condition over $p$ gives
$[\mathcal U_{\rm rel}:\mathcal U]=p^{2k_p}$ by the prime-power test. The corresponding strict group of size $p^{2k_p}$ is contained in $\mathcal S$. These comparisons prove (1).

## How large can the correction be?

For split $q$ let $I_q$ be the [annihilator ideal](../ranks/CM-CUTOFF.md#the-division-ideal) of the quotient point in reduction and $D_q=\mathrm N I_q$. For inert $q$ set $D_q=n$. Then
$$
 \log J=\sum_{q\mid M}\sum_{p\ne q,\ p\mid M}g_q t_{pq}\log p
 \ \le\ \sum_{q\mid M}\log\frac{N_q}{3D_q}. \tag{2}
$$
Indeed $3D_q\mid N_q$. At split $q$ the image of the rational residue group under the degree-three quotient is CM-stable and contains the entire cyclic CM module of the quotient point. At inert $q$ just use its order $n$. Since $D_q\mid n^2$ and $(p,3n)=1$, the contributing prime powers still divide the remaining quotient. This improves the bound $\log J\le \log\operatorname{rad}M$ by at least $\sum_{q\mid M}(\log(3D_q)-2/\sqrt q)$, by Hasse.

**A power saving for part of the sum.** Fix $0<\delta<2$. In (2) the interaction terms at split $q\le n^{4-\delta}$ total $O_{\delta,\epsilon}(n^{2-\delta+\epsilon})$ for every $\epsilon>0$. Indeed $p\gg n$ by $3n\mid N_p$ and Hasse. If $t_{pq}>0$ then $3D_q p^2\mid N_q$, forcing $D_q\ll n^{2-\delta}$. There are at most $\tau(n^2)$ ideals of exponent $n$. The [full weight bound](../ranks/IDEAL-MASS.md#the-exact-ideal-and-the-estimate) for each is $O(D_q)$, and each term grouped by $q$ costs at most $\log q$. At inert $q\le n^{2-\delta}$ no interaction occurs for sufficiently large $n$ since $3np\mid q+1$. These estimates leave the larger primes uncontrolled at the desired scale.

Consequently, if $M'$ is the product of the full prime powers in $M$ up to these two cutoffs, then
$$
 0\le \tfrac12\log\#\mathcal H_{M'}
     - \sum_{p\mid M'} k_p\log p
 \ll_{\delta,\epsilon} n^{2-\delta+\epsilon}.
$$
Here the field and group are both formed at level $M'$. Indeed the proof of (1) applies without change to any subset of the rank primes with their full exponents.

The [full comparison](../division/COMPOSITE-SELMER.md) gives an exact formula at every level. The [lattice estimates for pairs](LAYER-BOUNDS.md#counting-the-composite-correction) extend the two cutoffs for $\log J$ to $n^{6-\delta}$ and $n^{4-\delta}$.

## Exact examples

The [PARI/GP verifier](../../scripts/verify_cross_rank.gp) factors the labelled primitive products independently through rank 10. In that range $E_n=0$. Here are **all** pairs with positive $t_{pq}$. Every $q$ listed is inert, and each $t_{pq}=1$.

| $n$ | $p$ | $q$ | $\#\mathcal H_M$ |
|---:|---:|---|---:|
| 2 | 11 | 131 | $11^2$ |
| 5 | 29 | 18269 | $29^2$ |
| 7 | 13 | 106977779 and 1726969061 | $13^4$ |
| 8 | 47 | 18047 | $47^2$ |

At rank 2, $M=11\cdot23\cdot61\cdot131$ and $131+1=12\cdot11$. At rank 3 the split prime $106219$ satisfies $7\mid106219-1$, but its group order $105948$ is $3\bmod7$, so there is no interaction there. The script checks the local arithmetic. The class group sizes follow from duality, without constructing those large fields.
