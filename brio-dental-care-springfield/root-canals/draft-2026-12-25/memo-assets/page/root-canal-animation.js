const demo = document.querySelector('.root-canal-demo');
const player = demo.querySelector('.root-canal-demo__stage');
const canvas = player.querySelector('canvas');
const ctx = canvas.getContext('2d');
const stepGroup = demo.querySelector('.root-canal-demo__steps');
const buttons = [...stepGroup.querySelectorAll('button')];
const description = demo.querySelector('.root-canal-demo__description');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

const timing = [
  { duration: 2250, lead: 450, motion: 720 },
  { duration: 2650, lead: 160, motion: 1330 },
  { duration: 2400, lead: 160, motion: 1050 },
  { duration: 2600, lead: 160, motion: 900 },
];
const steps = [...demo.querySelectorAll('.root-canal-demo__fallback li')].map((item, index) => {
  const title = item.querySelector('strong').textContent;
  const detail = item.textContent.slice(title.length).trim();
  return { title, detail, ...timing[index] };
});

if (ctx) {
  const width = 440;
  const height = 264;
  const ratio = Math.max(2, Math.min(devicePixelRatio || 1, 3));
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  const tooth = new Path2D('M215 82 C188 81 175 62 153 69 C129 77 126 104 139 128 C150 150 158 156 162 176 C165 195 163 226 175 238 C181 244 185 237 190 226 C200 206 203 176 218 176 C234 176 235 207 246 227 C251 238 255 244 261 238 C273 226 270 196 274 176 C277 158 287 150 298 127 C311 104 307 80 282 70 C257 60 241 82 215 82 Z');
  const dentin = new Path2D('M217 95 C190 95 176 78 157 83 C143 88 141 106 151 126 C162 147 168 157 172 175 C176 196 170 218 178 231 C186 217 189 194 195 177 C201 160 208 155 218 155 C229 155 236 161 242 176 C248 192 250 216 258 231 C266 218 262 193 265 175 C268 157 277 145 287 127 C298 106 294 89 278 83 C259 77 243 95 217 95 Z');
  const chamber = new Path2D('M190 115 C201 119 206 121 219 121 C232 121 238 119 248 115 C251 126 245 137 238 143 C230 149 208 149 200 143 C192 137 187 126 190 115 Z');
  const canals = new Path2D('M208 138 C189 156 188 168 182 191 C178 206 177 217 178 227 M230 138 C248 156 249 169 256 192 C260 206 260 218 258 227');
  const access = new Path2D('M210 79 L208 122 Q218 127 229 122 L226 79 Z');
  const crown = new Path2D('M137 131 C124 111 120 86 136 72 C155 54 173 61 192 70 Q218 87 243 70 C264 58 284 57 301 73 C316 89 312 112 299 131 Q285 119 266 123 Q219 136 174 123 Q152 118 137 131 Z');

  const gum = new Path2D('M0 166 Q66 158 126 143 Q152 137 174 152 Q218 176 265 152 Q289 139 313 144 Q373 160 440 166 V264 H0 Z');
  const leftCanal = new Path2D('M208 138 C189 156 188 168 182 191 C178 206 177 217 178 227');
  const rightCanal = new Path2D('M230 138 C248 156 249 169 256 192 C260 206 260 218 258 227');
  const closedAccess = new Path2D('M211 91 L226 91 L229 121 Q220 124 208 121 Z');
  const sealCap = new Path2D('M207 84 Q218 87 229 84 L228 96 Q218 99 208 96 Z');
  const shine = new Path2D('M149 83 Q162 73 175 77 Q189 81 199 85');
  const background = gradient(0, 0, 0, height, '#f4f9f4', '#e5efe8');
  const gumColor = gradient(0, 142, 0, height, '#e8cbc4', '#f3e5df');
  const enamel = gradient(128, 88, 307, 195, '#fffef8', '#eaded0');
  const inner = gradient(143, 90, 290, 180, '#f8e5bc', '#e8c99c');
  const crownColor = gradient(140, 60, 281, 127, '#fffef9', '#e8dfcd');

  function gradient(x0, y0, x1, y1, start, end) {
    const color = ctx.createLinearGradient(x0, y0, x1, y1);
    color.addColorStop(0, start);
    color.addColorStop(1, end);
    return color;
  }

  const clamp = value => Math.max(0, Math.min(1, value));
  const ease = value => {
    const t = clamp(value);
    return t * t * (3 - 2 * t);
  };

  function stroke(shape, color, lineWidth) {
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke(shape);
  }

  function fill(shape, color, border, lineWidth = 1) {
    ctx.fillStyle = color;
    ctx.fill(shape);
    if (border) stroke(shape, border, lineWidth);
  }

  function layer(opacity, paint) {
    if (opacity <= 0) return;
    ctx.save();
    ctx.globalAlpha = opacity;
    paint();
    ctx.restore();
  }

  function trace(shape, progress, color) {
    ctx.save();
    ctx.setLineDash([112, 112]);
    ctx.lineDashOffset = 112 * (1 - progress);
    stroke(shape, color, 6);
    ctx.restore();
  }

  function draw(index, progress) {
    const opened = index === 0 ? ease(progress) : 1;
    const cleaning = index === 1 ? progress : Number(index > 1);
    const leftClean = ease((cleaning - .13) / .45);
    const rightClean = ease((cleaning - .45) / .48);
    const sealed = index === 2 ? progress : Number(index > 2);
    const cap = index === 3 ? ease(progress) : 0;
    const plug = ease((sealed - .7) / .3);

    ctx.fillStyle = background;
    ctx.fillRect(0, 0, width, height);
    fill(gum, gumColor);
    fill(tooth, enamel, '#93846e', 1.6);
    fill(dentin, inner, '#ba9e70');

    layer(opened, () => fill(access, '#f5e3c4', '#806b59'));
    stroke(canals, '#95796f', 9);
    stroke(canals, '#ae6764', 6);
    fill(chamber, '#c5867f', '#95796f');
    layer(ease(cleaning / .28), () => fill(chamber, '#f3f7ef', '#95796f'));
    trace(leftCanal, leftClean, '#f3f7ef');
    trace(rightCanal, rightClean, '#f3f7ef');

    if (index === 1 && progress > 0 && progress < 1) {
      const left = progress < .5;
      const reach = Math.sin(progress * Math.PI * 2) ** 2;
      const tip = left ? 218 - 36 * reach : 218 + 38 * reach;
      const end = 114 + 82 * reach;
      layer(ease(reach * 3), () => {
        const tool = new Path2D();
        tool.moveTo(218, 60 + reach * 17);
        tool.lineTo(218, 117);
        tool.quadraticCurveTo(218, 137, tip, end);
        stroke(tool, '#286458', 2.5);
      });
    }

    const filling = ease(sealed / .8);
    trace(leftCanal, filling, '#a85823');
    trace(rightCanal, filling, '#a85823');
    layer(ease(sealed / .42), () => fill(chamber, '#ba7658', '#895a47'));
    layer(plug, () => {
      fill(closedAccess, '#ead8b9', '#9d8a72');
      fill(sealCap, '#fff9e9', '#78664f', 1.6);
    });
    layer(ease(cap * 2), () => {
      ctx.translate(0, -30 * (1 - cap));
      fill(crown, crownColor, '#638579', 1.8);
      stroke(shine, '#fffef9', 3);
    });
  }

  draw(0, 1);
  const openingFrame = document.createElement('canvas');
  openingFrame.width = canvas.width;
  openingFrame.height = canvas.height;
  openingFrame.getContext('2d').drawImage(canvas, 0, 0);

  let current = -1;
  let playing = false;
  let autoplayUsed = false;
  const canObserve = 'IntersectionObserver' in window;
  let visible = !canObserve;
  let frame = 0;
  let previous = null;
  let elapsed = 0;
  const sequenceLength = steps.reduce((total, step) => total + step.duration, 0);
  const resetDuration = 420;

  function select(index) {
    if (current === index) return;
    current = index;
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    const title = document.createElement('strong');
    title.textContent = steps[index].title;
    description.replaceChildren(title, ' ' + steps[index].detail);
  }

  function paintSequence() {
    if (elapsed >= sequenceLength) {
      const t = clamp((elapsed - sequenceLength) / resetDuration);
      if (t >= .5) select(0);
      draw(steps.length - 1, 1);
      layer(ease(t), () => ctx.drawImage(openingFrame, 0, 0, width, height));
      return;
    }

    let time = elapsed;
    const index = steps.findIndex(step => {
      if (time < step.duration) return true;
      time -= step.duration;
      return false;
    });
    select(index);
    draw(index, clamp((time - steps[index].lead) / steps[index].motion));
  }

  function setPlaying(value) {
    playing = value;
    player.toggleAttribute('data-playing', value);
    const label = value ? 'Pause the root canal illustration'
      : reduceMotion.matches ? 'Show the next root canal step' : 'Play the root canal illustration from the first step';
    player.setAttribute('aria-label', label);
  }

  function stopFrames() {
    cancelAnimationFrame(frame);
    frame = 0;
    previous = null;
  }

  function tick(now) {
    frame = 0;
    if (previous !== null) elapsed += now - previous;
    previous = now;
    paintSequence();
    if (elapsed >= sequenceLength + resetDuration) {
      setPlaying(false);
      stopFrames();
      return;
    }
    frame = requestAnimationFrame(tick);
  }

  function runIfVisible() {
    if (!visible || document.hidden) {
      stopFrames();
      return;
    }
    if (!autoplayUsed && !reduceMotion.matches) start();
    if (playing && !frame) frame = requestAnimationFrame(tick);
  }

  function start() {
    autoplayUsed = true;
    description.setAttribute('aria-live', 'off');
    elapsed = 0;
    setPlaying(true);
    paintSequence();
    runIfVisible();
  }

  function showStill(index) {
    autoplayUsed = true;
    stopFrames();
    setPlaying(false);
    description.setAttribute('aria-live', 'polite');
    select(index);
    draw(index, 1);
  }

  player.disabled = false;
  demo.dataset.ready = '';
  stepGroup.hidden = false;
  description.hidden = false;
  select(0);
  setPlaying(false);

  if (canObserve) {
    // A scaled desktop preview may show the next section at the bottom on load.
    // Wait until the illustration reaches the reading area. Re-arm on exit or when returning to the page top.
    function checkPosition() {
      const rect = player.getBoundingClientRect();
      if (!rect.height || rect.bottom <= 0 || rect.top >= innerHeight ||
          (scrollY === 0 && rect.top > innerHeight * .8)) {
        visible = false;
        autoplayUsed = false;
        stopFrames();
        if (playing) setPlaying(false);
      } else if (rect.top + rect.height * .4 <= innerHeight * .8 && rect.bottom >= rect.height * .4) {
        visible = true;
      }
      runIfVisible();
    }
    const observer = new IntersectionObserver(checkPosition, { threshold: [0, .4, 1] });
    observer.observe(player);
    window.addEventListener('scroll', checkPosition, { passive: true });
    window.addEventListener('resize', checkPosition);
    checkPosition();
  } else {
    runIfVisible();
  }
  document.addEventListener('visibilitychange', runIfVisible);
  player.addEventListener('click', () => {
    if (reduceMotion.matches) {
      showStill((current + 1) % steps.length);
    } else if (playing) {
      stopFrames();
      setPlaying(false);
    } else {
      start();
    }
  });
  buttons.forEach((button, i) => button.addEventListener('click', () => showStill(i)));
  reduceMotion.addEventListener('change', () => {
    if (reduceMotion.matches) showStill(current);
    else setPlaying(false);
  });
}
