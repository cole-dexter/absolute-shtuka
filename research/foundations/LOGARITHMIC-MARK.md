# A logarithmic mark with three comparisons

**An independent candidate in a specified category.** Start with a point $x$ of the projective line minus $0,1,\infty$. There is a rank-three object whose geometric differential gives the height, whose inertia gives the radical, and whose local Euler factors contain the Dedekind zeta function of the field of the point. This leads to a precise test for a common arithmetic construction behind abc, Vojta and ERH. It works on a class of higher-dimensional pairs as well. The comparison uses no conjectural zero locations.

The object is a standard toric 1-motive with a marking and its logarithmic variation. The decision to retain these particular realizations together and test them as a model for an absolute shtuka is ours. The [public evidence](../RESEARCH.md#what-is-public) does not establish which of the announced results, if any, use the missing definition. Neither the inequality nor ERH is known from this construction.

## Definition in the logarithmic model

Fix a smooth projective pair $(X,D)$ over a number field $k$ with reduced simple normal crossings boundary. Write $U=X-D$. Choose a tuple of rational functions $f_1,\ldots,f_b$ invertible on $U$. For $P\in U(F)$ over a finite extension $F/k$ use the following data with their natural transition maps.

1. **Section and roots.** Use $[\mathbf Z\to\mathbf G_m^b]$, sending $1$ to $f(P)=(f_i(P))$. Keep the extension of the constant lattice by the torus Tate module, including its distinguished quotient, and the finite sets of lifts of 1. The level $a$ set consists of all tuples $z_i^a=f_i(P)$, with the transition to level $a'$ given by powering by $a/a'$ when $a'\mid a$. This is the same marked-extension construction as in the [elliptic example](../deformation/MARKED-EXTENSION.md), now on a torus.
2. **Logarithmic comparison.** Keep the variation on $U$, with frame $e_0,e_1,\ldots,e_b$ and connection
   $$
        \nabla e_i=0\ (i>0),\qquad \nabla e_0=\sum_i e_i\,d\log f_i .
   $$
   This sign convention gives horizontal lifts $e_0-\sum_i(\log f_i)e_i$. It is flat, extends with logarithmic poles, and the periods around each component are given by the integral orders times $2\pi i$ up to the frame sign. Retain the exterior products of the logarithmic differentials with their specified projective norms. Use the sup norm at each place for the coordinates below.
3. **Return at a finite place.** At $v$ of residue size $q$ keep the inertia action and the action of arithmetic Frobenius on inertia invariants. For an auxiliary $\ell$ different from the residue characteristic, these are taken on the rational $\ell$-adic realization $V_\ell$, together with its lattice. The return has logarithmic period $\log q$. Passing to residue degree $a$ iterates the return $a$ times on the original invariants. The finite permutation realizations also have [Euler factors on all the fields they generate](../spectral/SPECTRAL-CONTACTS.md).
4. **Field comparison.** Restrict the same system through intermediate fields, use the Tate twist as the frame for the tame inertia parameter, and use absolute normalization for degrees. At infinity retain the field signature, the absolute values and the usual completed zeta factors. Neither positivity of the zero sums testing ERH nor an upper bound for the norm of the differential is a defining requirement.

In the basic example take $X=\mathbf P^1$, $D=[0]+[1]+[\infty]$, $f=(x,1-x)$. This choice is intrinsic up to integral basis and constants as a tuple of generators of $\mathcal O(U)^\times/k^\times$. The labels specify the actual functions. A permutation of the three labels acts on this basis by an integral unimodular matrix up to constants of sign, by the transformations $x\mapsto 1-x,1/x$. We keep a fixed frame for exact height equalities. A fixed projective change of coordinates alters the height by $O(1)$.

## Why the same mark gives both sides of abc

**The geometric differential.** Write $\alpha=d\log x$ and $\beta=d\log(1-x)$. These generate the log cotangent everywhere. At an interior point both are nonzero. At the three omitted points their pairs of residues are $(1,0),(0,1),(-1,-1)$. In particular
$$
       [\beta-\alpha:\beta]=[1:x],\qquad
       \beta-\alpha=\frac{dx}{x(x-1)} .                                      \tag{1}
$$
We take the line of coefficients in a local frame of $\Omega^1_X(\log D)$, so the ratio is independent of that local frame and extends at infinity. The height of this line is exactly the absolute logarithmic height $h(x)$ by the product formula. This is an actual geometric differential in the variable $x$. Simply substituting an algebraic number and differentiating it over $\mathbf Q$ would give zero.

**The arithmetic conductor.** In a basis from compatible roots,
$$
 0\longrightarrow\mathbf Q_\ell(1)^b\longrightarrow V_\ell
       \longrightarrow\mathbf Q_\ell\longrightarrow0,\qquad
 \rho(g)=\begin{pmatrix}\chi_\ell(g)I_b&c(g)\\0&1\end{pmatrix},
$$
where $c_i(g)$ records $g(z_i)/z_i$ at all levels. At $v\nmid\ell$, a unit has compatible $\ell$-power roots in the maximal unramified extension. A uniformizer has tame inertia parameter $t_\ell:I_v\to\mathbf Z_\ell(1)$, surjective since adjoining its $\ell^j$-th root has ramification index $\ell^j$. Changing the uniformizer by a unit does not affect this map. Thus
$$
          c_i(g)=t_\ell(g)\operatorname{ord}_v f_i(P),\qquad g\in I_v .
$$
After factoring out the parameter the nilpotent matrix $N_v$ has just the last column of orders and $N_v^2=0$. This identifies the matrix over the integers by its compatible images. Its column is independent of the chosen roots. It satisfies the arithmetic Frobenius relation $\rho(\phi)N_v\rho(\phi)^{-1}=q N_v$ in the displayed scalar frame. Wild inertia acts trivially. Hence the Artin conductor, with its invariant codimension and zero Swan term, is
$$
             a_v(V_\ell)=\operatorname{rank} N_v
                       =\mathbf1_{(\operatorname{ord}_v f_i(P))_i\ne0}.
$$
The order need **not** be prime to $\ell$. A nonzero multiple of $\ell$ can disappear in a residual test but cannot disappear in $\mathbf Q_\ell$. At the places over $\ell$ use any other auxiliary prime. Two distinct primes suffice to read all places, since the displayed integer column agrees wherever both are allowed. This does not require making a tame assertion about the residue-characteristic realization.

For $(x,1-x)$ the possible nonzero columns are positive integral multiples of precisely the three residue pairs in (1). The multiplier is the full order of contact $m_v$. The rank is one in all three cases. In particular
$$
              \frac1{[F:\mathbf Q]}\sum_v a_v\log Nv=R_F(x).             \tag{2}
$$
Here and below $v$ ranges over finite places, switching auxiliary primes as necessary. The gcd of the column entries records $m_v$. This explains how a single object distinguishes the two weights in the [fixed orbit calculation](../orbits/DIVISION-DEPTH.md). At rank 21 both 163 and 181 have rank-one monodromy. The column contents are 3 and 6 respectively.

**How much is genuinely differential?** At one branch the primitive inertia column descends to a linear functional on the log cotangent modulo precisely the contact ideal. The [local theorem and gluing counterexample](../deformation/INERTIA-DIRECTION.md) give the general crossing formula and an obstruction to a global lift with controlled norm.

**Change of field.** At $w\mid v$ the column multiplies by $e(w/v)$, by restriction of the tame parameter or directly by valuations. Its rank stays unchanged. For $L/F$ the resulting absolute conductor plus logarithmic root discriminant changes by
$$
 \frac1{[L:\mathbf Q]}\sum_{w\mid v}
 \left(d_{w/v}-(e(w/v)-1)a_v\right)\log Nw,                              \tag{3}
$$
summing over every $v$, with $d_{w/v}$ the integral different exponent. Indeed $\sum_{w\mid v}e(w/v)f(w/v)=[L:F]$. Each term is nonnegative. The defect composes through every tower by transitivity of the different, and vanishes exactly for tame ramification confined to contacts. For example the [cubic lift](../spectral/SPECTRAL-CONTACTS.md#start-with-abc) through $\mathbf Q(\sqrt[3]{10})$ has zero defect for $3/128$. Absolute conductor alone need not be invariant.

**The Euler factor.** For any tuple $f$, at a contact $V_\ell^{I_v}$ is exactly the torus part. Away from contacts the full triangular matrix acts. With arithmetic Frobenius and $T=q^{-s}$ this gives
$$
 \det(1-T\phi\mid V_\ell^{I_v})=(1-qT)^b(1-T)^{1-a_v}.
$$
Consequently the assembled Euler product for $\Re s>2$ is
$$
 L(P,s)=\zeta_F(s-1)^b\,\zeta_F(s)\,B_P(s),\qquad
 B_P(s)=\prod_{a_v=1}(1-(Nv)^{-s}).                                  \tag{4}
$$
In particular the quotient by the Tate part $\zeta_F(s-1)^b$ has exactly the nontrivial Dedekind zeros in $0<\Re s<1$, with multiplicity, since every zero of $B_P$ lies on $\Re s=0$. The field term in the released ERH assertion is independent of $P$. The entire finite correction records its own height-like quantity. In the line case,
$$
             R_F(x)=\lim_{u\to+\infty}\frac{\log|B_P(-u)|}{u[F:\mathbf Q]}.
$$
This follows by factoring out $(Nv)^u$ at each contact. Counting the finite factors also gives (2), without analytic continuation. Semisimplifying the Galois extension **before** taking inertia invariants would erase $B_P$. A construction using only the semisimple characters could pass the zero-location test for every mark at once and still lose all contact information.

## When this gives the Vojta pair

Assume the $d\log f_i$ generate the logarithmic cotangent bundle of a smooth projective simple normal crossings pair of dimension $d$. This additional geometric hypothesis gives two consequences.

* The maximal minors of the matrix of the $d\log f_i$ give the Plücker coordinates of a morphism pulling the hyperplane bundle back to $K_X+D$. In a local frame the minors are the coefficients of the top wedges. They have no common zero by generation. The height of their projective point is $h_{K_X+D}(P)+O(1)$.
* The conductor counts contact with the **union** at good places, even at crossings. In local coordinates with boundary $z_1\cdots z_c=0$, write $f_i=u_i\prod_{j=1}^c z_j^{b_{ij}}$ with units $u_i$. The residue map from the log cotangent onto the $c$ boundary coordinates shows that the columns of $(b_{ij})$ are independent. Spread out the pair, the generating map, the units and these identities after inverting a fixed finite set of primes. At a reduction on this stratum the column of orders is $(b_{ij})(\operatorname{ord}_v z_j(P))_j$, which cannot vanish. The calculation can be made in an étale coordinate neighborhood after unramified extension. Away from the boundary all entries are units. Thus (2) outside that finite set is exactly the model-metric $N_D^{(1)}(P;S)$.

An example in every dimension is a product of three-punctured lines with both functions in each coordinate. The log canonical height is the sum of the coordinate heights up to $O(1)$, whereas a prime meeting several coordinate boundaries is counted just once. Summing separate abc inequalities would count it several times.

On our elliptic curve take $B=\{O,(0,24),(0,-24)\}$. The two functions pulled back along $t=(1-Y/24)/2$ suffice to generate. The map is étale away from $B$ and totally ramified of degree three at its three points. Thus $t^*\Omega^1_{\mathbf P^1}(\log\{0,1,\infty\})\simeq\Omega^1_E(\log B)$ in characteristic zero. Heights in (1) give the expected $3\hat h(P)n^2+O(1)$ at $[n]P$, and columns in (2) have contents divisible by three at good contacts. At the opposite extreme a smooth projective curve of genus at least two with a **single** boundary point has only constant units on its complement, by degree of a principal divisor. Its log canonical bundle has positive degree. Our global-unit recipe cannot supply the differential there.

### A genuine representation for the general contact test

Even without generation one can obtain the counting term using [the fixed blocks of sections](../spectral/SPECTRAL-CONTACTS.md#a-divisor-with-no-global-equation) on the smaller open there. Take the tensor of the $r=d+1$ marked extensions for the blocks. If $N_j$ denotes the order matrix for block $j$ acting on its factor, the log of tame inertia divided by its parameter is $N=\sum_j N_j$. The summands commute and square to zero. Hence
$$
           N^{r+1}=0,\qquad N^r=r!\bigotimes_{j=1}^r N_j,\qquad
           \operatorname{rank}N^r=\mathbf1_{m_v(P)>0} .                \tag{5}
$$
Indeed away from $D$ one block has all its entries units. At a contact every block contains an entry of order precisely $m_v$. This works at all good places by switching between any two auxiliary primes. Under restriction $N^r$ scales by $e^r$, preserving rank. This top rank is a specified operation on an actual tensor representation. Its value generally differs from the ordinary Artin conductor of that tensor.

The new functions may have additional zeros and poles in characteristic zero. Formula (5) cancels their false indicators at good reductions. It does **not** establish that the top exterior differential of those functions has the desired divisor. This distinguishes the part that works for general pairs from the more complete comparison under the generation hypothesis.

## What a proof using this definition would need

In the generated case, write $H_{\rm geom}$ for the Plücker height just constructed. The missing estimate, up to bounded changes of metrics and finitely many places, would say
$$
 H_{\rm geom}(P)\le
 \frac{\log|\operatorname{disc}F|+\lim_{u\to\infty}u^{-1}\log|B_P(-u)|}
 {[F:\mathbf Q]}+\varepsilon h_A(P)+O(1)
$$
for bounded degrees off a proper closed set, with $A$ big. This would give qualitative bounded-degree Vojta there. For the line with $A=[\infty]$ it gives qualitative abc after moving the small height term to the left. For the fixed elliptic orbit the [one-rank cubic calculation](../spectral/CUBIC-SPECTRUM.md) gives a further test on an individual field of degree three. The released effective constants require more.

In (4) replacing $x$ by any other mark leaves the zeros in the open strip unchanged after dividing out the Tate factors. Thus a proof looking only at their locations for the base field cannot see this height comparison. The [auxiliary fields](../spectral/SPECTRAL-CONTACTS.md) do vary with the mark. Conversely one still needs positivity for [all spectral matrices](../spectral/SPECTRAL-TEST.md), well beyond the [automatic range](../spectral/CONDUCTOR-MOMENTS.md). The log connection here is on the geometric pair. A space over the integers with an arithmetic Kodaira–Spencer map, a global estimate for its norm and an identification with Alpöge’s proposed construction are all missing.

## Two announced spectral conclusions on these covers

There is an unconditional check with no assumption on the arithmetic of the mark. Fix $F$. Adjoin the roots of unity of order $m$ and all $m$-th roots of any finite list of nonzero elements of $F$. Denote the splitting field by $L$. These include the finite levels of the mark and, upon taking a common multiple, the covers used in [the mixed discriminant construction](../spectral/SPECTRAL-CONTACTS.md). Interpret each finite étale algebra by its field factors.

* The **Artin holomorphy** conclusion holds for every Galois pair of intermediate fields between $F$ and $L$.
* Both **Dedekind quotient** conclusions hold for any subfields in this interval, including the compositum and intersection quotient with neither subfield normal over $F$.
* In this interval ERH for $L$ would imply ERH for every intermediate field by holomorphy of the quotients. This leaves the top field open.

**Proof.** The subgroup $A=\operatorname{Gal}(L/F(\mu_m))$ embeds in a product of copies of $\mu_m$ by the translation action on the roots. Conjugation on it is by a common cyclotomic scalar, preserving every subgroup. The quotient by $A$ is abelian. Refine the series by cyclic factors of prime order, first inside $A$, then above it. This proves supersolvability, inherited by subgroups and quotients.

For completeness every irreducible complex representation of a finite supersolvable group is induced from a character of dimension one. Work by induction on the group order and first pass to the faithful quotient, inflating the inducing character if necessary. The abelian case is immediate. Otherwise the quotient by the center has a nontrivial cyclic normal subgroup, by the normal series. Its preimage is abelian, normal and strictly larger than the center. It cannot act by scalars by faithfulness. Its distinct character spaces are permuted transitively by irreducibility. The stabilizer of one is proper and acts irreducibly on that space, since translates of any nontrivial proper subrepresentation would give a proper subrepresentation of the whole. Inducing this space recovers the representation, so induction in stages proves the claim.

Now use the induction formula for Artin $L$-functions and Hecke's theorem for nontrivial one-dimensional characters. The inducing character for a nontrivial irreducible cannot be trivial by Frobenius reciprocity. The [permutation and graph argument](../spectral/SPECTRAL-TEST.md) proves both Dedekind claims with the same group over $F$. The conclusions hold through a directed union for finite subextensions by choosing a common finite level. They do not refer to zeta functions of infinite extensions. These checks use the classical structure of radical extensions and do not select the proposed definition uniquely.

[Exact checks](../../scripts/check_logarithmic_mark.py) cover rational marks, block configurations, mixed inertia and the spectral norm calculation. [Lean](../../formal/LogarithmicMark.lean) verifies the differential ratio, tame identities, tower algebra and local cubic inequalities under the indicated inputs. [PARI/GP](../../scripts/verify_spectral_contacts.gp) checks discriminants of fields of degree up to 143.
