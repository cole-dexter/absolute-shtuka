# A single series for the two-slot lifting problem

[Frame inequality](FRAME-HEIGHT.md) · [Distribution algebra](WITT-RECTANGLES.md) · [Exact matrix tests](../../scripts/check_artin_hasse.py)

**Project reduction for review.** A sufficient condition for the independent orbit estimate can be posed using just multiplication by one univariate series and the subspace of short polynomials. The change of coordinates is exact. The small-height lift in the last section remains open.

## Translation in the dual

Let $N=9Tp<p^2$ and use the ring
$$
 D=\mathbf F_p[u,v]/(u^a v^b:a+pb>N).
$$
Write $A(t)$ for the reduction of the Artin–Hasse exponential through degree $N$. Its coefficients come from $\exp(t+t^p/p)$ in this range. For integrality, the full series equals
$\prod_{p\nmid d}(1-t^d)^{-\mu(d)/d}$
by taking formal logarithms, where $\mu$ is the Möbius function. Each exponent is a $p$-adic integer, so its binomial coefficients are integral by approximation with ordinary nonnegative integers.

For a Witt pair $(X,Y)$ consider
$$
 K(X,Y)=A(Xu)\exp(Yu^p)\exp(X^p v).
$$
The ordinary exponentials truncate before degree $p$ in their arguments. This is multiplicative for Witt addition. Indeed over the rationals the logarithm of the first two factors is $Xu+(X^p+pY)u^p/p$ through the cutoff, so the ghost addition formulas apply before reduction. The last factor works by Frobenius after reduction.

The coefficients $k_{ab}=[u^av^b]K$ form a homogeneous basis of the polynomials of weight at most $N$. For $a=i+pr$ with $0\le i<p$, the highest power of $Y$ is $r$, with term $X^{i+pb}Y^r/(i!r!b!)$. At fixed weight these give the distinct diagonal terms of a triangular matrix. Hence mapping the functional dual to $k_{ab}$ to $u^av^b$ identifies the low jets with the low monomials exactly. In particular the matrix on functionals uses the **inverse transpose** of the coefficient matrix with the $k_{ab}$ as rows.

Multiplicativity of $K$ now makes translation of functionals by an integer $z$ precisely multiplication by
$$
                 A(u)^z\exp(zv).
$$
Indeed the integer one is $(1,0)$ and multiplication in $D$ represents convolution. The same formula works at negative integers. As a check, the $p$th power is $\exp(u^p)$, which is the value at $(0,1)$.

## Removing the second variable from the question

Fix $0<\delta\le1$ and put $h=\lfloor\delta T/2\rfloor$. On $\mathbf F_p[u]/u^{N+1}$ ask for a basis in which

* the span through degree $ph$ contains the reduction of a primitive rational plane of dimension at least $\alpha(ph+1)$ and log covolume at most $CT$ times its dimension,
* multiplication by $A(u)$ differs by rank $o(pT)$ from an integral unimodular matrix of log operator norm $o(T)$.

Here $\alpha>0,C$ are fixed, and the [same sequence convention](FRAME-HEIGHT.md#how-much-approximation-suffices) applies, with $T$ through allowed multiples and $\log p/T\to\infty$. This question alone suffices.

To see this, enlarge $D$ to the rectangle with $u$-degrees through $N$ and $v$-degrees through $9T$. It surjects onto $D$ by discarding excessive weights. In the second variable use the basis $(9T)!v^j/j!$ reduced modulo $p$. Multiplication by $\exp(zv)$ has entries $\binom ij z^{i-j}$ for $i\ge j$. Its integral lift is unimodular but the norm at $z=1$ can grow exponentially in $T$.

We therefore keep the divided powers and use the **direct** lift at each label $z$. Its norm is at most $(9T+1)(1+|z|)^{9T}$. For several inputs a separate factor of this size per input can exhaust the digit saving. To avoid that, use the following refinement of the rectangle.

Take $f$ copies with $\delta=\rho/f$ as in the frame argument. Keep all the $u$ bounds separately but truncate the $v$ variables together through total degree $9T$ and use their divided powers. Test products of the certificate of total weight $\le8Tp$ with the independent low test polynomials of total weight $\le\rho Tp$. These products fit, since the ambient space maps onto the total-weight quotient through $9Tp$. Low tests still realize arbitrary readings on the low box by translating back, since translation preserves each individual weight bound. The low plane uses the proposed $u$ plane in every input and all divided powers through $h$ in each $v$ variable. It injects into the quotient since each coordinate uses at most $2ph\le\delta Tp$.

For a list fixed before $T$, the $u$ lifts raised to the nonnegative integer inputs cost $o(T)$ in log norm by submultiplicativity. Their total relative rank error tends to zero by telescoping. The $v$ lift at label $j$ has log norm at most
$$
        \log\binom{9T+f}f+9T\log(1+\max_i z_{ji}).
$$
Indeed the product binomial matrix is triangular and its row sums have this single degree budget. The ambient dimension divided by the test rank is bounded in terms of $f,\delta,\alpha$. The ratio uses $(N+1)^f\binom{9T+f}f$ in the numerator and at least $[\alpha(ph+1)(h+1)]^f$ in the denominator. The volume per test direction after transport is therefore at most
$$
                 fCT+o(T)+27Th_j/k
$$
in logarithms, with $h_j$ the label height and $k$ the digit parameter.

Apply the [volume and rank inequalities](FRAME-HEIGHT.md#volumes-including-the-index-lost-modulo-the-prime) with these dimensions. The pairing factors through the total-weight quotient, so unused coordinates cause no change to the lower rank estimate. The relative loss tends to zero for the fixed list. Choose $k$ with $270/k<\zeta/2$ before fixing $f$. The last cost then absorbs less than half the left side after summing. The first costs at most $20fC/h_1$ in the summed inequality. Taking a sufficiently long doubling list starting sufficiently high gives the same contradiction. This proves the stated sufficiency without an estimate on the second variable.

The [test](../../scripts/check_artin_hasse.py) computes the rational exponential coefficients, reduces them and compares every matrix entry to direct polynomial Witt substitution at five shifts for each of three primes. These checks address the coordinate identity only.
