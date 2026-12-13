# One determinant for several elliptic orbits

[Why a common table matters](../foundations/FIELD-DERIVATIONS.md) · [First contact tensor](../foundations/INTRINSIC-TENSOR.md#the-tensor-of-first-contacts) · [Norms and conjugates](../descent/NORM-ORBITS.md) · [A sparse unconditional test](../descent/CONTACT-LOSS.md)

**Project argument for review.** The integer measuring repeated contacts can be recovered as the order of a nilradical. We show how a *single small determinant* would bound this order simultaneously for independent elliptic orbits, including overlaps of their supports. The determinant uses the [arithmetic representation](../foundations/DERIVATION-BASE.md), hence its existence with the required estimates is conditional. We separately compute the precise periodic main term of the intersection for dependent marks using classical results alone.

The estimates are qualitative. For context the use of Vojta-type inequalities on blowups to study greatest common divisors goes back at least to Silverman, [*Generalized greatest common divisors, divisibility sequences, and Vojta's conjecture for blowups*](https://arxiv.org/abs/math/0407415). Here we use the same scalar across all coordinates in a first-order arithmetic comparison.

## A determinant supported on contact defects

Fix a number field $K$, elliptic curves $E_1,\ldots,E_r$ and a generic sequence of tuples $Q=(Q_i)\in\prod_i E_i(K)$ of total canonical height $H\to\infty$. Generic means eventually off every fixed proper closed subset. Work on a good open of $\mathcal O_K$ omitting the ramified primes, small primes and a finite set needed for integral models and invariant differentials. For each $i$ let $B_i$ be the ideal of contact of $Q_i$ with the origin, so $m_{i,w}=w(B_i)$ is the order of an integral local parameter if the point specializes to the origin and zero otherwise. Exclude actual zero points. At a good place one can take $\max(0,-w(x(Q_i))/2)$ in an integral short model.

Put $m_w=\sum_i m_{i,w}$, and let $p$ be the rational prime below $w$. Assume arithmetic realization. Then
$$
   \boxed{\quad
       \frac{1}{[K:\mathbf Q]}\sum_w
           \left(m_w-\mathbf1_{\exists i:\ p\nmid m_{i,w}}\right)
                           \log Nw=o(H).\quad}                          \tag{1}
$$
Here every prime divides zero. The indicator is at most one, regardless of how many orbits meet the origin at once. In particular for $B=\prod_i B_i$ the log order of $\operatorname{Nil}(\mathcal O_{K,S}/B)=\sqrt B/B$ is $o(H)$. The contribution at a simple common contact of two curves is already one full layer, although neither separate nilradical sees a layer there.

**Proof.** If (1) fails, take a subsequence with a fixed positive relative lower bound and a nonprincipal ultrafilter. Use $H$ as the height scale. For invariant differentials $\omega_i$ on the factors form the matrix
$$
                    A_{ij}=\omega_i(\partial_j Q_i),
                     \qquad 1\le i,j\le r .
$$
By genericity and independence in the [symmetric algebra](../foundations/DERIVATION-BASE.md#the-field-algebra-and-arithmetic-rules), its determinant is nonzero. As in the [determinant argument](../heights/DIFFERENTIAL-HEIGHT.md#from-scalar-readings-to-a-basis), fix an outer index where the finitely many tests hold. The entries are now sequences over $K$. Each archimedean norm is $\le\exp(o(H))$ by compactness of the curves and regularity of $\omega_i$. At the fixed exceptional places the values are bounded, even integral after one fixed scaling. At all other places the ordinary differentials pair integrally, since the Euler reading kills ordinary coordinates on an unramified trait.

At a contact take a fixed regular parameter $z_i$ at the origin and write $\omega_i=g_i\,dz_i$ with $g_i$ a unit in the relevant neighborhood. Multiply each contacting row by $p/z_i(Q_i)$. The resulting row is integral, and modulo $p$ it equals
$$
                 g_i(Q_i)m_{i,w}(c_{1,p},\ldots,c_{r,p}).
$$
Indeed the [same prime table](../foundations/FIELD-DERIVATIONS.md#the-same-table-at-all-places-above-a-prime) applies to every coordinate. We can use a finite affine atlas with fixed functions. No local choice of the derivative has been made. If $t$ rows are scaled, their reduction has rank at most the indicator in (1). Thus the scaled determinant has order at least $t$ minus that indicator by elementary divisors. Undoing the scaling gives
$$
               w(\det A)\ge m_w-\mathbf1_{\exists i:\ p\nmid m_{i,w}} .
$$
The product formula gives (1). Equivalently it is the log determinant bound on the product with boundary the union of the origin divisors. The calculation identifies a concrete element paying for all the layers. The full estimate would not follow from separate, unrelated choices of prime scalars on the factors.

**Changing the directions.** On an abelian variety $X/K$ of dimension $r$ use a generic sequence and any fixed finite family of nonzero homomorphisms $f_i:X\to E_i$. The same proof uses a basis of invariant differentials on $X$. At each prime one may replace the local summand by the maximum of
$$
                   \sum_{i\in I}m_{i,w}
                     -\mathbf1_{\exists i\in I:\ p\nmid m_{i,w}}
$$
over all subsets $I$ for which $f_i^*\omega_i$ are independent, including the empty set. Indeed each independent list completes to a basis over $K$, integral and unimodular outside finitely many places for all the lists at once. The determinants differ by units there. Use $m_{i,w}$ for the contacts of $f_i(Q)$. This maximum counts genuinely distinct tangent directions. Repeating a single form would otherwise create arbitrarily large artificial multiplicities.

## Specialization to cyclic orbits

Let $P_i\in E_i(K)$ have infinite order and write $B_{i,n}$ for the contact of $[n]P_i$. For an ideal $J$ on the fixed good open write $\|J\|=(\log \mathrm N J)/[K:\mathbf Q]$. We use the elementary height asymptotic
$$
                    \|B_{i,n}\|=\hat h_{E_i}(P_i)n^2+o(n^2).            \tag{2}
$$
Here $h(x([n]P_i))=2\hat h_{E_i}(P_i)n^2+O(1)$. To remove the finitely many omitted places and infinity use the [Roth argument](DIVISION-DEPTH.md#proof-of-the-proportions) over $K$. For fixed $b$ write $n=bj+s$, $0\le s<b$. Proximity of $[n]P_i$ to zero is bounded by proximity of $[j]P_i$ to one of finitely many inverse points, up to $O_b(1)$, by étaleness. The $x$-map bounds that proximity from above by proximity to the corresponding abscissa. Exclude the finitely many coincidences. Number-field Roth at each fixed place bounds the weighted latter quantity by $3h(x([j]P_i))+O_b(1)$. The resulting limsup after division by $n^2$ is $O(1/b^2)$, and $b$ was arbitrary. Finite contact orders outside the omissions give exactly half the remaining $x$ height. This proves (2) unconditionally.

When $P=(P_1,\ldots,P_r)$ generates a Zariski dense subgroup of the product, $[n]P$ is generic by the Mordell–Lang theorem for abelian varieties. Indeed an infinite intersection with a proper closed subset would contain a translate of a nonzero subgroup of the cyclic group. Every such subgroup is still dense by surjectivity of multiplication. Thus (1) applies with $H\asymp n^2$.

In fact for the nilradical conclusion it suffices that **every pair** generate a dense subgroup of its two-factor product. Apply the result to singletons and pairs. The excess for a product is the sum of the individual excesses plus the number of distinct positive entries in the list of contacts, counted **by index**, minus one at each occupied place. This extra term is bounded by the sum over pairs of their simultaneous-contact indicators. The same inequality for (1) uses the number of nonzero residue entries minus one when any are nonzero. In particular
$$
  \left\|\gcd(B_{i,n},B_{j,n})\right\|=o(n^2)
                       \quad\text{for every dense pair}.               \tag{3}
$$
At each place the minimum of two positive depths is at most their sum minus one. The bound applies to full contacts, and also dominates the excess on the product of their saturated first-rank ideals.

## The other case has a main term

For a nonempty subset $I$ let $P_I=(P_i)_{i\in I}$. Let $C_I$ be the identity component of the Zariski closure of its multiples and $h_I$ the order of $P_I$ in the component group. These data are over $K$. Every projection to a factor is surjective. Write $G_{I,n}=\gcd_{i\in I} B_{i,n}$.

**Unconditional calculation if $\dim C_I=1$.** Each projection $f_i:C_I\to E_i$ is an isogeny. Define
$$
           c_I=\frac{\hat h_{C_I}([h_I]P_I)}{h_I^2}
                        =\frac{\hat h_{E_i}(P_i)}{\deg f_i}>0 .
$$
Use the canonical heights for the origin polarizations, so the second equality follows by functoriality under isogenies. Then
$$
                 \boxed{\quad
            \|G_{I,n}\|=\mathbf1_{h_I\mid n}\ c_I n^2+o(n^2).
                 \quad}                                                \tag{4}
$$
Indeed after enlarging the finite omissions the components are disjoint cosets of the elliptic scheme $C_I$, which embeds as a closed subgroup of the product. The simultaneous zero ideal is the pullback of the product origin ideal, the **sum** of the individual ideals. Off the identity component the pullback is the unit ideal. On it the scheme-theoretic inverse image is exactly the origin of $C_I$ because it is a closed immersion. Thus at multiples of $h_I$ this gcd is exactly the contact ideal of $[n/h_I]([h_I]P_I)$ on $C_I$. Apply (2). This argument preserves the full orders, including possible multiple contacts. It also explains the periodic zero case.

If $\dim C_I>1$, some pair has dense product. Otherwise the images under every pair containing the first coordinate are curves, hence finite over that coordinate on the connected subgroup. Their fibre product is finite over it, contradicting the dimension of $C_I$. So (3) gives $\|G_{I,n}\|=o(n^2)$ **conditionally**. When $\dim C_I=1$, the same conditional singleton estimate on $C_I$ shows that (4) also holds for the radical of $G_{I,n}$. These two observations give the [norm formula](../descent/NORM-ORBITS.md).

## A sharp recognition test

For two marks as above consider the share
$$
               s_n=\|\gcd(B_{1,n},B_{2,n})\|/\|B_{1,n}\|
$$
for sufficiently large $n$. Under the arithmetic realization, $\liminf s_n>1/2$ if and only if a homomorphism takes $P_1$ to $P_2$. In that case the limit is one. Indeed (3) excludes a dense product. In (4) the lower limit is zero for $h_I>1$, and otherwise $1/\deg f_1$. Degree one makes the first projection an isomorphism, giving the required map by the second projection. The preservation direction is unconditional by functoriality of contact. Also $\limsup s_n>0$ detects whether **some nonzero multiple** of $P_2$ is the image of $P_1$, by the dual isogeny and the component multiplier in (4).

Equality at $1/2$ can occur without the map. Take $E:y^2=x^3-2x$, $R=(2,2)$, and the 2-isogeny $\phi$ killing $(0,0)$. The double has abscissa $9/4$, so $R$ has infinite order by Nagell–Lutz. Use $(P_1,P_2)=(\phi R,R)$ on $E'\times E$. The graph over the second factor is connected with first projection of degree two, giving limit $1/2$ by (2) and (4). A map taking $\phi R$ to $R$ would compose with $\phi$ to give the identity on the dense cyclic subgroup, impossible by degrees. This example is unconditional.

The [sparse test](../descent/CONTACT-LOSS.md) is a separate way to recognize marked maps using smaller, logarithmic error scales and no determinant hypothesis. The present test allows an error comparable to half the source log height. The two results address different information losses.

[Finite determinant and orbit checks](../../scripts/check_joint_contacts.py) · [Lean local inequalities](../../formal/JointContacts.lean)
