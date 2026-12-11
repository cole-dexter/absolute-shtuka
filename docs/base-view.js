// Three ways to read the geometry, and a physical system with a known map to it.
import {buildBaseGeometry} from './base-geometry.js?v=shell-2';
import {buildPendulumGeometry, pendulumSample} from './pendulum.js';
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
    text: 'Choose a parameter λ on the sphere. The associated elliptic curve is drawn as a torus. The gold guide shows the parameter assigned to every point of that torus.',
    formula: 'π⁻¹(λ) = Eλ',
    foot: 'The Riemann sphere is the complex plane together with infinity. The family uses the sphere with 0, 1, and ∞ removed. The gap between the torus and its parameter is drawing space. Change λ to see the fiber’s shape respond.',
    labels: ['0','1','∞','Eλ'],
    names: ['Puncture at 0','Puncture at 1','Puncture at infinity','Selected torus fiber'],
    details: [
      'At λ = 0, two roots of the defining cubic coincide. This parameter is outside the smooth family.',
      'At λ = 1, two roots coincide again. Loops around this missing parameter can change a marked cycle.',
      'Infinity is a point of the compact parameter sphere. It is the third puncture of this family.',
      'Every point of this elliptic curve has the same image λ under π. The parameter selects the entire fiber.'
    ]
  },
  legs: {
    status: 'Classical shtuka · over 𝔽₅',
    text: 'Here the addresses are points on an algebraic curve, and the comparison is multiplication by f(t) = t(t − 1). At its two zeros and its pole this rule stops being invertible. These three marked places are the legs.',
    formula: 'div(f) = [0] + [1] − 2[∞]',
    foot: 'This example takes place on the projective line over the field of five elements. A zero has positive order and a pole has negative order. Select each place to see how its order follows from the same formula.',
    labels: ['0','1','∞'],
    names: ['Simple zero · order +1','Simple zero · order +1','Double pole · order −2'],
    details: [
      'Near 0, the factor t vanishes once and t − 1 is a unit. The local order is +1.',
      'Near 1, the factor t − 1 vanishes once and t is a unit. The local order is +1.',
      'In the coordinate u = 1/t, the comparison is (1 − u)/u². This double pole has order −2.'
    ]
  },
  pendulum: {
    status: 'Physical model · ideal pendulum',
    text: 'Watch a bob and its corresponding point on a real elliptic curve. The release angle selects the curve, and the angle and velocity during the swing determine the moving point.',
    formula: 'y² = z(z − 1)(z − λ)',
    foot: 'For a frictionless 1 m pendulum in uniform gravity g = 9.81 m/s², let z = sin²(θ/2) and y = ½√(L/g) dz/dt. Energy conservation gives the curve shown here. Reflected positions and velocities yield the same point, so a complete swing traces its bounded oval twice.',
    labels: ['θ','P'],
    names: ['Pendulum bob','Point on the elliptic curve'],
    details: [
      'The angle θ is measured from the downward vertical. At each extreme the bob stops for an instant.',
      'This point records (z, y). Its horizontal coordinate comes from the angle, and its vertical coordinate also uses the velocity. Only the bounded real oval is shown.'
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

export function createBaseView({repaint, sceneChanged}) {
  let scene = 'analogy';
  let chart = 'sphere';
  let lambda = 1/2;
  let phase = 0;
  let shellPart = 'whole';
  let shellContact = 0;
  let playback = null;
  let lastStep = null;

  const shellReadings = {
    whole: 'The gold line follows a possible comparison rule through the weave. The blue shell is a map of places to inspect. Each copper thread points to one marked place.',
    weave: 'The strands picture local data assembled into one object. In a classical shtuka, a rule compares the object with a transformed copy of itself. The gold line stands for the analogous rule sought here.',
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
    $('base-controls').hidden = !hasParameter;
    $('base-chart-picker').hidden = scene !== 'family';
    $('base-swing').hidden = !isPendulum;
    if (scene === 'family') {
      rows.push(['Selected point','λ = '+lambdaLabels.get(lambda)],['Fiber period ratio','τ ≈ '+periodRatio(lambda).toFixed(4)+'i']);
    } else if (isPendulum) {
      const sample = pendulumSample(lambda,phase);
      const period = sample.periodRatio * 2*Math.PI/Math.sqrt(gravity);
      rows.push(['Full swing period',format(period,3)+' s'],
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
        text:'The flat grid shows a finite window of the complex plane. The gold point uses the same λ as on the round sphere. Switching charts leaves its torus unchanged.',
        foot:'Flattening the punctured sphere gives a coordinate chart. Infinity has no finite position in this chart. The outward arrow indicates that direction symbolically. The punctures at 0 and 1 remain excluded from the smooth family.',
        names:['Puncture at 0','Puncture at 1','Direction to infinity','Selected torus fiber'],
        details:[scenes.family.details[0],scenes.family.details[1],'This arrow stands for the point at infinity omitted from the plane. Its drawn tip is the edge of the displayed window.',scenes.family.details[3]]};
    },
    geometry: () => scene === 'pendulum' ? buildPendulumGeometry({lambda,phase}) : buildBaseGeometry({scene,lambda,chart,shellPart,contact:shellContact})
  };
}
