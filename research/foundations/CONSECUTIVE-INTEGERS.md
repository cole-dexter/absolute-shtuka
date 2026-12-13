# Why one internal table of residues cannot work

[Proposed arithmetic base](DERIVATION-BASE.md) · [One local residue obstruction](../deformation/INERTIA-DIRECTION.md)

**Unconditional project argument.** Let $F$ be the field of rational sequences of logarithmic height $O(H_i)$ from [the definition](DERIVATION-BASE.md#the-field-algebra-and-arithmetic-rules). Suppose $\partial:F\to F$ is a $\mathbf Q$-derivation and fix **one inner sequence** of residue tables $c_i=(c_{i,p})_p$. Assume the two rules (4) there for $\partial\log x$, for every $x\in F^\times$.

Then $\partial=0$. This does not rely on injectivity of any symmetric algebra, a choice of linear connection or any height conjecture.

## Consecutive inputs leave no choice

At an inner index put
$$
        a_i(m)=m\sum_{p\mid m}\frac{[c_{i,p}]\,v_p(m)}p\in\mathbf Z
                           \qquad(m\in\mathbf Z_{>0}).
$$
For each ordinary integer $m\ge2$ let $R_i(m)$ be the unique representative in
$[-m(m-1)/2,m(m-1)/2)$ of the simultaneous congruences
$$
       R_i(m)\equiv a_i(m)\pmod m,\qquad
       R_i(m)\equiv a_i(m-1)\pmod {m-1}.
$$
The moduli are coprime. The tables determine these functions for **all** integers at each index, even though the differential condition for any particular sequence needs to hold only along the ultrafilter.

Take any integer sequence $m=[m_i]$ in an interval
$$
                 e^{\delta H_i}\le m_i\le e^{C H_i},
                         \qquad 0<\delta<C .
$$
Since $\partial m=\partial(m-1)$, (4) implies integrality and both congruences for the same value. Also $|\partial m|_i\le m_i e^{o(H_i)}$ along the filter, strictly below $m_i(m_i-1)/2$. Here the absolute value means the ordinary size of a representative at index $i$. Hence
$$
                         \partial m=[R_i(m_i)].                          \tag{1}
$$

For almost every index the function $R_i$ must be constant on the **entire integer interval** above. Otherwise on a set in the ultrafilter choose an adjacent pair where it changes. The sequences of the two integers in the pair satisfy (1) and have equal derivative, a contradiction. This is why it matters to have a table determined before the argument is chosen.

There are integers $m_i$ with both $m_i$ and $2m_i$ in this interval for large $i$. Since $\partial(2m)=2\partial m$, the constant is zero along the ultrafilter. It follows that every such positive sequence has derivative zero. For any signed integer sequence $z$ of height $O(H)$, choose $B$ larger than its height bound and add $\lceil e^{B H_i}\rceil$. The two positive sequences so obtained, the shift and the shifted argument, lie in an interval as above. Their difference has zero derivative. Finally every element of $F$ is a quotient of two such integer sequences.

In fact the active entries of the table must vanish on every prime sequence of moderate log size. For a sequence of primes test the prime itself in (4). The conclusion leaves entries beyond every fixed height window unrestricted.

## A finite version

Use an integer interval $[A,B]$, $B\ge2A$, and allow $|\partial\log m|\le R$ with $A>2R+1$. If each adjacent congruence is compatible with that bound, every admissible derivative of $m$ is already fixed by the two residues. Either there is a conflicting adjacent pair, or the centred representatives are constant. Requiring the doubling identity for $A$ then forces zero. This test need only inspect consecutive pairs and a single doubling.

The [outer representation](DERIVATION-BASE.md#one-map-from-all-finite-tests) avoids the contradiction at a specific logical step. A conflicting adjacent pair can now depend on the outer index as well. It need not represent any argument in the original field. One can test every fixed finite list together without obtaining uniformity over the whole integer interval. Extending the domain to all sequences of the larger field with the same table and values in that field would restore the obstruction.

[Exhaustive small intervals](../../scripts/check_consecutive_integers.py) · [Lean finite obstruction](../../formal/ConsecutiveIntegers.lean)
