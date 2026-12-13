# Research library

[Current reconstruction and its limits](foundations/ABSOLUTE-CANDIDATE.md#what-the-current-construction-explains) · [Conditional orbit bound](heights/TWO-SLOT-BOUND.md) · [Open lifting problem](heights/ARTIN-HASSE.md)

[Project overview](../README.md) · [Research and viewer guide](RESEARCH-GUIDE.md) · [Public sources](RESEARCH.md#what-is-public) · [Lean proofs](../formal/README.md)

Start with [what we can reconstruct](RESEARCH.md) for the mathematical background and the limits of the public evidence. The elliptic candidate is an independent proposal. Our [two-slot construction](heights/CUBIC-JETS.md) uses the first elliptic displacement to [reduce the orbit estimate to a finite matrix theorem](heights/SQUARE-PROBES.md). The matrix theorem is an external input. A fully independent global proof and identification with Alpöge’s definition remain open.

## Follow the example at 163 and 181

1. [Turn the two dials](https://cole-dexter.github.io/absolute-shtuka/#transfer) to see why 181 contributes an extra factor.
2. [Read the Witt calculation](jets/WITT-COMPARISON.md) and [derive the multiplier](jets/JET-TRANSFER.md).
3. [Follow the height problem](orbits/FIXED-ORBIT.md) from two primes to the entire orbit.
4. [See how the same displacement enters the auxiliary polynomial](heights/CUBIC-JETS.md#return-to-the-original-elliptic-curve).
5. [Compare split and inert primes](heights/CUBIC-TORSOR.md) and [see why every target works](heights/CUBIC-WRONSKIAN.md).
6. [Reconstruct the elliptic jet on the special fibre at every order](jets/JET-PUSHOUT.md).
7. [Test a false mark at 5](descent/WITT-FRAMES.md#one-false-mark-on-the-original-curve) and [recover a curve digit by digit](deformation/JET-PRECISION.md).
8. [See why the same false mark survives at 7 and test a common differential](descent/FRAME-DESCENT.md).
9. [Recover the common line from all the transfer arrows](jets/MIXED-QUOTIENT.md) and [test a formal lift](jets/FORMAL-SCALARS.md).
10. [See what all finite comparisons miss](descent/PROFINITE-FRAMES.md) and [what changing the field costs](descent/FIELD-COST.md).
11. [Reduce the global obstruction to a lifting question at zero](heights/FRAME-HEIGHT.md). The earlier partial results concern [polynomial degree](heights/WITT-DEGREE.md) and [decoding rules](heights/MASK-BUDGET.md).
12. [Try a different example on the three-punctured line at 59](spectral/FRAME-SPECTRUM.md).

## Beyond the elliptic example

- [Derive the contact tensors from two comparisons on our cubic](foundations/INTRINSIC-TENSOR.md)
- [What OpenAI’s arithmetic tensor geometry can measure and what the full tensor recovers](foundations/NORM-TENSOR.md)

- [Find the shortest transfer on a semiabelian group](jets/ABELIAN-QUOTIENT.md) and [compare three examples](../docs/structure.html).
- [See how one extra prime can erase a torus mark](jets/TORUS-QUOTIENT.md) and [recover the obstruction to a global point](descent/QUOTIENT-DESCENT.md).
- [Test the three matrices in the height argument](heights/TRANSLATION.md).

## Browse by subject

| Reading list | Question |
| --- | --- |
| [The proposed definition](foundations/README.md) | What would count as an absolute shtuka in the elliptic case? |
| [Arithmetic jets and Frobenius](jets/README.md) | How do two consecutive ghost coordinates determine the least multiplier? |
| [Field extensions and descent](descent/README.md) | Which choices survive a change of field or a passage through intermediate fields? |
| [Arithmetic Kodaira–Spencer theory](deformation/README.md) | How can we distinguish a change in the curve from motion of the marked point? |
| [Recognizing a global mark](marks/README.md) | When can local observations come from a single rational point? |
| [Contacts and the height problem](orbits/README.md) | How much of the height comes from repeated contact at a prime? |
| [Prime counts and complex multiplication](ranks/README.md) | Which primes can first reach the boundary at a given rank? |
| [Series and local depth](coefficients/README.md) | How can a series or a finite sum detect an extra layer of contact? |
| [Sections and determinant bounds](heights/README.md) | What can interpolation and determinants contribute to a global height bound? |
| [Division fields and discriminants](division/README.md) | What information survives in the discriminant, the integral order and the class group? |
| [Spectral tests](spectral/README.md) | Can the same comparisons account for the contributions from zeros of zeta functions? |
| [Tests against the announcement](benchmarks/README.md) | Which consequences can the candidate recover, and where do the tests fail? |

## Working with the notes

Run the [verification commands](RESEARCH-GUIDE.md#reproduce-the-calculations) from the repository root. The [arithmetic scripts](../scripts/) and [viewer tests](../tests/) check the examples described in the notes.

To find a note from an older link, press `t` on the [repository page](https://github.com/cole-dexter/absolute-shtuka) and enter its original filename. All note filenames are unchanged.

For a new note, choose the closest subject folder and link it from that folder’s `README.md`. Use relative links between notes so they also work in a local checkout. Run `python3 scripts/check_research_links.py` to check the indexes and linked files offline.
