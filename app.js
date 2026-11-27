/* ==========================================================================
   SENSA GROWTH — INTERACTIVE ANIMATIONS, AUDIO SYNTH & PORTFOLIO ENGINE
   ========================================================================== */

(function () {
  // 1. Mobile Nav Toggle
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => links.classList.toggle('open'));
  }

  // 2. Ambient Golden Stardust & Snowfall Canvas
  const canvas = document.getElementById('festive-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    window.addEventListener('resize', () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    const count = Math.min(75, Math.floor(w / 18));
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.2 + 0.6,
      vx: (Math.random() - 0.5) * 0.35,
      vy: Math.random() * 0.65 + 0.25,
      gold: Math.random() > 0.62,
      alpha: Math.random() * 0.55 + 0.2,
    }));

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.x += f.vx;
        f.y += f.vy;
        if (f.y > h) { f.y = -4; f.x = Math.random() * w; }
        if (f.x > w) f.x = 0;
        if (f.x < 0) f.x = w;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = f.gold
          ? `rgba(229, 193, 88, ${f.alpha})`
          : `rgba(245, 242, 234, ${f.alpha * 0.75})`;
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

  // 3. Scroll Reveal Choreography
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  // 4. Live Christmas Countdown
  const cdDays = document.getElementById('cd-days');
  if (cdDays) {
    const target = new Date('2026-12-25T00:00:00Z').getTime();
    function tick() {
      const diff = Math.max(0, target - Date.now());
      const d = Math.floor(diff / 86400000);
      const hr = Math.floor((diff % 86400000) / 3600000);
      const mn = Math.floor((diff % 3600000) / 60000);
      const sc = Math.floor((diff % 60000) / 1000);
      document.getElementById('cd-days').textContent = String(d).padStart(2, '0');
      document.getElementById('cd-hours').textContent = String(hr).padStart(2, '0');
      document.getElementById('cd-mins').textContent = String(mn).padStart(2, '0');
      document.getElementById('cd-secs').textContent = String(sc).padStart(2, '0');
    }
    tick();
    setInterval(tick, 1000);
  }

  // 5. Interactive Tab Groups (supports multiple independent tab groups per page)
  document.querySelectorAll('[data-tabs]').forEach((group) => {
    const buttons = group.querySelectorAll('.tab-btn');
    const panels = group.querySelectorAll('.tab-panel');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab');
        buttons.forEach((b) => b.classList.toggle('active', b === btn));
        panels.forEach((p) => p.classList.toggle('active', p.getAttribute('data-panel') === target));
      });
    });
  });

  // 6. Interactive Before/After Storefront Makeover Slider
  document.querySelectorAll('.compare-wrap').forEach((wrap) => {
    const range = wrap.querySelector('.compare-range');
    const after = wrap.querySelector('.compare-after');
    const divider = wrap.querySelector('.compare-divider');
    if (!range || !after || !divider) return;
    const update = (val) => {
      after.style.clipPath = `inset(0 0 0 ${val}%)`;
      divider.style.left = `${val}%`;
    };
    range.addEventListener('input', (e) => update(e.target.value));
    update(range.value || 45);
  });

  // 7. Interactive Christmas Song Music-Video Player (Web Audio API — 100% self-contained!)
  const players = document.querySelectorAll('[data-music-player]');
  players.forEach((player) => {
    const btn = player.querySelector('[data-play-btn]');
    const lyricEl = player.querySelector('[data-lyric]');
    const bars = player.querySelectorAll('.visualizer span');
    let audioCtx = null;
    let timer = null;
    let playing = false;

    const melody = [
      { f: 392.0, d: 0.35, l: '♪ Snow is falling softly on the London street tonight...' },
      { f: 523.25, d: 0.35, l: '♪ Snow is falling softly on the London street tonight...' },
      { f: 523.25, d: 0.25, l: '♪ Warm golden candles shining in the candlelight...' },
      { f: 587.33, d: 0.25, l: '♪ Warm golden candles shining in the candlelight...' },
      { f: 523.25, d: 0.25, l: '♪ From everyone at YOUR BRAND, we raise a glass to you...' },
      { f: 493.88, d: 0.25, l: '♪ From everyone at YOUR BRAND, we raise a glass to you...' },
      { f: 440.0, d: 0.45, l: '♪ A custom Christmas keepsake made with love and joy...' },
      { f: 440.0, d: 0.35, l: '♪ A custom Christmas keepsake made with love and joy...' },
      { f: 587.33, d: 0.35, l: '♪ May laughter fill your table & your New Year shine bright!' },
      { f: 659.25, d: 0.25, l: '♪ May laughter fill your table & your New Year shine bright!' },
      { f: 587.33, d: 0.25, l: '♪ Merry Christmas from Sensa Growth Creative Studio! ★' },
      { f: 523.25, d: 0.25, l: '♪ Merry Christmas from Sensa Growth Creative Studio! ★' },
      { f: 493.88, d: 0.35, l: '♪ Merry Christmas from Sensa Growth Creative Studio! ★' },
      { f: 392.0, d: 0.55, l: '♪ (Imagine YOUR client or family name woven into every verse!) ★' },
    ];

    function stop() {
      playing = false;
      player.classList.remove('playing');
      if (btn) btn.textContent = '▶ Play Sample Christmas Song';
      if (timer) clearTimeout(timer);
      bars.forEach((b) => (b.style.height = '8px'));
    }

    function playNote(idx) {
      if (!playing) return;
      if (idx >= melody.length) {
        stop();
        return;
      }
      const n = melody[idx];
      if (lyricEl) lyricEl.textContent = n.l;

      // Play warm bell-like synth chord
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(n.f, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.14, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.d + 0.18);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + n.d + 0.2);

      bars.forEach((b) => {
        b.style.height = `${Math.floor(Math.random() * 26) + 10}px`;
      });
      timer = setTimeout(() => playNote(idx + 1), n.d * 1000);
    }

    if (btn) {
      btn.addEventListener('click', () => {
        if (playing) {
          stop();
          return;
        }
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!audioCtx) audioCtx = new Ctx();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        playing = true;
        player.classList.add('playing');
        btn.textContent = '⏹ Stop Preview';
        playNote(0);
      });
    }
  });

  // 8. Creative Upsell Margin Calculator (on creative.html)
  const calcRange = document.getElementById('order-slider');
  if (calcRange) {
    const outOrders = document.getElementById('calc-orders');
    const outProfit = document.getElementById('calc-profit');
    const recalc = () => {
      const orders = Number(calcRange.value);
      const adoption = Math.round(orders * 0.25); // conservative 25% checkout tick-box rate
      const netProfit = adoption * 20; // £35 retail - £15 wholesale = £20 pure profit
      if (outOrders) outOrders.textContent = `${orders} orders`;
      if (outProfit) outProfit.textContent = `£${netProfit.toLocaleString()}`;
    };
    calcRange.addEventListener('input', recalc);
    recalc();
  }
})();
