/* ==========================================================================
   SENSA GROWTH — INTERACTIVE ANIMATIONS, AUDIO SYNTH & PORTFOLIO ENGINE
   ========================================================================== */

(function () {
  // 0. Inject Twinkling Christmas Fairy Lights Garland & Festive Bokeh Orbs on every page
  const lights = document.createElement('div');
  lights.className = 'christmas-lights';
  lights.setAttribute('aria-hidden', 'true');
  const colors = ['gold', 'ruby', 'emerald', 'warm'];
  const bulbCount = Math.min(28, Math.max(12, Math.floor(window.innerWidth / 54)));
  for (let i = 0; i < bulbCount; i++) {
    const b = document.createElement('span');
    b.className = `bulb ${colors[i % colors.length]}`;
    lights.appendChild(b);
  }
  document.body.prepend(lights);

  const orbs = document.createElement('div');
  orbs.className = 'festive-orbs';
  orbs.setAttribute('aria-hidden', 'true');
  orbs.innerHTML = '<span></span><span></span><span></span>';
  document.body.prepend(orbs);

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

  // 10. FAQ Accordion
  document.querySelectorAll('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (item) item.classList.toggle('open');
    });
  });

  // 8. Creative Upsell Margin Calculator (removed public pricing; now shows interactive order volume estimate)
  const calcRange = document.getElementById('order-slider');
  if (calcRange) {
    const outOrders = document.getElementById('calc-orders');
    const outProfit = document.getElementById('calc-profit');
    const recalc = () => {
      const orders = Number(calcRange.value);
      const adoption = Math.round(orders * 0.25); // conservative 25% checkout tick-box rate
      const netProfit = adoption;
      if (outOrders) outOrders.textContent = `${orders} holiday orders`;
      if (outProfit) outProfit.textContent = `~${netProfit} custom keepsake upsells`;
    };
    calcRange.addEventListener('input', recalc);
    recalc();
  }

  // 9. Interactive Calendar Booking Modal (opens on any [data-book-package] click)
  const HOST_EMAIL = 'juliusayolyn@gmail.com';
  const modalHtml = `
    <div class="modal-backdrop" id="booking-backdrop" role="dialog" aria-modal="true" aria-labelledby="booking-title">
      <div class="booking-modal">
        <button class="modal-close" id="booking-close" aria-label="Close">✕</button>
        <span class="card-tag">🎄 Book Your December Slot</span>
        <h3 id="booking-title" style="font-family:var(--font-display);font-size:2rem;margin-bottom:4px;">Lock In Your Package</h3>
        <div id="booking-pkg-pill" class="pill" style="background:rgba(229,193,88,0.18);color:var(--gold);margin-bottom:16px;font-size:0.8rem;"></div>

        <form id="booking-form">
          <div class="form-field">
            <label for="bk-date">1. Pick a Date (December 2026)</label>
            <input type="date" id="bk-date" required>
          </div>
          <div class="form-field">
            <label>2. Pick a Time Slot (<span id="bk-tz">Local Time</span>)</label>
            <div class="slot-grid" id="bk-slots">
              <button type="button" class="slot-btn selected" data-time="10:00">10:00 AM</button>
              <button type="button" class="slot-btn" data-time="11:30">11:30 AM</button>
              <button type="button" class="slot-btn" data-time="13:00">1:00 PM</button>
              <button type="button" class="slot-btn" data-time="15:00">3:00 PM</button>
              <button type="button" class="slot-btn" data-time="17:00">5:00 PM</button>
              <button type="button" class="slot-btn" data-time="19:00">7:00 PM</button>
            </div>
          </div>
          <div class="form-field">
            <label for="bk-name">Your Name</label>
            <input type="text" id="bk-name" placeholder="e.g. Sarah Mitchell" required>
          </div>
          <div class="form-field">
            <label for="bk-company">Business Name &amp; Website</label>
            <input type="text" id="bk-company" placeholder="e.g. The Hamper Co (thehamperco.co.uk)" required>
          </div>
          <div class="form-field">
            <label for="bk-email">Your Email</label>
            <input type="email" id="bk-email" placeholder="you@company.com" required>
          </div>
          <button type="submit" class="btn btn-gold" style="width:100%;margin-top:6px;">Confirm &amp; Open Google Calendar Invite →</button>
        </form>

        <div id="booking-done" style="display:none;text-align:center;padding:12px 0;">
          <div style="font-size:2.4rem;margin-bottom:8px;">🎄✨</div>
          <h3 style="margin-bottom:8px;">Calendar Invite Ready!</h3>
          <p style="color:var(--text-muted);font-size:0.9rem;margin-bottom:18px;">Your Google Calendar window has opened with <strong>Sensa Growth (${HOST_EMAIL})</strong> invited. You can also download the .ics file or send a quick confirmation email below.</p>
          <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;">
            <a id="bk-gcal-link" class="btn btn-gold btn-sm" target="_blank" rel="noreferrer">Open Google Calendar</a>
            <button id="bk-ics-btn" type="button" class="btn btn-ghost btn-sm">Download .ics</button>
            <a id="bk-mail-link" class="btn btn-ghost btn-sm">Send Email Note</a>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', modalHtml);

  const backdrop = document.getElementById('booking-backdrop');
  const closeBtn = document.getElementById('booking-close');
  const pkgPill = document.getElementById('booking-pkg-pill');
  const dateInput = document.getElementById('bk-date');
  const tzLabel = document.getElementById('bk-tz');
  const form = document.getElementById('booking-form');
  const doneBox = document.getElementById('booking-done');
  const slotBtns = document.querySelectorAll('#bk-slots .slot-btn');

  let activePkg = 'Free Christmas Sample & Quick Kickoff';
  let activePrice = '';
  let selectedTime = '10:00';
  let lastIcsContent = '';

  const userTz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  if (tzLabel) tzLabel.textContent = userTz;

  // Default date = tomorrow (skipping Sunday)
  const tomorrow = new Date(Date.now() + 86400000);
  if (tomorrow.getDay() === 0) tomorrow.setDate(tomorrow.getDate() + 1);
  if (dateInput) dateInput.value = tomorrow.toISOString().slice(0, 10);

  slotBtns.forEach((b) => {
    b.addEventListener('click', () => {
      slotBtns.forEach((x) => x.classList.remove('selected'));
      b.classList.add('selected');
      selectedTime = b.getAttribute('data-time') || '10:00';
    });
  });

  function openBooking(pkg, price) {
    activePkg = pkg || 'Christmas Growth Kickoff';
    activePrice = price || '';
    if (pkgPill) pkgPill.textContent = activePrice ? `${activePkg} · ${activePrice}` : activePkg;
    if (form) form.style.display = 'block';
    if (doneBox) doneBox.style.display = 'none';
    if (backdrop) backdrop.classList.add('open');
  }

  function closeBooking() {
    if (backdrop) backdrop.classList.remove('open');
  }

  if (closeBtn) closeBtn.addEventListener('click', closeBooking);
  if (backdrop) {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeBooking();
    });
  }

  document.querySelectorAll('[data-book-package]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openBooking(el.getAttribute('data-book-package'), el.getAttribute('data-book-price'));
    });
  });

  function toCalStamp(dt) {
    return dt.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = dateInput.value;
      const name = document.getElementById('bk-name').value.trim();
      const company = document.getElementById('bk-company').value.trim();
      const email = document.getElementById('bk-email').value.trim();

      const start = new Date(`${d}T${selectedTime}:00`);
      const end = new Date(start.getTime() + 20 * 60000);
      const title = `Sensa Growth: ${activePkg} — ${company}`;
      const details = [
        `Package: ${activePkg}${activePrice ? ' (' + activePrice + ')' : ''}`,
        `Client: ${name} (${email})`,
        `Business: ${company}`,
        `Booked via Sensa Growth Christmas Studio`,
      ].join('\n');

      const gcalUrl =
        'https://calendar.google.com/calendar/render?action=TEMPLATE' +
        `&text=${encodeURIComponent(title)}` +
        `&dates=${toCalStamp(start)}/${toCalStamp(end)}` +
        `&details=${encodeURIComponent(details)}` +
        `&add=${encodeURIComponent(HOST_EMAIL)}`;

      const mailUrl =
        `mailto:${HOST_EMAIL}?subject=${encodeURIComponent('Calendar Booking: ' + activePkg + ' — ' + company)}` +
        `&body=${encodeURIComponent(details + '\nDate & Time: ' + d + ' at ' + selectedTime + ' (' + userTz + ')')}`;

      lastIcsContent = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Sensa Growth//Christmas Studio//EN',
        'BEGIN:VEVENT',
        `DTSTART:${toCalStamp(start)}`,
        `DTEND:${toCalStamp(end)}`,
        `SUMMARY:${title}`,
        `DESCRIPTION:${details.replace(/\n/g, '\\n')}`,
        `ATTENDEE:mailto:${HOST_EMAIL}`,
        'END:VEVENT',
        'END:VCALENDAR',
      ].join('\r\n');

      document.getElementById('bk-gcal-link').href = gcalUrl;
      document.getElementById('bk-mail-link').href = mailUrl;
      form.style.display = 'none';
      doneBox.style.display = 'block';
      window.open(gcalUrl, '_blank', 'noopener');
    });
  }

  const icsBtn = document.getElementById('bk-ics-btn');
  if (icsBtn) {
    icsBtn.addEventListener('click', () => {
      if (!lastIcsContent) return;
      const blob = new Blob([lastIcsContent], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'sensa-growth-booking.ics';
      a.click();
      URL.revokeObjectURL(url);
    });
  }
})();
