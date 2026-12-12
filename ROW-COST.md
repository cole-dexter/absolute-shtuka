# How much can sharper row estimates save?

**Project deduction.** In [the spaced-residue determinant](SPACED-RESIDUES.md#the-finite-and-real-determinant-estimates), even the exact Euclidean lengths of the original interpolation rows force a limit on the gain. With $L=\log H$ and $J=\log L$, the available gain after normalization is at most $(1+o(1))LJ$ in the regime below. This holds for **every nonzero minor using all the prescribed rows** and even if we choose the degrees of the additional rows individually.

This is a limitation of one use of Hadamard's inequality. It gives no upper bound on the actual radical of a triple. The distinction between row lengths and determinant size matters here.

## A lower bound on the cost of the first rows

Take positive integers $k,s,q$ and set
$$
 m=ks,\qquad D=mq,\qquad h=D/k=sq,\qquad
 M=\binom{D+k-1}{k}.
$$
Assume $k,h\ge4$. Use columns indexed by pairs $(j,y)$ of a nonnegative integer and a nonnegative integer $k$-vector. We require all the rows
$$
 A_{r,\nu}(j,y)=\binom jr\prod_{i=1}^k\binom{y_i}{\nu_i},
 \qquad qr+|\nu|<D ,
$$
where $r,\nu_i\ge0$ are integers and $|\nu|=\sum_i\nu_i$. Additional rows are allowed. Choose any square minor containing all the rows, and suppose it is nonzero. Write
$$
                   \mathcal A=\sum_{r,\nu}\log\|A_{r,\nu}\|_2
$$
using only its selected columns. We claim
$$
       \boxed{\displaystyle
       \mathcal A\gg s M\,\frac Dk\,\log(2+\min(k,h)).} \tag{1}
$$
All implied constants are absolute. No hypothesis on the spacing of the columns is needed.

**Proof.** Consider
$$
         0\le r\le s/4,\qquad D-2h\le|\nu|<D-h .
$$
There are $\gg s M$ such rows. Indeed the number of possible $\nu$ is
$$
          \binom{D-h+k-1}k-\binom{D-2h+k-1}k.
$$
The first term is at least $(1-1/k)^k M$ by taking the ratio factor by factor. The ratio of the second term to the first is at most $\exp(-kh/(D-h+k-1))\le e^{-1/2}$. Also $qr\le h/4$.

Fix one of these rows. Put $R=\lfloor\min(k,h)/4\rfloor\ge1$. We have
$$
 \sum_i\left\lfloor\frac{\nu_i}{R}\right\rfloor
 \ge\frac{D}{2R}-k\ge\frac{D}{4R}\ge h,
$$
since $|\nu|\ge D/2$, $R\le h/4$ and $R\le k/4$. Choose nonnegative integers $a_i\le\lfloor\nu_i/R\rfloor$ totaling $\lfloor h/2\rfloor$. Then $qr+|\nu+a|<D$.

The row $A_{r,\nu+a}$ cannot vanish on every selected column. One of the columns must therefore have $j\ge r$ and $y_i\ge\nu_i+a_i$ for every $i$. On this very column,
$$
 A_{r,\nu}(j,y)\ge
 \prod_i \binom{\nu_i+a_i}{a_i}
 =\prod_i\prod_{b=1}^{a_i}(1+\nu_i/b)
 \ \ge\ (1+R)^{\lfloor h/2\rfloor}.
$$
Each remaining interpolation row has norm at least one by integrality and nonvanishing. Summing logarithms proves (1). The argument even works with the maximum entry of each row in place of its Euclidean norm.

## Choosing the additional degrees freely

Take one additional row $C_\beta$ for each member of a nonempty subset
$$
 \mathcal B\subseteq\{\beta\in\mathbf Z_{\ge0}^k:|\beta|<D\}.
$$
Write $N=|\mathcal B|$ and define the **mean** available fraction of degree
$$
                 w=\frac1N\sum_{\beta\in\mathcal B}\frac{D-|\beta|}{D}.
$$
For the original cutoff $|\beta|<uD$ this keeps the actual mean, which can exceed $1-u$. For any choice of $\mathcal B$ we have
$$
                    \frac MN\gg \exp\!\left(\frac{kw}{1+1/h}\right). \tag{2}
$$

Indeed draw $\beta$ uniformly from the full set of $M$ indices and put $X=k(1-|\beta|/D)$. For $0<t\le k$,
$$
 \Pr(X\ge t)
 =\frac{\binom{D-\lceil th\rceil+k}{k}}{M}
 \le \exp\!\left(\frac{(1-\lceil th\rceil)k}{D+k}\right)
 \le \exp\!\left(\frac1{h+1}-\frac{t}{1+1/h}\right).
$$
The first inequality follows by writing the ratio as a product of $k$ factors. Conditioning on membership in $\mathcal B$ increases this upper bound by at most $M/N$, and one can always use the bound 1. Integrate the minimum of the two bounds over $t>0$, using probability zero above $k$. This gives
$$
   kw=\mathbf E[X\mid\beta\in\mathcal B]
       \le (1+1/h)\left(\log(M/N)+\frac1{h+1}+1\right),
$$
as required.

## Consequence for the height argument

Use the finite or real estimate in [the spaced-residue proof](SPACED-RESIDUES.md#the-finite-and-real-determinant-estimates). Keep its upper bound for the $C_\beta$ rows, its divisibility or real Taylor remainder estimate, and its primitive coordinate height bound. Replace only the estimate of the first rows by their **exact** lengths on the selected minor. The same calculation, retaining the mean, gives
$$
       wG\le \frac{\mathcal H}{D}+\frac{t}{m}
                      +\frac{\mathcal A}{DN}+O(1). \tag{3}
$$
Here $G=\log p-t$ at a finite place and $t=0$ in the real calculation. The $O(1)$ is a nonnegative allowance for bounding the additional rows. In the finite case the subtraction giving (3) uses
$(D-|\beta|)\log p-(D+q-|\beta|)t=(D-|\beta|)G-qt$.
In the real case the interpolation rows are unchanged by the subtractions from $C_\beta$.

For this inequality to force a positive lower bound on $\mathcal H/D$ after paying the other costs, one needs at least $\mathcal A/(DN)\le wG$. By (1) and (2), with $a=kw$, this requires
$$
          s\,\log(2+\min(k,h))\,\exp\!\left(\frac{a}{1+1/h}\right)
              \ll aG . \tag{4}
$$
Suppose $G\le L$ as in the application. Taking logs first gives $a=O(J)$, since the exponential dominates the linear factor and $h\ge4$. Inserting this estimate back into (4) gives
$$
                     kw\le(1+1/h)(J+O(\log J)).
$$
In particular, if $h\to\infty$, then $kwG\le(1+o(1))LJ$. This is precisely the normalization relevant when the interval of width $s+1+o(1)$ is charged against $H$ and (3) is multiplied by $k$, leaving the height term $(1+1/s+o(1))H/q$. The parameters $k\sim(1-\delta)J^2$, $s\sim J$, $u=1-1/J$, $G=(1-\delta)L$ already approach the leading constant as $\delta$ decreases. Refining these row lengths alone cannot increase the order of that normalized gain.

## What could escape the estimate?

A change of basis can preserve the determinant and change the row lengths radically. For example, take just the $r=0$ rows on columns indexed by $|y|<D$. The matrix $P_{\nu,y}=\binom y\nu$ in increasing total degree is upper triangular with diagonal 1. The same argument as in (1), restricted to $r=0$, forces a log product of row lengths $\gg M h\log(2+\min(k,h))$. Yet the integer matrix with entries $(-1)^{|y|-|\nu|}\binom y\nu$ on $y\ge\nu$ and zero elsewhere is its inverse by binomial inversion. Multiplying on the left reduces the product of row lengths to 1.

This example omits the coupled $j$ coordinate and the additional rows. We have no analogous cost estimate for a new basis of the full matrix. A joint determinant estimate capturing cancellation, a change of interpolation space, or new gains in the congruence step would all require separate analysis.
