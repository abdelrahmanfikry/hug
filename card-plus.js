/* card-plus.js — كارت الدبدوب: مناسبات جاهزة، اسم اللي بتبعتله واسمك، رسايلك الخاصة، قلوب طايرة،
   ولينك تبعته لأي حد بالكارت اللي ظبطته. المحتوى الأصلي بيفضل زي ما هو طول ما الإعدادات على الافتراضي. */
(function () {
  'use strict';
  if (!window.Kit || window.CardPlus) return;
  var G = Kit.get, NS = Kit.id + ':';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var scene = $('#scene'), btn = $('#wish-btn'), box = $('#messageBox'), dyn = $('#dynamic-message'); if (!btn || !box || !dyn) return;
  var ps = Array.prototype.slice.call(box.querySelectorAll('p')).filter(function (p) { return p !== dyn; }), h1 = $('h1', box);
  var ORIG = { h: h1 ? h1.textContent : '', lines: ps.map(function (p) { return p.textContent; }), btn: btn.textContent, msgs: (typeof messages !== 'undefined' && Array.isArray(messages)) ? messages.slice() : [dyn.textContent] };
  var OCC = {
    getwell: { name: 'شفاء (الأصلي)' },
    birthday: { name: 'عيد ميلاد', h: 'كل سنة وانت طيب 🎂', lines: ['حضن كبير من دبدوب صغير،', 'في أحلى يوم في السنة'], btn: 'اظهر رسالة عيد الميلاد',
      msgs: ['عقبال ١٠٠ سنة مليانين فرح وضحك.', 'سنة جديدة أحلى من كل اللي فات.', 'يا رب كل أمنياتك تتحقق السنة دي.', 'وجودك هدية لكل اللي حواليك.', 'كل سنة وانت أقرب لكل حاجة بتحلم بيها.'] },
    thanks: { name: 'شكر', h: 'شكرًا من القلب ♥', lines: ['حضن امتنان من دبدوب صغير،', 'علشان اللي عملته مايتنسيش'], btn: 'اظهر رسالة الشكر',
      msgs: ['وجودك فرق معايا أكتر ما تتخيل.', 'ربنا يكرمك زي ما كرمتني.', 'كلمة شكرًا قليلة عليك.', 'مش هنسى وقفتك جنبي أبدًا.'] },
    miss: { name: 'وحشتني', h: 'وحشتني ♥', lines: ['حضن دافئ من دبدوب صغير،', 'لحد ما نتقابل تاني'], btn: 'اظهر الرسالة',
      msgs: ['المكان من غيرك ناقص.', 'بعدّ الأيام لحد ما أشوفك.', 'بفتكرك في كل حاجة حلوة.', 'قريب نتقابل ونعوّض كل اللي فات.'] },
    congrats: { name: 'مبروك', h: 'ألف مبروك 🎉', lines: ['حضن فرحة من دبدوب صغير،', 'انت تستاهل كل خير'], btn: 'اظهر رسالة التهنئة',
      msgs: ['تعبك ماراحش هدر — مبروك!', 'دي أول خطوة وجاي الأحلى.', 'فخور بيك جدًا.', 'عقبال كل نجاح أكبر.'] },
    sorry: { name: 'اعتذار', h: 'أنا آسف ♥', lines: ['حضن اعتذار من دبدوب صغير،', 'علشان زعلك غالي عليّا'], btn: 'اظهر رسالة الاعتذار',
      msgs: ['حقك عليّا، ومش هتتكرر.', 'زعلك مايهونش عليّا.', 'سامحني، انت أغلى من أي خلاف.', 'نبدأ صفحة جديدة؟'] }
  };
  // لينك الكارت: ?o=birthday&to=...&from=...&m=...
  var q = new URLSearchParams(location.search), LINK = q.has('o') || q.has('to') || q.has('from') || q.has('m');
  function opt(k, qk) { if (LINK) { var v = q.get(qk); return v == null ? (k === 'occasion' ? 'getwell' : '') : v.slice(0, 300); } return G(k); }
  function occ() { var o = OCC[opt('occasion', 'o')] ? opt('occasion', 'o') : 'getwell'; return o; }
  function msgs() {
    var mine = String(opt('customMsg', 'm') || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean), o = OCC[occ()];
    if (mine.length && (LINK || G('onlyMine'))) return mine;
    return mine.concat(o.msgs || ORIG.msgs);
  }
  var shown = false, hideT = 0, lastMsg = '';
  function paint() {
    var o = OCC[occ()], to = String(opt('toName', 'to') || '').trim(), from = String(opt('fromName', 'from') || '').trim();
    if (h1) h1.textContent = o.h || ORIG.h;
    var lines = (o.lines || ORIG.lines.slice(0, 2)).slice();
    ps.forEach(function (p, i) { if (i < 2) p.textContent = lines[i] != null ? lines[i] : ORIG.lines[i]; });
    if (ps[2]) { ps[2].textContent = to ? '(' + to + ')' : (occ() === 'getwell' ? ORIG.lines[2] : ''); ps[2].hidden = !ps[2].textContent; }
    var f = $('#cp-from', box); if (!f) { f = document.createElement('p'); f.id = 'cp-from'; box.appendChild(f); }
    f.textContent = from ? '— من ' + from : ''; f.hidden = !from;
    if (!shown) btn.textContent = o.btn || ORIG.btn;
    if (LINK || occ() !== 'getwell' || to) document.title = (o.h || ORIG.h).replace(/[♥🎂🎉]/g, '').trim() + (to ? ' — ' + to : '');
    var m = $('#cp-make'); if (LINK && !m) { m = document.createElement('a'); m.id = 'cp-make'; m.href = location.pathname; m.textContent = 'اعمل كارت زي ده لحد تحبه'; document.body.appendChild(m); }
  }
  var calm = function () { return !G('motion') || !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); };
  // قلوب جوخ صغيرة بتطلع من الحضن
  function hearts() {
    if (!G('hearts') || calm()) return;
    var w = document.createElement('div'); w.className = 'cp-hearts'; w.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < 12; i++) w.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 40 36" style="--x:' + (Math.random() * 260 - 130).toFixed(0) + 'px;--r:' + (Math.random() * 70 - 35).toFixed(0) + 'deg;width:' + (16 + Math.random() * 18).toFixed(0) + 'px;animation-delay:' + (0.35 + Math.random() * 0.9).toFixed(2) + 's"><path d="M20 34C-6 18 0 2 10 2c5 0 8 3 10 7 2-4 5-7 10-7 10 0 16 16-10 32Z"/><path class="st" d="M20 28C3 17 5 7 11 7c4 0 7 4 9 9 2-5 5-9 9-9 6 0 8 10-9 21Z"/></svg>');
    $('.cloth').appendChild(w); setTimeout(function () { w.remove(); }, 4200);
  }
  function hug(on) { if (scene) scene.classList.toggle('hugging', on); }
  function show() {
    var list = msgs(), m = list[Math.floor(Math.random() * list.length)];
    if (list.length > 1) while (m === lastMsg) m = list[Math.floor(Math.random() * list.length)];
    lastMsg = m; dyn.textContent = m; shown = true; paint(); btn.textContent = 'رسالة جديدة';
    clearTimeout(hideT); hug(true); if (navigator.vibrate && !calm() && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) try { navigator.vibrate(40); } catch (_) {}
    var first = !box.classList.contains('show');
    if (!first) { box.classList.remove('swap'); void box.offsetWidth; box.classList.add('swap'); }
    box.classList.add('show'); hearts();
    var d = +G('duration'); if (d > 0) hideT = setTimeout(hide, d * 1000);
    if (first) setTimeout(function () { box.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'nearest' }); }, calm() ? 0 : 450);
  }
  function hide() { box.classList.remove('show', 'swap'); hug(false); }
  btn.addEventListener('click', show);
  var x = document.createElement('button'); x.type = 'button'; x.id = 'cp-close'; x.setAttribute('aria-label', 'اقفل الرسالة');
  x.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';
  x.onclick = function () { clearTimeout(hideT); hide(); btn.focus(); }; box.appendChild(x);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && box.classList.contains('show') && !e.defaultPrevented) { clearTimeout(hideT); hide(); btn.focus(); } });

  function link() {
    var p = new URLSearchParams(); p.set('o', G('occasion'));
    if (String(G('toName')).trim()) p.set('to', String(G('toName')).trim()); if (String(G('fromName')).trim()) p.set('from', String(G('fromName')).trim());
    if (String(G('customMsg')).trim()) p.set('m', String(G('customMsg')).trim());
    return location.origin + location.pathname + '?' + p.toString();
  }
  function shareLink() {
    var u = link(), t = (OCC[G('occasion')].h || ORIG.h);
    if (navigator.share) return navigator.share({ title: t, text: t, url: u }).catch(function () {});
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(u).then(function () { Kit.toast('لينك الكارت اتنسخ — ابعته لأي حد', 'ok', 3500); }, function () { window.prompt('انسخ اللينك:', u); });
    window.prompt('انسخ اللينك:', u);
  }
  function bg(v) { document.documentElement.style.setProperty('--felt', /^#[0-9a-f]{6}$/i.test(v) ? v : '#fdc4d0'); }
  var re = function () { paint(); };
  Kit.define({
    title: 'إعدادات الكارت',
    look: { theme: { default: 'auto', metaDark: '#2a1a2b' }, items: [{ key: 'bg', type: 'color', default: '#fdc4d0', label: 'لون الخلفية', presets: ['#fdc4d0', '#ffe0b2', '#c8e6c9', '#bbdefb', '#e1bee7', '#fff9c4', '#f8bbd0', '#d7ccc8'], apply: bg }], scale: false, motion: true },
    groups: [
      { id: 'card', title: 'الكارت', hint: LINK ? 'انت فاتح كارت مبعوتلك — افتح الصفحة من غير اللينك علشان تعمل كارتك' : 'ظبّط الكارت وابعت لينكه لأي حد', items: [
        { key: 'occasion', type: 'select', default: 'getwell', label: 'المناسبة', options: Object.keys(OCC).map(function (k) { return [k, OCC[k].name]; }), onChange: re },
        { key: 'toName', type: 'text', default: '', label: 'لمين؟', hint: 'الاسم اللي يظهر في الكارت', onChange: re },
        { key: 'fromName', type: 'text', default: '', label: 'من مين؟', hint: 'اختياري — يظهر في آخر الرسالة', onChange: re },
        { key: 'customMsg', type: 'textarea', default: '', label: 'رسايلك الخاصة', hint: 'رسالة في كل سطر — بتتضاف لرسايل المناسبة' },
        { key: 'onlyMine', type: 'toggle', default: false, label: 'رسايلي بس', hint: 'من غير الرسايل الجاهزة', showIf: function (g) { return String(g('customMsg') || '').trim(); } },
        { type: 'action', label: 'ابعت لينك الكارت', hint: 'اللي يفتح اللينك يشوف الكارت بالاسم والمناسبة والرسايل دي', run: shareLink }
      ] },
      { id: 'show', title: 'العرض', items: [
        { key: 'duration', type: 'select', default: '0', label: 'الرسالة تفضل ظاهرة', options: [['8', '8 ثواني'], ['15', '15 ثانية'], ['0', 'لحد ما أقفلها']] },
        { key: 'autoShow', type: 'toggle', default: false, label: 'اظهر الرسالة أول ما الصفحة تفتح' },
        { key: 'hearts', type: 'toggle', default: true, label: 'قلوب طايرة مع الرسالة' }
      ] }
    ],
    install: true
  });
  Kit.on('*', re);
  paint();
  if (LINK || G('autoShow')) setTimeout(show, 900);
  Kit.attach('#cp-edit'); $('#cp-share').addEventListener('click', function () { shareLink(); });
  if (LINK) $('.tools').hidden = true; // اللي وصله كارت يشوف الكارت بس، ومعاه لينك يعمل واحد زيه
  Kit.pwa('sw.js');
  window.CardPlus = { link: link, show: show, hide: hide, occasions: OCC, isLink: LINK };
})();
