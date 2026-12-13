# One operation on finite sets of integers

[Integer tangent criterion](INTEGER-TANGENTS.md) · [The arithmetic differential](DERIVATION-BASE.md) · [The height implication](../heights/DIFFERENTIAL-HEIGHT.md)

**Project equivalence for review.** Here is a small formulation of the unresolved input to our candidate. It uses the integers with one binary operation, dual numbers, and a fixed square bound. It does not ask for a factorization, a family of varieties, a sequence, a degree, or a prescribed list of primes. We prove the equivalence to the [integer assertion](INTEGER-TANGENTS.md#an-integer-box), including the direction that recovers every positive height tolerance. Our current argument for the assertion itself still depends on [external tensor geometry](../heights/PLANAR-INPUT.md) and [geometric inputs](../heights/SHORT-TANGENTS.md).

## The question

Write $a\star b=a(1-b)$. For a finite set $A\subset\mathbf Z$, let $J(A)$ be the vector space of functions $u:A\to\mathbf Q$ such that
$$
              u(c)=(1-b)u(a)-a u(b)
             \quad\text{whenever } a,b,c\in A,\quad c=a\star b.
$$
These are precisely the partial lifts $a\mapsto a+\varepsilon u(a)$ preserving all the visible operations in $\mathbf Q[\varepsilon]/(\varepsilon^2)$. The inputs are unlabelled integers. If two calculations give the same number they must give it the same variation. Put $Y_A=\max(\{2\}\cup\{|a|:a\in A\})$.

> For every $n$, is there a bound $s(n)$ such that **every** $A$ of size at most $n$ is contained in a finite $B\subset\mathbf Z$ of size at most $s(n)$ for which
> $$
> \boxed{\qquad
>   J(B)|_A\ \subseteq\
>       \operatorname{span}_{\mathbf Q}\{u\in J(A):u(A)\subseteq
>                      [-Y_A^2,Y_A^2]\cap\mathbf Z\}\ ?
>        \qquad}                                                        \tag{1}
> $$
>

One first computes small lifts on $A$. A possible way to rule out an additional direction is to add a few integers to the test so that this direction can no longer extend. Only the **number** of added integers is bounded in (1). There is no size requirement on the lifts on $B$. The small lifts on $A$ need not extend individually. A version also bounding $Y_B$ by $Y_A^{s(n)}$ is equivalent by the proof below.

## All polynomial calculations use one operation

Include the numbers $1,-1,2$. The three relations
$$
       1\star(-1)=2,\qquad (-1)\star 2=1,\qquad 1\star 2=-1
$$
have linearized determinant $6$ up to sign, so their variations vanish. Include $0=1\star1$ as well. Use $1\star b=1-b$, $a\star(1\star b)=ab$ and $1\star(-a)=1+a$ for complements, products and successors. Negation uses the product with $-1$. These identities hold in the dual numbers.

For an addition $x+y=z$ use the identity
$$
        (1+xz)(1+yz)-\{1+z^2(1+xy)\}=z(x+y-z).
$$
Compute both terms on the left from products and successors, including all intermediate integers. They agree, so their variations agree. For $z\ne0$ this enforces $u(x)+u(y)=u(z)$. When $z=0$, do the same with $x+1,y,z+1$. The successor equations then give the original variation. This is the familiar multiplication-and-successor encoding of addition, with the shift needed **also at the tangent level**. Thus a bounded number of operations per arithmetic gate suffices. For inputs and output of an addition of size at most $L\ge2$, every intermediate number in this encoding has size $O(L^4)$.

## From small integer tangents to (1)

List $A$ as a tuple $y$ without repetitions. Each visible equation $X_i(1-X_j)=X_l$ has degree and coefficient bound two, also when some indices repeat. Use the [integer assertion](INTEGER-TANGENTS.md#an-integer-box) with $N=2$ and $\eta=1$. Every small vector in that assertion belongs to $J(A)$ with absolute size at most $Y_A^2$. For its output bound $M$, add to $A$ the constants and all calculations of the finitely many polynomials of complexity $\le M$ vanishing on $y$. Use the preceding encoding, building the bounded coefficients from constants. This gives $B$ with cardinality bounded in terms of $n$ alone. Each $u\in J(B)$ restricts to $V_M(y)$ by the chain rule. This proves (1). Each auxiliary value is bounded by a fixed power of $Y_A$, increasing $s(n)$ if needed.

## Why a fixed square suffices

For the converse fix dimension $r$, polynomial bound $N\ge1$ and $\eta>0$. Choose an integer $k>8N/\eta$, at least two. For an integer input $y$ with $Y=\max(2,\max_i|y_i|)$ put
$$
 b=\lceil(Y+1)^{1/k}\rceil,\qquad
 y_i=\sigma_i\sum_{j=0}^{k-1} a_{ij} b^j,\qquad
     \sigma_i\in\{1,-1\},\quad 0\le a_{ij}<b .
$$
Start $A$ with $0,1,-1,2$, the base $b$ and all the digits. **Do not require the large powers $b^j$ themselves in the calculation.**

For each polynomial $f$ of complexity $\le N$ vanishing at $y$, form the formal polynomial
$$
            P(T)=f\left(\left(\sigma_i\sum_j a_{ij}T^j\right)_i\right)
                   =\sum_{\ell=0}^{D}P_\ell T^\ell,\qquad D=(k-1)N .
$$
Compute its coefficients by sum and product gates on the digits. Use the fixed expansion into signed terms, counting repeated terms separately if desired. Each product has at most $N$ digit factors and the number of terms is bounded in terms of $r,N,k$. Hence every intermediate value before encoding additions is $O_{r,N,k}(b^N)$.

Include integer carries $q_0=q_{D+1}=0$ with the relations
$$
                  P_\ell+q_\ell=b q_{\ell+1}.
$$
They exist because $P(b)=0$. In fact $q_{\ell+1}=\sum_{j\le\ell}P_j b^j/b^{\ell+1}$ is integral by the complementary sum, and its size is $O_{r,N,k}(b^{N-1})$ by the first sum. Include the products and additions enforcing these identities. Encode every gate by $\star$. The resulting set $A$ satisfies
$$
               |A|\le C_{r,N,k},\qquad Y_A\le C_{r,N,k} b^{4N}.          \tag{2}
$$
Collisions between auxiliary integers cause no problem, since we only require that every lift respect the displayed equations.

Apply (1), obtaining some $B$. Consider the polynomial map $\pi$ from the coordinates of $A$ to the original $r$ integers, given by the signed digit expansion with **variable base**. For any $u\in J(A)$ we have $d\pi(u)\in V_N(y)$. Indeed the coefficient and carry equations still hold in the dual numbers. Multiplying the carry equations by the powers of the lifted base and summing telescopes to zero, so every original relation holds to first order. Freezing the base while varying its occurrences in the carries would invalidate this argument.

Every small integral $u$ of (1) gives an integral $v=d\pi(u)$. Since $u(0)=0$ by the constants, nonzero digits are at least one, and no cancellation occurs in a signed expansion,
$$
 \begin{split}
 |v_i|&\le \sum_{j:a_{ij}\ne0} b^j|u(a_{ij})|
            +\sum_{j>0}j a_{ij} b^{j-1}|u(b)|\\
      &\le k Y_A^2 |y_i|
       \le C'_{r,N,k}Y^{8N/k}|y_i|.
 \end{split}                                                          \tag{3}
$$
This fits the required box for every sufficiently large $Y$. In particular the absolute square bound has become a relative bound with arbitrarily small exponent.

## Why auxiliary numbers cannot conceal a direction

It remains to prove that the vectors in (3) span enough. Extend $\pi$ to ignore all the extra coordinates of $B$. Only finitely many patterns of this map occur for fixed $r,N,k$ and the bound $s(C_{r,N,k})$. A pattern specifies positions of digits and the base, signs and repetitions, and uses **no constants depending on the input**. For the tuple $z$ of all the numbers in $B$, ordinary $V_2(z)$ is contained in $J(B)$. The [uniform projection lemma](INTEGER-TANGENTS.md#passing-tangent-vectors-through-a-fixed-map), in ordinary coordinates, therefore gives a fixed $M$ such that
$$
 V_M(y)\ \subseteq\ d\pi_z V_2(z)
      \ \subseteq\ d\pi\big(J(B)|_A\big)
      \ \subseteq\ \operatorname{span}_{\mathbf Q}
                    \{d\pi(u):u\text{ small as in (1)}\}.
$$
Use the maximum of the finitely many bounds and enlarge it to kill the bounded inputs omitted in (3). This proves the integer assertion. The same proof works for every **fixed** exponent greater than one in (1), increasing $k$ as necessary.

The reduction separates the universal algebra, the arithmetic constraint and the missing quantitative issue. An abstract partial lift uses just the graph of $\star$. Bounding the size of a set needed to exclude extra directions **uniformly over all inputs** is the difficult assertion. Any particular finite set can be made rigid by enough successors from 1. That observation gives a bound depending on its largest value, which is insufficient.

[Exact carry and gate checks](../../scripts/check_arithmetic_circuits.py) · [Lean identities](../../formal/ArithmeticCircuits.lean)
