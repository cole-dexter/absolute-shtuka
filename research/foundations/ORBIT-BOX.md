# Recovering a marked elliptic curve from two ratios

[Unoriented classes and descent](../descent/ORBIT-DESCENT.md) · [The two removal arrows](INTRINSIC-TENSOR.md) · [Adelic measurements](../heights/COUPLED-TENSORS.md) · [Foundations](README.md)

**Project derivation for review.** We use the usual elliptic addition law, division polynomials and good reduction. Our experiment is to encode addition of indices in a three-site tensor, allowing arbitrary changes of basis at each site. Two consecutive, **oriented** invariants of these tensors determine the marked elliptic curve up to isomorphism. In the atlas the curve recovered this way is the quotient. A single extra reduction resolves the original lift. Nothing in this recognition statement bounds the height of the sequence or identifies an unpublished definition.

## A small example

The two numbers $2,-1/4$ determine the pointed cubic
$$
                 W^2=1-2X^2+2X^3,\qquad Z=(0,1),
$$
with origin at infinity. The first four abscissas of the multiples are $0,1,2,-1/2$. Divide each difference from the first abscissa by its predecessor, starting at the third. The answers are exactly $2,-1/4$. In the integral coordinates $x=2X,y=2W$ the curve is $y^2=x^3-2x^2+4$. Here $x(6Z)=10/9$. The curve has good reduction at 3 and $6Z$ lies nontrivially in the torsion-free formal kernel over $\mathbf Z_3$, so the mark has infinite order.

## Which information survives a change of basis?

On each of three sites take a space of dimension four. For $i,j,k\in\{0,1\}$ and eight nonzero weights in a field, form
$$
 T(w)=\sum_{i,j,k} w_{ijk}\,e_{ij}\otimes e_{jk}\otimes e_{ki},\qquad
 q(w)=\frac{w_{100}w_{010}w_{001}w_{111}}{w_{000}w_{110}w_{101}w_{011}}.       \tag{1}
$$
The unweighted tensor is the usual $2\times2$ matrix multiplication tensor in trace coordinates. Each site knows two indices. A change $w_{ijk}\mapsto a_{ij}b_{jk}c_{ki}w_{ijk}$ cancels out of $q$. Conversely these changes can set every entry except $111$ to one. Divide first by the $k=0$ face using the first site. On the $k=1$ face scale the first row and first column to ones using the other two sites. The remaining entry is $q$.

**Classification under arbitrary invertible linear maps on the three sites.** Two such tensors are equivalent exactly when their ratios agree or are reciprocal. Ordering the two symbols on each of the underlying indices removes the inversion ambiguity. This statement has no arbitrary scalar normalization on the tensor.

To prove it, work first in the displayed normal form. A nonzero slice by a functional $a=(a_{ij})$ on the first site is block diagonal up to permutations and transposes. Its two blocks are
$$
 \begin{pmatrix}a_{00}&a_{01}\\a_{10}&a_{11}\end{pmatrix},
 \qquad
 \begin{pmatrix}a_{00}&a_{01}\\a_{10}&q a_{11}\end{pmatrix}.
$$
Minimum nonzero rank is two. For $q=1$ its projective locus is a smooth quadric. For $q\ne1$ the equations are $a_{00}a_{11}=a_{01}a_{10}=0$. This is a cycle of four projective lines with the four coordinate points as its intersections. These statements concern the algebraic loci, even over a finite field. The same argument applies on the other two sites.

Thus when both ratios differ from one, any equivalence must permute the four coordinate lines in the vector space on each site, up to scalars. The eight nonzero coefficients require consistency. The new value of $i$ as read at the first site is a function of $(i,j)$ and as read at the third site is a function of $(k,i)$. They agree for every triple, hence depend on $i$ alone. The same holds for $j,k$. These functions are permutations by invertibility. An odd number of interchanges inverts the ratio, and an even number preserves it. Conversely flipping one symbol and applying the normalizations above realizes the inverse. This also proves that a changed ratio other than its reciprocal cannot be concealed by mixing the basis vectors.

## The weights supplied by the group law

Let $E$ be an elliptic curve over a field of characteristic zero and $Z$ a point of infinite order. Write $x_n=x([n]Z)$ in a Weierstrass model. Put
$$
 R_n=\frac{x_{n+1}-x_1}{x_n-x_1},\qquad n\ge2 .
$$
Changing Weierstrass coordinates only changes $x$ by an affine map. For the usual division polynomials write $b_n=\psi_n(Z)$. The abscissa formula
$x_n=x_1-b_{n-1}b_{n+1}/b_n^2$ shows that (1) with
$w_{ijk}=b_{n-1+i+j+k}$ gives
$$
                 q(w)=\frac{b_n^3 b_{n+2}}{b_{n-1} b_{n+1}^3}=R_n.          \tag{2}
$$
The four indices along the orbit have multiplicities $1,3,3,1$. Rescaling $b_j$ by $a b^j c^{\binom j2}$ changes nothing, by the vanishing of the third difference of a quadratic polynomial. We can also define the invariant without any division polynomial.

On $E$ define $g(Q)=x(Q)-x(Z)$ and $f(Q)=g(Q+Z)/g(Q)$. Then
$$
 \operatorname{div} f=3[O]+[-2Z]-[Z]-3[-Z],\qquad R_n=f([n]Z).              \tag{3}
$$
Indeed $\operatorname{div}g=[Z]+[-Z]-2[O]$. In particular the ratios are values of **one fixed degree-four map**. The reflection $Q\mapsto -Q-Z$ inverts it. No radical or list of prime factors occurs in (1)–(3).

## Inverting the two ratios

Let $r=R_2$, $s=R_3$. Define
$$
 A=\frac{(rs+1)r^2-r}{r-1},\qquad B=r-A .
$$
Then the following is a model for $(E,Z)$ over the original field, with the point at infinity as origin.
$$
 \boxed{\quad W^2=1+\frac{2A}{B}X+
         \left(\frac{A^2}{B^2}-\frac4B\right)X^2+\frac4B X^3,\qquad Z=(0,1).\quad}       \tag{4}
$$
In particular the twist is retained. One need not choose a square root in the field. The **orientation** in (2) matters. [Five consecutive classes starting at 2](../descent/ORBIT-DESCENT.md) force it in characteristic zero, and four suffice among rational candidates. An abstract tensor class supplies the unordered pair $\{R_n,R_n^{-1}\}$, and the tensor by itself does not choose the direction of time.

**Proof.** Use $y^2=x^3+a x+b$, $Z=(x_1,y_1)$ and $L=x_2-x_1$. The hypotheses give $y_1 L\ne0$, $r\ne0,1$ since $3Z=\pm2Z$ would give torsion. Set $X=(x-x_1)/L$, $W=y/y_1$ and $u_n=(x_n-x_1)/L$. For $n\ge2$ add the chord formulas for $[n]Z+Z$ and $[n]Z-Z$. The mixed term in the two squared slopes cancels, giving
$$
 u_{n+1}+u_{n-1}=\frac{A}{u_n}+\frac{B}{u_n^2},\qquad
 A=\frac{2(3x_1^2+a)}{L^2},\qquad B=\frac{4y_1^2}{L^3}.                   \tag{5}
$$
As $u_1=0,u_2=1,u_3=r,u_4=rs$, the first two equations are $A+B=r$ and $Ar+B=(rs+1)r^2$. This yields the displayed inverse. Doubling gives $L=(3x_1^2+a)^2/(4y_1^2)-3x_1$, whence $3x_1/L=A^2/(4B)-1$. Substituting in the cubic proves (4). These formulas also prove uniqueness of the marked isomorphism between two such models. An automorphism fixing the identity and a nontorsion point is the identity, since the difference from the identity would otherwise be a nonzero isogeny with infinite kernel.

Conversely start with $r,s$ with $r s (r-1)B\ne0$ for which (4) is smooth. The tangent $W=1+(A/B)X$ leaves a third intersection at $X=1$, so $X(2Z)=1$. The same chord formulas give $X(3Z)=r,X(4Z)=rs$. This checks the two ratios. Only this finite reconstruction is asserted for arbitrary inputs. Subsequent multiples can hit the identity if the resulting mark is torsion. For a sequence of proposed ratios for a nontorsion mark, (5) and $u_{n+1}=R_n u_n$ give an exact compatibility test for every later term.

All formulas are rational and commute with extension of the ground field. For example, if a curve with mark over a larger field has its two oriented ratios in a subfield of characteristic zero, (4) gives a model of that marked pair over the subfield. The isomorphisms are compatible in towers by uniqueness. Formula (4) need not be a good integral model at a prime dividing one of its denominators.

## Recovering every first contact from this function

Use a good open of a number field with 2 and 3 inverted and a good Weierstrass coordinate locally. Let $J_j$ be the ideal of intersection of $[j]Z$ with $O$. Write $b_{v,j}$ for its length at a finite prime $v$. Then
$$
 v(R_n)=b_{v,n+2}-3 b_{v,n+1}+3 b_{v,n}-b_{v,n-1}.                     \tag{6}
$$
This includes places where $Z$ itself reduces to the origin. On the product of the elliptic model with itself the divisor of $x(Q)-x(P)$ is the diagonal plus the graph of negation minus twice each coordinate origin. The generic divisor has these multiplicities, and there is no vertical component since on the special fibre the two generic coordinates are independent. Pull back along $([j]Z,Z)$ for $j=n,n+1$. The two terms for $Z$ cancel on division. Locally changing the abscissa rescales both differences by the same factor.

Let $C_t$ be the positive part of the divisor of $R_t$ on this good open, written as an integral ideal. Starting with $J_1,J_2,J_3$ only to remove their support, we have for $n\ge4$
$$
 \boxed{\quad F_n=\left(C_{n-2}:
    \left(J_1J_2J_3\prod_{t=2}^{n-3} C_t\right)^\infty\right).\quad}        \tag{7}
$$
Indeed a place of first rank $d\ge4$ has all entries zero in (6) for $2\le t<d-2$. At $t=d-2$ it occurs once, with positive valuation $b_{v,d}$. Saturation discards all later appearances regardless of their signs or multiplicities. Thus (7) recovers the *whole* first-contact ideal, before any radical calculation. This gives the [same nilradical](INTRINSIC-TENSOR.md#the-tensor-of-first-contacts) by a different construction. Base change of these supported ideals scales the lengths by the ramification index. For the original normalized excess, take the radical downstairs before extending it.

**An identity for the nilradical sizes.** In the rational case let $d_j=\#\operatorname{Nil}(R/F_j)$, where $R$ is the fixed good open's coordinate ring. Their supports are disjoint. Repeating (1) with $w_{ijk}=d_{n-1+i+j+k}$ now gives a different number $q_n$. The logarithmic height of this rational number is exactly
$$
     h(q_n)=\max\{3\log d_n+\log d_{n+2},\ \log d_{n-1}+3\log d_{n+1}\}.    \tag{8}
$$
There can be no cancellation between the two integer products. In particular $h(q_n)=o(n^2)$ if and only if $\log d_n=o(n^2)$. At 181 the exponent in $q_{21}$ is exactly three. The raw function $R_n$ of (3) and the ratio $q_n$ of the nilradical sizes must be kept distinct. The latter involves discarding the first layer and the old returns. Its tensor [loses this information at every finite place](../heights/TRIANGLE-COMPARISON.md) if one keeps only the adelic scores at three collinear sites. The usual height estimate for $f([n]Z)$ is quadratic and does not give the bound in (8).

## Which point has been recovered in the atlas?

Apply the procedure to $E'=E/H:y^2=x^3-15552$ and $Z=\pi(P)=(16009/100,2021723/1000)$ obtained from the [two jet outputs](INTRINSIC-TENSOR.md#the-two-marked-outputs). The quotient is essential in (6). Its origin represents all three boundary sections of the original $E$.

Over $\mathbf Q$ there is exactly one rational subgroup scheme of order three in $E'$. Indeed such a subgroup corresponds to a rational abscissa of a point of order three. The division polynomial is $3x(x^3-62208)$ and 62208 is not a cube. This subgroup is the kernel of the dual isogeny. Factoring by it and taking the dual recovers the isogeny onto $E'$ up to isomorphism. Over larger fields further choices may appear unless this kernel is carried along.

The coset above $Z$ consists of $P$ and $P\pm(0,24)$, where $P=(-15/4,183/8)$. In the specified model the three reductions at 5 are $(0,-24)$, $O$ and $(0,24)$ in some order. They are distinct because the kernel is étale there. Recording $(0,-24)$ selects $P$. Forgetting this label is a real loss in the presence of the chosen boundary labeling. Over arbitrary curves the quotient and the lift need not be recoverable in this manner.

[Python checks](../../scripts/check_orbit_box.py) · [Lean algebra](../../formal/OrbitBox.lean) · [The simultaneous height test](../heights/COUPLED-TENSORS.md)

The code tests explicit instances and the Lean file checks the stated algebraic steps. The tensor classification and divisor arguments are paper proofs. We make no priority claim for the coordinate change or the elliptic recurrence.
