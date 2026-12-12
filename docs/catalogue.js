// The inspector, catalogue and arrow controls all use the same ordered options.
const captions = {
  transfer: 'Compare the depths at 163 and 181, then move the ghosts.',
  absolute: 'Explore three questions in a visual analogy.',
  principles: 'Follow one prime through abc, Vojta and GRH.',
  base: 'Compare a shell, a family of curves and a pendulum.',
  comparison: 'Transport cycles on an elliptic curve.',
  classical: 'Inspect zeros and poles over a finite field.',
  arithmetic: 'Compute contact depths for a coprime triple.',
  correspondence: 'Trace three points through an isogeny.',
  unified: 'See how one fraction connects the models.'
};

export function createCatalogue(select, choose) {
  const dialog = document.getElementById('catalogue');
  const grid = document.getElementById('catalogue-grid');
  const trigger = document.getElementById('tour-skip');
  const previous = document.getElementById('model-previous');
  const next = document.getElementById('model-next');
  const total = select.length;
  const number = n => String(n).padStart(2, '0');

  function update() {
    const index = select.selectedIndex;
    document.getElementById('model-index').textContent = number(index+1)+' / '+number(total);
    previous.title = 'Previous model · '+select.options[(index+total-1)%total].text;
    next.title = 'Next model · '+select.options[(index+1)%total].text;
    for (const card of grid.children) {
      if (card.value === select.value) card.setAttribute('aria-current', 'true');
      else card.removeAttribute('aria-current');
    }
  }

  function populate() {
    for (const option of select.options) {
      const card = document.createElement('button');
      card.type = 'button';
      card.value = option.value;
      const image = document.createElement('img');
      image.src = './media/model-'+option.value+'.webp?v=jets-1';
      image.alt = '';
      image.width = 400;
      image.height = 264;
      const name = document.createElement('strong');
      name.textContent = option.text;
      const caption = document.createElement('span');
      caption.textContent = captions[option.value];
      card.append(image, name, caption);
      card.addEventListener('click', () => {
        dialog.close();
        if (option.value !== select.value) choose(option.value);
      });
      grid.append(card);
    }
  }

  trigger.addEventListener('click', () => {
    if (!grid.children.length) populate();
    update();
    trigger.focus({preventScroll:true});
    dialog.showModal();
    dialog.scrollTop = 0;
  });
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  });
  window.addEventListener('hashchange', () => dialog.close());
  previous.addEventListener('click', () => choose(select.options[(select.selectedIndex+total-1)%total].value));
  next.addEventListener('click', () => choose(select.options[(select.selectedIndex+1)%total].value));
  return update;
}
