// Three ways to read the geometry, and a physical system with a known map to it.
import {buildBaseGeometry} from './base-geometry.js?v=accuracy-1';
import {buildPendulumGeometry, pendulumSample} from './pendulum.js?v=accuracy-1';
import {periodRatio} from './legendre.js?v=base-1';

const scenes = {
  analogy: {
    status: 'Visual analogy · cutaway shell',
    text: 'How can one rule act on a whole object yet behave differently at a few places? The inner weave pictures the whole object. Follow a copper thread to a ring on the shell to see where you would inspect the rule locally.',
    formula: 'One comparison, several places to inspect',
    foot: 'The shell gives places room on the screen. Scholze suggests a richer arithmetic base where one could measure infinitesimal change. Its geometry is open. The curvature, distances and three patches belong to this illustration.',
    labels: ['A','B','C'],
    names: ['Contact A · ringed patch','Contact B · ringed patch','Contact C · ringed patch'],
    details: [
      'At A the copper thread ends in a ring. Think of that ring as an address where one can ask how the comparison acts. In the classical example, the address t = 0 is a place where the comparison vanishes.',
      'B marks a second address for the same comparison. A rule can have the same behavior at two places. For example, t(t − 1) vanishes once at both 0 and 1.',
      'C marks another address. The same rule can behave differently here. In the classical example, t(t − 1) has a pole at infinity even though it vanishes at 0 and 1.'
    ]
  },
  family: {
    status: 'Legendre family · complex geometry',
    text: 'Choose a real value 0 < λ < 1 on the marked arc of the complex parameter sphere. Above it sits the entire complex elliptic curve Eλ, drawn as a torus. The gold arrow sends that fiber to its parameter.',
    formula: 'π⁻¹(λ) = Eλ',
    foot: 'The sphere shows the compactified parameter space. The rings mark the three points excluded from the smooth family. The fiber includes points with complex coordinates; its marked period ratio determines the torus in this drawing.',
    labels: ['0','1','∞','Eλ'],
    names: ['Puncture at 0','Puncture at 1','Puncture at infinity','Selected torus fiber'],
    details: [
      'At λ = 0, two roots of the defining cubic coincide. This parameter is outside the smooth family.',
      'At λ = 1, two roots coincide again. Loops around this missing parameter can change a marked cycle.',
      'Infinity is a point of the compact parameter sphere. It is the third puncture of this family.',
      'Both winding directions lie on the same complex fiber. Every point of Eλ maps to λ under π. The length of the gold arrow is a drawing choice.'
    ]
  },
  legs: {
    status: 'Classical shtuka · over 𝔽₅',
    text: 'Each stack belongs to one place of the projective t-line over 𝔽₅. Its pale ring marks the regular local lattice O. Multiplication by f(t) = t(t − 1) shifts it by one level at each zero and by two levels in the opposite direction at infinity.',
    formula: 'div(f) = [0] + [1] − 2[∞]',
    foot: 'One level up means multiplying a lattice by its local parameter π. At order n the image is πⁿO. Away from the three legs, f is a unit and preserves O. The three stacks use independent local parameters.',
    labels: ['0','1','∞'],
    names: ['Simple zero · order +1','Simple zero · order +1','Double pole · order −2'],
    details: [
      'At 0 take π = t. The factor t − 1 is a unit, so fO = πO. Going up one level imposes one extra zero.',
      'At 1 take π = t − 1. The factor t is a unit, so fO = πO here as well.',
      'At infinity take π = 1/t. Then f = (1 − π)/π² and fO = π⁻²O. Going down two levels permits a pole of order at most two.'
    ]
  },
  pendulum: {
    status: 'Physical model · ideal pendulum',
    text: 'The gold bob shows the pendulum now. The outlined bob shows it half a period later. Their angles and velocities are opposites, yet both give the same gold point on the bounded real oval of the elliptic curve.',
    formula: 'y² = z(z − 1)(z − λ)',
    foot: 'The ideal point mass swings without friction on a rigid 1 m rod in uniform gravity. Release from rest at θ₀ sets λ = sin²(θ₀/2). With z = sin²(θ/2) and y = ½√(L/g) dz/dt, energy conservation gives the oval. One full swing travels around it twice.',
    labels: ['θ','P'],
    names: ['Pendulum bob','Point on the elliptic curve'],
    details: [
      'The angle θ is measured from the downward vertical. The arrows show the directions of motion. At a turning point the velocity is zero; at the bottom the two half-period states have opposite velocities at the same position.',
      'The curve point records (z,y) with 0 ≤ z ≤ λ. The real cubic also has a branch at z ≥ 1. The pendulum reaches only the bounded oval. Both plot axes are scaled by the same factor for each release angle.'
    ]
  }
};

const $ = id => document.getElementById(id);
const gravity = 9.81;
const deg = Math.PI/180;
const lambdaLabels = new Map([[3/128,'3/128'],[1/8,'1/8'],[1/2,'1/2'],[7/8,'7/8']]);
function format(value, places) {
  return (Math.abs(value) < 0.5 * 10**(-places) ? 0 : value).toFixed(places);
}

// For an isomorphism from the comparison 2f to f, its nonzero scalar u
// satisfies u^5=2u. Iterating this relation gives u^(5^d)=2^d u.
export function scalarTwistOverExtension(degree) {
  if (!Number.isSafeInteger(degree) || degree < 1) throw new RangeError('Choose a positive extension degree.');
  const multiplier = [1,2,4,3][degree % 4];
  return {multiplier, isomorphic: multiplier === 1};
}

function createExtensionReading(container) {
  const details = document.createElement('details');
  details.className='control-note';
  details.innerHTML=`<summary>Can the same leg shifts describe different objects?</summary>
    <p>Multiplying the comparison by 2 leaves all three shifts unchanged. An isomorphism from 2f to f must rescale the trivial bundle by a constant u ≠ 0. The required equation is u⁵ = 2u because Frobenius acts on coefficients and fixes the curve coordinate t.</p>
    <label>Coefficient field <select aria-label="Coefficient field">
      <option value="1">𝔽₅ · degree 1</option><option value="2">𝔽₂₅ · degree 2</option>
      <option value="3">𝔽₁₂₅ · degree 3</option><option value="4">𝔽₆₂₅ · degree 4</option>
      <option value="8">390,625 elements · degree 8</option></select></label>
    <p aria-live="polite"></p>
    <p>Every root of u⁴ = 2 in an algebraic closure runs through u → 2u → 4u → 3u → u under Frobenius. An extension of degree d contains the root exactly when d is a multiple of four.</p>`;
  const select=details.querySelector('select');
  const reading=details.querySelector('[aria-live]');
  function update() {
    const degree=Number(select.value);
    const {multiplier,isomorphic}=scalarTwistOverExtension(degree);
    const steps=degree===1?'one Frobenius step':degree+' Frobenius steps';
    reading.textContent=isomorphic
      ? 'After '+steps+' the root returns to u. The two shtukas become isomorphic over this field.'
      : 'After '+steps+' the root lands at '+multiplier+'u. It lies outside this field, so the two shtukas are distinct here.';
  }
  select.addEventListener('change',update);
  update();
  container.append(details);
  return details;
}

export function createBaseView({repaint, sceneChanged}) {
  let scene = 'analogy';
  let chart = 'sphere';
  let lambda = 1/2;
  let phase = 0;
  let shellPart = 'whole';
  let shellContact = 0;
  let playback = null;
  let lastStep = null;
  const extension = createExtensionReading($('base-controls'));

  const shellReadings = {
    whole: 'The dashed gold line stands for a proposed comparison through the weave. The blue shell is a map of places to inspect. Each copper thread points to one marked place.',
    weave: 'The strands picture local data assembled into one object. In a classical shtuka, a rule compares the object with a transformed copy of itself. The dashed gold line stands for the analogous rule sought here.',
    shell: 'The grid gives each place an address. A base can also tell you how a family varies as its address changes. We can calculate this on the Legendre parameter line. How to do it on the proposed arithmetic base is an open question.',
    contact: 'Follow the bright copper thread to its ringed patch. The patch marks a place where the comparison may change the local data. Select another patch to trace its connection.'
  };
  const shellButtons = Array.from(document.querySelectorAll('[data-shell-part]'));
  function updateShellKey() {
    for (const button of shellButtons) {
      button.setAttribute('aria-pressed',String(button.dataset.shellPart===shellPart));
    }
    const reading=$('shell-reading');
    if (reading.textContent!==shellReadings[shellPart]) reading.textContent=shellReadings[shellPart];
  }
  for (const button of shellButtons) {
    button.addEventListener('click',()=>{
      shellPart=button.dataset.shellPart;
      shellContact=0;
      sceneChanged();
    });
  }

  function stop() {
    if (playback !== null) cancelAnimationFrame(playback);
    playback = null;
    lastStep = null;
    $('swing-play').textContent = 'Play swing';
    $('swing-play').setAttribute('aria-pressed','false');
  }

  function updateReadings() {
    if(scene==='analogy')updateShellKey();
    const rows = [];
    const isPendulum = scene === 'pendulum';
    const hasParameter = scene === 'family' || isPendulum;
    const input = $('base-lambda');
    if (hasParameter && input.dataset.scene !== scene) {
      input.dataset.scene = scene;
      $('base-lambda-label').textContent = isPendulum ? 'Release angle' : 'Legendre parameter λ';
      for (const option of input.options) {
        const value = Number(option.value), fraction = lambdaLabels.get(value);
        option.textContent = isPendulum ? format(2*Math.asin(Math.sqrt(value))/deg,1)+'° · λ = '+fraction : fraction;
      }
    }
    const showLegs = scene === 'legs';
    $('base-controls').hidden = !hasParameter && !showLegs;
    $('base-parameters').hidden = !hasParameter;
    extension.hidden = !showLegs;
    $('base-chart-picker').hidden = scene !== 'family';
    $('base-swing').hidden = !isPendulum;
    if (scene === 'family') {
      rows.push(['Selected point','λ = '+lambdaLabels.get(lambda)],['Fiber period ratio','τ ≈ '+periodRatio(lambda).toFixed(4)+'i']);
    } else if (isPendulum) {
      const sample = pendulumSample(lambda,phase);
      const period = sample.periodRatio * 2*Math.PI/Math.sqrt(gravity);
      rows.push(['Full swing period',format(period,3)+' s'],['One circuit of the oval',format(period/2,3)+' s'],
        ['Bob angle now',format(sample.angle/deg,1)+'°'],['Curve point (z, y)','('+format(sample.z,3)+', '+format(sample.y,3)+')']);
      $('swing-phase').value = Math.round(phase);
    }
    const list = $('base-values');
    if (list.children.length !== rows.length) {
      list.replaceChildren(...rows.map(()=>{
        const row = document.createElement('div');
        row.append(document.createElement('dt'),document.createElement('dd'));
        return row;
      }));
    }
    for (const [i,[label,value]] of rows.entries()) {
      const row = list.children[i];
      if (row.firstChild.textContent !== label) row.firstChild.textContent = label;
      if (row.lastChild.textContent !== value) row.lastChild.textContent = value;
    }
  }

  function animate(now) {
    if (lastStep === null) lastStep = now;
    const elapsed = (now-lastStep)/1000;
    if (elapsed >= 1/24) {
      // Advance the orbit angle at its physical, amplitude-dependent speed.
      // Bound integration steps separately from the screen refresh rate.
      const speed = angle => Math.sqrt(gravity*(1-lambda*Math.cos(angle)**2));
      let angle = phase*deg;
      const steps = Math.max(1,Math.ceil(elapsed*90));
      const dt = elapsed/steps;
      for (let i=0;i<steps;i++) angle += dt*speed(angle+dt*speed(angle)/2);
      phase = (angle/deg)%360;
      lastStep = now;
      updateReadings();
      repaint();
    }
    playback = requestAnimationFrame(animate);
  }

  const inputs = Array.from(document.querySelectorAll('input[name="base-scene"]'));
  function selectScene(name) {
    if (!Object.hasOwn(scenes,name) || scene === name) return;
    stop();
    scene = name;
    if(scene==='analogy'){shellPart='whole';shellContact=0;}
    for (const input of inputs) input.checked = input.value === scene;
    sceneChanged();
  }
  function hash() {
    if (scene === 'analogy') return '#base';
    const hasParameter = scene === 'family' || scene === 'pendulum';
    return '#base/'+scene+(hasParameter && lambda!==0.5 ? '?lambda='+lambdaLabels.get(lambda) : '');
  }
  function selectLambda(label) {
    if (scene !== 'family' && scene !== 'pendulum') return;
    const parameter = [...lambdaLabels].find(([, fraction]) => fraction === label);
    const value = parameter?.[0] ?? 0.5;
    if (lambda === value) return;
    $('base-lambda').value = String(value);
    lambda = value;
    sceneChanged();
  }
  for (const input of inputs) {
    input.addEventListener('change',()=>{
      if (!input.checked) return;
      selectScene(input.value);
      history.replaceState(null,'',hash());
    });
  }
  $('base-chart').onchange = event => {
    chart = event.target.value;
    sceneChanged();
  };
  $('base-lambda').onchange = event => {
    lambda = Number(event.target.value);
    updateReadings();
    repaint();
    if(location.hash.startsWith('#base/'))history.replaceState(null,'',hash());
  };
  $('swing-phase').oninput = event => {
    stop();
    phase = Number(event.target.value);
    updateReadings();
    repaint();
  };
  $('swing-play').onclick = () => {
    if (playback !== null) {stop(); return;}
    $('swing-play').textContent = 'Pause swing';
    $('swing-play').setAttribute('aria-pressed','true');
    playback = requestAnimationFrame(animate);
  };
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  return {
    stop, updateReadings, selectScene, selectLambda, hash,
    inspectShellSite(index) {
      if(scene!=='analogy' || (shellPart==='contact' && shellContact===index))return;
      shellPart='contact';
      shellContact=index;
      updateShellKey();
      repaint();
    },
    model() {
      if (scene !== 'family' || chart !== 'plane') return scenes[scene];
      return {...scenes.family,
        text:'The flat grid shows a window of the complex λ-plane. The gold point lies on its real axis. Switching charts changes how the same base point is drawn; the complex torus above it stays the same.',
        foot:'In this affine chart the omitted point at infinity lies beyond the entire plane. The outward arrow is a reminder. Rings at 0 and 1 mark the other excluded parameters. The selector follows only the real interval between them.',
        names:['Puncture at 0','Puncture at 1','Direction to infinity','Selected torus fiber'],
        details:[scenes.family.details[0],scenes.family.details[1],'This arrow stands for the point at infinity omitted from the plane. Its drawn tip is the edge of the displayed window.',scenes.family.details[3]]};
    },
    geometry: () => scene === 'pendulum' ? buildPendulumGeometry({lambda,phase}) : buildBaseGeometry({scene,lambda,chart,shellPart,contact:shellContact})
  };
}
