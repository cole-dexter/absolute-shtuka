# The cost of lifting one Witt jet at zero

[Square probes](SQUARE-PROBES.md) · [Second-slot degree](WITT-DEGREE.md) · [Height comparisons](README.md)

**Project derivation.** We reduce the orbit estimate to a question about one variable, one translation operator and one jet at the origin. The reduction allows the full second-slot degree of the cubic construction. It uses ordinary lattice geometry and does not invoke the external finite obstruction. **The local upper bound needed to finish is open here.**

## The local question

Fix $0<\delta\le1$, a positive integer $T$ and a prime $p$. Let $P_s$ be the space over $\mathbf F_p$ of formal polynomials in one Witt vector $(X,Y)$ of weight at most $s$, with weights $1,p$. Put
$$
 D=\dim P_{9Tp},\qquad B=\dim P_{\lfloor\delta Tp\rfloor},\qquad
 \dim P_s=\sum_{a=0}^{\lfloor s/p\rfloor}(s-pa+1).
$$
In the dual of $P_{9Tp}$ let $V$ be the $B$-plane spanned by coefficient functionals of weight at most $\delta Tp$. This reads jets at zero. Let $\tau$ act on a functional by first translating its polynomial by the Witt vector $1=(1,0)$. Translation preserves the weight bound. Since $\tau^{p^2}=1$, there is a basis in which $\tau$ is a direct sum of unipotent Jordan blocks. Call any such basis a Jordan frame.

In a chosen frame take a rational $b$-plane $W\subset\mathbf Q^D$ whose primitive lattice $W\cap\mathbf Z^D$ reduces into $V$, with $b\ge1$. Write
$$
 \ell(W)=\log\operatorname{covol}(W\cap\mathbf Z^D)
$$
in the ordinary Euclidean metric. This is the log norm of the primitive Plücker vector. The reduction has dimension $b$ by primitivity. We allow both the frame and the plane to depend on $T,p$.

**Sufficient local estimate.** For every fixed $\delta$ and divisibility requirement $T_0$, can we find constants $\alpha>0$ and $C<\infty$ such that for unbounded multiples $T$ of $T_0$, and for each such $T$ at arbitrarily large primes $p$, some frame and plane satisfy
$$
                      b\ge\alpha B,\qquad \ell(W)/b\le CT?                 \tag{1}
$$
The question uses no orbit data. An elementary lift of the whole plane is obtained by lifting its reduced echelon basis with entries in $[0,p-1]$. Its pivot minor is one, so the lift is primitive. Hadamard gives $\ell(W)/B\le\log(p\sqrt D)$. The dependence on $p$ here leaves a gap. The order of the quantifiers matters.

## A necessary lower bound

Take the three integral $r\times d$ matrices $S_{ji}$ at each of $L$ labels from the [probe hypotheses](SQUARE-PROBES.md#what-the-finite-obstruction-tests), with $H_j=Th_j$, $h_{j+1}\ge 2h_j>0$, $0<\zeta\le1$. Thus for the largest and smallest of the three maximum entry norms $A_j,B_j$, and the lcm $M_j$ of their three positive contents,
$$
                   \log A_j\le3H_j,\qquad \log(M_j/B_j)\ge\zeta H_j .
$$
Use nonnegative integer inputs $z_j\in\mathbf Z^f$ as in the digit construction. Write $Z=\max_j\sum_i z_{ji}$. Assume every target has a certificate at the **same** prime, of weight at most $8Tp$ with agreement through weight $\rho Tp$ and target identity there. Suppose
$$
 f\delta\le\rho\le1,\qquad
 \log(3\sqrt{rd})\le\zeta H_1/2,\qquad \log p\ge\zeta H_L/2 .
$$
Then **every** frame and plane as above satisfy
$$
 \boxed{\displaystyle
 \zeta L\ \le\ 14\frac rd\left(\frac Db\right)^f
       +\frac{20}{Th_1}\left(f\,\frac{\ell(W)}b+Z\log2\right).}           \tag{2}
$$
The dimensions of the planes can grow with $p$. The proof accounts for the rank lost on reduction, even for lifts chosen after seeing the prime.

### Transport in the Jordan frame

Use the integral zero-one lift $J$ of the Jordan matrix. It has determinant one and Euclidean operator norm at most two. In $\mathbf Q^{D^f}$ form
$$
                    W_j=\bigotimes_{i=1}^f J^{z_{ji}}W,\qquad m=b^f .
$$
Their primitive lattices are the tensor products of the transported primitive lattices, since a basis of each extends to an integral basis of its ambient lattice. The determinant of a tensor product of Gram matrices gives
$$
                 \ell_j:=\ell(W_j)\le m(f\ell(W)/b+Z\log2).              \tag{3}
$$
Modulo $p$ the planes read linear combinations of jet coefficients at the indicated Witt inputs, of total weight at most $f\delta Tp$. This uses addition by the **integer** $z_{ji}$, including its second Witt slot.

Let $\mathcal L_j$ be the lattice generated up through step $j$ by the difference columns
$$
 w\otimes(S_{a1}-S_{ai})e_t,\qquad
 a\le j,\quad i=2,3,\quad 1\le t\le d,\quad w\in W_a\cap\mathbf Z^{D^f}.
$$
Work in ambient dimension $rD^f$. Let $s_j$ be the rational rank increase at step $j$, $u_j$ the rank lost by $\mathcal L_j$ on reduction modulo $p$, and $t_j$ the further rational rank increase from adjoining the target columns $w\otimes S_{j1}e_t$ at $j$ only. Target columns are discarded before the next step. Then
$$
                             md\le t_j+u_j.                               \tag{4}
$$
Indeed, modulo $p$ pair with each row of the target certificate multiplied by an arbitrary polynomial of weight at most $\delta Tp$ in **each** input. The product lies in $P_{9Tp}^{\otimes f}$ and kills all the difference columns. On target columns the pairing reads the chosen polynomial jet in the row selected by $e_t$. Such polynomials realize all the required jets because translating back preserves each weight bound. Hence the target adds $md$ dimensions modulo $p$. The combined rank modulo $p$ cannot exceed the combined rational rank, proving (4).

### Volumes, including the index lost modulo the prime

Let $c_j$ be the log covolume of the saturation of $\mathcal L_j$. Smith normal form shows that saturation divides the covolume by a factor at least $p^{u_j}$. We claim
$$
 c_j+u_j\log p
 \le \log\operatorname{covol}\mathcal L_j
 \le \sum_{a\le j}\left(2d\ell_a+\tfrac72 H_a s_a\right).                \tag{5}
$$
For the upper bound project new columns orthogonally off the old span. The new lattice's intersection with that span contains the old lattice, so the additional volume factor is at most the projected covolume. The projected map has source $2d$ copies of the primitive lattice of $W_a$, rank $s_a$ and norm at most $3\sqrt{rd}A_a$ by the Frobenius norm of the two concatenated differences. Its image covolume is bounded by the source covolume times that norm to the power $s_a$. Indeed, projecting the source off the kernel divides by the volume of an integral kernel lattice, at least one. The size assumptions give (5).

Now project the target columns off the span of $\mathcal L_j$. All three choices of probe give the same projection. Choosing the smallest norm shows the projected lattice has covolume at most
$$
                        e^{d\ell_j}(\sqrt{rd}B_j)^{t_j}.
$$
In the projection of the ambient integer lattice every projected target is divisible by all three contents, hence by $M_j$. This projected ambient lattice is free because the span is rational. A basis of the target lattice divided by $M_j$ can therefore be lifted to integral vectors. Adjoining these to a basis of the saturation gives an integral parallelepiped of volume at least one. Factoring this volume along the projection gives the lower bound $M_j^{t_j}e^{-c_j}$ for the original projected target covolume. Consequently
$$
                         (\zeta/2)H_jt_j\le c_j+d\ell_j.
$$
Use (4), (5) and $\log p\ge\zeta H_j/2$, divide by $H_j$ and sum. Each older charge occurs with total relative weight $\sum_{j\ge a}H_a/H_j\le2$. Thus
$$
               (\zeta/2)Lmd\le7rD^f+5d\sum_j\ell_j/H_j .
$$
Equation (3) and $\sum_j1/H_j\le2/H_1$ give (2).

## Consequence for the orbit

Suppose the [square-factor excess](SQUARE-PROBES.md#a-square-factor-measures-the-problem) persists for unbounded ranks. Fix the digit parameters and take $\delta=\rho/f$. Within one pattern we have arbitrarily long doubling lists, bounded $r/d\le A_0$, and polynomial growth in $T$. The [two-slot construction](SQUARE-PROBES.md#one-polynomial-matrix-for-all-three-blocks) and [inert-prime version](CUBIC-TORSOR.md) supply simultaneous certificates for all sufficiently large primes at each sufficiently large allowed $T$.

If (1) holds, fix a list so long that
$$
                  \zeta L>14A_0\left(\frac{(9/\delta)^2}{\alpha}\right)^f .
$$
Now let the allowed $T$ grow, taking $p$ sufficiently large at each $T$. The dimension ratio $D/B$ tends to $(9/\delta)^2$ by the sum above. The term involving $Z$ tends to zero since the list is fixed. The remaining height contribution is at most $20fC/h_1$, which can be made smaller than the strict margin by starting the list high enough. This contradicts (2). Thus (1) would imply $D_n=o(n^2)$ for the orbit. Equivalently, persistent excess would force failure of (1) even for arbitrarily small fixed positive fractions of this single jet space.

## How much approximation suffices?

One can weaken (1) in two ways. First, it suffices to have a sequence of pairs with $T\to\infty$ through the prescribed multiples and $\log p/T\to\infty$. For the fixed list the [prime threshold](CUBIC-WRONSKIAN.md#strengthened-two-slot-lemma) depends only on $M$ and the finitely many integer coefficients and values that must be units. The rank estimate needs only $\log p/T\ge\zeta h_L/2$.

Second, the translation can have a small rank error. In **any** basis take an integral unimodular matrix $J$ with operator norm at most $K\ge1$. Keep the same requirement on $W$ at zero. Put
$$
 e=\operatorname{rank}_{\mathbf F_p}(\tau-\bar J),\qquad
 c=\max(0,b-Ze),\qquad \epsilon=1-(c/b)^f .
$$
Then (2) holds with left side $\zeta L(1-(L+2)\epsilon)$ and $\log K$ in place of $\log2$. Indeed the telescoping formula for the difference of $z$th powers gives rank at most $ze$. At each label and in each coordinate a subspace of dimension at least $c$ of the original reduction therefore transports correctly. The tensor product supplies at least $c^f$ correct directions per label. Modulo only the differences from these directions the target adds at least $dc^f$ dimensions as before. Restoring all other differences up to step $j$ costs at most $2jd(m-c^f)$ dimensions. Hence (4) becomes
$$
                  md\big(1-(2j+1)\epsilon\big)\le t_j+u_j .
$$
The volume estimates are unchanged apart from the norm of $J$. Summing gives the asserted factor.

In particular, in a basis making $V$ coordinate we could take $W$ to be the corresponding coordinate plane, of height zero. It would suffice to approximate translation there by such matrices with $e=o(B)$ and $\log K=o(T)$ along the sequence. The list, including $Z$ and $L$, is fixed before these limits. Finding **one basis** that achieves both requirements remains the local problem.

[Exact checks](../../scripts/check_frame_height.py) use smaller weight cutoffs to test two-slot translation in Jordan coordinates, the lifted volumes, the effect of deleting one Jordan link and a rank drop that affects the target. Run `python3 scripts/check_frame_height.py`.
