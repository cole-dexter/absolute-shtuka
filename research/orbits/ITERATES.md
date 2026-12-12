# Which primes enter under repeated comparison?

For the degree-seven map starting at $3/128$, **every sufficiently late iterate introduces at least three new prime ideals of $\mathbf Q(\zeta_3)$, one at each label**. There is also an asymptotic formula for the sum of the depths at those new primes. It leaves open how often one prime absorbs many layers. That distinction locates the missing height estimate on this orbit.

Ingram and Silverman proved eventual existence of primitive divisors for arithmetic dynamical sequences under hypotheses applying at each of these fixed labels. Here we compute the asymptotic depth of the new contacts at each label and the CM divisibility of the residue group orders. The derivation uses classical Roth approximation over a number field and the ramification of an elliptic quotient. All constants below may depend on the map, the number field and the starting point. The result gives neither an effective first index nor a uniform abc bound. [Ingram and Silverman, *Primitive Divisors in Arithmetic Dynamics*](https://arxiv.org/abs/0707.2505) · [The CM maps and the first nine new primes](../foundations/FROBENIUS.md) · [Silverman, *The Arithmetic of Dynamical Systems*](https://doi.org/10.1007/978-0-387-69904-2)

## Statement

Fix a map $R=R_{\mathfrak a}$ from the [commuting family](../foundations/FROBENIUS.md#from-one-map-to-all-good-primes) of degree $d>1$, and a number field $K$ containing its CM field $\mathbf Q(\zeta_3)$. Write $x_n=R^n(x_0)$ for a point $x_0\in\mathbf P^1(K)$ with infinite forward orbit. It never reaches the fixed labels $D=\{0,1,\infty\}$. Let $h_n=h(x_n)$ be the absolute logarithmic projective height. At a finite place $v$ put $b_n(v)=0$ if there is no contact, and otherwise use the integral order of contact with the corresponding label. Give this place weight $l_v=\log\mathrm N v/[K:\mathbf Q]$.

Fix a finite set $S$ containing the archimedean places, all places above $6d$ and all initial contacts. Let $P_n$ consist of the places outside $S$ first meeting $D$ at step $n$. Then for $n\to\infty$,
$$
W_n:=\sum_{v\in P_n}\frac{b_n(v)}3 l_v
   =(1-1/d)h_n+o(h_n).
$$
For each $z\in D$ the subsum restricted to its label is $(1-1/d)h_n/3+o(h_n)$. In particular, every sufficiently late step has new places at all three labels. Each $b_n(v)/3$ in this sum is a positive integer. One may exclude any additional finite list of primes at the outset.

For $R$ of degree seven and $x_0=3/128$, the lift on the twist $Y^2=X^3+576$ is $(-15/4,183/8)$. Its nonintegral coordinates imply infinite order by Nagell–Lutz. Changing to the fixed curve over the cubic field preserves the group law. A repetition on the quotient would give $([\beta]^n-[\zeta^j][\beta]^m)P=0$ on the fixed curve for $n>m$ and some $j$. The multiplier is nonzero by its complex absolute value, and a nonzero elliptic endomorphism has finite kernel. This verifies the infinite-orbit hypothesis for the example. [Cubic twist coordinates](../foundations/SYMMETRY.md#a-fixed-twist-can-miss-arbitrarily-many-contacts)

## Proof

**An old good contact keeps its depth.** Lift $x_n$ to $C_1:w^3=x(1-x)$ after a local extension. At $v\notin S$ the elliptic curve has good reduction, and the three branch points are disjoint. Translate the fixed point over the label to the origin. A formal parameter $t$ has valuation $b_n(v)/3$, keeping the normalization of $v$, since the label map has a unit times a cube as its local equation. The endomorphism has a unit linear coefficient at $v$ and all higher formal coefficients are integral. It preserves this valuation. Hence a contact persists at the same label and depth.

**A new good contact arrives in multiples of three.** The elliptic lift has second coordinate $a(x)w$ for a rational function $a$ defined over $K$. Indeed it commutes with $w\mapsto\zeta_3w$, and the quotient of the second coordinate by $w$ is invariant. Therefore $x_n(1-x_n)/[x_0(1-x_0)]$ is a cube in $K^\times$. Outside $S$ its denominator in this expression, $x_0(1-x_0)$, is a unit. The valuation of $x_n(1-x_n)$ at a contact is either $b_n(v)$ or $-2b_n(v)$. In either case $3\mid b_n(v)$.

**A fixed set of places accounts for a vanishing fraction of the height.** For a place $v$, use $|\cdot|_v$ extending the standard absolute value on $\mathbf Q$ at the place below it and $n_v=[K_v:\mathbf Q_v]/[K:\mathbf Q]$ (with the analogous real or complex convention). Define
$$
\lambda_{D,v}(x)=3\log\max(1,|x|_v)-\log|x(x-1)|_v .
$$
At finite places $n_v\lambda_{D,v}(x_n)=b_n(v)l_v$. At all places together the sum is exactly $3h_n$ by the product formula.

To bound the sum on $S$, fix a positive integer $k$. Every ramification index of $R^k$ is at most three, uniformly in $k$. Indeed the diagram on the elliptic cover gives $e_{R^k}(x)=e_f([\alpha]^k P)/e_f(P)$, where $f(P)=x$ has indices 1 and 3, and the isogeny in characteristic zero is étale. At a fixed place $v$, factor the pullbacks of the three labels under $R^k$ over an algebraic closure. Near a preimage $z$, the target parameter is a unit times a local equation at $z$ to power $e_{R^k}(z)$. Distinct preimages have positive mutual chordal distances. Thus, for $y\in\mathbf P^1(K)$ outside the preimages,
$$
\lambda_{D,v}(R^k y)
\le 3\max_{z\in(R^k)^{-1}D}\lambda_{z,v}(y)+O_{k,v}(1),
$$
where $\lambda_{z,v}$ is minus the logarithm of the chordal distance in a fixed algebraic closure. This also follows by summing the logarithms of the linear factors; at any $y$ at most one distinct root can be arbitrarily close.

The number-field Roth theorem at $v$ gives $n_v\lambda_{z,v}(y)\le(2+\eta)h(y)+O(1)$ for algebraic $z$, any fixed $\eta>0$ and $y\in\mathbf P^1(K)$ distinct from $z$. For $z\in\mathbf P^1(K)$ the elementary height inequality suffices. There are finitely many targets for fixed $k$. Apply this at $y=x_{n-k}$ and sum the separate bounds over $S$.

The height relation $h(Ry)=d h(y)+O_R(1)$ gives $h_n=d^n H+O_R(1)$ by telescoping. Here $H>0$, since $H=0$ would give bounded height in a fixed number field, hence a finite orbit by Northcott. Consequently the upper limit of $\sum_{v\in S}n_v\lambda_{D,v}(x_n)/h_n$ is at most $3(2+\eta)\#S/d^k$. The local functions are bounded below, and $k$ can be arbitrarily large. The limit is zero. This argument uses Roth for each fixed target before taking the limit in $k$. It supplies no uniform approximation constant for the growing set of inverse images.

It follows that $\sum_{v\notin S}b_n(v)l_v=3h_n+o(h_n)$. Subtract the same expression one iterate earlier. Old contacts outside $S$ cancel exactly, leaving $3W_n$. Since $h_{n-1}/h_n\to1/d$, this proves the formula. For a single label use the corresponding one of the three local functions
$$
\log\max(1,|x|_v)-\log|x|_v,\qquad
\log\max(1,|x|_v)-\log|1-x|_v,\qquad
\log\max(1,|x|_v).
$$
Its global sum is $h_n$ and its $S$-contribution is $o(h_n)$ by the same inverse-image bound. Subtraction gives the claimed subsum at that label. The three sets of new places are disjoint because the labels have distinct reductions.

## How large must a new prime be?

Suppose the chosen ideal is prime, $(\pi)=\mathfrak q$ with norm $d$. At every $v\in P_n$,
$$
3d^n\ \mid\ \# C_m(k_v),\qquad \mathrm N v\ge(\sqrt{3d^n}-1)^2 ,
$$
where $k_v$ is the residue field and $C_m$ is a twist carrying a $K$-point above $x_0$. For a uniform choice take $m=x_0(1-x_0)$ and $u=1$ in $m u^3=x_0(1-x_0)$. At $v\notin S$ this $m$ is a unit and the twist has good reduction. The deck transformation $\rho$ acts on $u$ by $\zeta_3$. The twist isomorphism over a cube root of $m$ commutes with $\rho$, hence with $[\pi]$; the same $R$ acts on its quotient.

Let $P$ be the reduction of the lifted point on $C_m$, and set $T=(1-\rho)P$. A contact at step $j$ means $[\pi]^jP$ is one of the three fixed points of $\rho$, equivalently $[\pi]^j T=0$. First contact at step $n$ therefore makes the annihilator of $T$ in $\mathbf Z[\zeta_3]$ precisely $(\pi^n)$. It contains $(\pi^n)$ and excludes $\pi^{n-1}$, and the only ideals containing that prime power are its divisors. The whole module generated by $T$ is defined over $k_v$ since $K$ contains $\zeta_3$. It has $d^n$ elements. The group also contains the three points fixed by $\rho$, and $3$ is coprime to $d$. The size bound now follows from Hasse's inequality $\#C_m(k_v)\le(1+\sqrt{\mathrm N v})^2$. [Silverman, *The Arithmetic of Elliptic Curves*, Chapter V](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/silverman.pdf)

For example, at the nine new places (in the [degree-seven table](../foundations/FROBENIUS.md#where-the-height-cost-enters), row order), PARI/GP gives group orders $147,14113764,21,21,968436,84,84,84,588$ on $Y^2=X^3+576$. All are divisible by 21.

Let $N_n$ count each finite contact once with weight $l_v$. Every sufficiently late step supplies three distinct places, each of log norm at least $n\log d+2\log(1-d^{-n/2})$. Summing three such places per step and using persistence yields
$$
N_n\ \ge\ \frac{3\log d}{2[K:\mathbf Q]}n^2-O(n).
$$
The height grows on the larger scale $d^n$.

## The precise unproved step for this orbit

Write $N_n=\sum_{v\text{ finite},\ b_n(v)>0} l_v$ for the full normalized radical. Define the excess at newly encountered primes by
$$
E_n=\sum_{v\in P_n}(b_n(v)/3-1)l_v\ge0 .
$$
For this orbit the following assertions are equivalent.

1. For every $\varepsilon>0$, $h_n\le(1+\varepsilon)N_n+C_\varepsilon$ for all $n$.
2. $N_n/h_n\to1$.
3. $E_n/h_n\to0$.

Indeed persistence and the fixed set $S$ give
$$
N_n=\sum_{j=1}^n(W_j-E_j)+O_S(1),\qquad
\sum_{j=1}^n W_j=h_n+o(h_n).
$$
The second identity also follows directly from the total good depth at step $n$. Hence $\limsup N_n/h_n\le1$ and the first two assertions are equivalent. Since all $E_j$ are nonnegative, their partial sums being $o(h_n)$ implies $E_n=o(h_n)$. Conversely if $E_j=o(h_j)$, sum first a fixed prefix and then bound the tail by an arbitrarily small multiple of $\sum_{j\le n}h_j=O(h_n)$.

In the nine new contacts displayed for the first degree-seven step every depth is three, so that step has zero excess. The proof forces a positive asymptotic amount of new **depth** at each sufficiently late step. It gives no upper bound of the required strength on depths six, nine and higher. Even an orbitwise excess bound would still require uniform control as the initial arithmetic point varies to address the global height question.

For the displayed degree-seven map this last test is a squarefree-value problem for a specified polynomial. Let $F(U,V)$ be the product of the degree-two homogenizations of $A,B,D_{\rm den}$ from its formula, using $D_{\rm den}$ for the denominator quadratic. Enlarge $S$ by the finitely many places where these quadratics cease to have disjoint simple roots away from the three labels. At $v\notin S$ write $x_{n-1}=[U:V]$ in local integral coordinates with at least one unit. Put $k_v=v(F(U,V))$, independent of rescaling by a unit. The formulas for $R$, $1-R$ and their denominator give $k_v=b_n(v)/3$ at a new contact and $k_v=0$ elsewhere. Thus the ideals $I_n=\prod_{v\notin S}\mathfrak p_v^{k_v}$ have pairwise disjoint support. Their normalized log norms are asymptotic to $6h_{n-1}$. The exact excess $E_n$ is $\log\mathrm N(I_n/\operatorname{rad}I_n)/[K:\mathbf Q]$. A new independent bound here would need to control repeated prime factors of these sextic values along the orbit.

On the [pointed comparison](../foundations/POINTED.md#what-composes-integrally), the same excess measures the failure of pullback between the reduced logarithmic cotangent lattices. The [SageMath script](../../scripts/verify_frobenius.py) checks every first-step residue group order and the nine log denominators.
