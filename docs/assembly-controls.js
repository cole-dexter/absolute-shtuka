// The native range handles pointer, touch and keyboard input. Both controls
// operate on the same progress clock that the renderer uses for automatic play.
export function createAssemblyControls({onSeek, onPause, onPlay, onCommit, isPending = () => false}) {
  const position = document.getElementById('assembly-position');
  const readout = document.getElementById('assembly-percent');
  const play = document.getElementById('assembly-play');
  let progress = 0;
  let goal = 1;
  let playing = false;
  let pointer = null;

  function showPosition(value) {
    progress = Math.max(0, Math.min(1, value));
    const percent = Math.round(progress * 1000) / 10;
    const text = percent + '%';
    if (readout.value !== text) readout.value = text;
    if (Number(position.value) !== percent) position.value = String(percent);
    const description = percent === 0 ? '0%, exploded view'
      : percent === 100 ? '100%, bare form' : text + ' assembled';
    if (position.getAttribute('aria-valuetext') !== description) {
      position.setAttribute('aria-valuetext', description);
    }
  }

  function nextGoal() {
    if (progress === 1) return 0;
    if (progress === 0) return 1;
    return goal;
  }

  function showPlayback() {
    const label = playing ? 'Pause assembly'
      : nextGoal() ? 'Play toward bare form' : 'Play toward exploded view';
    if (play.getAttribute('aria-label') === label) return;
    play.setAttribute('aria-label', label);
    play.title = label;
    play.textContent = playing ? 'Pause' : 'Play';
    play.dataset.playing = String(playing);
  }

  function pause() {
    if (!playing) return;
    playing = false;
    showPlayback();
    onPause();
    onCommit?.();
  }

  function seek() {
    const value = Number(position.value) / 100;
    if (!Number.isFinite(value) || (!playing && value === progress)) return;
    const wasPlaying = playing;
    playing = false;
    if (!wasPlaying && value !== progress) goal = value > progress ? 1 : 0;
    showPosition(value);
    showPlayback();
    onSeek(progress);
    // A pointer drag may paint hundreds of frames. Commit the link once on
    // release. Keyboard and assistive inputs can arrive without a pointer.
    if (pointer === null) onCommit?.();
  }

  position.addEventListener('pointerdown', event => {
    if (event.button !== 0 || pointer !== null) return;
    pointer = event.pointerId;
    pause();
  });
  function release(event) {
    if (pointer === null || (event.type !== 'blur' && event.pointerId !== pointer)) return;
    pointer = null;
    onCommit?.();
  }
  const owner = position.ownerDocument;
  owner.addEventListener('pointerup', release, true);
  owner.addEventListener('pointercancel', release, true);
  position.addEventListener('lostpointercapture', release);
  position.addEventListener('blur', release);
  position.addEventListener('keydown', event => {
    // Home or End at the current limit can pause playback without an input event.
    if (['Home', 'End', 'PageUp', 'PageDown', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) pause();
  });
  position.addEventListener('input', seek);
  position.addEventListener('change', seek);
  play.addEventListener('click', () => {
    if (playing) { pause(); return; }
    goal = nextGoal();
    playing = true;
    showPlayback();
    onPlay(goal);
  });

  showPosition(0);
  showPlayback();
  return {
    // A link made during playback follows the destination. A paused view
    // uses the same tenth of a percent the visitor sees on the slider.
    get percent() { return playing ? 100 * goal : Number(position.value); },
    update({assemblyProgress: value, assemblyPlaying, assemblyGoal}) {
      // A frame painted before a requested mesh arrived must not pull the
      // thumb back to its old position while the visitor is dragging.
      if (!Number.isFinite(value) || isPending() || pointer !== null) return;
      const finished = playing && !assemblyPlaying;
      if (assemblyGoal === 0 || assemblyGoal === 1) goal = assemblyGoal;
      playing = Boolean(assemblyPlaying);
      showPosition(value);
      showPlayback();
      if (finished) onCommit?.();
    }
  };
}

// Trace is independent of playback and station selection. Screen coordinates
// come from the visible mesh, using the same camera as the rendered frame.
export function createAssemblyTrace(select, reading, pin, canvas) {
  const title = pin.firstElementChild;
  const overview = reading.textContent;
  let lastView = null;

  function draw() {
    const point = lastView?.portraitPoints?.[select.value];
    const visible = Boolean(point?.[2]);
    if (pin.hidden === visible) pin.hidden = !visible;
    if (!visible) return;
    const [x,y] = point;
    pin.style.transform = 'translate('+(canvas.offsetLeft+x)+'px,'+(canvas.offsetTop+y)+'px)';
    pin.classList.toggle('trace-left', x > lastView.width-88);
  }

  function selectPart() {
    const id = select.value;
    title.textContent = id ? select.selectedOptions[0].textContent : '';
    reading.textContent = !id ? overview : id === 'weave'
      ? 'Follow this point on the fabric into the ribbed body.'
      : 'Follow ring '+id+' into opening '+id+'. The marker stays at its center.';
    draw();
  }
  select.addEventListener('change', selectPart);
  selectPart();
  return {
    update(view) { lastView=view; draw(); },
    clear() {
      if (!select.value && !lastView) return;
      lastView=null;
      select.value='';
      selectPart();
    }
  };
}
