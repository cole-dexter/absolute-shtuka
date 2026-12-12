# How far does inertia define a differential?

**Project result.** For the [logarithmic mark](../foundations/LOGARITHMIC-MARK.md), tame inertia gives a canonical functional on log differentials at a contact up to an exact finite precision. Even allowing arbitrary fixed rational weights at the three labels, lifting the reduced functionals simultaneously with one natural normalization makes the [desired archimedean estimate](KS-HEIGHT.md) false. This is a counterexample to a proposed gluing rule. It has no implication against abc.

## Local maximum precision

Let a section over a mixed-characteristic discrete valuation ring $R$ with uniformizer $\pi$ and integer valuation $v$ meet a relative simple normal crossings divisor on a smooth model. Work in a relative coordinate chart with the meeting branches given by $z_1,\ldots,z_s$, $s\ge1$. Use logarithmic differentials **relative to** $R$, pulled back along the section $P$. Put $m_i=v(z_i(P))>0$ and $g=\gcd_i m_i$ as an ordinary positive integer. For every local function $f$ invertible off the boundary, inertia on its compatible roots gives the integer $v(f(P))$ by the [Kummer calculation](../foundations/LOGARITHMIC-MARK.md#why-the-same-mark-gives-both-sides-of-abc).

Ask for an $R$-linear functional into $R/(\pi^h)$ sending **every** $d\log f$ to $v(f(P))/g$ modulo $\pi^h$. Then it exists uniquely precisely for
$$
                  h\le \min_i\{m_i+v(m_i/g)\}.                         \tag{1}
$$
To keep the unscaled inertia column instead, replace $g$ by 1 throughout.

Indeed a local unit must have zero reading. For each $i$ the unit $1+z_i$ has
$$
             d\log(1+z_i)=\frac{z_i}{1+z_i}d\log z_i .
$$
Its vanishing reading forces the indicated bound. Differentials of the remaining transverse coordinates must go to zero as well, since locally each such coordinate or its translate by 1 is a unit. These conditions determine a map on the log coordinate basis. Conversely (1) forces every ordinary differential to go to zero, since $dz_i=z_i\,d\log z_i$. Every function under consideration is a unit times a monomial in the boundary equations in this regular local ring. This proves sufficiency. The argument also works on étale charts. In particular it is independent of multiplying an equation by a unit, and there is no such functional to the whole characteristic-zero ring.

At a single branch the primitive precision is exactly $m$, recovering the [full residue quotient](../orbits/CONTACTS.md). With all branches the primitive functional is surjective since at least one $m_i/g$ is prime to the residue characteristic. After an extension of ramification index $e$, every $m_i$ and $g$ multiplies by $e$, so the primitive values are unchanged and (1) scales by $e$. The primitive map therefore commutes with base change on these charts. In the unscaled version the bound acquires an additional $v_{\rm upstairs}(e)$. Reduction to one layer recovers the contact reading without retaining that extra term.

On the line an independent verification uses $\alpha=d\log x,\ \beta=d\log(1-x)$. Take $x=a/c$, $a+b=c$ in a primitive local frame. The sole relation is $a\alpha+b\beta=0$. At the three labels the primitive readings $(1,0),(0,1),(-1,-1)$ evaluate that relation to $a,b,-c$ respectively, of valuation exactly $m$. For $3/128$ the primitive precisions at $2,3,5$ are $7,1,3$, since the numerator of $1-x$ is 125. At rank 21 of the elliptic orbit they are 3 at 163 and 6 at 181.

## An attempted integral gluing

Now work over $\mathbf Q$ with a primitive positive triple. Let $C$ be the integral pullback of the log cotangent, and use the one-count twist $L=R C$ with $R=\operatorname{rad}(abc)$, now an integer. Put
$$
                 s=\frac{dx}{x(1-x)},\qquad e_0=P^*s/c .
$$
As in [the norm calculation](KS-HEIGHT.md#a-tower-test-for-a-candidate-comparison) $e_0$ is an integral basis of $C$, of norm $1/c$. In it $\alpha=b e_0$ and $\beta=-a e_0$. For a nonzero integral $\varphi:L\to\mathbf Z$ put $k=\varphi(R e_0)$. Its norm is $|k|c/R$.

Here is the **particular additional condition being tested**. Use the positive rational generator $R$ to identify $C$ with $L$, and require $\omega\mapsto\varphi(R\omega)$ modulo each contact prime to give its primitive inertia functional multiplied by a fixed rational weight $w_0,w_1,w_\infty$ depending only on the label. Even allow an arbitrary fixed finite exceptional set of rational primes, including the denominators of the weights. This is a choice of normalization. It does not follow from the general theory of Kodaira–Spencer maps.

For every such choice there are infinitely many squarefree products $abc$ on which **every** such nonzero lift satisfies
$$
                  \|\varphi\|\gg c\asymp R^{1/2}.                        \tag{2}
$$
In particular no uniform $O(R^\varepsilon)$ bound with $\varepsilon<1/2$ is possible by this rule. All contacts have depth one on these examples. There is no distinction between the primitive and the unscaled column there.

**Proof.** Clear all fixed weight denominators by a common positive integer $D$ and write $u=Dw_1,\ v=Dw_\infty$. Take $a=2\ell$ with $\ell$ an odd prime, chosen not to divide $u+v$ if this is nonzero and not to divide $u$ if $u+v=0$ and $u\ne0$. Choose arbitrarily large $b$ with $b,c=b+a$ squarefree, coprime to $a$ and avoiding the fixed exceptional primes. Then $a,b,c$ are pairwise coprime. Just the primes of $b$ and $c$ force
$$
      aDk\equiv -u\pmod b,\qquad aDk\equiv v\pmod c .
$$
These follow from the two readings of $\beta$. Hence
$$
             a^2Dk=-au-(u+v)b+tbc\qquad(t\in\mathbf Z).                 \tag{3}
$$
If $u+v\ne0$ the two terms before $tbc$ sum to a nonzero residue modulo $\ell$, so $t\ne0$. If $u+v=0$ and $u\ne0$, their sum is not divisible by $\ell^2$, again forcing $t\ne0$. Otherwise $k\ne0$ gives the same conclusion. Thus $|k|\ge(bc-O(b))/ (a^2D)$, proving (2). Lifts exist by the Chinese remainder theorem, even imposing the conditions at primes of $a$.

For existence of $b$, first choose a residue avoiding $0,-a$ at each exceptional prime and each prime dividing $a$. This is possible even at 2 because $a$ is even. In this progression exclude $0,-a$ modulo $p^2$ at all other primes $p$. The finite sieve up to $Y$ has density bounded below independently of $Y$ by positivity of $\prod_{p\nmid a,\ p\ {\rm not\ excluded}}(1-2/p^2)$. In $1\le b\le X$ the remaining failures cost $O(X/Y+\sqrt{X+a})$ by summing over $Y<p\le\sqrt{X+a}$. Fix $Y$ sufficiently large and let $X$ grow. This gives positive density.

**What survives.** The local maps in (1) are compatible as finite-precision functionals. The counterexample concerns one way of requiring their global lift, using $R$ as the common scale. It does not treat independently chosen local scales, changing the target module or more general comparisons. The triples in (2) already have a large radical. The failure comes from the congruences imposed on the map.

**Checks.** [Lean](../../formal/LogarithmicMark.lean) verifies the elimination giving (3) from the two congruences and Bézout coefficients. [The finite check](../../scripts/check_logarithmic_mark.py) solves for the least absolute nonzero lift in 660 examples, including opposite weights and fractional weights. The sieve and asymptotic bound use the written argument.
