# One tensor for an ordered orbit

[Two elliptic ratios](ORBIT-BOX.md) · [Beyond elliptic curves](ORBIT-GEOMETRY.md) · [Integral contact measurements](../heights/SHARED-COLUMNS.md)

**Project theorem for review.** In characteristic zero one $4\times5\times5$ tensor up to independent linear changes at its three **labelled** sites suffices to recover an elliptic curve with a nontorsion mark. Its inputs are simply the first five projective points of the orbit in the embedding by $3[O]$. Five is sharp for this ordered projective-point construction. We do not claim minimal tensor dimensions among all possible encodings.

The previous [binary triangle](ORBIT-BOX.md) used division polynomials, with a reciprocal ambiguity in an individual class. Here a single nilpotent shift keeps the order through arbitrary basis changes. This is an alternative construction. Neither tensor format is attributed to Alpöge.

## How to keep order through changes of basis

Take $m\ge2$ projective points $[v_0],\ldots,[v_{m-1}]$ spanning $\mathbf P(V)$ over an infinite field. Let $z$ be one extra basis vector at the first site. With two $m$-dimensional sites having respective bases $e_i,f_i$, put
$$
 \boxed{\quad
 T=\sum_{i=0}^{m-1}v_i\otimes e_i\otimes f_i
           +z\otimes\sum_{i=0}^{m-2} e_i\otimes f_{i+1}.
 \quad}                                                               \tag{1}
$$
The linear isomorphism class of this tensor is equivalent to the projective equivalence class of the **ordered** configuration. Repetitions are allowed. No covector or flag is included in the output.

To check independence of the lifts, for any $c_i\ne0$ put $b_i=\prod_{j\le i}c_j$. Scaling $e_i$ by $b_i$ and $f_i$ by $c_i/b_i$ multiplies just the $i$th diagonal coefficient by $c_i$ while keeping all shift entries fixed. A common linear change of the $v_i$ is immediate.

Conversely contract at the first site with $\alpha$. In the displayed bases the matrix is
$$
 M(\alpha)=\operatorname{diag}(\alpha(v_0),\ldots,\alpha(v_{m-1}))
                                    +\alpha(z)N
$$
with $N$ the upper shift. Under arbitrary changes at the last two sites the determinant changes by just a nonzero factor. Its linear factors are the evaluations at $v_i$, with multiplicities. Their common zero space in $(V\oplus Kz)^*$ is a line by spanning. Contracting there gives $N$ up to scalar. This is an algebraic operation with the determinant polynomial, not point counting on its zero set.

Take any invertible slice $D=M(\alpha_0)$. On the row-index space the endomorphism $ND^{-1}$ is strictly upper triangular with nonzero entries on the first superdiagonal, so its kernels of successive powers give the full standard flag in the displayed coordinates. In arbitrary bases all these endomorphisms change by simultaneous conjugation. Each $M(\alpha)D^{-1}$ preserves the flag. On the successive one-dimensional quotients, in order from the smallest nonzero kernel up, it acts by
$$
                            \frac{\alpha(v_i)}{\alpha_0(v_i)} .
$$
This recovers the ordered projective vectors and their linear span independently of the choice of $D$. The direction of the shift uses the labels of the two matrix sites. Exchanging those sites is not one of the allowed changes of basis.

**A direct extraction over the rationals.** Write $A_\alpha=M(\alpha)D^{-1}$. The bilinear form $\operatorname{tr}(A_\alpha A_\beta)$ has kernel exactly the shift line over a real field, since in the original coordinates its quadratic form is the sum of squares of the displayed ratios. Over an arbitrary field of characteristic zero, choose a $\beta$ separating the distinct diagonal values. The forms $\operatorname{tr}(A_\alpha A_\beta^j)$ for $0\le j<m$ have the same common kernel by Vandermonde inversion, grouping equal projective points with their nonzero multiplicities. This provides a way to find the shift without factoring the determinant polynomial. The test below uses the rational method.

## Five points on a plane cubic

Take $Q_i=[i]P$ for $i=0,\ldots,4$ on $E$ with $P$ of infinite order, and embed by the complete system $|3[O]|$. No three of these points are collinear, by the chord law. In homogeneous projective coordinates choose a chart with
$$
 Q_0=(0:1:0),\quad Q_1=(0:0:1),\quad Q_2=(1:0:1),
 \qquad Q_i=(x_i:y_i:1)\quad(i=3,4).
$$
Choose the line at infinity through $Q_0$ to avoid $Q_1,\ldots,Q_4$. Form
$$
             C=\frac{1-1/x_4}{1-1/x_3},\qquad
             D=\frac{y_4/x_4}{y_3/x_3}.
$$
These are independent of the adapted chart. Indeed any residual projectivity has
$x\mapsto tx/(1+(t-1)x)$, $y\mapsto by/(1+(t-1)x)$ with $t,b\ne0$. Thus $1-1/x$ is scaled by $1/t$, and $y/x$ by $b/t$. No tangent at the origin was used to construct the two invariants.

Equivalently, if the last two vectors in the basis $Q_0,Q_1,Q_2$ have coordinates $(a,b,c)$ and $(u,v,w)$, use $C=vc/(wb)$ and $D=uc/(wa)$. This determinant version requires no chart.

From these numbers recover
$$
             m_4=\frac{D}{D-C+1},\qquad
             s=m_4-\frac{m_4-1}{C},\qquad r=m_4/s .                      \tag{2}
$$
They are precisely $m_4=X(4P)$, $r=R_2$, $s=R_3$ in the [normalized coordinates](ORBIT-BOX.md#inverting-the-two-ratios). Thus (1) gives the curve and isogeny calculations of [the previous construction](../descent/MARKED-MAPS.md) over the given coefficient field. In particular it provides the model and mark without first choosing an orientation for a binary tensor.

**Verification.** In the normalized model $W^2=F(X)$, write $W_i=W(iP)$. The first four finite abscissas are $0,1,r,rs$ and $W_1=1$. In the adapted chart take $x=X$, $y=W-1-(W_2-1)X$. The two chords with $P$ give
$$
              W_3=-1-(W_2-1)r,\qquad W_4=-1-(W_3-1)s.
$$
Hence $y_3=2W_3$ and $y_4=2(s-1)$. The normalized parameters satisfy $A+B=r$, $B=-r^3s/(r-1)$. The third intersection of the tangent at $P$ gives $W_2=-1-A/B$. Therefore $W_3=(r-1)(rs-1)/(rs)$. Substitution gives
$$
         C=\frac{rs-1}{s(r-1)},\qquad D=\frac{r(s-1)}{(r-1)(rs-1)} .
$$
Since $C-1=(s-1)/(s(r-1))$ we have $D=rs(C-1)/(rs-1)$, proving (2). All denominators are nonzero by the nontorsion hypothesis. Four ordered points in general position form a projective frame, and all such frames are projectively equivalent. Thus four cannot distinguish even two different examples in this family.

For instance $r=2,s=-1/4$ give $C=6$, $D=5/3$. Formula (2) gives $m_4=-1/2$. The recovered curve is $W^2=1-2X^2+2X^3$ with $P=(0,1)$.

## What is integral?

Given an integral presentation locally at a good place with a projective closed immersion of the smooth model, start with a free coefficient lattice, primitive columns and the direct summand for the shift as in (1). Over the fraction field recover the ordered lines and their span. Intersect each with the given lattice to obtain its primitive local generators up to units. The ideals of minors of pairs of these columns are unchanged by any invertible **integral** change at any site. They recover the scheme-theoretic coincidence lengths of the corresponding sections. This remains true when the reduced columns no longer span. It uses the generic flag and the original lattice, without trying to invert a singular matrix modulo the prime.

A generic class alone does not retain a chosen integral presentation. In the elliptic case one can instead recover the marked generic curve first and then take its intrinsic good model and $3[O]$ anew. The [two-column score](../heights/SHARED-COLUMNS.md) reads the intersection depth in that model. The [first-contact ideals](ORBIT-BOX.md#recovering-every-first-contact-from-this-function) can be recovered for all later ranks by the group law. None of these recovery statements bounds their nilradicals.

[Exact coordinate and matrix tests](../../scripts/check_ordered_tensor.py) · [Lean identities](../../formal/OrderedTensor.lean)
