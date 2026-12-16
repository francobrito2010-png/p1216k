(() => {
  const T = {"pt":{"hero_line":"A noite começa à porta.","hist_eyebrow":"A lenda","hist_title":"Chamava-se Kokko","hist_p1":"Xangai, anos 30. Conta a lenda que, entre os clubes clandestinos da cidade, havia uma mulher de quem pouco se sabia. Chamava-se Kokko.","hist_p2":"Carregue no botão. A porta abre-se devagar. Na sala, um dragão dourado paira sobre as mesas. No bar, as franjas descem do teto entre espelhos e brocados.","hist_p3":"Na cozinha pan-asiática do KOKKO, há o lume da robata japonesa e o vapor do dim sum, feito em casa.","star_eyebrow":"À mesa","star_title":"Três pratos da casa","star1_name":"Preguinho japonês","star1_desc":"A nossa versão do prego no pão: pão tostado à japonesa com lombo de wagyu A5 do Japão. O caviar é opcional.","star2_name":"Ovos rotos de atum","star2_desc":"Ovos rotos, aqui com atum.","star3_name":"The Shell","star3_desc":"Dentro de uma concha, doze peças de sushi e doze de sashimi.","menu_eyebrow":"A carta","menu_title":"Birth of the Dragon","menu_hint":"Deslize · toque para ampliar","gal_eyebrow":"Galeria","gal_title":"Entre espelhos e brocados","vid_eyebrow":"Em filme","vid_title":"A porta abre-se","vid_hint":"Toque para ver com som","rev_eyebrow":"Opiniões","rev_title":"À mesa, nas suas palavras","gift_eyebrow":"Para oferecer","gift_title":"Cartão-presente KOKKO","gift_text":"Há alguém com quem gostaria de partilhar este segredo? Ofereça um jantar no KOKKO.","gift_hint":"Toque para oferecer","loc_eyebrow":"Vila do Conde","loc_title":"Como chegar","loc_text":"Em Árvore, Vila do Conde, procure o número 221 da Rua da Fonte. À porta, carregue no botão.","foot_line":"Do outro lado da porta, KOKKO."},"en":{"hero_line":"The night begins at the door.","hist_eyebrow":"The legend","hist_title":"Her name was Kokko","hist_p1":"Shanghai, the 1930s. Legend has it that a woman moved through the city’s underground clubs. Little was known about her beyond her name. Kokko.","hist_p2":"Press the button. The door opens slowly. A golden dragon hangs above the tables. In the bar, fringe falls from the ceiling amid mirrors and brocade.","hist_p3":"In KOKKO’s pan-Asian kitchen, the Japanese robata glows. We make our dim sum in-house and cook it over steam.","star_eyebrow":"At the table","star_title":"Three house specialities","star1_name":"Japanese French toast","star1_desc":"Our take on the Portuguese steak sandwich. Japanese French toast with Japanese A5 wagyu striploin. Add caviar if you wish.","star2_name":"Broken eggs with tuna","star2_desc":"A Spanish classic of broken eggs, served here with tuna.","star3_name":"The Shell","star3_desc":"Twelve pieces of sushi and twelve of sashimi, served inside a shell.","menu_eyebrow":"The menu","menu_title":"Birth of the Dragon","menu_hint":"Swipe · tap to enlarge","gal_eyebrow":"Gallery","gal_title":"Mirrors and brocade","vid_eyebrow":"On film","vid_title":"The door opens","vid_hint":"Tap to watch with sound","rev_eyebrow":"Reviews","rev_title":"In our guests’ words","gift_eyebrow":"An invitation","gift_title":"KOKKO Gift Card","gift_text":"Who would you share this secret with? Give them an evening at KOKKO.","gift_hint":"Tap to send a gift","loc_eyebrow":"Vila do Conde","loc_title":"Finding us","loc_text":"Look for number 221 on Rua da Fonte in Árvore, Vila do Conde. Press the button at the door.","foot_line":"On the other side of the door, KOKKO."}};
  const X = {
    pt: { gift_card: 'Cartão-presente', f_priv: 'Privacidade', f_livro: 'Livro de Reclamações', f_credit: '© 2026 KOKKO · Demo · Design e desenvolvimento Franco Brito',
      q1: 'O restaurante Kokko superou todas as minhas expectativas!', q2: 'Adorei a experiência no Kokko!', q3: 'Outro grande diferencial foi o serviço.', q4: 'Sem dúvida, voltaremos!', q5: 'Inspirada nos excêntricos anos 30 de Xangai, há uma pérola gastronómica do oriente em Vila do Conde',
      nocopy: 'Conteúdo protegido · Demo de Franco Brito',
      nav_carta: 'Carta', m1: 'Início', m2: 'A lenda', m3: 'À mesa', m4: 'A carta', m5: 'Galeria', m6: 'Em filme', m7: 'Opiniões', m8: 'Cartão-presente', m9: 'Morada e horário',
      b_call: 'Ligar', b_book: 'Reservar', b_go: 'Chegar', h_week: 'Domingo a quinta', h_end: 'Sexta e sábado',
      s_fork: '614 opiniões', s_google: '95 opiniões', open: 'Aberto agora', closed: 'Abre às 19:30', sound_on: 'Com som', sound_off: 'Sem som',
      days: ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'] },
    en: { gift_card: 'Gift Card', f_priv: 'Privacy', f_livro: 'Complaints book', f_credit: '© 2026 KOKKO · Demo · Design and development by Franco Brito',
      q1: 'Kokko exceeded all my expectations!', q2: 'I loved the experience at Kokko!', q3: 'Another thing that really stood out was the service.', q4: 'We will definitely be back!', q5: 'Inspired by the eccentric Shanghai of the 1930s, there is a gastronomic pearl of the East in Vila do Conde',
      nocopy: 'Protected content · Demo by Franco Brito',
      nav_carta: 'Menu', m1: 'Home', m2: 'The legend', m3: 'At the table', m4: 'The menu', m5: 'Gallery', m6: 'On film', m7: 'Reviews', m8: 'Gift card', m9: 'Address & hours',
      b_call: 'Call', b_book: 'Book', b_go: 'Directions', h_week: 'Sunday to Thursday', h_end: 'Friday & Saturday',
      s_fork: '614 reviews', s_google: '95 reviews', open: 'Open now', closed: 'Opens at 19:30', sound_on: 'Sound on', sound_off: 'Sound off',
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] }
  };
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  let saved = null; try { saved = localStorage.getItem('kokko-lang'); } catch {}
  const q = new URLSearchParams(location.search).get('lang');
  let lang = [q, saved, /^(pt|es)/i.test(navigator.language) ? 'pt' : 'en'].find(l => l === 'pt' || l === 'en');

  function hours() {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Lisbon', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).map(x => [x.type, x.value]));
    let d = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(p.weekday);
    const m = +p.hour * 60 + +p.minute, late = i => i === 4 || i === 5;
    const open = m >= 1170 || (m < 60 && late((d + 6) % 7));
    if (m < 60 && late((d + 6) % 7)) d = (d + 6) % 7;
    $('#estado').textContent = open ? X[lang].open : X[lang].closed;
    $('#horario').innerHTML = X[lang].days.map((n, i) =>
      `<tr${i === d ? ' class="hoje"' : ''}><td>${n}</td><td>19:30 — ${late(i) ? '01:00' : '00:00'}</td></tr>`).join('');
  }
  const pages = () => [1, 2, 3, 4].map(n => `img/carta-${lang}-${n}.webp?v=8`);
  function apply() {
    pages().forEach((s, i) => { $(`#book [data-p="${i + 1}"]`).src = s; });
    const d = { ...T[lang], ...X[lang] };
    $$('[data-t]').forEach(e => { if (d[e.dataset.t]) e.textContent = d[e.dataset.t]; });
    document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en';
    $$('blockquote').forEach(b => b.lang = document.documentElement.lang);
    $$('[data-lang]').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
    hours();
  }
  $$('[data-lang]').forEach(b => b.onclick = () => {
    lang = b.dataset.lang; try { localStorage.setItem('kokko-lang', lang); } catch {}
    apply(); setMenu(false);
  });

  // menu
  const burger = $('#burger'), menu = $('#menu');
  function setMenu(on) {
    burger.setAttribute('aria-expanded', on);
    menu.classList.toggle('on', on); menu.inert = !on; menu.setAttribute('aria-hidden', !on);
    document.body.classList.toggle('lock', on);
  }
  burger.onclick = () => setMenu(!menu.classList.contains('on'));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

  const top = $('#top'), onScroll = () => top.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // gallery
  const G = ['g02-dragao', 'g01-sala', 'g08-sushi', 'g04-biombos', 'g06-josper', 'g13-dimsum', 'g03-jarras', 'g12-cocktail',
    'g09-chef', 'g16-mesa', 'g07-camarao', 'g05-franjas', 'g11-bar', 'g14-tomahawk', 'g10-sushiman', 'g15-conchas'];
  const grid = $('#grid');
  grid.innerHTML = G.map((n, i) => `<figure data-i="${i}" role="button" tabindex="0"><img src="img/${n}.webp" alt="KOKKO · ${n.slice(4)}" loading="lazy"></figure>`).join('');

  // reels
  const R = ['o-lugar', 'a-concha', 'just-call-me', 'french-toast', 'i-know-a-place', 'o-fogo'];
  $('#reels').innerHTML = R.map((n, i) => `<button class="reel" data-i="${i}" aria-label="Reel ${i + 1}"><img src="img/reel-${n}.jpg" alt="" loading="lazy"></button>`).join('');

  // viewer
  const box = $('#box'), track = $('#track'), snd = box.querySelector('.snd'), hero = $('#heroVid');
  let kind = null, cur = 0, muted = false, back = null;
  function play() {
    track.querySelectorAll('video').forEach((v, i) => {
      if (Math.abs(i - cur) <= 1 && !v.src) v.src = v.dataset.src;
      if (i !== cur) { v.pause(); return; }
      v.muted = muted;
      v.play().catch(() => { muted = v.muted = true; label(); v.play().catch(() => { v.controls = true; }); });
    });
  }
  function label() { snd.textContent = X[lang][muted ? 'sound_off' : 'sound_on']; }
  function open(k, i) {
    kind = k; cur = i; back = document.activeElement;
    const s = k === 'reel' ? R.map(n => `<div class="slide"><video playsinline loop preload="none" poster="img/reel-${n}.jpg" data-src="video/${n}.mp4"></video></div>`)
      : k === 'foto' ? G.map(n => `<div class="slide"><img src="img/${n}.webp" alt="" loading="lazy"></div>`)
      : pages().map(s => `<div class="slide"><img src="${s}" alt="Carta KOKKO"></div>`);
    track.innerHTML = s.join('');
    box.hidden = false; box.classList.toggle('carta-box', k === 'carta');
    snd.hidden = k !== 'reel';
    document.body.classList.add('lock'); hero.pause();
    track.scrollLeft = i * track.clientWidth; track.scrollTop = 0;
    if (k === 'reel') { muted = false; label(); play(); }
    history.pushState({ box: 1 }, '');
    box.querySelector('.x').focus();
  }
  function close(fromPop) {
    if (box.hidden) return;
    track.querySelectorAll('video').forEach(v => { v.pause(); v.removeAttribute('src'); v.load(); });
    track.innerHTML = ''; box.hidden = true; kind = null;
    document.body.classList.remove('lock'); hero.play().catch(() => {});
    if (back) back.focus({ preventScroll: true });
    if (!fromPop && history.state && history.state.box) history.back();
  }
  addEventListener('popstate', () => close(true));
  box.querySelector('.x').onclick = () => close();
  const go = d => track.scrollTo({ left: (cur + d) * track.clientWidth, behavior: 'smooth' });
  box.querySelector('.p').onclick = () => go(-1);
  box.querySelector('.n').onclick = () => go(1);
  snd.onclick = () => { muted = !muted; label(); play(); };
  track.addEventListener('scroll', () => {
    const n = Math.round(track.scrollLeft / track.clientWidth);
    if (n !== cur) { track.children[cur]?.classList.remove('big'); cur = n; if (kind === 'reel') play(); }
  }, { passive: true });
  track.addEventListener('click', e => {
    if (kind === 'carta' && e.target.tagName === 'IMG') {
      const im = e.target, r = im.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
      const sl = im.parentElement, big = sl.classList.toggle('big');
      requestAnimationFrame(() => {
        sl.scrollLeft = big ? fx * im.offsetWidth - sl.clientWidth / 2 : 0;
        sl.scrollTop = big ? fy * im.offsetHeight - sl.clientHeight / 2 : 0;
      });
    } else if (kind === 'reel' && e.target.tagName === 'VIDEO') {
      e.target.paused ? e.target.play() : e.target.pause();
    }
  });
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { close(); setMenu(false); }
    if (!box.hidden) { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }
    if (box.hidden && (e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.book img,.grid figure')) { e.preventDefault(); e.target.click(); }
  });
  $('#reels').addEventListener('click', e => { const b = e.target.closest('.reel'); if (b) open('reel', +b.dataset.i); });
  grid.addEventListener('click', e => { const f = e.target.closest('figure'); if (f) open('foto', +f.dataset.i); });
  const book = $('#book');
  book.addEventListener('click', e => { if (e.target.dataset.p) open('carta', e.target.dataset.p - 1); });
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, narrow = matchMedia('(max-width:899px)');
  function turn() {
    const mid = book.getBoundingClientRect().left + book.clientWidth / 2;
    let best = 0, dist = 1e9;
    [...book.children].forEach((im, i) => {
      const step = im.offsetWidth + 12, x = im.offsetLeft - book.children[0].offsetLeft - book.scrollLeft, d = Math.max(-1, Math.min(1, x / step));
      if (Math.abs(x) < dist) { dist = Math.abs(x); best = i; }
      im.style.transformOrigin = d < 0 ? 'right center' : 'left center';
      im.style.transform = narrow.matches && !still ? `perspective(1100px) rotateY(${d * -32}deg)` : '';
    });
    [...$('#bookDots').children].forEach((x, i) => x.classList.toggle('on', i === best));
  }
  book.addEventListener('scroll', turn, { passive: true });
  narrow.addEventListener('change', turn); turn();

  // carousel dots
  $$('[data-dots]').forEach(el => {
    const d = document.createElement('div'); d.className = 'dots'; d.setAttribute('aria-hidden', 'true');
    d.innerHTML = [...el.children].map(() => '<i></i>').join('');
    if (el.children.length > 8) { el.after(d); d.innerHTML = '<i class="on"></i>'; return; }
    el.after(d);
    const up = () => {
      const mid = el.getBoundingClientRect().left + el.clientWidth / 2;
      let best = 0, dist = 1e9;
      [...el.children].forEach((c, i) => { const r = c.getBoundingClientRect(), x = Math.abs(r.left + r.width / 2 - mid); if (x < dist) { dist = x; best = i; } });
      [...d.children].forEach((x, i) => x.classList.toggle('on', i === best));
    };
    el.addEventListener('scroll', up, { passive: true }); up();
  });

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 400px -6% 400px' });
  $$('.rv').forEach(e => io.observe(e));

  // barreras anticopia da demo
  document.addEventListener('contextmenu', e => e.preventDefault());
  document.addEventListener('dragstart', e => e.preventDefault());
  document.addEventListener('selectstart', e => e.preventDefault());
  ['copy', 'cut'].forEach(t => document.addEventListener(t, e => { e.preventDefault(); e.clipboardData?.setData('text/plain', X[lang].nocopy); }));

  apply();
  setTimeout(() => { const v = $('#veil'); if (v) v.remove(); }, 3200);
  hero.play().catch(() => {});
})();
