# Recovering a lower field's log diagonal at finite precision

[Universal arithmetic diagonal](../foundations/ARITHMETIC-DIAGONAL.md) · [First-order base change](../deformation/EULER-LENGTH.md#exact-compatibility-through-intermediate-fields) · [Why the limits differ](../foundations/PERFECTED-DISC.md)

**Unconditional project calculation.** The completed local comparison is finite free in every tower step, with rank equal to the $p$-part of the relative ramification index. At a fixed truncation the comparison can lose information. We prove a sufficient increase of order in general and an optimal one for the pure radical example. All rings below use the ordinary base $\mathbf Z_p$ and the two source and target maps of the [diagonal](../foundations/ARITHMETIC-DIAGONAL.md#the-universal-ring-at-a-finite-place).

## The map is finite free before truncation

Let $R\subset S$ be integer rings in a finite extension of local number fields of residue characteristic $p$. Use uniformizers $\pi,\tau$, relative ramification index $e$, $d=p^{v_p(e)}$, and absolute ramification indices $e_R,e_S$. Let $\delta_R,\delta_S$ denote absolute different exponents and $\delta_{S/R}$ the relative exponent. Put
$$
       A=S[[U]],\quad B=S[[T]],\quad F_R(U)=f_R(\pi(1+U)),\quad
                                      F_S(T)=f_S(\tau(1+T)).
$$
For the source scalar extension and the completed target use $A/(F_R)$ and $B/(F_S)$. Since $S$ is finite free over $R$, ordinary scalar extension gives the stated ring. Write $\pi=\tau^e u(\tau)$ with $u$ a polynomial over the maximal unramified subring of $S$ having unit value. The substitution for the lower coordinate is
$$
          U\longmapsto V(T)
          =(1+T)^e\frac{u(\tau(1+T))}{u(\tau)}-1.                        \tag{1}
$$
Different choices agree modulo $F_S$ by the ratio formula. We have $V(0)=0$, and modulo $\tau$ its order is exactly $d$ since it reduces to $(1+T)^e-1$.

By Weierstrass preparation applied to $V(T)-U$ over $S[[U]]$, $B$ is finite free over $A$ with basis $1,T,\ldots,T^{d-1}$. Indeed $A[[T]]/(V(T)-U)=S[[T]]$ by substitution, and the distinguished polynomial has degree $d$. Moreover
$$
                F_R(V(T))=F_S(T)\,a(T),\qquad a(T)\in B^\times.         \tag{2}
$$
Divisibility holds by the second ring map $t:S\to P_S$, or by applying the lower Eisenstein equation there. To prove the quotient is a unit, divide both series by $p$ in $B$ and reduce modulo $\tau$. For example $F_S/p$ reduces to a nonzero constant times $(1+T)^{e_S}-1$. In the Eisenstein equation the terms at strictly intermediate powers have zero reduction after substitution and division by $p$, and the endpoint coefficients cancel at zero. For $F_R(V)/p$ the same calculation uses $(1+V)^{e_R}$, giving the identical series up to a nonzero constant. This proves (2).

Consequently
$$
              S\otimes_R P_R\ \longrightarrow\ P_S
                \quad\text{is finite free of rank }d .                 \tag{3}
$$
The substitution is intrinsic, and the ranks multiply through all intermediate fields. In particular it is an isomorphism after source extension in the tame case. Differentiating (2) at zero gives
$$
                  v_S(V'(0))=\delta_{S/R}+1-e .                         \tag{4}
$$
Here $v_S(F_S'(0))=\delta_S+1$ and $v_S(F_R'(0))=e(\delta_R+1)$, so (4) uses transitivity of the different. It gives the exact order of the comparison on the conormal generator, including in wild towers.

## Why a single truncation can be misleading

Write $a=e(\delta_R+1)$ and $b=\delta_{S/R}+1-e$. In degree $j\ge1$ the associated graded map is
$$
       S/\mathfrak m_S^a\ \xrightarrow{\ V'(0)^j\ }\ S/\mathfrak m_S^{a+b}.
$$
The image has length $(a-(j-1)b)_+$. At degree one this is $a$. At any larger degree in a wild extension there is a kernel. In particular the highest piece of the order $j$ truncation witnesses a loss at equal orders. This graded calculation alone says nothing about a comparison to a sufficiently **longer** expansion. In fact (3) preserves every coefficient given enough output precision.

The precise question is whether the full representatives of two lower elements giving the same observation modulo $T^{M+1}$ must agree modulo $U^{n+1}$. We never substitute an order $n$ polynomial into a longer truncation without accounting for its unknown tail. In ring language the desired assertion is
$$
       F(V(T))\in (F_S,T^{M+1})B
          \quad\Longrightarrow\quad F\in(F_R,U^{n+1})A .               \tag{5}
$$
Here $F$ is an arbitrary series in $A$. We give two bounds. A [separate argument](PERIODIC-PRECISION.md) determines the asymptotic slope and proves eventual periodicity of the correction for every extension.

## A sufficient bound for arbitrary extensions

For $d=1$ take $M=n$ by (1) and formal inversion. For $n=1$ take $M=1$ by (4). For $d,n\ge2$ it suffices to take
$$
                        M=2+(d-1)a(n-1).                              \tag{6}
$$

Put $L(U)=F_R(U)/U$. In (5) the constant coefficient of $F$ must vanish. Write $F=UH$. Since $V(T)$ has order exactly one in $B$ by (4), (2) gives the equivalence
$$
    F(V)\in(F_S,T^{M+1})
                      \quad\Longleftrightarrow\quad
    H(V)\in (L(V),T^M).                                                 \tag{7}
$$
Indeed after subtracting a suitable multiple of $V L(V)$ from $V H(V)$ one may cancel the factor $V$ for the **order of vanishing in $T$**. Its linear coefficient need not be a unit. We must show $H\in(L,U^n)$.

Use the $A$-linear projection $\rho:B\to A$ onto the basis coefficient of 1. In the monic relation for $T^d$ the coefficient of 1 belongs to $(U)$ by setting $T=0$, and every other coefficient lies in $(\tau,U)$ by preparation. Give $T,U,\tau$ respective weights $1,d,d-1$. Reduction of $T^d$ cannot decrease weighted order. Therefore
$$
            \rho(T^M B)\subseteq (U),\qquad
     v_S([U^j]\rho(T^M B))\ge
           \left\lceil \frac{M-dj}{d-1}\right\rceil .
$$
For an ideal in this display the bound applies to every element. It follows first for monomials by repeatedly reducing powers of $T$, then for the full ideal by the finite basis $T^M,\ldots,T^{M+d-1}$ and nonnegative weights of coefficients in $A$.

For $1\le j<n$ the last bound is at least $(n-j)a$ by (6), since $(d-1)a\ge d$. In the quotient by $L$, $\tau^a$ is a multiple of $U$ since $v_S(L(0))=a$. Thus $\rho(T^M B)\subseteq(L,U^n)$. Applying $\rho$ to (7) proves (5). This is a sufficient bound. No optimality is claimed in general.

## Sharp precision when the lower field is unramified

Suppose $\pi=p$ and the relative equation is $\tau^e=p$ after a possible unramified step. Then $F_R=pU$, $V=(1+T)^e-1$ and $F_S=p V$. By (7) it is enough to compute the order of $H(V)$ modulo $p$, including the nilpotents of $S/pS$. The series $V$ is $T^d$ times a unit **modulo $p$**, not just modulo $\tau$. Thus the first nonzero coefficient of $H\bmod p$ in degree $j$ gives a first nonzero coefficient in degree $dj$. Multiplication of that coefficient by a unit is injective even on nilpotents.

It follows that the smallest positive observation order in (5) is
$$
                         \boxed{\quad M=d(n-1)+1.\quad}                 \tag{8}
$$
For the lower bound take $F=U^n$. Its class survives to order $n$ downstairs and (7) makes it vanish upstairs through order $d(n-1)$. The same proof works whenever $V\bmod p$ has this unit-leading pure order. For $p=e=5$ the second-order class $U^2$ is lost through order five and returns at order six. Indeed $V^2=V T^5$ modulo $pV$, and its leading remaining coefficient is $5T^6$. The coefficient $5$ is nonzero in the relevant associated graded quotient of length ten. Observing the **residual** series after killing the maximal ideal would instead require order ten. These are two distinct observation problems.

## The two components in a Galois field

There is a further local interpretation of (2). Write $F_R=pG_R$ and put $w_R=p^{v_p(e_R)}$. Then $G_R$ is a unit times a distinguished polynomial of degree $w_R$ by the same reduction modulo $\pi$. Since $G_R$ is not divisible by $\pi$, the intersection $(p)\cap(G_R)$ in $R[[T]]$ equals $(pG_R)$. Hence $P_R$ is the fibre product
$$
 (R/pR)[[T]]\ \times_{R[[T]]/(p,G_R)}\ R[[T]]/(G_R),
$$
where the first ring means $(R/pR)[[T]]$. In particular the two components have a definite common quotient, so keeping them separately would lose gluing information.

If the local field is Galois over $\mathbf Q_p$, the roots of the distinguished polynomial are precisely
$$
                   T_\sigma=\sigma(\pi)/\pi-1
                    \quad(\sigma\text{ in wild inertia}).
$$
Indeed the full polynomial uses conjugates over the maximal unramified field, and the roots specializing to zero are exactly the wild inertia conjugates. In particular the second component after inverting $p$ is a split product indexed by wild inertia, with the target map evaluating via those automorphisms. For $\sigma\ne1$ the order of $T_\sigma$ is the largest lower ramification index $i$ with $\sigma\in G_i$ in the convention $v_R(\sigma\pi-\pi)\ge i+1$. Their sum is $\delta_R+1-e_R$ by the derivative at zero of $G_R$. Thus the full expansion detects the wild filtration in a Galois field. This assertion uses the completed ring before inverting $p$. Every fixed positive-degree truncation is torsion and would disappear after inverting $p$.

[Explicit precision checks](../../scripts/check_arithmetic_diagonal.py) · [The order of the limits](../foundations/PERFECTED-DISC.md)
