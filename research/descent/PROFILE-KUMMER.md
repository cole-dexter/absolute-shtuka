# The division tower and its addition law from prime profiles

[One bit at each prime](PRIME-PROFILE.md) · [Quotient lattice](../foundations/QUOTIENT-LATTICE.md) · [The candidate](../foundations/ABSOLUTE-CANDIDATE.md)

**Project theorem for review.** Use the ordered collection of realizable prime profiles of connected semiabelian groups geometrically isogenous to products of abelian varieties and tori, with dense cyclic marks. Keep prime bands, extension and conjugation of the profiles over number fields. We use [the support theorem and its hypotheses](PRIME-PROFILE.md) throughout. The aim here is to build the pointed integral Tate modules **by operations on the collection**, without looking up a Weierstrass equation or using the points themselves as input.

For a profile $X$ the following can be recovered.

* At every positive integer $m$, the set of all $m$-division points of the mark, with its Galois action, the maps between levels and the ternary operation $(a,b,c)\mapsto b+c-a$.
* The finite torsion modules acting on these sets, the arrows on them and hence each integral Tate module of the 1-motive $[\mathbf Z\to G]$, with its extension class. No choice of a compatible system of division points is needed to define the extension.

These are generic-fibre statements. In particular the construction does not choose a finite flat prolongation at the residue characteristic. The collection includes all actual profiles over finite extensions. Proving that a bare list of local comparisons gives such a collection is a separate problem.

## Step 1. Find the division points

Use the [quotient lattice](../foundations/QUOTIENT-LATTICE.md#what-the-immediate-inclusions-count) over the algebraic closure. Write $Z\ge X$ for inclusion of the bits of $X$ in those of $Z$ modulo density zero. The map then goes from $Z$ to $X$.

For each $Z$ take all subprofiles whose interval below $Z$ is finite and whose degree, computed by the prime labels, divides $m$. Let $b_m Z$ be their meet in that interval of realizable subprofiles. Indeed they form a finite list. For an object $(H,Q)$ realizing $Z$, the corresponding kernels have order dividing $m$. Their sum is exactly $H[m]$. Every such subgroup is killed by $m$, and every geometric $m$-torsion point generates one of them. Quotienting by $H[m]$ identifies $b_m Z$ with the profile of $(H,[m]Q)$.

Define
$$
            \mathcal R_m(X)=\{Z : b_m Z=X\}.
$$
If $(G,P)$ realizes $X$, these are canonically the points $Q\in G(\overline{\mathbf Q})$ with $[m]Q=P$. In fact the marked isomorphism $(H,[m]Q)\to(G,P)$ above is unique and carries $Q$ to such a division point. Conversely every division point has dense multiples and gives a profile. Distinct division points have distinct profiles, since a marked isomorphism between them would fix $P$ and hence be the identity. For $n\mid m$ the transition is $b_{m/n}$.

There is more information than just the size $m^{2g+t}$. For any arrow $X\to Y$ and $Z\in\mathcal R_m(X)$ the image of $Z$ is the **unique** element of $\mathcal R_m(Y)$ below $Z$. Indeed any map carrying a lift to a lift also carries the original mark to the original mark by multiplication by $m$. The support theorem gives uniqueness. This constructs the maps at every level by inclusions alone.

## Step 2. Recognize affine cosets

For each intermediate profile $B$ between $X$ and some $Z\in\mathcal R_m(X)$ form the block
$$
                      \{Z'\in\mathcal R_m(X): Z'\ge B\}.
$$
These blocks are exactly the cosets of **all** subgroups of $G[m]$ on the torsor of lifts. To see this, realize $Z$ by $(G,Q)$. The two arrows $Z\to B\to X$ compose to $[m]$, so the kernel $J$ of the first lies in $G[m]$. Another lift $Q'$ maps to the same marked quotient exactly when $Q'-Q\in J$. For the nontrivial direction, the two maps from $G$ to this quotient have the same composite $[m]$ to $G$. Their difference has image in a finite kernel, hence is zero by connectedness. Conversely every subgroup $J\subset G[m]$ gives the stated block by quotienting at $Q$. In particular a smallest block containing any nonempty list of lifts exists, given in ordinary coordinates by their affine span over $\mathbf Z/m$.

A reason for care is already visible on a cyclic module of prime order. The only blocks are singletons and the whole set. For prime order at least five most permutations preserve this incidence without being affine. We need a way to synchronize the affine data across several coordinates.

## Step 3. Recover the ternary operation, including at 2

Take $m>1$ and a nontrivial $X$. Choose an auxiliary profile $Y$ such that $U=X\cup Y$ is a dense product and the integer $2g_Y+t_Y$ is at least two. This property is [detectable and attainable](../foundations/QUOTIENT-LATTICE.md#recognizing-a-common-product) over a finite extension. The projections identify $\mathcal R_m(U)$ with $\mathcal R_m(X)\times\mathcal R_m(Y)$, by Step 1 or by taking the union of two lifted profiles. The blocks of the product are known by Step 2.

Choose $u_0,u_1,u_2$ in $\mathcal R_m(Y)$ whose smallest block has cardinality $m^2$. This means exactly that $u_1-u_0,u_2-u_0$ freely generate a copy of $(\mathbf Z/m)^2$. For each $u$ in this block and each $a,b,c$ in $\mathcal R_m(X)$, take the smallest product block through
$$
                     (a,u_0),\qquad (b,u_1),\qquad (c,u_2).
$$
Above $u$ it has **just one** first coordinate, denoted $F_u(a,b,c)$. Select the operation satisfying the two identities
$$
                       F_u(a,b,a)=b,\qquad F_u(a,a,c)=c                 \tag{1}
$$
for all arguments. This is the desired $b+c-a$.

**Proof.** Use arbitrary origins only to verify the rule. Write $u=u_0+s(u_1-u_0)+t(u_2-u_0)$ with $s,t\in\mathbf Z/m$. Freeness gives unique coefficients. The smallest product block is the coset generated by the two paired differences, so
$$
                         F_u(a,b,c)=a+s(b-a)+t(c-a).
$$
Because $G[m]$ contains an element of order $m$, the first identity forces $s=1$ and the second $t=1$. These values exist and work. Thus the operation on the original lifts is independent of every auxiliary choice and is Galois invariant as an operation. There is no division by two, no field assumption on $\mathbf Z/m$ and no need to label parallel cosets. A one-point set, including level one, has the unique possible operation.

## Step 4. The integral extension

The permutations $a\mapsto F_u(b,a,c)$ from the selected operation are all translations by $c-b$. With composition they give $G[m]$ as an abelian group, and conjugation gives its Galois action. The transition maps and maps of marked groups respect these translations, so we recover the torsor over its actual acting module at every level.

For a prime $\ell$ let $T$ be the inverse limit of these translation groups at $m=\ell^j$, and $D$ the inverse limit of the nonempty finite sets of lifts. Then $D$ is a $T$-torsor with continuous Galois action. It gives an extension
$$
        0\longrightarrow T\longrightarrow V\longrightarrow
                           \mathbf Z_\ell\longrightarrow0
$$
whose fibre above $1$ is $D$. For instance choose $d\in D$ temporarily and use $T\oplus\mathbf Z_\ell$ with
$$
             \sigma(v,n)=\big(\sigma v+n(\sigma d-d),n\big).
$$
Changing $d$ to $d+t$ changes the coordinates by the corresponding translation times $n$. The cocycle equation is immediate, and the construction is the usual integral Kummer extension of $P$, with sign specified by this formula. In particular we obtain the affine action, not merely its abstract image group. Conjugation, field extension and composition of marked maps commute with every step.

## Why this matters for the height problem

Starting with the collection, this realizes the [input to the filtered local test](FILTERED-MARK.md) for the fixed cubic. Keeping the labelled number field also allows restriction to decomposition groups and their ramification filtrations. The local test there recovers a depth lost by retaining only unfiltered image groups. Our construction supplies the marked compatible actions needed for that test. It does not produce a global majorant for the sum of depths. Nor does it say that all the other realizable profiles can be constructed from one isolated bit sequence.

[Finite affine-block tests](../../scripts/check_profile_kummer.py) · [Lean checks of the algebra](../../formal/ProfileKummer.lean)
