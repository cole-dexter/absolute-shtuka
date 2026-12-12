# What survives when Frobenius pairs two variables?

**Our calculation for review.** Two derivatives can both be units and still
agree modulo a positive power of the uniformizer. We compute the exact
divisor of each derivative in a two-variable family, then exhibit a sharp
gain for a determinant that the individual divisors miss.

## What comes from the public sources

[Alpöge's November note, p. 3, item 2](https://alpo.ge/remark.pdf#page=3)
mentions divisibility at inert primes. For the earlier **Dirichlet GRH**
argument, [Banks, §§2.3 and 6, pp. 8–9 and 20–21](https://arxiv.org/pdf/2612.09198v1#page=20)
explains a complication. Taking derivatives at a partner embedding can
consume some of the divisibility available at the first embedding.
The public Lean source defines the
[couplings and normal form](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Derivatives/Divisibility/NormalForm.lean#L36-L54)
for a general partner rule. Its
[bound for products of minors](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Derivatives/Divisibility/Count.lean#L700-L717)
uses the arithmetic partner rule and includes an error term.

We specialize the **definition** to two places exchanged at each odd exponent
and one coordinate per place. We let the integral factors vary freely.
We do not assert that this particular permutation or every series below
occurs in the automorphic construction. The December announcement gives
no identification of this normal form with an absolute shtuka.

## A failure at order $p+1$

Fix a prime $p\ge5$. In $K=\mathbf Q_p(\varpi)$ with
$\varpi^{p^2-1}=p$, write $v(p)=1$, $\mathcal O$ for the
valuation ring and $c=\varpi^{p+1}/p$. Consider the formal series
$$
 F(\varpi z,\varpi w)= W(z,w)
 \exp\left(c\sum_{\substack{e>0\ \mathrm{odd}\\t\ge0}}
 \lambda_{e,t}\Gamma_e^{p^t}\right),\qquad
 \Gamma_e=z^{p^e}w+w^{p^e}z, \tag{1}
$$
with $W\in\mathcal O[[z,w]]$ and $\lambda_{e,t}\in\mathcal O$.
Each coefficient uses only finitely many summands. Put
$J_{j,k}(F)=(\partial_z^j\partial_w^k F)(0,0)$ in the **unscaled** variables.

Taking $W=1$, $\lambda_{1,0}=1$ and all other coefficients zero gives
$F_0=\exp((z^pw+w^pz)/p)$. For $a\ge0$,
$$
 J_{pa,a}(F_0)=\frac{(pa)!}{p^a},\qquad v(J_{pa,a}(F_0))=V(a),
 \qquad V(a)=v(a!).
$$
Indeed only $a$ copies of $z^pw$ contribute. The individual supersingular
frame exponents from [our invariant derivative calculation](STEPANOV-JETS.md)
would give $A(pa)+A(a)=a+V(a)$, where $A(n)$ sums $\lfloor n/p^e\rfloor$
over positive odd $e$. The discrepancy grows linearly. Already at $p=5$
the mixed derivative $J_{5,1}$ is $24$. The earlier theorem assumed integral
germs in formal group coordinates. Its divisors cannot be transferred
separately to the two variables of (1).

## Exact individual divisors at all orders

Let $s_p(n)$ denote digit sum in base $p$ and put
$$
 f(n)=n-\frac{s_p(n)}{p-1}
     =\frac{p-2}{p-1}n+V(n),\qquad
 M(j,k)=\max_{\substack{a,b\ge0\ \mathrm{integers}\\pa+b\le j,\ a+pb\le k}}
          \big(f(a)+f(b)\big).
$$
Then the exact minimum over (1), allowing $W$ to depend on the row, is
$$
 \boxed{\min_F v(J_{j,k}(F))=
 B(j,k)=V(j)+V(k)-\frac{j+k}{p^2-1}-M(j,k).} \tag{2}
$$
The minimum can be fractional or negative because $W$ is integral after
rescaling. For $j=pa,\ k=a$ the maximum is $f(a)$ by monotonicity and
superadditivity of $f$. Hence $F_0$ above already attains (2) for all $a$.

**Proof.** Factor the exponential by $(e,t)$. In one factor take the term
of exponential order $m$ and choose $u$ copies of $z^{p^e}w$ and $v'$ copies
of $w^{p^e}z$, so $u+v'=p^t m$. Its coefficient is
$$
 \frac{(c\lambda_{e,t})^m}{m!}\binom{p^t m}{u}.
$$
By Legendre's formula and $s_p(p^tm)=s_p(m)$ its valuation is at least
$$
 -m+\frac{s_p(u)+s_p(v')}{p-1}\ \ge\ -f(u)-f(v').
$$
Sum the two counts separately across the factors to get $a,b$.
Their monomial uses at least $pa+b$ powers of $z$ and $a+pb$ of $w$.
Superadditivity of $f$ bounds the total valuation below by $-M(j,k)$.
Multiplication by $W$ preserves the bound. Undo the rescaling and multiply
by $j!k!$ to obtain (2).

For sharpness choose maximizing $a,b$, use only $\lambda_{1,0}=1$ and set
$W=z^{j-pa-b}w^{k-a-pb}$. The two exponents in the remaining monomial
determine $a,b$ uniquely since $p^2-1\ne0$. Its coefficient is
$c^{a+b}/(a!b!)$, with valuation $-M(j,k)$.

The resulting normalized rows also have integral product rules.
Indeed feasible pairs add, so $M$ is superadditive. For $r\le j$, $s\le k$,
$$
 B(j,k)\le B(r,s)+B(j-r,k-s)+v\left(\binom jr\binom ks\right).
$$
This is exactly Leibniz integrality after dividing each row by
$\varpi^{(p^2-1)B(j,k)}$.

## A sharp determinant gain at every multiplicity

For $m\ge1$ put $u_m=(pm)!/p^m$ and $h_m=u_m m/c$. The pairs
$(x,y)=(J_{pm,m},J_{m,pm})$ attainable in (1) are **exactly**
$$
 x,y\in u_m\mathcal O,\qquad x-y\in h_m\mathcal O.
$$
Indeed the first condition follows from (2). The exponential is symmetric,
so the contribution of the constant term of $W$ cancels in $x-y$.
Any positive-degree term of $W$ leaves strictly less than $(p+1)m$
degrees for the exponential. In the proof of (2) this forces $a+b\le m-1$,
replacing the maximum $f(m)$ by at most $f(m-1)$. The valuation gain is
$$
 f(m)-f(m-1)=\frac{p-2}{p-1}+v(m)=v(h_m)-v(u_m).
$$

Conversely fix the exponential of $F_0$ in (1). The choices $W=1$ and
$W=z^pw$ give $(u_m,u_m)$ and $(h_m,0)$. For the latter, the first row
uses $m-1$ copies of $z^pw$ in the exponential. The second would need
$-1$ copies and $m$ copies of $w^pz$. Linear combinations of these choices
realize every allowed pair.

Thus the minimum valuation of a determinant of two such columns is
$$
 \boxed{2V(m)+\frac{p-2}{p-1}+v(m).}
$$
For $p=5$, $m=1$, both rows can be units but their determinant always
contains $18$ powers of $\varpi$. Even optimal individual divisors can
miss simultaneous conditions. A global height estimate would require
additional control of which sections exist and their sizes.

Run `python3 scripts/check_coupled_derivatives.py` for exact expansions
and finite checks of the bounds.
