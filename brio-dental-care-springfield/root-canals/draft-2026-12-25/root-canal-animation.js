const demo = document.querySelector('.root-canal-demo');
const canvas = demo.querySelector('canvas');
const ctx = canvas.getContext('2d');
const player = demo.querySelector('.root-canal-demo__stage');
const stepGroup = demo.querySelector('.root-canal-demo__steps');
const steps = [...stepGroup.querySelectorAll('button')];
const description = demo.querySelector('.root-canal-demo__description');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

const descriptions = [
  'After numbing the tooth, the dentist makes a small opening to reach the pulp inside.',
  'The dentist removes the inflamed or infected pulp, then cleans the narrow canals inside the roots.',
  'The dentist fills and seals the cleaned canals and closes the opening at the top of the tooth.',
  'A filling or crown protects the tooth afterward. This illustration shows a crown as one example.',
];

if (ctx) {
  const width = 440;
  const height = 264;
  const pixelRatio = Math.min(devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * pixelRatio);
  canvas.height = Math.round(height * pixelRatio);
  ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

  const tooth = new Path2D('M215 82 C188 81 175 62 153 69 C129 77 126 104 139 128 C150 150 158 156 162 176 C165 195 163 226 175 238 C181 244 185 237 190 226 C200 206 203 176 218 176 C234 176 235 207 246 227 C251 238 255 244 261 238 C273 226 270 196 274 176 C277 158 287 150 298 127 C311 104 307 80 282 70 C257 60 241 82 215 82 Z');
  const dentin = new Path2D('M217 95 C190 95 176 78 157 83 C143 88 141 106 151 126 C162 147 168 157 172 175 C176 196 170 218 178 231 C186 217 189 194 195 177 C201 160 208 155 218 155 C229 155 236 161 242 176 C248 192 250 216 258 231 C266 218 262 193 265 175 C268 157 277 145 287 127 C298 106 294 89 278 83 C259 77 243 95 217 95 Z');
  const chamber = new Path2D('M190 115 C201 119 206 121 219 121 C232 121 238 119 248 115 C251 126 245 137 238 143 C230 149 208 149 200 143 C192 137 187 126 190 115 Z');
  const canals = new Path2D('M208 138 C189 156 188 168 182 191 C178 206 177 217 178 227 M230 138 C248 156 249 169 256 192 C260 206 260 218 258 227');
  const access = new Path2D('M210 79 L208 122 Q218 127 229 122 L226 79 Z');
  const crown = new Path2D('M137 131 C124 111 120 86 136 72 C155 54 173 61 192 70 Q218 87 243 70 C264 58 284 57 301 73 C316 89 312 112 299 131 Q285 119 266 123 Q219 136 174 123 Q152 118 137 131 Z');

  function fill(shape, color, line, lineWidth = 1) {
    ctx.fillStyle = color;
    ctx.fill(shape);
    if (line) {
      ctx.strokeStyle = line;
      ctx.lineWidth = lineWidth;
      ctx.stroke(shape);
    }
  }

  function stroke(shape, color, lineWidth) {
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke(shape);
  }

  function draw(step, t) {
    ctx.clearRect(0, 0, width, height);
    const field = ctx.createRadialGradient(218,130,22,218,130,270);
    field.addColorStop(0, '#f8fcf8');
    field.addColorStop(1, '#e3efe7');
    ctx.fillStyle = field;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = '#dce7de';
    ctx.beginPath();
    ctx.ellipse(218, 247, 107, 7, 0, 0, 2 * Math.PI);
    ctx.fill();
    const gum = new Path2D('M0 166 Q66 158 126 143 Q152 137 174 152 Q218 176 265 152 Q289 139 313 144 Q373 160 440 166 V264 H0 Z');
    const gumColor = ctx.createLinearGradient(0, 142, 0, 264);
    gumColor.addColorStop(0, '#e7c8c3');
    gumColor.addColorStop(1, '#f1e3df');
    fill(gum, gumColor);

    const enamel = ctx.createLinearGradient(128, 88, 307, 195);
    enamel.addColorStop(0, '#fffef8');
    enamel.addColorStop(1, '#eaded0');
    fill(tooth, enamel, '#998c75', 1.7);
    const inner = ctx.createLinearGradient(143, 90, 290, 180);
    inner.addColorStop(0, '#f8e5bc');
    inner.addColorStop(1, '#e8c99c');
    fill(dentin, inner, '#c5a979', 1);

    if (step < 3) {
      fill(access, '#f8f3e7', '#ab967b', 1);
      if (step === 0 && t < 1) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - t * 2);
        fill(access, '#f8e5bc');
        ctx.restore();
      }
    }
    stroke(canals, '#927c6d', 9);
    const cleanProgress = step === 1 ? Math.min(1, t * 1.55) : 0;
    stroke(canals, step === 0 ? '#b66f6c' : '#e9f2ed', 5.5);
    fill(chamber, step === 0 ? '#c88681' : '#e9f2ed', '#957d6f', 1);
    if (step === 1 && cleanProgress < 1) {
      ctx.save();
      ctx.globalAlpha = 1 - cleanProgress;
      stroke(canals, '#b66f6c', 5);
      fill(chamber, '#c88681');
      ctx.restore();
    }

    if (step === 1 && t > 0 && t < 1) {
      const tipY = 112 + 62 * Math.sin(t * Math.PI);
      const tool = new Path2D('M219 52 L219 117 Q219 130 207 143 L199 ' + Math.max(144, tipY));
      stroke(tool, '#3f6e67', 2.6);
      const handle = new Path2D('M219 31 L219 62');
      stroke(handle, '#4b8a79', 10);
    }
    if (step >= 2) {
      const amount = step === 2 ? Math.min(1, t * 1.6) : 1;
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 229 - amount * 112, width, height);
      ctx.clip();
      stroke(canals, '#b96547', 5.4);
      fill(chamber, '#c78864', '#98684d', 1);
      ctx.restore();
      if (amount > .75) fill(new Path2D('M211 80 L226 80 L229 121 Q220 124 208 121 Z'), '#faf5e9', '#9d8a72', 1);
    }
    if (step === 3) {
      ctx.save();
      ctx.translate(0, -31 * (1 - t));
      const cap = ctx.createLinearGradient(140, 60, 281, 127);
      cap.addColorStop(0, '#fffef9');
      cap.addColorStop(1, '#e8dfcd');
      fill(crown, cap, '#7e9387', 1.8);
      stroke(new Path2D('M149 83 Q162 73 175 77 Q189 81 199 85'), '#fffef9', 3);
      ctx.restore();
    }
  }

  let active = 0;
  let playing = false;
  let frameId = 0;
  let timer = 0;
  function cancel() {
    cancelAnimationFrame(frameId);
    clearTimeout(timer);
  }
  function setPlaying(value) {
    playing = value;
    player.toggleAttribute('data-playing', playing);
    player.setAttribute('aria-label', playing ? 'Pause root canal animation' : 'Play root canal animation');
  }
  function show(index, animate) {
    cancel();
    active = index;
    steps.forEach((button, i) => button.setAttribute('aria-pressed', String(i === active)));
    description.textContent = descriptions[active];
    const withMotion = animate && !reduceMotion.matches;
    if (withMotion) {
      const started = performance.now();
      const update = now => {
        const progress = Math.min(1, (now - started) / 1200);
        draw(active, progress);
        if (progress < 1) frameId = requestAnimationFrame(update);
      };
      frameId = requestAnimationFrame(update);
    } else {
      draw(active, 1);
    }
    if (playing) timer = setTimeout(() => {
      if (active < steps.length - 1) show(active + 1, true);
      else {
        setPlaying(false);
        show(0, false);
      }
    }, 3000);
  }
  let inView = false;
  let autoplayConsumed = false;
  const observer = 'IntersectionObserver' in window
    ? new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting && entry.intersectionRatio >= .4;
        autoplay();
      }, { threshold: .4 })
    : null;

  function stopWatching() {
    autoplayConsumed = true;
    observer?.disconnect();
    document.removeEventListener('visibilitychange', autoplay);
  }

  function startSequence(announce) {
    stopWatching();
    description.setAttribute('aria-live', announce ? 'polite' : 'off');
    setPlaying(true);
    show(0, true);
  }

  function autoplay() {
    if (!autoplayConsumed && inView && !document.hidden && !reduceMotion.matches) startSequence(false);
  }

  player.disabled = false;
  stepGroup.hidden = false;
  show(0, false);
  if (!reduceMotion.matches) {
    observer?.observe(player);
    document.addEventListener('visibilitychange', autoplay);
  }

  player.addEventListener('click', () => {
    if (playing) {
      setPlaying(false);
      show(active, false);
    } else {
      startSequence(true);
    }
  });
  for (const [index, button] of steps.entries()) button.addEventListener('click', () => {
    stopWatching();
    setPlaying(false);
    description.setAttribute('aria-live', 'polite');
    show(index, true);
  });
  reduceMotion.addEventListener('change', () => {
    if (reduceMotion.matches) {
      stopWatching();
      setPlaying(false);
      show(active, false);
    }
  });
}
