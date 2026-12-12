import test from 'node:test';
import assert from 'node:assert/strict';
import {arithmeticReading, arithmeticRoute, liftChange, wittReading} from '../docs/arithmetic-digits.js';

test('direct iteration of (z^q−z)/p reaches the specified unit after exactly m steps', () => {
  for (const [p,q] of [[163,163],[181,181],[5,25]]) {
    for (let m = 1; m <= 5; m++) {
      const r = arithmeticReading(p,m,q);
      assert.equal(r.q,q);
      assert.equal(r.remaining,m-1);
      assert.equal(r.measured,m === (p === 181 ? 2 : 1));
      const P = BigInt(p);
      let modulus = P**BigInt(m+1);
      let z = BigInt(r.lead)*modulus/P;
      for (let i = 0; i < m; i++) {
        assert.ok(z > 0n && z%P === 0n);
        const numerator = z**BigInt(q)-z;
        assert.equal(numerator%P,0n);
        z = (numerator%modulus+modulus)%modulus/P;
        modulus /= P;
      }
      assert.equal(z,BigInt(r.unit));
      assert.ok(z > 0n);
    }
  }
});

test('each degree threshold is exact and the slider straddles every jump', () => {
  for (const p of [163,181,5]) {
    for (let m = 1; m <= 5; m++) {
      const {q,stops} = arithmeticReading(p,m,1);
      assert.equal(stops.length,2*m+1);
      assert.equal(stops[0],1);
      let power = 1n;
      for (let h = 1; h <= m; h++) {
        power *= BigInt(q);
        for (const offset of [-1,0]) {
          const d = Number(power)+offset;
          assert.equal(stops[2*h+offset],d);
          assert.deepEqual(arithmeticRoute(new URLSearchParams({p,m,d})),{p,m,d});
          assert.equal(arithmeticReading(p,m,d).remaining,m-h-offset);
        }
      }
    }
  }
});

test('invalid settings restore an observed contact with degree q', () => {
  assert.deepEqual(arithmeticRoute(),{p:181,m:2,d:181});
  assert.deepEqual(arithmeticRoute('p=163&m=10&d=26569'),{p:163,m:1,d:163});
  assert.deepEqual(arithmeticRoute('p=5&d=1e9'),{p:5,m:1,d:25});
  assert.deepEqual(arithmeticRoute('p=3&m=-1&d=1.2'),arithmeticRoute());
  for (const args of [[7,1,5],[181,0,181],[5,6,25],[181,1,182],[181,2,0],[181,2,NaN]]) {
    assert.throws(() => arithmeticReading(...args),RangeError);
  }
});

test('global section degrees start at the point count and then follow the residue size', () => {
  for (const p of [163,181,5]) {
    const q = p === 5 ? p*p : p;
    let points = 1;
    for (let x = 0; x < p; x++) for (let y = 0; y < p; y++) {
      if ((x**3+576-y*y)%p === 0) points++;
    }
    if (q !== p) points = (p+1)**2 - (p+1-points)**2;
    for (let step = 1; step <= 5; step++) {
      for (const d of [q**step-1,q**step]) {
        const t = arithmeticReading(p,5,d).threshold;
        assert.deepEqual(t,{step,points,line:q**step,curve:points*q**(step-1)});
        assert.equal(t.curve%p === 0,step > 1);
      }
    }
  }
  assert.equal(arithmeticReading(181,2,32761).threshold.curve,34209);
});

// Independent chord-and-tangent computation modulo p³ in coordinates
// (X/Z,Y/Z). Keep the common denominator to check the logarithm by products.
function contactPoint(p) {
  const M = p**3n;
  const P = [-30n,183n,8n];
  function add([x,y,z],[a,b,c],double = false) {
    const rise = double ? 3n*x*x : b*z-y*c;
    const run = double ? 2n*y*z : a*z-x*c;
    const den = run*run*z*c;
    const num = rise*rise*z*c-run*run*(x*c+a*z);
    return [num*run*z,rise*(x*den-num*z)-y*run*den,run*z*den].map(t => t%M);
  }
  if (p === 5n) return P;
  const twice = Q => add(Q,Q,true);
  const four = twice(twice(P));
  return add(add(twice(twice(four)),four),P);
}

test('two Witt components recover the constant ghosts from measured points in the invariant frame', () => {
  for (const [prime,expected] of [[163,[23,60]],[181,[0,73]],[5,[4,1]]]) {
    const {q,lead,threshold} = arithmeticReading(prime,prime === 181 ? 2 : 1,1);
    const {alpha,y,components,depth,unit} = wittReading(prime,2);
    const p = BigInt(prime), [X,Y,Z] = contactPoint(p);
    assert.notEqual(Z%p,0n);
    assert.equal((Y+24n*Z)%p,0n);
    assert.equal((Y*Y*Z-X**3n-576n*Z**3n)%(p**3n),0n);
    assert.equal((alpha*alpha-(q+1-threshold.points)*alpha+q)%(prime*prime),0);
    assert.ok(alpha%prime === 0 && alpha%(prime*prime) !== 0);
    assert.equal((-48n*p*BigInt(y)*Z-(1n-BigInt(alpha))*X)%(p**3n),0n);
    const [w1,w2] = components.map(BigInt);
    assert.equal(w1,BigInt(y)%p);
    assert.equal((w1**BigInt(q)+p*w2-BigInt(y))%(p*p),0n);
    assert.deepEqual(components,expected);
    assert.deepEqual(wittReading(prime,1).components,[expected[0]]);
    assert.equal(components.findIndex(Boolean)+1,depth);
    assert.ok((48*components[depth-1]+lead)%prime === 0);
    assert.notEqual(components[depth-1],unit);
  }
  for (const args of [[163,0],[181,3],[5,1.5],[7,1]]) assert.throws(() => wittReading(...args),RangeError);
});

test('dual numbers separate the two fibre degrees despite identical residue changes', () => {
  for (const p of [5, 163, 181]) {
    for (let t = 0; t < p; ++t) {
      for (const eps of [false,true]) {
        const power = p === 5 ? 5 : 1;
        let a = 1, b = 0;
        for (let j = 0; j < power; ++j) [a,b] = [a*t%p,(b*t+a*Number(eps))%p];
        assert.deepEqual(liftChange(p,t,eps),{power,value:a,tangent:b});
        assert.equal(a,t);
      }
    }
  }
  for (const args of [[5,5,true],[5,1.5,true],[7,0,false],[163,1,'1']]) {
    assert.throws(() => liftChange(...args),RangeError);
  }
});
