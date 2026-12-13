# How much of a logarithmic mark do the Euler factors recover?

[Logarithmic model](../foundations/LOGARITHMIC-MARK.md) · [Comparing frames across primes](../descent/FRAME-DESCENT.md) · [Exact checks](../../scripts/check_frame_spectrum.py)

**Project derivation for review.** On the line with $0,1,\infty$ removed, take all the covers
$$
                    Z^n=x^a(1-x)^b,\qquad a,b\in\mathbf Z,\quad n\ge1.
$$
Fix a prime $p\ge5$ and an interior residue class. The local permutation Euler factors determine **at most two** possible $p$-adic marks there. The bound is attained. At 59 the rational mark $4$ has a second representative $y\equiv476\bmod59^2$. Even the local Galois sets of roots agree at every level, compatibly with the tower, if the action of roots of unity may be relabelled.

Two extra tests separate the marks. One compares logarithmic derivatives at 11 and 59 on a single integral line. The other stays at 59 and includes one extra cover, $Z^{59}=3^{14}x$. The second test suggests a way of **measuring** a frame with a fixed constant.

## What a ramified Euler factor sees

For $u\in\mathbf Z_p^\times$ write $u=\omega(u)\exp(\log u)$ where $\omega(u)$ is the Teichmüller lift of its residue and $\log u\in p\mathbf Z_p$. Let $V$ be the complex permutation module on the roots of $Z^{p^r}=u$, $I$ inertia and $\phi$ arithmetic Frobenius. With $v_p(0)=+\infty$ we have
$$
 \boxed{\det(1-T\phi\mid V^I)=(1-T)^{1+h},\qquad
 h=\min\{r,v_p(\log u/p)\}.}                                             \tag{1}
$$

**Proof.** Remove $\omega(u)$ by a change of variable since it has a $p^r$-th root in $\mathbf Q_p$. Put $b=\exp(p^{-h}\log u)$ and $M=p^{r-h}$. The polynomial becomes $Z^{Mp^h}-b^{p^h}$. Up to scalar its factors are
$$
                   Z^M-b,\qquad \Phi_{p^i}(Z^M/b)\quad(1\le i\le h).
$$
The first is linear if $M=1$. Otherwise $v_p(b-1)=1$. After translating $Z=1+X$ every nonlinear factor is Eisenstein. Modulo $p$ it is a monomial, and for $i\ge1$ the constant $\Phi_{p^i}(1/b)$ has valuation one by the geometric sum or the binomial expansion, including $b=1$. Thus the factors are irreducible and each generates a totally ramified extension. Equivalently they stay irreducible over every finite unramified extension. The $1+h$ inertia orbits are individually Frobenius stable, proving (1).

## All monomials determine one vector up to a unit

Take two tuples $U,U'$ of $p$-adic units of the same length and with the same coordinatewise residues. Write $L=(\log U_i/p)_i$ and similarly $L'$. The following conditions are equivalent.

1. Every labelled Laurent monomial in the tuple, with coefficient one, has the same Euler polynomial (1) for all $r\ge1$.
2. $L'=\lambda L$ for a single $\lambda\in\mathbf Z_p^\times$.
3. The simultaneous root sets at **all** positive integer levels are isomorphic over $\mathbf Q_p$ as Galois sets, compatibly with level transitions and all Laurent monomial maps. We permit a common relabelling of the roots of unity.

By (1), the first condition says $|a\cdot L|_p=|a\cdot L'|_p$ for every integral row $a$. By continuity this holds on $\mathbf Z_p^b$ for a tuple of length $b$, and by homogeneity on $\mathbf Q_p^b$. Both linear forms have the same kernel. If nonzero, they are proportional by a scalar of absolute value one. The zero case is immediate.

For the construction from condition 2 put $c\in\widehat{\mathbf Z}^\times$ equal to $\lambda$ at $p$ and 1 at every other prime. At level $n$ take an integer $e_n\equiv c\bmod n(p-1)$. For a coordinate or any monomial $u$ and its counterpart $u'$ send
$$
       z\longmapsto z^{e_n}\exp\!\left(\frac{\lambda-e_n}{n}\log u\right),
       \qquad z^n=u .                                                       \tag{2}
$$
The exponential is a principal unit since $\lambda-e_n\in n\mathbf Z_p$. The $n$-th power is $u'$, since $e_n\equiv1\bmod p-1$. This is a Galois-equivariant bijection because $e_n$ is prime to $n$. It is independent of the representative $e_n$ since changing it by $n(p-1)$ cancels the exponential correction exactly. For $m\mid n$ one can consequently use the same representative at both levels. Raising to $n/m$ commutes with (2). Multiplication and inversion commute with the formula too. Condition 3 implies condition 1 by taking the permutation representations.

The relabelling in (2) is $\zeta\mapsto\zeta^{e_n}$. Requiring the identity on each $\mu_n$ as a torsor comparison is stronger. The isomorphisms as Galois sets persist after restriction to any local field extension, including ramified extensions, and preserve the inertia orbit data in [the Euler factor construction](SPECTRAL-TEST.md#which-representation-gives-the-local-determinant).

## Why at most two marks survive

Write $u=x$, $v=1-x$ with both units. If both logarithms vanish the residues determine the pair. Otherwise put
$$
 d=\min(v_p(\log u),v_p(\log v)),\qquad
 A=p^{-d}\log u,\quad B=p^{-d}\log v.
$$
One of $A,B$ is a unit. A second pair in the same residue class must be
$$
            (u\exp(tp^d A),\ v\exp(tp^d B)),\qquad 1+t=\lambda\in\mathbf Z_p^\times.
$$
Their sum must equal one. Remove the known root $t=0$ by dividing the sum minus one by $tp^d$. The resulting restricted series on $\mathbf Z_p$ has form
$$
             C+p^d D t + p^{2d} R(t),\qquad
 C=uA+vB,\qquad D=(uA^2+vB^2)/2 ,
$$
with $R$ integral. Indeed $(j-1)d-v_p(j!)\ge2d$ for $j\ge3$ and $p\ge5$, and the left side tends to infinity. We need $p^d\mid C$. In that case $B\equiv-uA/v\bmod p$, so $D\equiv uA^2/(2v)\not\equiv0\bmod p$. After division by $p^d$ we have a linear polynomial with unit slope modulo $p$, hence exactly one lift by Hensel's lemma. Discard it if $t=0$ or $1+t$ is not a unit. This proves the bound.

### Equality at 59

Take $u=4,v=-3$. Using $\log u=\log(u^{58})/58$ and the first two series terms modulo $59^3$ gives
$$
 d=1,\qquad (A,B)\equiv(1636,667)\pmod{59^2},\qquad
 C/59\equiv18,\quad D\equiv26\pmod{59}.
$$
Thus $t\equiv22$ and $\lambda\equiv23\bmod59$. This gives a distinct second mark $y=4\exp(t\log 4)\equiv476\bmod59^2$. The [integer script](../../scripts/check_frame_spectrum.py) lifts by exponentiation directly in the original equation. It finds
$$
             t\equiv20256822338169\pmod{59^8},\qquad
             y\equiv8456419987542987\pmod{59^9}.
$$
It also tests all $59^2$ monomial exponent pairs modulo 59 at the first level, successive cancellations through level $59^8$, and the correction factors and transitions at 13 mixed levels.

Substitute this pair **only at 59**, keeping the mark 4 everywhere else. This gives the very same assembled Euler products as for 4 for the indicated covers and their simultaneous root sets, even after field extension. In particular any zero test on these products agrees. There is no single rational mark giving these local values, since its unchanged reductions away from 59 would force it to equal 4. This example concerns an inconsistent family of local marks. It does not exhibit two distinct global rational marks with identical reductions.

## Two ways to detect the substitution

**A common differential.** On each residue disk the multiplicative comparison $w\mapsto\omega(w)\exp(\lambda\log w)$ pulls $d\log w$ back to $\lambda\,d\log w$. These are maps on the ambient torus. We only imposed $x+(1-x)=1$ at the marked point, without requiring the map to preserve that curve as a family. Ask, as in [the integral frame test](../descent/FRAME-DESCENT.md#the-proposed-compatibility), that the scalars modulo 11 and 59 arise from one $s\in\mathbf Z[1/6]^\times$. At 11 the unchanged 4 forces $s\equiv1$, since $4^{10}\not\equiv1\bmod11^2$. At 59 we need $s\equiv23$. Every generator $-1,2,3$ has the same Legendre symbol at the two primes, which are both 11 modulo 24. Yet 23 is a nonsquare at 59. This rules out a common scalar already at first order. The requirement is extra structure in the candidate.

**A constant in the list of covers.** Include any fixed unit $c$ with $\log c\ne0$ as one more coordinate in both tuples and test all monomials again. The common scalar must now fix $\log c$, so it is 1. Equal residues then imply equal marks. If $\log c/p$ is a unit, the factors through level $p^r$ even determine every $L_i\bmod p^r$. Find the unique $j\bmod p^r$ making the degree for $U_i c^j$ equal to $r+1$ in (1). It solves $L_i+j\log(c)/p\equiv0\bmod p^r$.

At 59 take $c=3$. For $3^{14}x$ the divided logarithm at 4 is $43+14\cdot18\equiv0\bmod59$, whereas at $y$ it is $23\cdot43+14\cdot18\not\equiv0$. The local polynomials at level 59 are therefore $(1-T)^2$ and $1-T$. The constant multiple has exactly the same geometric logarithmic differential as $x$. Its Kummer cover supplies different arithmetic information.

## With constants even a contact can be recovered

For any $u\in\mathbf Q_p^\times$ we can recover $u$ **without prescribing its valuation or residue** from the labelled root polynomials for $p^i g^j u$, where $i,j$ range over the integers and $g$ is a primitive root modulo $p^2$. One can lift a primitive root modulo $p$ by choosing a lift whose $(p-1)$-st power is not 1 modulo $p^2$. In particular $\log g/p$ is a unit.

1. For $n$ prime to $p$, the degree of the permutation Euler polynomial on $n$-th roots of $p^i u$ is $\gcd(n,i+v_p(u))$. Indeed the unit part has all its $n$-th roots over the maximal unramified extension by Hensel lifting. Inertia acts on an $n$-th root of $p$ through all $n$-th roots of unity by Eisenstein, so its action on the root set has exactly the indicated number of orbits. The degree counts these orbits. Thus the unique $i$ giving full degree for every $n=2^r$ normalizes $w=p^i u$ to a unit.
2. At $n=p-1$ inertia now acts trivially. The polynomial for $g^j w$ equals $(1-T)^{p-1}$ exactly when all its roots are fixed by Frobenius. This means $g^j w\equiv1\bmod p$, determining the residue of $w$.
3. At $n=p^r$ apply the preceding constant test to $g^j w$. It gives $\log w/p$ to any desired precision. Together with the residue this determines $w$, hence $u$.

The first step is a uniqueness criterion with unbounded levels. Given a bound on $|v_p(u)|$, a single power of two larger than twice that bound suffices for the degree test as $i$ varies within the bound. For the unbounded version, an equivalent formulation uses all rational constants, one fixed family of covers valid at every prime. On the three-punctured line the coordinate $u=x$ alone then recovers the local point even at contacts. At 59 the script uses $g=2$.

These tests use constants as independently specified references, even when they can be expressed using a coordinate at the original mark. They suggest retaining the actual units of the open curve with constants, beyond a basis modulo constants. The arguments supply neither a universal choice of comparisons nor an estimate for the global height or the location of zeros.
