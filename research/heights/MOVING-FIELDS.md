# The line with moving marks and moving fields

[Sections](MOVING-SECTIONS.md) · [Integral matrices](BRANCH-PROBES.md) · [Rational comparison](FIELD-BLOCKS.md) · [Fixed rational marks](EXPONENT-FLAGS.md)

**Conditional project argument for review.** We test a different construction of the probes against the moving binary form estimate in [OpenAI, *The abc conjecture*, §§14–16](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L5075-L6290). The field normalization and use of one high exponent to record all infinite places come from that paper. We use sections on the projective Witt jet, independent ordinary Taylor variables for the algebraic roots, and the regular representation at each label to use **only a rational tensor comparison**. The global input can be taken to be the [geometric results](PLANAR-INPUT.md#what-we-import), subject to all the intermediate paper arguments. We are reworking a published argument for the same inequality. We are not verifying OpenAI's papers in full or establishing the sharper discriminant coefficient of the [statements archive](../benchmarks/RELEASE-TESTS.md#vojta-on-the-line-including-the-exceptional-set).

## Target and normalization

Fix a degree bound, $b\ge3$ and $\eta>0$. Write $\delta_K=\log|\operatorname{disc}K|/[K:\mathbf Q]$ and use absolute logarithmic projective height. For a squarefree binary form $F$ of degree $b$ over $K$ and $P\in\mathbf P^1(K)$ off its zero set, let $N_K(F,P)$ be the sum of $\log N\mathfrak p/[K:\mathbf Q]$ over finite places where the reduction of $P$ is a zero of the reduction of $F$. Scale each tuple separately to be locally primitive. The bound is
$$
      (b-2-\eta)h(P)
           \le N_K(F,P)+O_{b,\eta,[K:\mathbf Q]}(1+h(F)+\delta_K).        \tag{1}
$$
For fixed field and form the error is constant. For varying fields **the coefficient on $\delta_K$ in this proof is unspecified**.

If (1) fails for $0<\eta<1$, take a sequence with $H=h(P)\to\infty$, $h(F)+1+\delta_K=o(H)$ and $N_K(F,P)<(b-2-\eta)H$. Split $F$ after an extension of bounded degree. The new count can only decrease by the local degree formula. The new normalized discriminant is still $o(H)$. Here are details of the last assertion.

* Each root has height $O_b(1+h(F))$ by local root bounds after choosing a nonzero leading coefficient, with the point at infinity treated separately. An element of bounded degree and height $h$ becomes integral on multiplying by a positive rational integer of log size $O(1+h)$, using the leading coefficient of the primitive minimal polynomial. All conjugate log positive parts are then $O(1+h)$.
* At each adjunction the relative discriminant divides the discriminant of the powers of this integral generator, by the trace pairing. The latter is bounded at every infinite place by the differences of the conjugates. The tower formula gives the assertion after the bounded number of adjunctions.

Keep the notation $K$ and take a subsequence of constant degree $d_0$. Hereafter **small** means of height $o(H)$ with bounded degree. Choose integral representatives $x,y$ of $P$ with $\log\max(|x|_w,|y|_w)=H+o(H)$ at each infinite place and $\nu((x,y))=o(H)$ for the ideal they generate. We use $\nu=\log N/d_0$ on ideals and weights $n_w$ as in [the field comparison](FIELD-BLOCKS.md). This normalization follows by applying the Minkowski box estimate there to the inverse of the original coordinate ideal. More generally for any fractional ideal $J$ and prescribed infinite logs of mean $\nu(J)$ there is a nonzero element in $J$ attaining the logs up to $O_{d_0}(1+\delta_K)$, with excess principal ideal of that normalized log norm at most. The upper bound follows from the box volume. The lower bounds follow since the mean error is nonnegative and the local weights are bounded below.

Use linear factors with small integral coefficients. After changing their scales by small factors their values have the form
$$
          A_1,\quad A_2,\quad A_j=A_1+u_j A_2\quad (j\ge3)
$$
with small integral $u_j$. Indeed express each form in the first two by the determinant formula, divide out the first coefficient and clear the finitely many denominators by scaling the first direction. The additional constants are small by the ordinary height inequalities. The pairs of scaled rows have nonzero small determinants. The following estimates result,
$$
 \begin{gathered}
   \nu((A_i,A_j))=o(H)\quad(i\ne j),\qquad
   R:=\sum_{\mathfrak p\mid\prod A_i}\nu(\mathfrak p)
                 \le N_K(F,P)+o(H),\\
   x_{iw}=\log|A_i|_w,\quad M_i=\max_{w\mid\infty}x_{iw},\quad
   L_i=\nu((A_i))=\sum_{w\mid\infty}n_w x_{iw},\qquad
   0\le L_i\le M_i\le H+o(H),\\
   \sum_i L_i=(b-1)H+\sum_{w\mid\infty}n_w\min_i x_{iw}+o(H).             \tag{2}
 \end{gathered}
$$
For the first estimate apply the adjugate formula to the coordinates. Outside the supports of their common ideal and the contents of the linear factors, the product of the primitive forms stays primitive by reduction over a field, giving the second estimate. At infinity the same two-row system and its inverse have entries of size $\le\exp(o(H))$. In each pair at least one log size is $H+o(H)$, giving the last identity. In particular $h(A_1/A_2)=H+o(H)$.

## Factors at all places

Choose a fixed integer $E\ge 1000 b d_0/\eta$. For a prime of order $nE+t$ in $(A_i)$, $0\le t<E$, put multiplicity $n$ into $I_{iE}$ and one into $I_{it}$ if $t>0$. Thus
$$
        (A_i)=\prod_{e=1}^E I_{ie}^e,\qquad
        \sum_{i,e}\nu(I_{ie})\le R+bH/E+o(H).
$$
Indeed the extra copies cost at most $\sum_i L_i/E$ apart from the overlaps in (2). Choose $G_{ie}\in I_{ie}$ by Minkowski with infinite logs given up to $o(H)$ by
$$
   \log|G_{ie}|_w=
     \begin{cases}
       \nu(I_{ie})+o(H)& e<E,\\
       \nu(I_{iE})+(x_{iw}-L_i)/E+o(H)&e=E .
     \end{cases}                                                       \tag{3}
$$
The prescribed means are correct. This works even if $I_{iE}$ is trivial. The excess ideals have normalized log norm $o(H)$. Thus $A_i/\prod_e G_{ie}^e$ is small. Its denominators at finite places are paid by the excess ideals and the infinite logs cancel by (3).

Take an integral primitive element $\alpha$ of $K$ with small height. For instance use the [small integral basis](FIELD-BLOCKS.md#a-local-choice-over-one-field) and a bounded integer combination separating the finitely many pairs of embeddings, avoiding their equality hyperplanes by a finite grid. Multiply the $G_{ie}$ by the index of $\mathbf Z[\alpha]$ in $\mathcal O_K$, of log size $o(H)$ by the discriminant. This places them all in the power order without changing (3). Scaling all $A_i$ together by a small positive integer gives
$$
           A_i=c_i\prod_e G_{ie}^e,\qquad c_i\in\mathcal O_K
$$
with the $c_i$ small. All preceding estimates with $o(H)$ slack still hold, using the old $I_{ie}$ as divisor lower bounds. For the rest of the argument $x_{iw},M_i,L_i$ can be read before this last scaling. Put $M_{ie}=\max_{w\mid\infty}\log|G_{ie}|_w\ge0$. Then
$$
     \sum_e e M_{ie}=M_i+o(H),\qquad
     E(M_{iE}-\log|G_{iE}|_w)=M_i-x_{iw}+o(H).                           \tag{4}
$$

## From these labels to the contradiction

Use [the moving section proof](MOVING-SECTIONS.md) with the small tuple $(\alpha,(c_i),(u_j))$. It fixes the integer parameters, $s$ and the weight and jet constants before the digit parameter $k$. Choose $0<\epsilon<\eta/(100b)$ and $\rho$ as there. Choose $k$ sufficiently large for [the packet construction](MOMENT-GROUP.md#using-these-packets) with the constants of [the rational field reduction](FIELD-BLOCKS.md#the-stack-calculation-over-the-rationals), and for the small degree losses below. For base $B=\lceil\exp(H/k)\rceil$ write the $d_0$ integer coefficients of each $G_{ie}$ in the power basis in signed digits with common length $l_{ie}$ within that factor, using at least one digit. The embedding matrix and its inverse have log sizes $o(H)$ by the Vandermonde formula. Hence
$$
                l_{ie}H/k=M_{ie}+O(H/k)+o(H).
$$
Use the minimum length allowing the digits, padding shorter components. The $O(H/k)$ has an absolute constant. Pass to a subsequence with these bounded lengths fixed. All free inputs to the [polynomial construction](BRANCH-PROBES.md) are now integers of size $\le e^{2H/k}$ eventually.

With the fixed input and aspect bounds choose the channel and label counts and take a sufficiently separated list as in [the selection proof](MOVING-SECTIONS.md#choosing-points-in-every-embedding). The resulting [matrices](BRANCH-PROBES.md#cost-at-the-finite-and-infinite-places) have scale $h=TH$, sum of positive costs at most $3h$, and sum of minima at most $-\eta h/2$ at each label. The same polynomial certificate works in every branch at the split primes. Thus [restriction of scalars](FIELD-BLOCKS.md) gives the input for the [transport and decoded comparison](MOMENT-GROUP.md#using-these-packets). The only change to the transport constants is to take any fixed weight coefficient in place of $s+4$ and reduce $\gamma$ accordingly. The condition $h'=20d_0TH$ with $\zeta'=\eta/(80d_0)$ is fixed before $k$. Transfer precision and $T$ can be chosen after the list, then the simulation primes arbitrarily large. This gives the contradiction conditional on the [external inputs](EXPONENT-FLAGS.md#scope-of-the-evidence).

In particular (1) holds along towers of bounded degree with $\delta_K=o(h(P))$ with the full asymptotic coefficient for fixed $F$. The argument gives **no** coefficient-one estimate when the discriminant is comparable to the point height. For our fixed cubic this remaining issue arises when testing varying algebraic inputs or covers. It does not enter the [two-slot orbit proof](TWO-SLOT-BOUND.md).

[Finite field, input and budget checks](../../scripts/check_field_blocks.py)
