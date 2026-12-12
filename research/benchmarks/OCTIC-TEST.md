# Why the four-term equation excludes exponent eight

**A test of the proposed height mechanism.** Fix the coefficients
$(1,1,-2,-32)$. Over many quadratic fields the equation
$$
                    B^8+C^8=2X^8+32Z^8                         \tag{1}
$$
has solutions of unbounded height with all four coordinates nonzero and
no two signed terms cancelling. The solutions on each field come from
multiples of one elliptic point. The rank of a derivative test on two
conjugate solutions even depends on the parity of the degree of the
auxiliary forms.

## What was released and what we add

The [statements archive](https://alpo.ge/statements_only.tar.gz) contains
[`FourTermEquation.lean`, lines 22–38, matching public copy](https://github.com/artuskg/serious-integers-public/blob/9ff74d7ec95d9c1b6bdce460b0e80a150d579454/statements_only/statements_only/FourTermEquation.lean#L22-L38).
It explicitly assumes $N\ge7$ and $N\ne8$. With coefficients $c$ and
coordinates $x$, the bound uses the relative projective height
$h_F=[F:\mathbf Q]h$, as in [Waterloo, statement 35](https://www.math.uwaterloo.ca/~mrubinst/alpoge_41_statements/#st-FourTermEquation).
If we remove the second hypothesis, (1) over a quadratic field would give
$$
  8h_F(x)\ \le\ 2\log32+
  \operatorname{ack}(13,28)\sum_{v\mid2}\log Nv+
  \operatorname{ack}(13,31)(1+\log|D_F|).                       \tag{2}
$$
Indeed $c^{-1}$ scales to $(32,32,-16,-1)$, only primes over 2 see a
nonunit coefficient, and $D_F$ is the field discriminant. The right
side is fixed for each $F$.

**Independent source.** The Serious Integers project gives
[the quadrics and map](https://github.com/artuskg/serious-integers-public/blob/9ff74d7ec95d9c1b6bdce460b0e80a150d579454/attacks/lean_direct/Wave6_FourTermOctic_And_RelativeDiscriminant.lean#L17-L78)
and [an infinite family over $\mathbf Q(\sqrt{-2})$](https://github.com/artuskg/serious-integers-public/blob/9ff74d7ec95d9c1b6bdce460b0e80a150d579454/attacks/wave-06/webui_audit_w6_05_07_carbon.md#L69-L87).
Below we verify the map directly and extend this test. With **arbitrary
prescribed local quadratic algebras at finitely many places of $\mathbf Q$**,
including the real place, we obtain
$$
                 \gg \frac{\sqrt H}{(\log H)^2}
$$
distinct quadratic fields of $|D_F|\le H$ for large $H$. The constant
may depend on the local choices. In every one of these fields (2) fails
along an entire sequence, with an explicit quadratic growth rate.
These are our deductions for review. They concern the excluded exponent.

## A quartic curve on the octic

Take
$$
 E:\ y^2=f(q)=q^3-59q-138=(q+6)(q^2-6q-23),\qquad T=(-6,0).
$$
Its discriminant is $2^{11}7^4$ and $T$ has order two. Put
$$
 \begin{aligned}
 B&=y(q-1)+2(q+13)(q+6),& C&=y(q-1)-2(q+13)(q+6),\\
 X&=y(q+13),&Z&=4(q+6)(q-1).
 \end{aligned}
$$
Then $B^2-C^2=2XZ$ identically and
$BC-X^2+2Z^2=28(q+6)(f(q)-y^2)$. Substituting these two identities into
$$
 B^8+C^8=(B^2-C^2)^4+4(BC)^2(B^2-C^2)^2+2(BC)^4
$$
gives (1).

The map $\Phi=[B:C:X:Z]$ extends to an embedding. Its coordinates span
the same space as $q+6,q(q+6),y,qy$. All have pole order at most five at
$O$ and vanish at $T$. They are independent since $y\notin\mathbf Q(q)$,
so Riemann–Roch identifies their span with the full space for
$L=\mathcal O_E(5[O]-[T])$. Degree four is very ample. Moreover
$L^2\simeq\mathcal O_E(8[O])$ by the divisor of $q+6$. For the canonical
height normalized by $\hat h(R)=\tfrac12 h(q(R))+O(1)$, functoriality gives
$$
       h(\Phi([n]P))=4 n^2\hat h(P)+O(1).                        \tag{3}
$$

## One ramified prime controls every multiple

Choose $q_0\in\mathbf Q$ with $v_r(q_0+6)=1$ at a prime $r\ge5$, $r\ne7$.
The other factor of $f$ equals 49 at $-6$. Thus $F=\mathbf Q(\sqrt{f(q_0)})$
is quadratic and ramified at $r$. Take $P=(q_0,\sqrt{f(q_0)})$.
For instance $q_0=-1$, $r=5$ gives $F=\mathbf Q(\sqrt{-5})$ and
$$
 \Phi(P)=[15-\sqrt{-5}:-15-\sqrt{-5}:6\sqrt{-5}:-5].
$$

Here $P$ reduces to $T$ and $P-T$ is a nonzero point in the kernel of
reduction. This kernel is torsion-free. In a formal parameter $z$ of
positive valuation, normalized by $v(r)=2$, multiplication by $r$ starts
with $rz$. The terms of degrees $2,\ldots,r-1$ have coefficients divisible
by $r$ since multiplication by $r$ in characteristic $r$ factors through
Frobenius. Terms of degree at least $r$ have valuation at least $rv(z)$,
strictly above $2+v(z)$. Multiplication by a unit integer preserves
$v(z)$. Hence no positive multiple kills the point, and $P$ has infinite
order.

For $n\ge1$, $[n]P$ reduces to $O$ or $T$ according to parity.
At $O$ divide the coordinates by $qy$ to obtain reduction $[1:1:1:0]$.
At $T$ divide by $y$ and use $(q+6)/y=y/(q^2-6q-23)$ to obtain
$[-1:-1:1:0]$. In either case the signed eighth powers reduce to
$(1,1,-2,0)$, whose pair sums are all nonzero modulo $r$. Also $Z$ cannot
vanish in characteristic zero. The point is neither $O$ nor $T$, and
$q=1$ is impossible by reduction since $r\ne7$. Thus **every** positive
multiple meets all the noncancellation requirements. Its projective
field of definition is exactly $F$, since conjugation sends $[n]P$ to
$-[n]P$ and changes the sign of the nonzero ratio $Z/X$.
By (3) the left side of (2) is $64n^2\hat h(P)+O(1)$.

## Prescribing the quadratic field locally

Write $\delta=q_0+6$, so $f(q_0)=\delta(\delta^2-18\delta+49)$.
At each prescribed finite prime $p$ write the desired squareclass as
$p^{e_p}u_p$, $e_p\in\{0,1\}$, $u_p$ a local unit. This includes the
split algebra for the trivial class. Put $m_p=4+e_p$ and choose an integer
$A$ by the Chinese remainder theorem with
$$
 A\equiv p^{m_p}u_p\pmod {p^{m_p+b_p}},\qquad b_2=3,\quad b_p=1\ (p\ne2).
$$
Choose $|A|>40$ with either sign as required. Take distinct large primes
$r,s\in[Y,2Y]$, each $1$ modulo the product of the indicated moduli, and
set $\delta=Ar/s$. Then $\delta$ retains the chosen squareclasses.
The factor $(\delta^2-18\delta+49)/49$ is a square locally at every
prescribed prime. It is $1$ modulo $p$ at odd $p$ even after dividing by
$7^2$ at 7, and $1$ modulo 8 at 2. At infinity the quadratic factor is
positive. Also $v_r(\delta)=1$.

After clearing a square denominator the field is generated by the square
root of
$$
        D=Ars(A^2r^2-18Ars+49s^2).
$$
Both $r,s$ divide $D$ exactly once for large $Y$. Thus each divides the
field discriminant and $|D_F|\le4|D|\ll_A Y^4$. A discriminant of this
size has at most four prime factors in $[Y,2Y]$ for large $Y$, hence
accounts for at most twelve ordered pairs. The prime number theorem in
fixed progressions gives $\gg Y^2/(\log Y)^2$ ordered pairs. Taking $Y$
a sufficiently small fixed multiple of $H^{1/4}$ proves the count.

## A rank test for a proposed definition

The two quadrics above cut out $\Phi(E)$. The first is a smooth quadric
and the second cuts a divisor of degree four on it already containing
the degree-four curve. There is no residual divisor. Thus restrictions
of homogeneous forms of degree $d\ge1$ give all $4d$ dimensions of
$H^0(E,L^d)$, by the Hilbert series $(1-t^2)^2/(1-t)^4$ and Riemann–Roch.

Evaluate consecutive Taylor coefficients of lengths $s_i$ at distinct
$R_i=[n_i]P$, with signed integers $n_i$ and $J=\sum s_i$. The kernel on
this space is $H^0(E,L^d(-\sum s_i[R_i]))$. The line bundle has degree $4d-J$.
In degree zero there is a section exactly when the class
$-dT-(\sum s_i n_i)P$ vanishes. Thus the rank is $\min(J,4d)$ except
for a drop by one precisely when
$$
         J=4d,\qquad 2\mid d,\qquad \sum s_i n_i=0 .
$$
In particular lengths $2d,2d$ at **conjugate** points $P,-P$ have rank
$4d-1$ for even $d$ and $4d$ for odd $d$. At $P,2P$ the rank is always
$4d$. These characteristic-zero ranks persist under further field
extension. For the conjugate pair the evaluation descends to $\mathbf Q$
on the corresponding degree-two closed point by flat base change.

A reconstruction using [several centers](../heights/MULTICENTER.md) should pass
this equality case before estimating any integral determinant. It should
also explain where the elliptic curve enters its exceptional set. Removing
the pair-cancellation lines leaves this obstruction intact for every choice
of local quadratic algebras at finitely many places.
This test neither proves the claimed result at the allowed exponents nor
identifies the unpublished definition.

[Exact Python checks](../../scripts/check_octic_test.py) use rational arithmetic
in the quadratic fields and compute the paired jet ranks independently.
