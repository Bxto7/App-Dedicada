/* ===========================================================
   Para Melissa — lógica vanilla (multi-página)
   Cada módulo se activa solo si su HTML está presente en la página.
   counter · cupones (localStorage) · playlist · galería · jardín · scroll-reveal
   =========================================================== */
(function () {
  'use strict';

  /* ---------- Datos (copy verbatim del handoff) ---------- */
  const reasons = [
    { icon: '🌎', text: 'Por tus ganas de viajar y de comerte el mundo a mi lado.' },
    { icon: '⛰️', text: 'Porque subes cerros... y también me elevas a mí.' },
    { icon: '😊', text: 'Por tu sonrisa, que es mi lugar favorito del planeta.' },
    { icon: '☕', text: 'Porque contigo hasta un café simple se vuelve una aventura.' },
    { icon: '💫', text: 'Por ese 14 de febrero en Cajamarca: amor a primera vista.' },
    { icon: '💛', text: 'Por ser mi Gordi, mi persona, mi sitio seguro.' },
  ];

  const coupons = [
    { id: 'desayuno', emoji: '🥐', title: 'Un desayuno', desc: 'Desayuno sorpresa hecho con amor, en la cama si quieres.' },
    { id: 'almuerzo', emoji: '🍝', title: 'Un almuerzo', desc: 'Un almuerzo juntos en el lugar que tú elijas.' },
    { id: 'cena',     emoji: '🍷', title: 'Una cena',    desc: 'Cena romántica, velas y mesa para dos.' },
    { id: 'peluche',  emoji: '🧸', title: 'Un peluche',  desc: 'Un peluche para que me abraces cuando no esté.' },
    { id: 'libro',    emoji: '📖', title: 'Un libro',    desc: 'El libro que quieras, para viajar sin movernos.' },
  ];

  const places = [
    { pin: '📍',  name: 'Cajamarca',          tag: '14 feb · el inicio', desc: 'Donde te conocí y supe, en un instante, que eras tú.' },
    { pin: '🏙️', name: 'Lima',               tag: 'ya lo vivimos',      desc: 'Una cena en la casa de Tuti, riéndonos y sintiéndonos como en casa.' },
    { pin: '⛰️', name: 'Huancayo',           tag: 'ya lo vivimos',      desc: 'Subimos un cañón juntos, paso a paso y siempre de la mano.' },
    { pin: '🏛️', name: 'Cusco',              tag: 'pendiente',          desc: 'Subir a Machu Picchu y abrazarnos entre las nubes.' },
    { pin: '🌋',  name: 'Arequipa',           tag: 'pendiente',          desc: 'La Ciudad Blanca, el Misti de fondo y un rocoto relleno para dos.' },
    { pin: '🌊',  name: 'Máncora',            tag: 'pendiente',          desc: 'Playa, sol y pies en la arena, sin reloj, solo nosotros dos.' },
    { pin: '🏞️', name: 'Paracas',            tag: 'pendiente',          desc: 'Ver el atardecer sobre el desierto y el mar al mismo tiempo.' },
    { pin: '🏡',  name: 'A donde tú quieras',  tag: 'siempre',            desc: 'Mientras sea contigo, cualquier lugar ya es mi favorito.' },
  ];

  const songs = [
    { title: 'As It Was',         artist: 'Harry Styles' },
    { title: 'Adore You',         artist: 'Harry Styles' },
    { title: 'Sign of the Times', artist: 'Harry Styles' },
    { title: 'Lover',             artist: 'Taylor Swift' },
    { title: 'Paper Rings',       artist: 'Taylor Swift' },
    { title: 'Off My Face',       artist: 'Justin Bieber' },
    { title: 'Ghost',             artist: 'Justin Bieber' },
    { title: 'Me Rehúso',         artist: 'Danny Ocean' },
    { title: 'Perfect',           artist: 'Ed Sheeran' },
    { title: 'Die With a Smile',  artist: 'Lady Gaga & Bruno Mars' },
  ];

  const galleryPhotos = [
    { id: 'melissa-photo-1', file: 'foto1', caption: 'nosotros',             placeholder: 'Foto 1 ♡' },
    { id: 'melissa-photo-2', file: 'foto2', caption: 'tú trabajando',        placeholder: 'Foto 2 ♡' },
    { id: 'melissa-photo-3', file: 'foto3', caption: 'en tus viajes',        placeholder: 'Foto 3 ♡' },
    { id: 'melissa-photo-4', file: 'foto4', caption: 'tus primeras flores',  placeholder: 'Foto 4 ♡' },
    { id: 'melissa-photo-5', file: 'foto5', caption: 'tú en un cerro',       placeholder: 'Foto 5 ♡' },
    { id: 'melissa-photo-6', file: 'foto6', caption: 'tú y tu gatito',       placeholder: 'Foto 6 ♡' },
    { id: 'melissa-photo-7', file: 'foto7', caption: 'un día feliz',         placeholder: 'Foto 7 ♡' },
    { id: 'melissa-photo-8', file: 'foto8', caption: 'para siempre',         placeholder: 'Foto 8 ♡' },
  ];

  const STORAGE_KEY = 'melissa_coupons';

  /* ---------- Helpers ---------- */
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const el = (tag, cls) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    return node;
  };

  /* ===========================================================
     DETALLES ESTÉTICOS (favicon + divisores de corazón)
     =========================================================== */
  (function initAesthetics() {
    // favicon de corazón (también quita el 404 de favicon.ico)
    const fav = document.createElement('link');
    fav.rel = 'icon';
    fav.href = 'data:image/svg+xml,' + encodeURIComponent(
      "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>💗</text></svg>"
    );
    document.head.appendChild(fav);

    // divisor decorativo debajo de cada título de sección
    document.querySelectorAll('.h2').forEach(function (h) {
      const d = el('div', 'heart-divider');
      d.setAttribute('aria-hidden', 'true');
      d.innerHTML = '<span></span>♥<span></span>';
      h.insertAdjacentElement('afterend', d);
    });
  })();

  /* ===========================================================
     CONTADOR
     =========================================================== */
  (function initCounter() {
    const elDays = $('#c-days');
    if (!elDays) return;
    const elHours = $('#c-hours');
    const elMins = $('#c-mins');
    const elSecs = $('#c-secs');
    const elMet = $('#c-metdays');

    const startDate = new Date(2026, 3, 18, 0, 0, 0).getTime(); // 18 abril 2026
    const metDate   = new Date(2026, 1, 14, 0, 0, 0).getTime(); // 14 febrero 2026
    const pad = (n) => String(n).padStart(2, '0');

    function tick() {
      const now = Date.now();
      const diff = Math.max(0, now - startDate);
      const sec = Math.floor(diff / 1000);
      elDays.textContent = Math.floor(sec / 86400);
      elHours.textContent = pad(Math.floor((sec % 86400) / 3600));
      elMins.textContent = pad(Math.floor((sec % 3600) / 60));
      elSecs.textContent = pad(sec % 60);
      const metDays = Math.max(0, Math.floor((now - metDate) / 86400000));
      elMet.textContent = metDays + ' días';
    }
    tick();
    setInterval(tick, 1000);
  })();

  /* ===========================================================
     POR QUÉ TE QUIERO
     =========================================================== */
  (function initReasons() {
    const root = $('#reasons');
    if (!root) return;
    reasons.forEach((r) => {
      const card = el('div', 'reason-card');
      const icon = el('div', 'reason-card__icon');
      icon.textContent = r.icon;
      const text = el('p', 'reason-card__text');
      text.textContent = r.text;
      card.append(icon, text);
      root.appendChild(card);
    });
  })();

  /* ===========================================================
     CUPONES (localStorage: { [id]: true })
     =========================================================== */
  (function initCoupons() {
    const root = $('#coupons');
    if (!root) return;

    function loadClaimed() {
      try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {};
      } catch (e) {
        return {};
      }
    }
    function saveClaimed(claimed) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(claimed));
      } catch (e) { /* ignore (modo privado, etc.) */ }
    }

    let claimed = loadClaimed();

    coupons.forEach((c) => {
      const card = el('div', 'coupon');

      const head = el('div', 'coupon__head');
      const badge = el('div', 'coupon__badge');
      badge.textContent = c.emoji;
      const headText = el('div');
      const label = el('p', 'coupon__label');
      label.textContent = 'Cupón · Gordi';
      const title = el('h3', 'coupon__title');
      title.textContent = c.title;
      headText.append(label, title);
      head.append(badge, headText);

      const desc = el('p', 'coupon__desc');
      desc.textContent = c.desc;

      const btn = el('button', 'btn coupon__btn');
      btn.type = 'button';
      btn.textContent = 'Canjear ahora';

      const stamp = el('div', 'coupon__stamp');
      const mark = el('div', 'coupon__stamp-mark');
      mark.textContent = '¡CANJEADO!';
      const note = el('p', 'coupon__stamp-note');
      note.textContent = 'Escríbeme y lo cumplimos ♡';
      const wa = el('a', 'coupon__wa');
      wa.href = 'https://wa.me/51978072316?text=' +
        encodeURIComponent('Hola Beto 💌 quiero canjear mi cupón de "' + c.title + '"');
      wa.target = '_blank';
      wa.rel = 'noopener';
      wa.textContent = '💬 Avísame al WhatsApp';
      stamp.append(mark, note, wa);

      function applyState() {
        stamp.style.display = claimed[c.id] ? 'flex' : 'none';
      }
      applyState();

      btn.addEventListener('click', function () {
        if (claimed[c.id]) return; // canje de un solo sentido
        claimed = Object.assign({}, claimed, { [c.id]: true });
        saveClaimed(claimed);
        applyState();
      });

      card.append(head, desc, btn, stamp);
      root.appendChild(card);
    });
  })();

  /* ===========================================================
     NUESTRO MAPA
     =========================================================== */
  (function initMap() {
    const root = $('#places');
    if (!root) return;
    places.forEach((p) => {
      const stop = el('div', 'stop');
      const pin = el('div', 'stop__pin');
      pin.textContent = p.pin;

      const card = el('div', 'stop__card');
      const head = el('div', 'stop__head');
      const name = el('h3', 'stop__name');
      name.textContent = p.name;
      const tag = el('span', 'stop__tag');
      tag.textContent = p.tag;
      head.append(name, tag);
      const desc = el('p', 'stop__desc');
      desc.textContent = p.desc;
      card.append(head, desc);

      stop.append(pin, card);
      root.appendChild(stop);
    });
  })();

  /* ===========================================================
     PLAYLIST (solo una sonando; decorativo, sin audio real)
     =========================================================== */
  (function initPlaylist() {
    const root = $('#player');
    if (!root) return;

    songs.forEach((s) => {
      // cada canción es un enlace a Apple Music (búsqueda por título + artista)
      const row = el('a', 'song');
      row.href = 'https://music.apple.com/pe/search?term=' +
        encodeURIComponent(s.title + ' ' + s.artist);
      row.target = '_blank';
      row.rel = 'noopener';

      const thumb = el('div', 'song__thumb');
      const play = el('span', 'song__play');
      play.textContent = '▶';
      const eq = el('div', 'song__eq');           // ecualizador (se anima al pasar)
      for (let b = 0; b < 4; b++) eq.appendChild(el('span'));
      thumb.append(play, eq);

      const meta = el('div', 'song__meta');
      const title = el('p', 'song__title');
      title.textContent = s.title;
      const artist = el('p', 'song__artist');
      artist.textContent = s.artist;
      meta.append(title, artist);

      const cta = el('span', 'song__cta');
      cta.textContent = 'Apple Music ↗';

      row.append(thumb, meta, cta);
      root.appendChild(row);
    });
  })();

  /* ===========================================================
     GALERÍA (<input type="file"> + carga desde /fotos)
     =========================================================== */
  (function initGallery() {
    const root = $('#gallery');
    if (!root) return;

    galleryPhotos.forEach((photo, idx) => {
      const polaroid = el('div', 'polaroid polaroid--' + ((idx % 4) + 1));
      const frame = el('div', 'polaroid__frame');

      const slot = el('label', 'photo-slot');
      slot.setAttribute('for', photo.id);

      const input = el('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.id = photo.id;

      const ph = el('div', 'photo-slot__placeholder');
      ph.textContent = photo.placeholder;

      const img = el('img', 'photo-slot__img');
      img.alt = photo.caption;

      let currentUrl = null;
      function setFile(file) {
        if (!file || !file.type || file.type.indexOf('image/') !== 0) return;
        if (currentUrl) URL.revokeObjectURL(currentUrl);
        currentUrl = URL.createObjectURL(file);
        img.src = currentUrl;
        slot.classList.add('is-filled');
      }

      input.addEventListener('change', function () {
        if (input.files && input.files[0]) setFile(input.files[0]);
      });

      // Intenta cargar la foto desde la carpeta /fotos (foto1.jpg, foto1.png, ...)
      // Si no existe ninguna, el espacio queda listo para subir/arrastrar una foto.
      (function loadFromFolder() {
        const exts = ['jpg', 'jpeg', 'png', 'webp', 'JPG', 'PNG'];
        let i = 0;
        (function tryNext() {
          if (i >= exts.length) return;
          const url = 'fotos/' + photo.file + '.' + exts[i];
          const probe = new Image();
          probe.onload = function () {
            if (slot.classList.contains('is-filled')) return; // ya subió una manualmente
            img.src = url;
            slot.classList.add('is-filled');
          };
          probe.onerror = function () { i++; tryNext(); };
          probe.src = url;
        })();
      })();

      // soporte para arrastrar y soltar
      slot.addEventListener('dragover', function (e) {
        e.preventDefault();
        slot.classList.add('is-dragover');
      });
      slot.addEventListener('dragleave', function () {
        slot.classList.remove('is-dragover');
      });
      slot.addEventListener('drop', function (e) {
        e.preventDefault();
        slot.classList.remove('is-dragover');
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
          setFile(e.dataTransfer.files[0]);
        }
      });

      slot.append(input, ph, img);
      frame.append(slot);
      const caption = el('p', 'polaroid__caption');
      caption.textContent = photo.caption;
      frame.append(caption);
      polaroid.append(frame);
      root.appendChild(polaroid);
    });
  })();

  /* ===========================================================
     NUESTRO JARDÍN (flores que florecen + sembrar al tocar)
     =========================================================== */
  (function initGarden() {
    const root = $('#garden');
    if (!root) return;

    const flowerVariants = ['flower--rose', 'flower--lav', 'flower--peach', 'flower--pink'];
    const MAX_FLOWERS = 48;
    let flowerCount = 0;

    function makeFlower(opts) {
      const f = el('div', 'flower ' + opts.variant);
      f.style.left = opts.left;
      f.style.setProperty('--h', opts.h + 'px');
      f.style.setProperty('--delay', opts.delay + 's');
      f.style.animationDelay = (opts.delay + 1) + 's'; // balanceo tras crecer/florecer

      const stem = el('div', 'stem');
      stem.style.height = opts.h + 'px';
      const leafL = el('div', 'leaf leaf--l');
      const leafR = el('div', 'leaf leaf--r');

      const bloom = el('div', 'bloom');
      for (let p = 0; p < 5; p++) bloom.appendChild(el('span', 'petal'));
      bloom.appendChild(el('span', 'core'));

      f.append(stem, leafL, leafR, bloom);
      flowerCount++;
      return f;
    }

    const initial = [
      { left: '10%', h: 120, variant: 'flower--rose',  delay: 0 },
      { left: '24%', h: 165, variant: 'flower--lav',   delay: .15 },
      { left: '38%', h: 110, variant: 'flower--peach', delay: .3 },
      { left: '52%', h: 150, variant: 'flower--pink',  delay: .45 },
      { left: '66%', h: 125, variant: 'flower--lav',   delay: .6 },
      { left: '80%', h: 170, variant: 'flower--rose',  delay: .75 },
      { left: '90%', h: 105, variant: 'flower--peach', delay: .9 },
    ];
    initial.forEach(function (o) { root.appendChild(makeFlower(o)); });

    function plant(clientX) {
      if (flowerCount >= MAX_FLOWERS) return;
      const rect = root.getBoundingClientRect();
      let x = ((clientX - rect.left) / rect.width) * 100;
      x = Math.max(3, Math.min(97, x));
      const variant = flowerVariants[Math.floor(Math.random() * flowerVariants.length)];
      const h = Math.round(95 + Math.random() * 85);
      root.appendChild(makeFlower({ left: x + '%', h: h, variant: variant, delay: 0 }));
    }

    root.addEventListener('click', function (e) { plant(e.clientX); });
    root.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const rect = root.getBoundingClientRect();
        plant(rect.left + rect.width * (0.15 + Math.random() * 0.7));
      }
    });
  })();

  /* ===========================================================
     ROMPECABEZAS DE CORAZÓN (toca dos piezas para intercambiarlas)
     =========================================================== */
  (function initPuzzle() {
    const root = $('#puzzle');
    if (!root) return;
    const status = $('#puzzle-status');
    const shuffleBtn = $('#puzzle-shuffle');

    const N = 3;
    const total = N * N;

    // imagen del corazón (SVG en degradado rosa→lavanda)
    const svg =
      "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'>" +
      "<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>" +
      "<stop offset='0' stop-color='#f7a9c4'/>" +
      "<stop offset='.55' stop-color='#e87fa0'/>" +
      "<stop offset='1' stop-color='#b98ed8'/></linearGradient></defs>" +
      "<rect width='100' height='100' fill='#fff3f7'/>" +
      "<path transform='translate(15,20) scale(2.18)' fill='url(#g)' " +
      "d='M23.6,0c-3.4,0-6.3,2.7-7.6,5.6C14.7,2.7,11.8,0,8.4,0C3.8,0,0,3.8,0,8.4" +
      "c0,9.4,9.5,11.9,16,21.2c6.1-9.3,16-12.1,16-21.2C32,3.8,28.2,0,23.6,0z'/></svg>";
    const img = 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';

    let order = [];      // order[celda] = valor de la pieza que contiene
    let selected = null;
    let solved = false;
    const tiles = [];

    for (let i = 0; i < total; i++) {
      const t = el('button', 'puzzle__tile');
      t.type = 'button';
      t.style.backgroundImage = img;
      t.style.backgroundSize = (N * 100) + '% ' + (N * 100) + '%';
      (function (cell) {
        t.addEventListener('click', function () { onClick(cell); });
      })(i);
      tiles.push(t);
      root.appendChild(t);
    }

    function render() {
      for (let cell = 0; cell < total; cell++) {
        const val = order[cell];
        const c = val % N;
        const r = Math.floor(val / N);
        const t = tiles[cell];
        t.style.backgroundPosition =
          (c / (N - 1)) * 100 + '% ' + (r / (N - 1)) * 100 + '%';
        t.classList.toggle('is-selected', selected === cell);
        t.setAttribute('aria-label', 'Pieza ' + (cell + 1));
      }
    }

    function isSolved() {
      return order.every(function (v, i) { return v === i; });
    }

    function onClick(cell) {
      if (solved) return;
      if (selected === null) {
        selected = cell;
      } else if (selected === cell) {
        selected = null;
      } else {
        const tmp = order[selected];
        order[selected] = order[cell];
        order[cell] = tmp;
        selected = null;
        if (isSolved()) return finish();
      }
      render();
    }

    function finish() {
      solved = true;
      selected = null;
      root.classList.add('is-solved');
      if (status) status.textContent = '¡Armaste nuestro corazón! Te quiero, Gordi ♡';
      if (shuffleBtn) shuffleBtn.textContent = 'Volver a jugar';
      render();
    }

    function shuffle() {
      solved = false;
      selected = null;
      root.classList.remove('is-solved');
      if (status) status.textContent = 'Toca dos piezas para intercambiarlas.';
      if (shuffleBtn) shuffleBtn.textContent = 'Barajar';
      do {
        order = [];
        for (let i = 0; i < total; i++) order.push(i);
        for (let i = total - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const tmp = order[i]; order[i] = order[j]; order[j] = tmp;
        }
      } while (isSolved());
      render();
    }

    if (shuffleBtn) shuffleBtn.addEventListener('click', shuffle);
    shuffle();
  })();

  /* ===========================================================
     HERO → scroll suave al menú (o al contador si existe)
     =========================================================== */
  (function initHeroButton() {
    const btn = $('#goCounter');
    if (!btn) return;
    btn.addEventListener('click', function () {
      const target = document.getElementById('menu') || document.getElementById('contador');
      if (target) {
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.pageYOffset - 8,
          behavior: 'smooth',
        });
      }
    });
  })();

  /* ===========================================================
     SCROLL-REVEAL con failsafe triple
     (observer + listener de scroll + force-reveal por timeout)
     El contenido NUNCA debe quedar oculto si el observer falla.
     =========================================================== */
  function reveal(node) {
    node.classList.add('is-visible');
  }

  const revealEls = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));

  function inView(node, factor) {
    const r = node.getBoundingClientRect();
    return r.top < window.innerHeight * (factor || 1) && r.bottom > 0;
  }

  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          reveal(en.target);
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });

    revealEls.forEach(function (node) {
      io.observe(node);
      if (inView(node)) reveal(node); // ya visibles al cargar
    });
  } else {
    revealEls.forEach(reveal);
  }

  // Failsafe 1: listener de scroll/resize que revela lo que entra en vista
  function onScroll() {
    revealEls.forEach(function (node) {
      if (node.classList.contains('is-visible')) return;
      if (inView(node, 0.92)) reveal(node);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();

  // Failsafe 2: pase final tras un breve margen
  setTimeout(onScroll, 500);

  // Failsafe 3: nunca dejar contenido atascado oculto
  setTimeout(function () {
    revealEls.forEach(reveal);
  }, 4000);
})();
