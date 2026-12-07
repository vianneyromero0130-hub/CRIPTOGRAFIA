/* =========================================================
   app.js — navegación + ejercicios interactivos
   ========================================================= */
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const num = (el, d = 0) => { const v = parseInt(String(el.value).trim(), 10); return isNaN(v) ? d : v; };
const ints = s => (String(s).match(/-?\d+/g) || []).map(Number);

/* ================= NAVEGACIÓN ================= */
const slides = $$('.slide');
let cur = 0;
// Notas largas que viven en js/notas*.js (clave = data-title de la diapositiva)
if (window.NOTAS) slides.forEach(s => {
  const t = s.dataset.title;
  if (t && NOTAS[t] && !s.querySelector('aside.nota')) { const a = document.createElement('aside'); a.className = 'nota'; a.innerHTML = NOTAS[t]; s.appendChild(a); }
});
function go(i) {
  i = Math.max(0, Math.min(slides.length - 1, i));
  slides[cur].classList.remove('active');
  cur = i; slides[cur].classList.add('active'); slides[cur].scrollTop = 0;
  $('#cnt').textContent = (cur + 1) + ' / ' + slides.length;
  $('#prog').style.width = (100 * (cur + 1) / slides.length) + '%';
  $('#tema').textContent = slides[cur].dataset.tema || '';
  try { history.replaceState(null, '', '#' + (cur + 1)); } catch (e) { }
  if (typeof updNota === 'function') updNota();
}
/* ---- Notas: explicación larga de la diapositiva (botón 📖 o tecla N) ---- */
function notaDe(s) { return s.querySelector('aside.nota'); }
function updNota() {
  const b = $('#bNota'), p = $('#nota'), n = notaDe(slides[cur]);
  if (!b || !p) return;
  b.classList.toggle('has', !!n);
  b.title = n ? 'Esta diapositiva tiene una explicación larga (tecla N)' : 'Esta diapositiva no tiene nota';
  if (n) { $('.cuerpo', p).innerHTML = n.innerHTML; $('.cab b', p).textContent = '📖 Nota: ' + (slides[cur].dataset.title || ''); p.scrollTop = 0; }
  else p.classList.remove('on');
  b.classList.toggle('abierta', p.classList.contains('on'));
}
function toggleNota() {
  const p = $('#nota'); if (!notaDe(slides[cur])) return;
  p.classList.toggle('on'); updNota();
}
$('#bPrev').onclick = () => go(cur - 1);
$('#bNext').onclick = () => go(cur + 1);
$('#bMenu').onclick = () => $('#menu').classList.toggle('on');
$('#bFull').onclick = () => { if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {}); else document.exitFullscreen(); };
document.addEventListener('keydown', e => {
  const t = e.target.tagName; if (t === 'INPUT' || t === 'TEXTAREA' || t === 'SELECT') return;
  if (e.key === 'ArrowRight' || e.key === 'PageDown') go(cur + 1);
  else if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(cur - 1);
  else if (e.key === 'Home') go(0); else if (e.key === 'End') go(slides.length - 1);
  else if (e.key.toLowerCase() === 'm') $('#menu').classList.toggle('on');
  else if (e.key.toLowerCase() === 'n') toggleNota();
  else if (e.key === 'Escape') { $('#menu').classList.remove('on'); $('#nota').classList.remove('on'); updNota(); }
});
$('#bNota').onclick = toggleNota;
$('#nota .cab button').onclick = () => { $('#nota').classList.remove('on'); updNota(); };
(function buildMenu() {
  const box = $('#menuList'); let tema = null, grid = null;
  slides.forEach((s, i) => {
    if (s.dataset.tema !== tema) { tema = s.dataset.tema; box.insertAdjacentHTML('beforeend', `<h3>${esc(tema || '')}</h3><div class="grid g4"></div>`); grid = box.lastElementChild; }
    const t = s.dataset.title || ($('h2', s) || $('h1', s) || {}).textContent || ('Diapositiva ' + (i + 1));
    const a = document.createElement('a'); a.href = '#'; a.innerHTML = `<b>${i + 1}</b>${esc(t.replace(/^\s*[\d.]+\s*/, ''))}`;
    a.onclick = ev => { ev.preventDefault(); $('#menu').classList.remove('on'); go(i); }; grid.appendChild(a);
  });
})();
$$('[data-go]').forEach(b => b.onclick = () => { const t = b.dataset.go; const i = slides.findIndex(s => s.id === t); if (i >= 0) go(i); });

/* ================= PASOS, PREGUNTAS, COPIAR ================= */
function initSteps(root = document) {
  $$('.steps', root).forEach(box => {
    if (box.dataset.ready) return; box.dataset.ready = 1;
    const sts = $$('.st', box);
    sts.forEach((s, i) => { if (!$('.n', s)) s.insertAdjacentHTML('afterbegin', `<span class="n">${i + 1}</span>`); });
    const bar = document.createElement('div'); bar.className = 'ctl'; bar.style.marginTop = '.6vh';
    bar.innerHTML = `<button class="b gr">▶ Siguiente paso</button><button class="b">Ver todos</button><button class="b">↺ Ocultar</button><span class="mut sm"></span>`;
    const [bn, ba, br, lab] = bar.children; const upd = () => { const k = sts.filter(s => s.classList.contains('on')).length; lab.textContent = `Paso ${k} de ${sts.length}`; };
    bn.onclick = () => { const s = sts.find(s => !s.classList.contains('on')); if (s) { s.classList.add('on'); s.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } upd(); };
    ba.onclick = () => { sts.forEach(s => s.classList.add('on')); upd(); };
    br.onclick = () => { sts.forEach(s => s.classList.remove('on')); upd(); };
    box.appendChild(bar); upd();
  });
}
initSteps();
$$('[data-rev]').forEach(b => b.onclick = () => { const t = $('#' + b.dataset.rev); t.classList.toggle('on'); });
$$('.quiz').forEach(q => {
  const fb = document.createElement('div'); fb.className = 'fb'; q.appendChild(fb);
  $$('.op', q).forEach(op => op.onclick = () => {
    $$('.op', q).forEach(o => o.classList.remove('ok', 'bad'));
    const ok = op.hasAttribute('data-ok'); op.classList.add(ok ? 'ok' : 'bad');
    fb.innerHTML = (ok ? '<span class="ok">✔ ¡Correcto!</span> ' : '<span class="bad">✘ No es esa.</span> ') + (op.dataset.why || '');
  });
});
$$('pre.py').forEach(p => {
  const b = document.createElement('button'); b.className = 'copy'; b.textContent = 'Copiar';
  b.onclick = () => { const t = p.innerText.replace(/^Copiar\s*/, '').replace(/\nCopiar$/, ''); navigator.clipboard.writeText(t).then(() => { b.textContent = '¡Copiado!'; setTimeout(() => b.textContent = 'Copiar', 1200); }).catch(() => { b.textContent = 'Selecciona y Ctrl+C'; }); };
  p.appendChild(b);
});

/* ================= helpers de tablas ================= */
const cellRow = (arr, cls = () => '', sub = () => '') => '<div class="cells">' + arr.map((v, i) => `<div class="cell ${cls(i)}">${esc(v)}${sub(i) !== '' ? `<small>${sub(i)}</small>` : ''}</div>`).join('') + '</div>';

/* =========================================================
   GENERADORES DE PASOS (devuelven HTML) — usados por varios
   ========================================================= */
// Euclides: divisiones
function euclidSteps(a, b) {
  const rows = []; let A = a, Bv = b;
  while (Bv !== 0) { const q = Math.floor(A / Bv), r = A % Bv; rows.push({ A, B: Bv, q, r }); A = Bv; Bv = r; }
  return { rows, g: A };
}
function euclidHTML(a, b) {
  if (a < b) [a, b] = [b, a];
  const { rows, g } = euclidSteps(a, b);
  let h = '<table class="tgrid"><tr><th>#</th><th>dividendo</th><th>=</th><th>cociente</th><th>·</th><th>divisor</th><th>+</th><th>resto</th></tr>';
  rows.forEach((r, i) => h += `<tr><td>${i + 1}</td><td>${r.A}</td><td class="e">=</td><td>${r.q}</td><td class="e">·</td><td>${r.B}</td><td class="e">+</td><td class="${r.r === 0 ? 'hl2' : (i === rows.length - 2 ? 'hl' : '')}">${r.r}</td></tr>`);
  h += '</table>';
  h += `<p>El resto llegó a <b>0</b> → el <b>mcd</b> es el último resto que NO fue cero: <b class="ye">mcd(${a}, ${b}) = ${g}</b>. Hicimos <b>${rows.length}</b> divisiones.</p>`;
  return h;
}
// Inverso con Euclides extendido (estilo de la resolución manual)
function inverseHTML(a, m) {
  const a0 = a; a = mod(a, m);
  let h = '';
  if (a0 !== a) h += `<p>Primero achicamos: ${a0} mod ${m} = <b>${a}</b>.</p>`;
  const g = gcd(a, m);
  h += `<p><b>Paso 1 · ¿Existe?</b> mcd(${a}, ${m}) = <b>${g}</b> ${g === 1 ? '→ <span class="ok">sí existe el inverso</span> (son coprimos).' : '→ <span class="bad">NO existe</span>: comparten el factor ' + g + '.'}</p>`;
  if (g !== 1) return h;
  if (a === 1) return h + `<p>El inverso de 1 es 1. ✔</p>`;
  const { rows } = euclidSteps(m, a);
  h += `<p><b>Paso 2 · Euclides (bajando):</b></p><div class="out">` + rows.map(r => `${r.A} = ${r.q}·${r.B} + ${r.r}`).join('<br>') + '</div>';
  const k = rows.findIndex(r => r.r === 1);
  let s = 1, t = -rows[k].q;
  const lines = [`1 = ${rows[k].A} − ${rows[k].q}·${rows[k].B}`];
  for (let j = k - 1; j >= 0; j--) {
    const R = rows[j];
    const ns = t, nt = s - t * R.q;
    lines.push(`1 = ${s}·${R.B} + (${t})·(${R.A} − ${R.q}·${R.B}) = <b>${ns}·${R.A} + (${nt})·${R.B}</b>`);
    s = ns; t = nt;
  }
  h += `<p><b>Paso 3 · Hacia atrás (despejamos el 1):</b></p><div class="out">${lines.join('<br>')}</div>`;
  const x = mod(t, m);
  h += `<p><b>Paso 4 ·</b> El número que acompaña a <b>${a}</b> es <b>${t}</b>. ${t < 0 ? `Como es negativo le sumamos ${m}: ${t} + ${m} = ${x}.` : ''} → <b class="ye">${a}⁻¹ ≡ ${x} (mod ${m})</b></p>`;
  h += `<p><b>Comprobación:</b> ${a}·${x} = ${a * x} = ${Math.floor(a * x / m)}·${m} + <b>${(a * x) % m}</b> ✔</p>`;
  return h;
}
// ax ≡ b (mod m)
function linearHTML(a, b, m) {
  let h = `<p class="formula">${a}x ≡ ${b} (mod ${m})</p>`;
  const g = gcd(a, m);
  h += `<p><b>¿Tiene solución?</b> mcd(${a}, ${m}) = ${g}. `;
  if (mod(b, g) !== 0) return h + `${g} <b>no divide</b> a ${b} → <span class="bad">NO tiene solución</span>. (Por más vueltas que des al reloj de ${m}, ${a}·x nunca cae en ${mod(b, m)}).</p>`;
  h += g === 1 ? `Es 1 → <span class="ok">solución única</span>.</p>` : `${g} divide a ${b} → <span class="ok">tiene ${g} soluciones</span>. Dividimos todo entre ${g}: ${a / g}x ≡ ${b / g} (mod ${m / g}).</p>`;
  const A = a / g, Bb = b / g, M = m / g;
  if (M === 1) return h + `<p>Módulo 1: cualquier x sirve.</p>`;
  const iA = inv(A, M);
  h += `<details><summary>Ver cómo saco el inverso de ${mod(A, M)} mod ${M}</summary>${inverseHTML(A, M)}</details>`;
  const x0 = mod(iA * Bb, M);
  h += `<p><b>Multiplico ambos lados por el inverso</b> (${iA}): x ≡ ${iA}·${Bb} = ${iA * Bb} ≡ <b>${x0}</b> (mod ${M})</p>`;
  const sols = []; for (let k = 0; k < g; k++) sols.push(x0 + k * M);
  h += `<p class="ye"><b>Solución: x ≡ ${sols.join(', ')} (mod ${m})</b></p>`;
  h += `<p class="mut sm">Comprobación: ${sols.map(x => `${a}·${x} = ${a * x} ≡ ${mod(a * x, m)}`).join(' · ')}</p>`;
  return h;
}
// sistema y TCR por sustitución + fórmula
function crtHTML(eqs) {
  let h = '<p><b>Paso 1 · Resolver cada congruencia sola</b> (dejar x solito):</p><div class="out">';
  const rs = [], ms = [];
  for (const { a, b, m } of eqs) {
    if (a === 1 || mod(a, m) === 1) { rs.push(mod(b, m)); ms.push(m); h += `x ≡ ${mod(b, m)} (mod ${m})<br>`; continue; }
    const g = gcd(a, m); if (g !== 1) return h + `</div><p class="bad">${a}x ≡ ${b} (mod ${m}): mcd = ${g}, no se puede despejar con un inverso.</p>`;
    const ia = inv(a, m), x = mod(ia * b, m); rs.push(x); ms.push(m);
    h += `${a}x ≡ ${b} (mod ${m}) → ${a}⁻¹ = ${ia} → x ≡ ${ia}·${b} = ${ia * b} ≡ <b>${x}</b> (mod ${m})<br>`;
  }
  h += '</div>';
  for (let i = 0; i < ms.length; i++) for (let j = i + 1; j < ms.length; j++) if (gcd(ms[i], ms[j]) !== 1) return h + `<p class="bad">${ms[i]} y ${ms[j]} no son coprimos: el TCR normal no aplica.</p>`;
  const N = ms.reduce((p, q) => p * q, 1);
  h += `<p><b>Paso 2 · ¿Módulos coprimos?</b> ${ms.join(', ')} → sí ✔. N = ${ms.join('·')} = <b>${N}</b>. Habrá UNA respuesta entre 0 y ${N - 1}.</p>`;
  h += '<p><b>Paso 3 · Método de sustitución</b> (el de la resolución manual):</p><div class="out">';
  let X = rs[0], P = ms[0], v = 'a';
  h += `x ≡ ${rs[0]} (mod ${ms[0]}) → <b>x = ${P}${v} + ${X}</b><br>`;
  for (let i = 1; i < ms.length; i++) {
    const m = ms[i], r = rs[i], Pm = mod(P, m), rhs = mod(r - X, m), ip = inv(Pm, m), t0 = mod(ip * rhs, m);
    const nv = String.fromCharCode(v.charCodeAt(0) + 1);
    h += `Meto en la siguiente: ${P}${v} + ${X} ≡ ${r} (mod ${m}) → ${P}${v} ≡ ${r} − ${X} ≡ ${rhs} (mod ${m})`;
    if (Pm !== P) h += ` → como ${P} ≡ ${Pm}: ${Pm}${v} ≡ ${rhs}`;
    h += `<br>&nbsp;&nbsp;inverso de ${Pm} mod ${m} = ${ip} → ${v} ≡ ${ip}·${rhs} ≡ <b>${t0}</b> (mod ${m}) → ${v} = ${m}${nv} + ${t0}<br>`;
    h += `&nbsp;&nbsp;x = ${P}(${m}${nv} + ${t0}) + ${X} = <b>${P * m}${nv} + ${P * t0 + X}</b><br>`;
    X = P * t0 + X; P = P * m; v = nv;
  }
  X = mod(X, N);
  h += `</div><p class="formula" style="background:#a8621a55">x ≡ ${X} (mod ${N}) &nbsp;=&nbsp; ${N}p + ${X}</p>`;
  h += '<details><summary><b>Otra forma: fórmula del TCR</b> (x = Σ rᵢ·Nᵢ·Nᵢ⁻¹)</summary><table class="tgrid"><tr><th>rᵢ</th><th>mᵢ</th><th>Nᵢ = N/mᵢ</th><th>Nᵢ mod mᵢ</th><th>Nᵢ⁻¹ mod mᵢ</th><th>rᵢ·Nᵢ·Nᵢ⁻¹</th></tr>';
  let S = 0; rs.forEach((r, i) => { const Ni = N / ms[i], iv = inv(Ni % ms[i], ms[i]); S += r * Ni * iv; h += `<tr><td>${r}</td><td>${ms[i]}</td><td>${Ni}</td><td>${Ni % ms[i]}</td><td>${iv}</td><td>${r * Ni * iv}</td></tr>`; });
  h += `</table><p>Suma = ${S} → ${S} mod ${N} = <b>${mod(S, N)}</b> ✔ (sale lo mismo)</p></details>`;
  h += `<p class="mut sm">Comprobación: ${eqs.map(({ a, b, m }) => `${a}·${X} = ${a * X} ≡ ${mod(a * X, m)} (mod ${m}) ${mod(a * X, m) === mod(b, m) ? '✔' : '✘'}`).join(' · ')}</p>`;
  return { html: h, X, N, rs, ms };
}
// potencias a^k mod n
function powHTML(a, k, n) {
  let h = `<p class="formula">${a}<sup>${k}</sup> mod ${n}</p>`;
  const fm = factorMap(n), ph = phi(n), g = gcd(a, n);
  h += `<p><b>Paso 1 · Factorizo n:</b> ${n} = ${factorStr(n)} ${fm.size === 1 && [...fm.values()][0] === 1 ? '(¡es primo!)' : ''}</p>`;
  h += `<p><b>Paso 2 · φ(${n}):</b> ${fm.size === 1 && [...fm.values()][0] === 1 ? `primo → φ = ${n} − 1 = ${ph}` : [...fm].map(([p, e]) => e > 1 ? `φ(${p}<sup>${e}</sup>)=${p ** e - p ** (e - 1)}` : `φ(${p})=${p - 1}`).join(' · ') + ` → φ(${n}) = <b>${ph}</b>`}</p>`;
  h += `<p><b>Paso 3 · ¿Puedo usar Euler?</b> mcd(${a}, ${n}) = ${g} `;
  let r = k;
  if (g === 1) {
    r = k % ph;
    h += `→ <span class="ok">sí</span>. Euler dice ${a}<sup>${ph}</sup> ≡ 1, o sea, cada ${ph} vueltas el resultado vuelve a 1.</p>`;
    h += `<p><b>Paso 4 · Achico el exponente:</b> ${k} = ${Math.floor(k / ph)}·${ph} + <b>${r}</b> → ${a}<sup>${k}</sup> ≡ (${a}<sup>${ph}</sup>)<sup>${Math.floor(k / ph)}</sup>·${a}<sup>${r}</sup> ≡ 1·${a}<sup>${r}</sup> = <b>${a}<sup>${r}</sup></b></p>`;
  } else h += `→ <span class="bad">no</span> (comparten factores), hago cuadrados directamente.</p>`;
  // cuadrado y multiplica sobre exponente r
  const base = mod(a, n);
  if (r === 0) { h += `<p class="ye"><b>Resultado: 1</b> (todo número coprimo elevado a 0 da 1)</p>`; return h; }
  const bin = r.toString(2);
  h += `<p><b>Paso ${g === 1 ? 5 : 4} · Cuadrado y multiplica:</b> ${r} en binario = <b>${bin}</b> → ${a}<sup>${r}</sup> = ` + bin.split('').reverse().map((c, i) => c === '1' ? `${a}<sup>${2 ** i}</sup>` : null).filter(Boolean).reverse().join('·') + '</p>';
  let pw = base, acc = 1n, tbl = '<table class="tgrid"><tr><th>potencia</th><th>valor mod ' + n + '</th><th>¿la uso?</th></tr>';
  let pB = B(base);
  for (let i = 0; i < bin.length; i++) {
    const use = bin[bin.length - 1 - i] === '1';
    tbl += `<tr><td>${a}<sup>${2 ** i}</sup></td><td class="${use ? 'hl' : ''}">${pB}</td><td>${use ? '✔' : ''}</td></tr>`;
    if (use) acc = acc * pB % B(n);
    pB = pB * pB % B(n);
  }
  tbl += '</table>';
  h += tbl + `<p>Multiplico las marcadas y saco mod ${n} → <b class="ye">${a}<sup>${k}</sup> mod ${n} = ${acc}</b></p>`;
  if (fm.size > 1 && [...fm.values()].every(e => e === 1)) {
    const ps = [...fm.keys()], rr = [];
    let h2 = `<details><summary><b>Otra forma (como en la Tarea 4): Fermat en cada primo + TCR</b></summary><div class="out">`;
    for (const p of ps) {
      const am = a % p;
      if (am === 0) { rr.push(0); h2 += `mod ${p}: ${a} ≡ 0 → resultado 0<br>`; continue; }
      const e = k % (p - 1), v = Number(bpow(am, e, p)); rr.push(v);
      h2 += `mod ${p}: ${a} ≡ ${am}; Fermat → exponente ${k} mod ${p - 1} = ${e} → ${am}<sup>${e}</sup> mod ${p} = <b>${v}</b><br>`;
    }
    h2 += `Junto con TCR: x ≡ ${rr.map((v, i) => `${v} (mod ${ps[i]})`).join(', ')} → <b>${crt(rr, ps)}</b></div></details>`;
    h += h2;
  }
  return h;
}

/* =========================================================
   WIDGETS
   ========================================================= */
const W = {};

// ---------- n(n-1)/2 claves
W.nkeys = el => {
  el.innerHTML = `<label>Personas en el grupo: <b id="nkv">5</b></label><input type="range" min="2" max="60" value="5"><div class="out"></div><svg viewBox="0 0 300 300" style="width:min(300px,90%);display:block;margin:auto"></svg>`;
  const r = $('input', el), o = $('.out', el), sv = $('svg', el);
  const upd = () => {
    const n = +r.value; $('#nkv', el).textContent = n;
    o.innerHTML = `Simétrico (una llave por cada pareja): n(n−1)/2 = ${n}·${n - 1}/2 = <b>${n * (n - 1) / 2}</b> llaves secretas<br>Asimétrico (cada uno su par): <b>${n}</b> pares (pública + privada)`;
    const m = Math.min(n, 16); let s = '';
    const pts = Array.from({ length: m }, (_, i) => [150 + 120 * Math.cos(2 * Math.PI * i / m - Math.PI / 2), 150 + 120 * Math.sin(2 * Math.PI * i / m - Math.PI / 2)]);
    for (let i = 0; i < m; i++) for (let j = i + 1; j < m; j++) s += `<line x1="${pts[i][0]}" y1="${pts[i][1]}" x2="${pts[j][0]}" y2="${pts[j][1]}" stroke="#ffa63d" stroke-opacity=".45"/>`;
    pts.forEach(p => s += `<circle cx="${p[0]}" cy="${p[1]}" r="10" fill="#5cc8ff"/><text x="${p[0]}" y="${p[1] + 4}" text-anchor="middle" font-size="11">🙂</text>`);
    if (n > 16) s += `<text x="150" y="295" text-anchor="middle" fill="#a9b8de" font-size="12">(dibujo solo 16 personas)</text>`;
    sv.innerHTML = s;
  };
  r.oninput = upd; upd();
};

// ---------- conversor de disfraces
W.conv = el => {
  el.innerHTML = `<div class="ctl"><select><option value="t">Texto</option><option value="h">Hexadecimal</option><option value="b">Base64</option><option value="d">Números (decimal)</option></select><input type="text" class="w" style="flex:1" value="Hola"></div><div class="out" style="margin-top:.6vh"></div><div class="tbl" style="overflow-x:auto;margin-top:.6vh"></div>`;
  const s = $('select', el), i = $('input', el), o = $('.out', el), t = $('.tbl', el);
  const upd = () => {
    let b = []; try {
      if (s.value === 't') b = strToBytes(i.value); else if (s.value === 'h') b = hexToBytes(i.value); else if (s.value === 'b') b = b64ToBytes(i.value); else b = ints(i.value).map(x => x & 255);
    } catch (e) { o.innerHTML = '<span class="bad">Eso no es válido en ese formato.</span>'; t.innerHTML = ''; return; }
    o.innerHTML = `<b>Texto:</b> ${esc(vis(b))}<br><b>Decimal (ord):</b> ${b.join(' ')}<br><b>Hexadecimal:</b> ${bytesToHex(b)}<br><b>Base64:</b> ${bytesToB64(b)}`;
    const bb = b.slice(0, 12);
    t.innerHTML = '<table class="tgrid"><tr><th>carácter</th>' + bb.map(x => `<td>${esc(vis([x]))}</td>`).join('') + '</tr><tr><th>decimal</th>' + bb.map(x => `<td>${x}</td>`).join('') + '</tr><tr><th>hex</th>' + bb.map(x => `<td>${x.toString(16).padStart(2, '0')}</td>`).join('') + '</tr><tr><th>bits</th>' + bb.map(x => `<td style="font-size:.8em">${x.toString(2).padStart(8, '0')}</td>`).join('') + '</tr></table>' + (b.length > 12 ? '<span class="mut sm">(muestro los primeros 12 bytes)</span>' : '');
  };
  s.onchange = upd; i.oninput = upd; upd();
};

// ---------- traductor: palabra → números → otra palabra
W.palabra = el => {
  const AB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  el.innerHTML = `<div class="ctl">Escribe una palabra: <input type="text" class="w" value="HOLA" maxlength="12" style="width:9em">
    <span class="mut sm">👇 toca una letra para verla en cámara lenta</span></div>
    <div class="chips" style="display:flex;gap:.5em;flex-wrap:wrap;margin:.6vh 0"></div>
    <div class="out det" style="font-family:inherit;word-break:normal;overflow-wrap:normal"></div>
    <div class="ctl" style="margin-top:.8vh"><b>Ver:</b>
      <button class="b sel" data-v="tabla">📋 Tabla de toda la palabra</button>
      <button class="b" data-v="b64">🧩 Cómo sale el Base64</button>
      <button class="b" data-v="num">🔢 La palabra como UN número</button>
      <button class="b or" data-v="tr">🔐 Convertirla en otra palabra</button></div>
    <div class="out vista" style="margin-top:.6vh;overflow-x:auto"></div>`;
  const inp = $('input', el), chips = $('.chips', el), det = $('.det', el), vista = $('.vista', el);
  let sel = 0, modo = 'tabla', tmode = 'c', k = 3;
  const bits8 = x => x.toString(2).padStart(8, '0');
  const pos = ch => AB.indexOf(ch.toUpperCase());
  function detalle(ch) {
    const p = pos(ch), code = ch.codePointAt(0);
    let h = `<div style="font-size:1.05em">🔎 La letra <b class="ye" style="font-size:1.4em">${esc(ch)}</b></div>`;
    // diccionario 1
    h += `<p style="margin:.6em 0 .2em"><b>Diccionario 1 · el abecedario de clase (A = 0):</b> cuento desde la A empezando en 0.</p><div class="cells" style="flex-wrap:wrap">` +
      AB.split('').map((c, i) => `<div class="cell ${i === p ? 'hl' : (p >= 0 && i < p ? 'hl2' : 'dim')}" style="min-width:1.9em">${c}<small>${i}</small></div>`).join('') + '</div>';
    h += p >= 0 ? `<p>👉 ${esc(ch.toUpperCase())} está en el lugar <b class="ye">${p}</b> (antes de ella hay ${p} letras: ${AB.slice(0, p).split('').join(' ') || 'ninguna'}). Este número se usa en César, afín, Vigenère, congruencias y <b>RSA del examen</b>.</p>`
      : `<p>👉 “${esc(ch)}” no está en el abecedario de 26 letras (si es Ñ, en el alfabeto de 27 va en el lugar 14 y todas las letras desde la O se corren uno).</p>`;
    // diccionario 2
    if (code < 128) {
      const may = code >= 65 && code <= 90, min = code >= 97 && code <= 122;
      h += `<p style="margin:.8em 0 .2em"><b>Diccionario 2 · la tabla ASCII (la que usa la computadora):</b> <code>ord('${esc(ch)}')</code> = <b class="ye">${code}</b></p>`;
      if (may) h += `<p>¿Por qué ${code}? Las mayúsculas empiezan en <b>A = 65</b>, entonces ${ch} = 65 + ${code - 65} = ${code}.</p>`;
      if (min) h += `<p>¿Por qué ${code}? Las minúsculas empiezan en <b>a = 97</b>, entonces ${ch} = 97 + ${code - 97} = ${code}. (¡La minúscula es siempre 32 más que la mayúscula!)</p>`;
      // binario
      const b = bits8(code), vals = [128, 64, 32, 16, 8, 4, 2, 1];
      h += `<p style="margin:.8em 0 .2em"><b>En binario (8 focos, cada uno vale el doble que el de su derecha):</b></p><table class="tgrid"><tr><th>vale</th>${vals.map(v => `<td>${v}</td>`).join('')}</tr><tr><th>foco</th>${b.split('').map(x => `<td class="${x === '1' ? 'hl' : ''}">${x === '1' ? '💡1' : '0'}</td>`).join('')}</tr></table>`;
      const on = vals.filter((v, i) => b[i] === '1');
      h += `<p>Prendo los focos que suman ${code}: <b>${on.join(' + ')} = ${code}</b> → <b class="ye">${b}</b></p>`;
      // hex
      const n1 = b.slice(0, 4), n2 = b.slice(4), d1 = parseInt(n1, 2), d2 = parseInt(n2, 2);
      h += `<p style="margin:.8em 0 .2em"><b>En hexadecimal:</b> parto los 8 bits en dos mitades de 4 y cada mitad es UN símbolo (0-9 y a-f, porque 10=a, 11=b, 12=c, 13=d, 14=e, 15=f):</p><p class="mono"><b>${n1}</b> | <b>${n2}</b> → ${d1} | ${d2} → <b class="ye">${d1.toString(16)}${d2.toString(16)}</b> &nbsp; (comprobación: ${d1}·16 + ${d2} = ${d1 * 16 + d2})</p>`;
    } else {
      const bs = strToBytes(ch);
      h += `<p style="margin:.8em 0 .2em"><b>Diccionario 2:</b> “${esc(ch)}” no está en ASCII (que llega solo hasta 127). En UTF-8 se guarda con <b>${bs.length} bytes</b>: ${bs.join(', ')} → hex <b class="ye">${bytesToHex(bs)}</b>. Por eso el profe suele quitar tildes y Ñ.</p>`;
    }
    return h;
  }
  function vistaHTML(w) {
    const bytes = strToBytes(w);
    if (modo === 'tabla') {
      const chs = Array.from(w);
      return '<table class="tgrid"><tr><th>letra</th>' + chs.map(c => `<td><b>${esc(c)}</b></td>`).join('') + '</tr><tr><th>lugar A=0</th>' + chs.map(c => `<td>${pos(c) >= 0 ? pos(c) : '—'}</td>`).join('') + '</tr><tr><th>ASCII (ord)</th>' + chs.map(c => `<td>${c.codePointAt(0)}</td>`).join('') + '</tr><tr><th>binario</th>' + chs.map(c => `<td style="font-size:.8em">${c.codePointAt(0) < 256 ? bits8(c.codePointAt(0)) : '…'}</td>`).join('') + '</tr><tr><th>hex</th>' + chs.map(c => `<td>${c.codePointAt(0) < 256 ? c.codePointAt(0).toString(16).padStart(2, '0') : '…'}</td>`).join('') + `</tr></table><p>Toda la palabra en hex (pegando los pares): <b class="ye">${bytesToHex(bytes)}</b> · en Base64: <b class="ye">${bytesToB64(bytes)}</b></p><p class="mut sm">Fíjate: “lugar A=0” y “ASCII” son <b>dos diccionarios distintos</b>. En los ejercicios de letras (César, RSA del examen) se usa el lugar; en los de bytes (XOR, hex, Base64) se usa ASCII.</p>`;
    }
    if (modo === 'b64') {
      const bb = bytes.slice(0, 9); if (!bb.length) return '';
      let s = bb.map(bits8).join(''); const pad = (3 - bb.length % 3) % 3;
      while (s.length % 6) s += '0';
      const g = s.match(/.{6}/g);
      let h = `<p><b>Paso 1:</b> escribo los bytes en binario, uno tras otro (8 bits cada uno):</p><p class="mono">${bb.map(x => `<span title="${x}">${bits8(x)}</span>`).join(' ')}</p>`;
      h += `<p><b>Paso 2:</b> corto esa tira en pedazos de <b>6</b> bits (si al final falta, relleno con ceros):</p><p class="mono">${g.join(' ')}</p>`;
      h += `<p><b>Paso 3:</b> cada pedazo de 6 bits es un número de 0 a 63, y lo busco en la tabla Base64 (0-25 = A-Z, 26-51 = a-z, 52-61 = 0-9, 62 = +, 63 = /):</p><table class="tgrid"><tr><th>6 bits</th>${g.map(x => `<td style="font-size:.8em">${x}</td>`).join('')}</tr><tr><th>número</th>${g.map(x => `<td>${parseInt(x, 2)}</td>`).join('')}</tr><tr><th>Base64</th>${g.map(x => `<td class="hl"><b>${B64[parseInt(x, 2)]}</b></td>`).join('')}</tr></table>`;
      h += `<p><b>Paso 4:</b> ${pad ? `como los bytes no eran múltiplo de 3, agrego <b>${'='.repeat(pad)}</b> al final (un “=” por cada byte que faltó)` : 'los bytes eran múltiplo de 3: no hace falta “=”'} → <b class="ye">${bytesToB64(bb)}</b></p><p class="mut sm">¿Por qué de 6 en 6? Porque 2⁶ = 64 símbolos que se pueden escribir en cualquier teclado/correo. 3 bytes (24 bits) = 4 símbolos Base64. ${bytes.length > 9 ? '(Muestro los primeros 9 bytes.)' : ''}</p>`;
      return h;
    }
    if (modo === 'num') {
      const hx = bytesToHex(bytes); if (!hx) return '';
      const big = BigInt('0x' + hx);
      return `<p>En RSA de verdad no se cifra letra por letra: se convierte <b>toda la palabra en UN solo número</b> gigante.</p><p><b>Paso 1:</b> cada letra a su byte en hex: ${Array.from(bytes).map(x => `<b>${x.toString(16).padStart(2, '0')}</b>`).join(' ')}</p><p><b>Paso 2:</b> los pego en fila como si fueran las cifras de un solo número en base 16: <b class="mono">0x${hx}</b></p><p><b>Paso 3:</b> lo paso a decimal: <b class="ye">${big.toString()}</b></p><p class="mut sm">Es como escribir “HOLA” en un sistema donde cada “cifra” vale 256 veces más que la de su derecha: ${Array.from(bytes).map((x, i) => `${x}·256<sup>${bytes.length - 1 - i}</sup>`).join(' + ')}. En Python: <code>int.from_bytes(b"${esc(w)}", "big")</code> y al revés <code>n.to_bytes(${bytes.length}, "big")</code>.</p>`;
    }
    // transformación
    let h = `<div class="ctl"><select class="tm"><option value="c">César: sumar k al lugar (mod 26)</option><option value="x">XOR: con un byte k en ASCII</option><option value="r">RSA: lugar^e mod n (e=53, n=143)</option></select> <span class="kk">k = <input type="number" class="k" value="${k}" style="width:5em"></span></div>`;
    const chs = Array.from(w);
    if (tmode === 'c') {
      const rows = chs.map(c => { const p = pos(c); if (p < 0) return [c, '—', '(no es letra, se queda)', c]; const r = (p + k % 26 + 26) % 26; return [c, p, `(${p} + ${k}) mod 26 = ${r}`, AB[r]]; });
      h += `<table class="tgrid"><tr><th>letra</th><th>lugar</th><th>cuenta</th><th>nueva letra</th></tr>${rows.map(r => `<tr><td><b>${esc(r[0])}</b></td><td>${r[1]}</td><td style="text-align:left">${r[2]}</td><td class="hl"><b>${esc(r[3])}</b></td></tr>`).join('')}</table><p>${esc(w.toUpperCase())} → <b class="ye">${rows.map(r => r[3]).join('')}</b>. Para volver: restar k (mod 26). El “mod 26” es para dar la vuelta: después de Z viene A.</p>`;
    } else if (tmode === 'x') {
      const kk = k & 255;
      const rows = Array.from(bytes).map(b => [b, b ^ kk]);
      h += `<table class="tgrid"><tr><th>letra</th><th>ASCII</th><th>bits</th><th>⊕ k=${kk}</th><th>resultado</th><th>número</th><th>letra nueva</th></tr>${rows.map(r => `<tr><td><b>${esc(vis([r[0]]))}</b></td><td>${r[0]}</td><td class="mono">${bits8(r[0])}</td><td class="mono">${bits8(kk)}</td><td class="mono hl">${bits8(r[1])}</td><td>${r[1]}</td><td class="hl"><b>${esc(vis([r[1]]))}</b></td></tr>`).join('')}</table><p>Resultado en hex: <b class="ye">${bytesToHex(rows.map(r => r[1]))}</b> (por eso los ejercicios dan el cifrado en hex: muchos resultados no son letras que se puedan escribir). ${kk === 32 ? '¡Con k = 32 solo se prende/apaga el foco del 32, que es justo la diferencia entre mayúscula y minúscula!' : 'Prueba k = 32.'}</p>`;
    } else {
      const rows = chs.map(c => { const p = pos(c); if (p < 0) return null; const C = Number(bpow(B(p), 53n, 143n)), back = Number(bpow(B(C), 77n, 143n)); return [c, p, C, back]; }).filter(Boolean);
      h += `<table class="tgrid"><tr><th>letra</th><th>lugar M</th><th>cifrar C = M<sup>53</sup> mod 143</th><th>descifrar C<sup>77</sup> mod 143</th><th>letra</th></tr>${rows.map(r => `<tr><td><b>${esc(r[0])}</b></td><td>${r[1]}</td><td class="hl"><b>${r[2]}</b></td><td>${r[3]}</td><td><b>${AB[r[3]]}</b></td></tr>`).join('')}</table><p>Cifrado: <b class="ye">[${rows.map(r => r[2]).join(', ')}]</b>. Aquí el resultado son <b>números</b> (pueden pasar de 25), por eso en el examen el cifrado viene como lista de números. ${rows.some(r => r[1] < 2) ? 'Mira: la A (0) y la B (1) no cambian nunca, porque 0 y 1 elevados a cualquier cosa siguen igual.' : ''}</p>`;
    }
    return h;
  }
  function upd() {
    const w = inp.value || ' ';
    const chs = Array.from(w); if (sel >= chs.length) sel = 0;
    chips.innerHTML = chs.map((c, i) => `<button class="b ${i === sel ? 'gr' : ''}" data-i="${i}" style="min-width:2.4em;font-size:1.2em">${esc(c === ' ' ? '␣' : c)}</button>`).join('');
    $$('button', chips).forEach(b => b.onclick = () => { sel = +b.dataset.i; upd(); });
    det.innerHTML = detalle(chs[sel]);
    vista.innerHTML = vistaHTML(w);
    const tm = $('.tm', vista);
    if (tm) {
      tm.value = tmode; $('.kk', vista).style.display = tmode === 'r' ? 'none' : '';
      tm.onchange = () => { tmode = tm.value; k = tmode === 'x' ? 32 : 3; upd(); };
      $('.k', vista).onchange = e => { k = parseInt(e.target.value, 10) || 0; upd(); };
    }
  }
  $$('[data-v]', el).forEach(b => b.onclick = () => { modo = b.dataset.v; $$('[data-v]', el).forEach(x => x.classList.toggle('sel', x === b)); upd(); });
  inp.oninput = upd; upd();
};

// ---------- XOR de bits
W.xorbits = el => {
  el.innerHTML = `<div class="ctl">A = <input type="number" min="0" max="255" value="99"> (letra <b class="la"></b>) &nbsp; K = <input type="number" min="0" max="255" value="90"></div><div class="out" style="margin-top:.6vh"></div>`;
  const [ia, ik] = $$('input', el), o = $('.out', el);
  const bits = x => x.toString(2).padStart(8, '0');
  const upd = () => {
    const a = num(ia) & 255, k = num(ik) & 255, c = a ^ k, back = c ^ k;
    $('.la', el).textContent = vis([a]);
    const row = (lbl, x, cls = '') => `<div style="display:flex;gap:.6em;align-items:center"><span style="width:7.5em">${lbl}</span>${bits(x).split('').map(b => `<span class="cell ${cls}" style="min-width:1.6em">${b}</span>`).join('')}<span>= ${x} (0x${x.toString(16).padStart(2, '0')}) '${esc(vis([x]))}'</span></div>`;
    o.innerHTML = row('A (mensaje)', a) + row('K (clave)', k) + '<div style="margin:.2em 0 .2em 8.1em">──── XOR (¿son distintos? → 1) ────</div>' + row('C = A⊕K', c, 'hl') + row('C⊕K', back, 'hl2') + `<p>${back === a ? '<span class="ok">¡Volvimos a A!</span> Hacer XOR dos veces con la misma clave deshace el cifrado.' : ''}</p>`;
  };
  ia.oninput = ik.oninput = upd; upd();
};

// ---------- fuerza bruta de un byte (XOR o suma)
W.brute = el => {
  const pre = JSON.parse(el.dataset.pre || '{}');
  el.innerHTML = `<div class="ctl"><select class="op"><option value="xor">XOR con 1 byte</option><option value="add">Suma mod 256 con 1 byte</option></select>
   <select class="fmt"><option value="b64hex">Base64 → texto hexadecimal → bytes</option><option value="hex">Hexadecimal → bytes</option><option value="b64">Base64 → bytes</option></select>
   <label><input type="checkbox" class="all"> mostrar los 256 intentos</label></div>
   <textarea class="in"></textarea><div class="ctl"><button class="b gr go">🔓 Probar las 256 claves</button></div><div class="pipe out"></div><div class="res" style="max-height:38vh;overflow:auto;margin-top:.6vh"></div>`;
  $('.in', el).value = pre.data || ''; $('.op', el).value = pre.op || 'xor'; $('.fmt', el).value = pre.fmt || 'hex';
  const run = () => {
    const raw = $('.in', el).value.trim(), op = $('.op', el).value, fmt = $('.fmt', el).value, all = $('.all', el).checked;
    let p = '', b;
    try {
      if (fmt === 'b64hex') { const hx = latin(b64ToBytes(raw)); p += `<b>1) Base64 → texto:</b> ${esc(hx)}<br><span class="mut">¡Son puras letras 0-9 a-f! Eso significa que es hexadecimal: falta otra capa.</span><br>`; b = hexToBytes(hx); p += `<b>2) Hex → bytes:</b> ${b.slice(0, 10).join(', ')}… (${b.length} bytes)<br>`; }
      else if (fmt === 'b64') { b = b64ToBytes(raw); p += `<b>1) Base64 → bytes:</b> ${b.slice(0, 10).join(', ')}… (${b.length} bytes)<br>`; }
      else { b = hexToBytes(raw); p += `<b>1) Hex → bytes:</b> ${b.slice(0, 10).join(', ')}… (${b.length} bytes)<br>`; }
    } catch (e) { $('.pipe', el).innerHTML = '<span class="bad">No pude decodificar.</span>'; return; }
    p += `<b>${fmt === 'b64hex' ? 3 : 2}) Probar cada clave k = 0…255:</b> ${op === 'xor' ? 'texto = byte ⊕ k' : 'texto = (byte − k) mod 256 <span class="mut">(si sumaron, para deshacer RESTAMOS)</span>'} y quedarme con el que empiece con <code>crypto{</code> y termine con <code>}</code>.`;
    $('.pipe', el).innerHTML = p;
    let rows = '', found = [];
    for (let k = 0; k < 256; k++) {
      const t = b.map(x => op === 'xor' ? x ^ k : mod(x - k, 256));
      const s = latin(t), ok = s.startsWith('crypto{') && s.endsWith('}');
      if (ok) found.push([k, s]);
      if (all || ok || k < 6) rows += `<tr style="${ok ? 'background:#1d7a55' : ''}"><td>${k}</td><td>0x${k.toString(16).padStart(2, '0')}</td><td class="mono">${esc(vis(t))}</td><td>${ok ? '✔ ¡BANDERA!' : ''}</td></tr>`;
      else if (k === 6) rows += `<tr><td colspan="4" class="mut">… (marca la casilla para ver los 256 intentos) …</td></tr>`;
    }
    $('.res', el).innerHTML = `<table><tr><th>k</th><th>hex</th><th>resultado</th><th></th></tr>${rows}</table>` + (found.length ? `<p class="ok">Clave = ${found[0][0]} (0x${found[0][0].toString(16)}) → <span class="ye">${esc(found[0][1])}</span></p>` : '<p class="bad">Ninguna clave da crypto{…}</p>');
  };
  $('.go', el).onclick = run;
};

// ---------- César
W.cesar = el => {
  el.innerHTML = `<div class="ctl">Texto <input type="text" class="t" value="CRIPTO" style="flex:1"> Alfabeto <select class="al"><option value="26">26 letras (A–Z)</option><option value="27">27 letras (con Ñ)</option></select></div>
  <label>Desplazamiento k = <b class="kv">3</b></label><input type="range" class="k" min="0" max="26" value="3"><div class="map" style="overflow-x:auto"></div><div class="out"></div>
  <div class="ctl" style="margin-top:.5vh"><button class="b or bf">💪 Fuerza bruta: probar todas las k</button></div><div class="bfo out" style="display:none;max-height:28vh;overflow:auto"></div>`;
  const t = $('.t', el), al = $('.al', el), k = $('.k', el);
  const upd = () => {
    const A = al.value === '27' ? AL27 : AL26, n = A.length; k.max = n - 1; const kk = +k.value % n; $('.kv', el).textContent = kk;
    $('.map', el).innerHTML = cellRow([...A], () => '', i => i) + '<div style="text-align:center;font-size:20px">⬇ +' + kk + '</div>' + cellRow([...A].map((_, i) => A[(i + kk) % n]), () => 'hl', i => (i + kk) % n);
    let c = '', exp = []; for (const ch of t.value.toUpperCase()) { const i = A.indexOf(ch); if (i < 0) { c += ch; continue; } const j = (i + kk) % n; c += A[j]; if (exp.length < 6) exp.push(`${ch}(${i}) + ${kk} = ${i + kk}${i + kk >= n ? ` → mod ${n} = ${j}` : ''} → ${A[j]}`); }
    $('.out', el).innerHTML = `<b>Cifrado:</b> <span class="ye">${esc(c)}</span><br><span class="mut sm">${exp.join(' · ')}</span>`;
  };
  t.oninput = al.onchange = k.oninput = upd; upd();
  $('.bf', el).onclick = () => { const A = al.value === '27' ? AL27 : AL26, n = A.length, o = $('.bfo', el); o.style.display = 'block'; let s = ''; for (let kk = 0; kk < n; kk++) s += `k=${kk}: ${esc([...t.value.toUpperCase()].map(ch => { const i = A.indexOf(ch); return i < 0 ? ch : A[mod(i - kk, n)]; }).join(''))}<br>`; o.innerHTML = '<b>Descifrando el texto con cada k posible:</b><br>' + s; };
};

// ---------- Afín
W.afin = el => {
  el.innerHTML = `<div class="ctl">a = <input type="number" class="a" value="5"> b = <input type="number" class="b_" value="9"> <select class="al"><option value="27">27 (con Ñ: A=0…N=13, Ñ=14…Z=26)</option><option value="26">26 (A–Z)</option></select></div>
  <div class="ctl">Texto <input type="text" class="t" value="HOLA" style="flex:1"> <select class="md"><option value="c">Cifrar</option><option value="d">Descifrar</option></select></div><div class="out"></div><div class="map" style="overflow-x:auto;margin-top:.5vh"></div>`;
  const g = c => $(c, el);
  const upd = () => {
    const A = g('.al').value === '27' ? AL27 : AL26, n = A.length, a = num(g('.a')), b = num(g('.b_')), d = gcd(a, n);
    let h = `mcd(${a}, ${n}) = ${d} → ` + (d === 1 ? `<span class="ok">clave válida</span>, a⁻¹ = <b>${inv(a, n)}</b>` : `<span class="bad">clave NO válida</span>: varias letras chocan en la misma (mira las rojas)`);
    const img = [...A].map((_, i) => mod(a * i + b, n)); const cnt = {}; img.forEach(v => cnt[v] = (cnt[v] || 0) + 1);
    g('.map').innerHTML = cellRow([...A], () => '', i => i) + '<div style="text-align:center">⬇ (a·m + b) mod ' + n + '</div>' + cellRow(img.map(v => A[v]), i => cnt[img[i]] > 1 ? 'hl3' : 'hl', i => img[i]);
    let out = '', ex = [];
    if (g('.md').value === 'c') { for (const ch of g('.t').value.toUpperCase()) { const m = A.indexOf(ch); if (m < 0) continue; const c = mod(a * m + b, n); out += A[c]; if (ex.length < 5) ex.push(`${ch}: (${a}·${m} + ${b}) mod ${n} = ${a * m + b} mod ${n} = ${c} → ${A[c]}`); } }
    else if (d === 1) { const ia = inv(a, n); for (const ch of g('.t').value.toUpperCase()) { const c = A.indexOf(ch); if (c < 0) continue; const m = mod(ia * (c - b), n); out += A[m]; if (ex.length < 5) ex.push(`${ch}: ${ia}·(${c} − ${b}) mod ${n} = ${ia * (c - b)} mod ${n} = ${m} → ${A[m]}`); } }
    else out = '(no se puede descifrar con esta a)';
    g('.out').innerHTML = h + `<br><b>Resultado:</b> <span class="ye">${out}</span><br><span class="mut sm">${ex.join('<br>')}</span>`;
  };
  $$('input,select', el).forEach(x => x.oninput = x.onchange = upd); upd();
};

// ---------- Vigenère
W.vig = el => {
  el.innerHTML = `<div class="ctl">Texto <input type="text" class="t" value="HOLAMUNDO" style="flex:1"> Clave <input type="text" class="k" value="PYTHON"> <select class="md"><option value="c">Cifrar</option><option value="d">Descifrar</option></select></div><div class="tb" style="overflow-x:auto"></div><div class="out"></div>`;
  const upd = () => {
    const t = [...$('.t', el).value.toUpperCase()].filter(c => AL26.includes(c)), k = [...$('.k', el).value.toUpperCase()].filter(c => AL26.includes(c)); if (!k.length) return;
    const dec = $('.md', el).value === 'd'; let out = '', r1 = '', r2 = '', r3 = '', r4 = '', r5 = '';
    t.forEach((ch, i) => { const m = AL26.indexOf(ch), kc = k[i % k.length], kv = AL26.indexOf(kc), s = dec ? m - kv : m + kv, c = mod(s, 26); out += AL26[c];
      r1 += `<td>${ch}<br><small>${m}</small></td>`; r2 += `<td>${kc}<br><small>${kv}</small></td>`; r3 += `<td>${s}</td>`; r4 += `<td>${c}</td>`; r5 += `<td class="hl">${AL26[c]}</td>`; });
    $('.tb', el).innerHTML = `<table class="tgrid"><tr><th>${dec ? 'cifrado' : 'mensaje'}</th>${r1}</tr><tr><th>clave (repetida)</th>${r2}</tr><tr><th>${dec ? 'resta' : 'suma'}</th>${r3}</tr><tr><th>mod 26</th>${r4}</tr><tr><th>${dec ? 'mensaje' : 'cifrado'}</th>${r5}</tr></table>`;
    $('.out', el).innerHTML = `<b>Resultado:</b> <span class="ye">${out}</span>`;
  };
  $$('input,select', el).forEach(x => x.oninput = x.onchange = upd); upd();
};

// ---------- frecuencias, IC e IF
W.freq = el => {
  const base = 'LA CRIPTOGRAFIA ES EL ARTE DE ESCRIBIR MENSAJES SECRETOS PARA QUE SOLO LAS PERSONAS QUE CONOCEN LA CLAVE PUEDAN LEERLOS ESTA CIENCIA SE ESTUDIA EN LA CARRERA DE INGENIERIA EN CIBERSEGURIDAD Y ES MUY IMPORTANTE PARA PROTEGER LA INFORMACION DE LAS EMPRESAS Y DE LAS PERSONAS EN INTERNET TODOS LOS DIAS USAMOS CRIPTOGRAFIA SIN DARNOS CUENTA CUANDO ENVIAMOS UN MENSAJE O PAGAMOS CON UNA TARJETA';
  const ces = s => [...s].map(c => AL26.includes(c) ? AL26[(AL26.indexOf(c) + 5) % 26] : c).join('');
  const tra = s => { s = s.replace(/ /g, ''); let o = ''; for (let i = 0; i < s.length; i += 4) { const b = s.slice(i, i + 4); o += b.length === 4 ? b[2] + b[0] + b[3] + b[1] : b; } return o; };
  const vig = s => { const k = 'CIBERSEGURIDADUSFX'; let j = 0; return [...s].map(c => AL26.includes(c) ? AL26[(AL26.indexOf(c) + AL26.indexOf(k[j++ % k.length])) % 26] : c).join(''); };
  el.innerHTML = `<div class="ctl"><button class="b" data-p="0">📄 Texto normal</button><button class="b" data-p="1">🔀 Transposición</button><button class="b" data-p="2">🔁 César (k=5)</button><button class="b" data-p="3">🌀 Vigenère (clave larga)</button></div><textarea class="t" style="min-height:5em"></textarea>
  <div class="hist" style="margin:1.2vh 0 2vh"></div><div class="out"></div>`;
  const P = [base, tra(base), ces(base), vig(base)];
  const upd = () => {
    const s = $('.t', el).value.toUpperCase(), L = [...s].filter(c => AL26.includes(c)), N = L.length; if (N < 2) return;
    const f = {}; L.forEach(c => f[c] = (f[c] || 0) + 1);
    const mx = Math.max(...Object.values(f));
    $('.hist', el).innerHTML = [...AL26].map(c => `<div class="${'AEIOU'.includes(c) ? 'v' : ''}" style="height:${100 * (f[c] || 0) / mx}%"><span>${c}</span></div>`).join('');
    const ic = Object.values(f).reduce((a, v) => a + v * (v - 1), 0) / (N * (N - 1));
    const orden = Object.entries(f).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).map(x => x[0]);
    const top = orden.slice(0, 6), low = orden.slice(-6);
    const IF = top.filter(c => 'EAOSRN'.includes(c)).length + low.filter(c => 'FZJXWK'.includes(c)).length;
    let diag = ic > 0.06 ? (IF >= 7 ? '🔀 <b>Transposición</b> (o texto normal): las letras son las de siempre, solo cambiaron de lugar.' : '🔁 <b>Sustitución monoalfabética</b> (César, afín…): el dibujo de barras es igual pero las letras cambiaron.') : '🌀 <b>Polialfabético</b> (Vigenère con clave larga): las barras quedaron casi parejas.';
    $('.out', el).innerHTML = `Letras: ${N} · <b>IC = ${ic.toFixed(4)}</b> <span class="mut">(español ≈ 0.0775 · aleatorio ≈ 0.038)</span><br>Las 6 más frecuentes: <b>${top.join(' ')}</b> (de EAOSRN hay ${top.filter(c => 'EAOSRN'.includes(c)).length}) · Las 6 menos: <b>${low.join(' ')}</b> (de FZJXWK hay ${low.filter(c => 'FZJXWK'.includes(c)).length}) → <b>IF = ${IF}</b> de 12<br>Diagnóstico: ${diag}`;
  };
  $$('[data-p]', el).forEach(b => b.onclick = () => { $('.t', el).value = P[+b.dataset.p]; upd(); });
  $('.t', el).oninput = upd; $('.t', el).value = P[0]; upd();
};

// ---------- Playfair
W.playfair = el => {
  el.innerHTML = `<div class="ctl">Clave <input type="text" class="k" value="PYTHON"> Mensaje <input type="text" class="m" value="HOLA FACULTAD TECNOLOGIA" style="flex:1"></div><div class="row"><div class="mx"></div><div class="col"><div class="pairs cells"></div><div class="out exp"></div></div></div>`;
  let M = [];
  const pos = c => { for (let r = 0; r < 5; r++) for (let q = 0; q < 5; q++) if (M[r][q] === c) return [r, q]; };
  const draw = (hl = []) => { $('.mx', el).innerHTML = '<table class="tgrid">' + M.map((row, r) => '<tr>' + row.map((c, q) => `<td class="${hl.some(h => h[0] === r && h[1] === q && h[2] === 1) ? 'hl' : hl.some(h => h[0] === r && h[1] === q && h[2] === 2) ? 'hl2' : ''}" style="font-size:1.2em;min-width:2.2em">${c === 'I' ? 'I/J' : c}</td>`).join('') + '</tr>').join('') + '</table>'; };
  const upd = () => {
    const A = 'ABCDEFGHIKLMNOPQRSTUVWXYZ'; let seq = '';
    for (const c of ($('.k', el).value + A).toUpperCase().replace(/J/g, 'I')) if (A.includes(c) && !seq.includes(c)) seq += c;
    M = [0, 1, 2, 3, 4].map(r => [...seq.slice(r * 5, r * 5 + 5)]);
    const t = [...$('.m', el).value.toUpperCase().replace(/J/g, 'I')].filter(c => A.includes(c)); const pr = [];
    for (let i = 0; i < t.length;) { const a = t[i]; let b = t[i + 1]; if (!b) { pr.push([a, 'X']); i++; } else if (a === b) { pr.push([a, 'X']); i++; } else { pr.push([a, b]); i += 2; } }
    const encp = ([a, b]) => { const [r1, c1] = pos(a), [r2, c2] = pos(b); if (r1 === r2) return [M[r1][(c1 + 1) % 5], M[r2][(c2 + 1) % 5], 'misma FILA → cada una toma la de su DERECHA']; if (c1 === c2) return [M[(r1 + 1) % 5][c1], M[(r2 + 1) % 5][c2], 'misma COLUMNA → cada una toma la de ABAJO']; return [M[r1][c2], M[r2][c1], 'RECTÁNGULO → cada una se queda en su fila y toma la columna de la otra']; };
    draw();
    $('.pairs', el).innerHTML = pr.map((p, i) => { const e = encp(p); return `<div class="cell" data-i="${i}" style="cursor:pointer">${p.join('')}<small>${e[0]}${e[1]}</small></div>`; }).join('');
    $('.exp', el).innerHTML = `<b>Cifrado:</b> <span class="ye">${pr.map(p => encp(p).slice(0, 2).join('')).join(' ')}</span><br><span class="mut sm">👆 Toca un par para ver la regla.</span>`;
    $$('.pairs .cell', el).forEach(c => c.onclick = () => { const p = pr[+c.dataset.i], e = encp(p), [r1, c1] = pos(p[0]), [r2, c2] = pos(p[1]), [r3, c3] = pos(e[0]), [r4, c4] = pos(e[1]); draw([[r1, c1, 1], [r2, c2, 1], [r3, c3, 2], [r4, c4, 2]]); $('.exp', el).innerHTML = `<b>${p.join('')} → ${e[0]}${e[1]}</b>: ${e[2]}.<br><span class="or">Naranja</span> = letras originales · <span class="gr">verde</span> = letras cifradas.`; });
  };
  $$('input', el).forEach(x => x.oninput = upd); upd();
};

// ---------- transposición columnar simple / doble
W.transp = el => {
  const pre = JSON.parse(el.dataset.pre || '{}');
  el.innerHTML = `<div class="ctl">Mensaje <input type="text" class="m" style="flex:1"></div><div class="ctl">Clave 1 <input type="text" class="k1"> <label><input type="checkbox" class="dbl"> doble transposición</label> Clave 2 <input type="text" class="k2"></div><div class="tb"></div>`;
  $('.m', el).value = pre.m || 'HOLA FACULTAD TECNOLOGIA'; $('.k1', el).value = pre.k1 || 'PYTHON'; $('.k2', el).value = pre.k2 || ''; $('.dbl', el).checked = !!pre.k2;
  const table = (msg, key, n) => {
    const k = key.length, ord = ordenClave(key), rank = []; ord.forEach((c, i) => rank[c] = i + 1);
    let h = `<h3>Ronda ${n}: clave “${esc(key)}” (${k} columnas)</h3><table class="tgrid"><tr>${[...key].map(c => `<th>${c}</th>`).join('')}</tr><tr>${rank.map(r => `<td class="hl2"><b>${r}</b></td>`).join('')}</tr>`;
    for (let i = 0; i < msg.length; i += k) h += '<tr>' + [...key].map((_, j) => `<td>${msg[i + j] || ''}</td>`).join('') + '</tr>';
    h += '</table>';
    const parts = ord.map(c => { let s = ''; for (let i = c; i < msg.length; i += k) s += msg[i]; return `<b>${key[c]}${rank[c]}</b>:${s}`; });
    const out = transponer(msg, key);
    h += `<p class="sm">Leo las columnas en el orden de los números verdes (orden alfabético de las letras de la clave; si una letra se repite, primero la de la izquierda):<br>${parts.join(' · ')}</p><div class="out">Resultado ronda ${n}: <b>${out}</b></div>`;
    return [h, out];
  };
  const upd = () => {
    const m = $('.m', el).value.toUpperCase().replace(/[^A-ZÑ]/g, ''), k1 = $('.k1', el).value.toUpperCase().replace(/[^A-ZÑ]/g, ''), k2 = $('.k2', el).value.toUpperCase().replace(/[^A-ZÑ]/g, '');
    if (!m || !k1) return;
    let [h, r1] = table(m, k1, 1);
    h = `<p class="sm">Mensaje sin espacios: <b>${m}</b> (${m.length} letras)</p>` + h;
    if ($('.dbl', el).checked && k2) {
      const [h2, r2] = table(r1, k2, 2); h += h2;
      const g = gcd(k1.length, k2.length);
      h += `<div class="card ${g === 1 ? 'kid' : 'warn'}" style="margin-top:.6vh"><b>¿Claves válidas?</b> Largo clave 1 = ${k1.length}, largo clave 2 = ${k2.length}, mcd(${k1.length}, ${k2.length}) = <b>${g}</b> → ${g === 1 ? '<span class="ok">SON COPRIMOS: claves válidas ✔</span>' : '<span class="bad">NO son coprimos: el desorden se repetiría con un período corto ✘</span>'}</div>`;
      h += `<p class="formula" style="background:#a8621a55">Cifrado final: ${r2}</p>`;
    }
    $('.tb', el).innerHTML = h;
  };
  $$('input', el).forEach(x => x.oninput = x.onchange = upd); upd();
};

// ---------- reloj modular
W.clock = el => {
  el.innerHTML = `<div class="ctl">Número <input type="number" class="a" value="17"> mod <input type="number" class="n" value="6" min="2" max="30"> <button class="b gr go">▶ Contar</button></div><svg viewBox="0 0 260 260" style="width:min(260px,80%);display:block;margin:.5vh auto"></svg><div class="out"></div>`;
  const sv = $('svg', el);
  const draw = (n, at) => { let s = '<circle cx="130" cy="130" r="112" fill="#14244d" stroke="#4d6fc2" stroke-width="3"/>'; for (let i = 0; i < n; i++) { const an = 2 * Math.PI * i / n - Math.PI / 2, x = 130 + 92 * Math.cos(an), y = 130 + 92 * Math.sin(an); s += `<circle cx="${x}" cy="${y}" r="${i === at ? 15 : 12}" fill="${i === at ? '#ffa63d' : '#2a4a96'}"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="${n > 20 ? 10 : 13}" fill="#fff" font-weight="700">${i}</text>`; } const an = 2 * Math.PI * at / n - Math.PI / 2; s += `<line x1="130" y1="130" x2="${130 + 66 * Math.cos(an)}" y2="${130 + 66 * Math.sin(an)}" stroke="#ffd84d" stroke-width="5" stroke-linecap="round"/><circle cx="130" cy="130" r="7" fill="#ffd84d"/>`; sv.innerHTML = s; };
  let timer = null;
  const run = () => {
    clearInterval(timer); const a = num($('.a', el)), n = Math.max(2, Math.min(30, num($('.n', el), 6))); let i = 0; const steps = Math.min(Math.abs(a), 200);
    timer = setInterval(() => { draw(n, i % n); $('.out', el).innerHTML = `Paso ${i} de ${a}…`; if (i >= steps) { clearInterval(timer); const r = mod(a, n); draw(n, r); $('.out', el).innerHTML = `${a} = ${Math.floor(a / n)}·${n} + <b>${r}</b> → di <b>${Math.floor(a / n)}</b> vueltas completas y quedé en <b class="ye">${r}</b>. Por eso <b>${a} mod ${n} = ${r}</b> y decimos <b>${a} ≡ ${r} (mod ${n})</b>.`; } i++; }, Math.max(25, 900 / (steps + 1)));
  };
  $('.go', el).onclick = run; draw(6, 0);
};

// ---------- Euclides / MCD
W.euclid = el => {
  el.innerHTML = `<div class="ctl">a = <input type="number" class="a" value="240"> b = <input type="number" class="b_" value="72"> <button class="b gr">Calcular</button></div><div class="out" style="margin-top:.6vh"></div>`;
  const run = () => { const a = Math.abs(num($('.a', el))), b = Math.abs(num($('.b_', el))); if (!a || !b) return; $('.out', el).innerHTML = euclidHTML(a, b) + `<p class="mut sm">Comparación: ${a} = ${factorStr(a)} y ${b} = ${factorStr(b)} (factorizar es fácil con números chicos, imposible con números de 200 cifras).</p>`; };
  $('button', el).onclick = run; $$('input', el).forEach(i => i.oninput = run); run();
};

// ---------- tabla de multiplicar mod m (inverso por fuerza bruta)
W.invtable = el => {
  el.innerHTML = `<div class="ctl">a = <input type="number" class="a" value="9"> m = <input type="number" class="m" value="25" max="60"></div><div class="tb" style="overflow-x:auto;margin-top:.6vh"></div>`;
  const upd = () => { const a = num($('.a', el)), m = Math.min(60, Math.max(2, num($('.m', el), 2))); const xs = Array.from({ length: m }, (_, x) => x); const v = xs.map(x => mod(a * x, m)); const w = v.indexOf(1);
    $('.tb', el).innerHTML = `<p class="sm">Fila de arriba: x · Fila de abajo: ${a}·x mod ${m}. Busco el <b>1</b>.</p>` + cellRow(xs.map(String), i => i === w ? 'hl2' : '') + cellRow(v.map(String), i => i === w ? 'hl2' : (v[i] === 0 ? 'dim' : '')) + (w >= 0 ? `<p class="ok">x = ${w}: ${a}·${w} = ${a * w} ≡ 1 (mod ${m}) → ${a}⁻¹ = ${w}</p>` : `<p class="bad">Nunca sale 1 → ${a} no tiene inverso mod ${m} (mcd = ${gcd(a, m)}).</p>`); };
  $$('input', el).forEach(i => i.oninput = upd); upd();
};

// ---------- inverso con Euclides extendido
W.inverse = el => {
  el.innerHTML = `<div class="ctl">Inverso de a = <input type="number" class="a" value="9"> módulo m = <input type="number" class="m" value="25"> <button class="b gr">Resolver paso a paso</button>
  <span class="mut sm">Prueba: 9 y 23 · 5 y 27 · 7 y 120 · 3 y 7</span></div><div class="out" style="margin-top:.6vh"></div>`;
  const run = () => { const a = num($('.a', el)), m = num($('.m', el)); if (m < 2) return; $('.out', el).innerHTML = inverseHTML(a, m); };
  $('button', el).onclick = run; run();
};

// ---------- congruencia lineal
W.linear = el => {
  el.innerHTML = `<div class="ctl"><input type="number" class="a" value="4">x ≡ <input type="number" class="b_" value="6"> (mod <input type="number" class="m" value="10">) <button class="b gr">Resolver</button></div><div class="out" style="margin-top:.6vh"></div>`;
  const run = () => { const m = num($('.m', el)); if (m < 2) return; $('.out', el).innerHTML = linearHTML(mod(num($('.a', el)), m), mod(num($('.b_', el)), m), m); };
  $('button', el).onclick = run; run();
};

// ---------- sistema TCR
const SYS = { p2: [[3, 5, 7], [2, 6, 11], [4, 6, 13]], fin: [[5, 2, 9], [7, 3, 11], [8, 3, 13]], clase: [[7, 5, 11], [4, 3, 9]], tcr: [[1, 2, 3], [1, 3, 5], [1, 2, 7]], t4: [[1, 2, 11], [1, 7, 13], [1, 1, 17]] };
function sysUI(el, onRun, pre = 'p2') {
  el.insertAdjacentHTML('afterbegin', `<div class="ctl"><b>Ejemplos:</b><button class="b" data-s="p2">2do Parcial</button><button class="b" data-s="fin">Final (e)</button><button class="b" data-s="clase">Clase (84)</button><button class="b" data-s="tcr">x≡2,3,2</button><button class="b" data-s="t4">Tarea 4 (X1)</button></div><div class="eqs"></div><div class="ctl"><button class="b add">＋ congruencia</button><button class="b go gr">Resolver paso a paso</button></div>`);
  const box = $('.eqs', el);
  const set = arr => { box.innerHTML = arr.map(([a, b, m]) => `<div class="ctl eq"><input type="number" value="${a}">x ≡ <input type="number" value="${b}"> (mod <input type="number" value="${m}">) <button class="b rm" title="quitar">✕</button></div>`).join(''); $$('.rm', box).forEach(r => r.onclick = () => r.parentElement.remove()); };
  const get = () => $$('.eq', box).map(d => { const [a, b, m] = $$('input', d).map(i => num(i)); return { a: mod(a, m), b: mod(b, m), m }; });
  $$('[data-s]', el).forEach(b => b.onclick = () => { set(SYS[b.dataset.s]); onRun(get()); });
  $('.add', el).onclick = () => { box.insertAdjacentHTML('beforeend', `<div class="ctl eq"><input type="number" value="1">x ≡ <input type="number" value="0"> (mod <input type="number" value="5">) <button class="b rm">✕</button></div>`); $$('.rm', box).forEach(r => r.onclick = () => r.parentElement.remove()); };
  $('.go', el).onclick = () => onRun(get());
  set(SYS[pre]);
  return get;
}
W.crt = el => {
  const out = document.createElement('div'); out.className = 'out'; out.style.marginTop = '.6vh'; el.appendChild(out);
  const get = sysUI(el, eqs => { out.innerHTML = crtHTML(eqs).html; }, el.dataset.pre || 'p2');
  out.innerHTML = crtHTML(get()).html;
};

// ---------- cifrado por sistema de congruencias (Tarea 3 / 2do parcial)
W.congcif = el => {
  const out = document.createElement('div'); el.appendChild(out);
  out.innerHTML = `<div class="ctl" style="margin-top:.6vh">Mensaje <input type="text" class="msg" value="HOLA" style="width:10em"><button class="b or enc">🔒 Cifrar</button></div>
   <div class="ctl">Arreglo cifrado <input type="text" class="cif w" style="flex:1" value="351, 337, 339, 353, 346, 336, 347, 348, 333, 350, 335, 341, 333, 344, 335, 350, 341, 348, 352, 347"><button class="b gr dec">🔓 Descifrar</button></div><div class="res out"></div>`;
  let st = null;
  const get = sysUI(el, eqs => { st = crtHTML(eqs); $('.res', el).innerHTML = `<b>Llave K = ${st.X}</b>, módulo N = ${st.N}. Soluciones particulares: ${st.rs.map((r, i) => `x≡${r} (mod ${st.ms[i]})`).join(', ')}`; }, 'p2');
  st = crtHTML(get());
  el.insertBefore(out, null);
  $('.enc', el).onclick = () => { st = crtHTML(get()); const L = [...$('.msg', el).value.toUpperCase()].filter(c => AL26.includes(c)); const C = L.map(c => (AL26.indexOf(c) + st.X) % st.N);
    $('.res', el).innerHTML = `Llave K = <b>${st.X}</b>, N = <b>${st.N}</b>. Fórmula: <b>C = (M + K) mod N</b><br>` + L.map((c, i) => `${c}(${AL26.indexOf(c)}) + ${st.X} = ${AL26.indexOf(c) + st.X} → mod ${st.N} = <b>${C[i]}</b>`).join('<br>') + `<br><b>Cifrado:</b> <span class="ye">[${C.join(', ')}]</span>`; $('.cif', el).value = C.join(', '); };
  $('.dec', el).onclick = () => { st = crtHTML(get()); const C = ints($('.cif', el).value); let txt = '', rows = '';
    C.forEach(c => { const res = st.rs.map((r, i) => mod(c - r, st.ms[i])); const M = crt(res, st.ms); txt += M < 26 ? AL26[M] : '?'; rows += `<tr><td>${c}</td>${res.map((v, i) => `<td>(${c}−${st.rs[i]}) mod ${st.ms[i]} = <b>${v}</b></td>`).join('')}<td class="hl">${M}</td><td class="hl2">${M < 26 ? AL26[M] : '?'}</td></tr>`; });
    $('.res', el).innerHTML = `<p>Para cada número: resto su solución particular en cada módulo, y junto todo con el TCR (como la Tarea 3).</p><div style="overflow-x:auto;max-height:40vh"><table class="tgrid"><tr><th>C</th>${st.ms.map((m, i) => `<th>Mᵢ = (C − ${st.rs[i]}) mod ${m}</th>`).join('')}<th>TCR → M</th><th>letra</th></tr>${rows}</table></div><p class="formula" style="background:#1d7a5555">Mensaje: ${txt}</p><p class="mut sm">Atajo para comprobar: (C − K) mod N da lo mismo: ${C.slice(0, 6).map(c => mod(c - st.X, st.N)).join(', ')}…</p>`; };
};

// ---------- φ de Euler (cuadrícula)
W.phi = el => {
  el.innerHTML = `<div class="ctl">n = <input type="number" class="n" value="15" min="2" max="200"></div><div class="g cells" style="margin-top:.6vh"></div><div class="out"></div>`;
  const upd = () => { const n = Math.max(2, Math.min(200, num($('.n', el), 2))); const xs = Array.from({ length: n }, (_, i) => i + 1);
    $('.g', el).innerHTML = xs.map(x => `<div class="cell ${gcd(x, n) === 1 ? 'hl2' : 'dim'}">${x}</div>`).join('');
    const fm = factorMap(n), pr = fm.size === 1 && [...fm.values()][0] === 1;
    $('.out', el).innerHTML = `Verdes = números de 1 a ${n} que no comparten ningún factor con ${n}. Son <b class="ye">φ(${n}) = ${phi(n)}</b>.<br>${n} = ${factorStr(n)} → ${pr ? `primo: φ = ${n} − 1` : [...fm].map(([p, e]) => e > 1 ? `φ(${p}<sup>${e}</sup>) = ${p}<sup>${e}</sup> − ${p}<sup>${e - 1}</sup> = ${p ** e - p ** (e - 1)}` : `φ(${p}) = ${p - 1}`).join(' · ') + ` → multiplico: ${phi(n)}`}`; };
  $('.n', el).oninput = upd; upd();
};

// ---------- potencias modulares
W.pow = el => {
  el.innerHTML = `<div class="ctl"><b>Ejemplos:</b><button class="b" data-e="8,222,15">8²²² mod 15</button><button class="b" data-e="3,100,7">3¹⁰⁰ mod 7</button><button class="b" data-e="2,1000,1001">2¹⁰⁰⁰ mod 1001</button><button class="b" data-e="123,45,77">123⁴⁵ mod 77</button></div>
  <div class="ctl"><input type="number" class="a" value="8"><sup>exp</sup><input type="number" class="k" value="222"> mod <input type="number" class="n" value="15"> <button class="b gr go">Resolver</button></div><div class="out" style="margin-top:.6vh"></div>`;
  const run = () => { const a = num($('.a', el)), k = num($('.k', el)), n = num($('.n', el)); if (n < 2 || k < 0 || n > 1e9) return; $('.out', el).innerHTML = powHTML(a, k, n); };
  $$('[data-e]', el).forEach(b => b.onclick = () => { const [a, k, n] = b.dataset.e.split(','); $('.a', el).value = a; $('.k', el).value = k; $('.n', el).value = n; run(); });
  $('.go', el).onclick = run; run();
};

// ---------- laboratorio RSA
W.rsa = el => {
  el.innerHTML = `<div class="ctl"><b>Ejemplos:</b><button class="b" data-r="11,13,53">Final ej.2 (p=11,q=13)</button><button class="b" data-r="13,17,5">Final ej.1 (13,17,e=5)</button><button class="b" data-r="211,223,1003">Final ej.3 (211,223)</button><button class="b" data-r="59,61,7">Tarea 4 (59,61)</button></div>
  <div class="ctl">p = <input type="number" class="p" value="11"> q = <input type="number" class="q" value="13"> e = <input type="number" class="e" value="53"> <span class="mut sm">o el e número</span> <input type="number" class="pos" placeholder="posición" style="width:6em"><button class="b gr go">Generar claves</button></div>
  <div class="keys out"></div>
  <div class="ctl" style="margin-top:.6vh">Palabra (A=0…Z=25) <input type="text" class="w" value="CLAVE" style="width:10em"><button class="b or enc">🔒 Cifrar</button> Números <input type="text" class="c" style="flex:1" value=""><button class="b gr dec">🔓 Descifrar</button></div><div class="res out"></div>`;
  let K = null;
  const gen = () => {
    const p = num($('.p', el)), q = num($('.q', el)); let h = '';
    if (!isPrimeSmall(p) || !isPrimeSmall(q)) { $('.keys', el).innerHTML = `<span class="bad">p y q deben ser primos. ${!isPrimeSmall(p) ? p + ' = ' + factorStr(p) : ''} ${!isPrimeSmall(q) ? q + ' = ' + factorStr(q) : ''}</span>`; K = null; return; }
    const n = p * q, ph = (p - 1) * (q - 1);
    const valid = []; for (let e = 2; e < ph; e++) if (gcd(e, ph) === 1) valid.push(e);
    let e = num($('.e', el)); const pos = num($('.pos', el));
    if (pos > 0) { e = valid[pos - 1]; $('.e', el).value = e; }
    h += `<b>1)</b> n = p·q = ${p}·${q} = <b>${n}</b><br><b>2)</b> φ(n) = (p−1)(q−1) = ${p - 1}·${q - 1} = <b>${ph}</b><br>`;
    h += `<b>3)</b> Exponentes válidos (1 &lt; e &lt; ${ph} y mcd(e, ${ph}) = 1): hay <b>${valid.length}</b> → <span class="sm">${valid.slice(0, 60).join(', ')}${valid.length > 60 ? ' …' : ''}</span><br>`;
    if (gcd(e, ph) !== 1 || e <= 1 || e >= ph) { h += `<span class="bad">e = ${e} NO es válido: mcd(${e}, ${ph}) = ${gcd(e, ph)}.</span>`; $('.keys', el).innerHTML = h; K = { n, e, d: null, ph, p, q }; return; }
    const d = inv(e, ph);
    h += `<b>4)</b> e = <b>${e}</b> ${pos > 0 ? `(el válido número ${pos})` : ''} ✔ mcd(${e}, ${ph}) = 1<br><b>5)</b> d = e⁻¹ mod φ = <b class="ye">${d}</b> → comprobación: ${e}·${d} = ${e * d} = ${Math.floor(e * d / ph)}·${ph} + ${(e * d) % ph} ✔ ${e === d ? '<span class="pk">(¡aquí e = d!)</span>' : ''}`;
    h += `<details><summary>Ver Euclides extendido para d</summary>${inverseHTML(e, ph)}</details>`;
    h += `<p>🔓 Clave pública (e, n) = <b>(${e}, ${n})</b> · 🔑 Clave privada (d, n) = <b>(${d}, ${n})</b></p>`;
    $('.keys', el).innerHTML = h; K = { n, e, d, ph, p, q };
  };
  $$('[data-r]', el).forEach(b => b.onclick = () => { const [p, q, e] = b.dataset.r.split(','); $('.p', el).value = p; $('.q', el).value = q; $('.e', el).value = e; $('.pos', el).value = ''; gen(); });
  $('.go', el).onclick = gen;
  $('.enc', el).onclick = () => { if (!K) gen(); if (!K) return; const L = [...$('.w', el).value.toUpperCase()].filter(c => AL26.includes(c)); const C = L.map(c => Number(bpow(AL26.indexOf(c), K.e, K.n)));
    $('.res', el).innerHTML = L.map((c, i) => `${c} → M = ${AL26.indexOf(c)} → ${AL26.indexOf(c)}<sup>${K.e}</sup> mod ${K.n} = <b>${C[i]}</b>`).join('<br>') + `<br><b>Cifrado:</b> <span class="ye">[${C.join(', ')}]</span>`; $('.c', el).value = C.join(', '); };
  $('.dec', el).onclick = () => { if (!K) gen(); if (!K || !K.d) return; const C = ints($('.c', el).value); const M = C.map(c => Number(bpow(c, K.d, K.n)));
    $('.res', el).innerHTML = C.map((c, i) => `${c}<sup>${K.d}</sup> mod ${K.n} = <b>${M[i]}</b> → ${M[i] < 26 ? AL26[M[i]] : '?'}`).join('<br>') + `<br><b>Mensaje:</b> <span class="ye">${M.map(m => m < 26 ? AL26[m] : '?').join('')}</span>`; };
  gen();
};

// ---------- ¿qué pasa con un e NO válido? (colisiones)
W.colision = el => {
  el.innerHTML = `<div class="ctl">n = 143 (p=11, q=13), φ = 120 · e = <input type="number" class="e" value="2"> <button class="b gr">Cifrar las 26 letras</button></div><div class="out" style="margin-top:.6vh"></div>`;
  const run = () => { const e = num($('.e', el)), n = 143, ph = 120; const c = [...AL26].map((_, m) => Number(bpow(m, e, n))); const grp = {}; c.forEach((v, m) => (grp[v] = grp[v] || []).push(AL26[m]));
    const col = Object.entries(grp).filter(([, v]) => v.length > 1);
    $('.out', el).innerHTML = `mcd(${e}, 120) = ${gcd(e, ph)} → ${gcd(e, ph) === 1 ? '<span class="ok">e válido</span>' : '<span class="bad">e NO válido</span>'}<br>` + cellRow([...AL26], m => col.some(([, v]) => v.includes(AL26[m])) ? 'hl3' : '', m => c[m]) + (col.length ? `<p class="bad">Choques: ${col.map(([k, v]) => `${v.join(' y ')} → ${k}`).join(' · ')}. Si dos letras dan el mismo número, al descifrar no sabes cuál era: por eso e debe ser coprimo con φ(n).</p>` : '<p class="ok">Ninguna letra choca con otra.</p>'); };
  $('button', el).onclick = run; run();
};

// ---------- RSA descifrando con TCR (final ej.1)
W.rsatcr = el => {
  el.innerHTML = `<div class="ctl">p = <input type="number" class="p" value="13"> q = <input type="number" class="q" value="17"> e = <input type="number" class="e" value="5"> cifrado = <input type="text" class="c" value="163, 140, 215" style="flex:1"><button class="b gr">Resolver</button></div><div class="out" style="margin-top:.6vh"></div>`;
  const run = () => {
    const p = num($('.p', el)), q = num($('.q', el)), e = num($('.e', el)), C = ints($('.c', el).value), n = p * q, ph = (p - 1) * (q - 1), d = inv(e, ph);
    if (d === null) { $('.out', el).innerHTML = '<span class="bad">e no tiene inverso módulo φ.</span>'; return; }
    let h = `<b>φ(n)</b> = ${p - 1}·${q - 1} = ${ph} · <b>d</b> = ${e}⁻¹ mod ${ph} = <b>${d}</b> (${e}·${d} = ${e * d} = ${Math.floor(e * d / ph)}·${ph} + 1 ✔)<br>`;
    h += `Truco de Fermat: en mod ${p} el exponente se achica mod ${p - 1}: d mod ${p - 1} = <b>${d % (p - 1)}</b>; en mod ${q} se achica mod ${q - 1}: d mod ${q - 1} = <b>${d % (q - 1)}</b><br>`;
    h += '<table class="tgrid"><tr><th>c</th><th>a = c<sup>d</sup> mod ' + p + '</th><th>b = c<sup>d</sup> mod ' + q + '</th><th>TCR: x≡a (' + p + '), x≡b (' + q + ')</th><th>letra (A=0)</th></tr>';
    let txt = '';
    C.forEach(c => { const cp = c % p, cq = c % q, a = Number(bpow(cp, d % (p - 1), p)), b = Number(bpow(cq, d % (q - 1), q)), m = crt([a, b], [p, q]); txt += m < 26 ? AL26[m] : '?';
      h += `<tr><td>${c}</td><td>${c}≡${cp} → ${cp}<sup>${d % (p - 1)}</sup> mod ${p} = <b>${a}</b></td><td>${c}≡${cq} → ${cq}<sup>${d % (q - 1)}</sup> mod ${q} = <b>${b}</b></td><td class="hl">m = ${m}</td><td class="hl2">${m < 26 ? AL26[m] : '?'}</td></tr>`; });
    h += `</table><p class="formula" style="background:#1d7a5555">Mensaje: ${txt}</p><p class="mut sm">Comprobación directa: ${C.map(c => `${c}<sup>${d}</sup> mod ${n} = ${bpow(c, d, n)}`).join(' · ')}</p>`;
    $('.out', el).innerHTML = h;
  };
  $('button', el).onclick = run; run();
};

// ---------- ¿cuáles son primos? (lista)
W.primos = el => {
  el.innerHTML = `<div class="ctl"><button class="b" data-l="209, 211, 217, 223, 221, 229">Lista del Final</button><button class="b" data-l="881404623576641, 983805296061331, 724865906723201, 183545988091223, 487690648866877, 651265151732089, 121113367558867, 364875433309423, 182850307911343, 657304348014407, 230854304049283, 573402081616921, 361625903730979, 974697692277137, 478500735267323, 285263001358327, 999639160713131, 741331181276053, 663031367461691, 293872822019671">Lista del 2do Parcial (gigantes)</button></div>
  <textarea class="l">209, 211, 217, 223, 221, 229</textarea><div class="ctl"><button class="b gr go">Revisar</button> ¿n dado? (opcional) <input type="text" class="n" value="47053" style="width:12em"></div><div class="out"></div>`;
  const run = () => {
    const L = ($('.l', el).value.match(/\d+/g) || []).map(B); let h = '<table><tr><th>número</th><th>¿primo?</th><th>por qué</th></tr>'; const pr = [];
    L.forEach(x => { let ok, why; if (x < 10n ** 12n) { const f = smallFactorB(x, 1000000); ok = !f && x > 1n; why = f ? `divisible por <b>${f}</b> (= ${f}·${x / f})` : 'nadie lo divide hasta √n'; } else { const f = smallFactorB(x, 20000); if (f) { ok = false; why = `divisible por ${f}`; } else { ok = millerRabin(x); why = ok ? 'pasa Miller-Rabin con 12 bases' : 'Miller-Rabin encontró un testigo → compuesto'; } }
      if (ok) pr.push(x); h += `<tr style="${ok ? 'background:#1d7a5540' : ''}"><td class="mono">${x}</td><td>${ok ? '<span class="ok">PRIMO</span>' : '<span class="bad">no</span>'}</td><td>${why}</td></tr>`; });
    h += '</table>';
    const nv = $('.n', el).value.trim() ? B($('.n', el).value.trim()) : null;
    if (nv) { let pair = null; for (let i = 0; i < pr.length; i++) for (let j = i + 1; j < pr.length; j++) if (pr[i] * pr[j] === nv) pair = [pr[i], pr[j]]; h += pair ? `<p class="ok">n = ${nv} = ${pair[0]} · ${pair[1]} ✔</p>` : `<p class="mut">Ningún par de primos de la lista multiplica ${nv}.</p>`; }
    else if (pr.length === 2) h += `<p class="ok">Solo hay 2 primos → p = ${pr[0]}, q = ${pr[1]}, n = ${pr[0] * pr[1]}</p>`;
    $('.out', el).innerHTML = h;
  };
  $$('[data-l]', el).forEach(b => b.onclick = () => { $('.l', el).value = b.dataset.l; $('.n', el).value = b.dataset.l.length > 60 ? '' : '47053'; run(); });
  $('.go', el).onclick = run; run();
};

// ---------- Miller-Rabin paso a paso
W.mr = el => {
  el.innerHTML = `<div class="ctl">n = <input type="number" class="n" value="561"> base a = <input type="number" class="a" value="2"> <button class="b gr">Una ronda</button> <span class="mut sm">prueba 561 (Carmichael), 97, 221 con a=174</span></div><div class="out" style="margin-top:.6vh"></div>`;
  const run = () => { const n = num($('.n', el)), a = num($('.a', el)); if (n < 5 || n % 2 === 0) { $('.out', el).innerHTML = 'Usa un n impar mayor que 4.'; return; }
    let d = n - 1, s = 0; while (d % 2 === 0) { d /= 2; s++; }
    let h = `n − 1 = ${n - 1} = 2<sup>${s}</sup>·${d} → s = ${s}, d = ${d}<br>`; let x = Number(bpow(a, d, n)); h += `a<sup>d</sup> = ${a}<sup>${d}</sup> mod ${n} = <b>${x}</b> `;
    let res; if (x === 1 || x === n - 1) res = true; else { res = false; for (let r = 1; r < s; r++) { x = Number(B(x) * B(x) % B(n)); h += `→ al cuadrado: <b>${x}</b> `; if (x === n - 1) { res = true; break; } } }
    h += `<br>${res ? `<span class="ok">Pasa la ronda</span> (apareció 1 al inicio o −1 = ${n - 1}) → "probablemente primo" con esta base.` : `<span class="bad">No pasa</span>: nunca apareció ${n - 1} → <b>${n} es COMPUESTO seguro</b>, y ${a} es un “testigo”.`}`;
    h += `<br><span class="mut sm">Fermat con la misma base: ${a}<sup>${n - 1}</sup> mod ${n} = ${bpow(a, n - 1, n)} ${bpow(a, n - 1, n) === 1n ? '(¡Fermat se deja engañar!)' : ''}</span>`;
    $('.out', el).innerHTML = h; };
  $('button', el).onclick = run; run();
};

// ---------- relleno PKCS#7
W.pad = el => {
  el.innerHTML = `<div class="ctl">Mensaje <input type="text" class="m" value="HOLA" style="flex:1"> o largo <input type="number" class="L" placeholder="bytes" style="width:6em"> Bloque <select class="bs"><option>16</option><option>8</option></select></div><div class="out" style="margin-top:.6vh"></div>`;
  const upd = () => { const bs = +$('.bs', el).value; const Lv = num($('.L', el), -1); const bytes = Lv >= 0 ? Array(Lv).fill('■') : [...$('.m', el).value]; const L = bytes.length, k = bs - (L % bs);
    const all = bytes.concat(Array(k).fill('0x' + k.toString(16).padStart(2, '0').toUpperCase()));
    let h = `Largo = ${L} bytes · bloque = ${bs} → ${L} mod ${bs} = ${L % bs} → faltan <b>${k}</b> → agrego <b>${k} bytes con el valor ${k} (0x${k.toString(16).padStart(2, '0').toUpperCase()})</b>${L % bs === 0 ? ' <span class="pk">(¡ya era exacto! igual se agrega un bloque ENTERO, para que el receptor sepa qué quitar)</span>' : ''}. Total = ${L + k} bytes = ${(L + k) / bs} bloque(s).<br>`;
    for (let i = 0; i < all.length; i += bs) h += `<div class="cells" style="margin:.3em 0"><span class="mut" style="width:5em">bloque ${i / bs + 1}</span>${all.slice(i, i + bs).map((c, j) => `<div class="cell ${i + j >= L ? 'hl' : ''}">${esc(c)}</div>`).join('')}</div>`;
    $('.out', el).innerHTML = h; };
  $$('input,select', el).forEach(x => x.oninput = x.onchange = upd); upd();
};

// ---------- AES: estado 4x4 y una ronda
W.aes = el => {
  el.innerHTML = `<div class="ctl">16 letras <input type="text" class="t" maxlength="16" value="HOLA MUNDO CRIPT"> Clave de ronda <input type="text" class="k" maxlength="16" value="CLAVESECRETA1234"></div>
  <div class="ctl"><button class="b" data-o="sb">1 SubBytes</button><button class="b" data-o="sr">2 ShiftRows</button><button class="b" data-o="mc">3 MixColumns</button><button class="b" data-o="ak">4 AddRoundKey</button><button class="b or" data-o="rs">↺ Reiniciar</button></div>
  <div class="row"><div class="st"></div><div class="col out exp"></div></div>`;
  let S = [], prev = [];
  const load = () => { const b = strToBytes($('.t', el).value.padEnd(16, ' ')).slice(0, 16); S = b.slice(); prev = []; draw('Así entra el bloque: 16 bytes acomodados POR COLUMNAS en una cajita de 4×4 (el “estado”).'); };
  const draw = msg => { let h = '<table class="tgrid">'; for (let r = 0; r < 4; r++) { h += '<tr>'; for (let c = 0; c < 4; c++) { const i = c * 4 + r, ch = prev.length && prev[i] !== S[i]; h += `<td class="${ch ? 'hl' : ''}" style="min-width:3.2em">${S[i].toString(16).padStart(2, '0')}<br><small>${esc(vis([S[i]]))}</small></td>`; } h += '</tr>'; } $('.st', el).innerHTML = h + '</table>'; $('.exp', el).innerHTML = msg; };
  const ops = {
    sb: () => { prev = S.slice(); S = S.map(x => SBOX[x]); draw('<b>SubBytes (confusión):</b> cada byte se cambia por otro usando una tabla secreta-pero-pública (la S-box). Es como un diccionario raro: “48 → 52”. No es una cuenta simple, por eso es difícil de deshacer sin conocer la clave.'); },
    sr: () => { prev = S.slice(); const T = S.slice(); for (let r = 1; r < 4; r++) for (let c = 0; c < 4; c++) S[c * 4 + r] = T[((c + r) % 4) * 4 + r]; draw('<b>ShiftRows (difusión):</b> la fila 0 no se mueve, la fila 1 rota 1 lugar a la izquierda, la 2 rota 2 y la 3 rota 3. Así los bytes de una columna se reparten en columnas distintas.'); },
    mc: () => { prev = S.slice(); for (let c = 0; c < 4; c++) { const col = mixCol(S.slice(c * 4, c * 4 + 4)); col.forEach((v, r) => S[c * 4 + r] = v); } draw('<b>MixColumns (difusión):</b> cada columna se “licua”: cada byte nuevo depende de los 4 bytes de su columna. Si cambias 1 byte, cambian 4.'); },
    ak: () => { prev = S.slice(); const k = strToBytes($('.k', el).value.padEnd(16, '0')).slice(0, 16); S = S.map((x, i) => x ^ k[i]); draw('<b>AddRoundKey:</b> XOR de cada byte con la clave de esa ronda. ¡Aquí entra la clave! Sin esto, cualquiera podría deshacer los otros 3 pasos.'); },
    rs: load
  };
  $$('[data-o]', el).forEach(b => b.onclick = () => ops[b.dataset.o]());
  $('.t', el).oninput = load; load();
};

// ---------- ECB vs CBC con un dibujo
W.ecb = el => {
  el.innerHTML = `<div class="row" style="justify-content:center;gap:2vw;text-align:center"><div><canvas width="128" height="128"></canvas><div class="sm">Original</div></div><div><canvas width="128" height="128"></canvas><div class="sm">Cifrado con <b class="rd">ECB</b></div></div><div><canvas width="128" height="128"></canvas><div class="sm">Cifrado con <b class="gr">CBC</b></div></div></div><div class="ctl" style="justify-content:center"><button class="b">🎲 Otra clave</button></div>`;
  const cv = $$('canvas', el); cv.forEach(c => { c.style.width = 'min(26vh,200px)'; c.style.imageRendering = 'pixelated'; c.style.border = '1px solid #4d6fc2'; c.style.borderRadius = '8px'; });
  const W_ = 128, ctx0 = cv[0].getContext('2d');
  ctx0.fillStyle = '#ffffff'; ctx0.fillRect(0, 0, W_, W_);
  ctx0.fillStyle = '#ffd84d'; ctx0.beginPath(); ctx0.arc(64, 64, 52, 0, 7); ctx0.fill();
  ctx0.fillStyle = '#1b1b1b'; ctx0.fillRect(40, 40, 12, 18); ctx0.fillRect(76, 40, 12, 18); ctx0.fillRect(36, 84, 56, 10); ctx0.fillRect(32, 76, 8, 10); ctx0.fillRect(88, 76, 8, 10);
  const src = ctx0.getImageData(0, 0, W_, W_).data;
  const draw = key => {
    [1, 2].forEach(mode => { const ctx = cv[mode].getContext('2d'), img = ctx.createImageData(W_, W_); let chain = key;
      for (let by = 0; by < W_; by += 4) for (let bx = 0; bx < W_; bx += 4) { let s = ''; for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const i = ((by + y) * W_ + bx + x) * 4; s += src[i] + ',' + src[i + 1] + ','; }
        const seed = mode === 1 ? fnv(key + '|' + s) : fnv(chain + '|' + s); chain = String(seed); const R = rng(seed);
        for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const i = ((by + y) * W_ + bx + x) * 4; img.data[i] = R() * 255; img.data[i + 1] = R() * 255; img.data[i + 2] = R() * 255; img.data[i + 3] = 255; } }
      ctx.putImageData(img, 0, 0); });
  };
  $('button', el).onclick = () => draw(String(Math.random())); draw('clave1');
};

// ---------- SHA-256 efecto avalancha
W.sha = el => {
  el.innerHTML = `<div class="ctl">Texto 1 <input type="text" class="a w" value="Hola clase" style="flex:1"></div><div class="ctl">Texto 2 <input type="text" class="b_ w" value="Hola clasE" style="flex:1"></div><div class="out" style="margin-top:.6vh"></div>`;
  const upd = () => { const h1 = sha256(strToBytes($('.a', el).value)), h2 = sha256(strToBytes($('.b_', el).value)); let bits = 0;
    for (let i = 0; i < 64; i += 2) { let x = parseInt(h1.substr(i, 2), 16) ^ parseInt(h2.substr(i, 2), 16); while (x) { bits += x & 1; x >>= 1; } }
    const mark = (a, b) => [...a].map((c, i) => c === b[i] ? `<span class="mut">${c}</span>` : `<b class="pk">${c}</b>`).join('');
    $('.out', el).innerHTML = `SHA-256 #1: ${mark(h1, h2)}<br>SHA-256 #2: ${mark(h2, h1)}<br>Bits distintos: <b class="ye">${bits} de 256</b> (${(100 * bits / 256).toFixed(0)} %) ${h1 === h2 ? '— ¡iguales! (textos iguales)' : '— cambiaste poquito y cambió ¡casi la mitad! Eso es el <b>efecto avalancha</b>.'}<br><span class="mut sm">Siempre 64 caracteres hex = 32 bytes = 256 bits, aunque el texto sea un libro entero.</span>`; };
  $$('input', el).forEach(i => i.oninput = upd); upd();
};

// ---------- generador congruencial (aleatorios)
W.lcg = el => {
  el.innerHTML = `<div class="ctl">X<sub>n+1</sub> = (a·X<sub>n</sub> + c) mod m · a=<input type="number" class="a" value="5"> c=<input type="number" class="c" value="3"> m=<input type="number" class="m" value="16"> semilla=<input type="number" class="s" value="7"></div><div class="out" style="margin-top:.6vh"></div>`;
  const upd = () => { const a = num($('.a', el)), c = num($('.c', el)), m = Math.max(2, num($('.m', el), 2)); let x = mod(num($('.s', el)), m); const seen = new Map(), seq = []; let i = 0; while (!seen.has(x) && i < 300) { seen.set(x, i); seq.push(x); x = mod(a * x + c, m); i++; }
    $('.out', el).innerHTML = `Secuencia: ${seq.join(', ')}, <b class="pk">${x}</b>… ← ¡se repite! Período = <b>${i - seen.get(x)}</b>.<br>Parece al azar, pero si alguien conoce a, c, m y UN número, adivina todos los siguientes. Para claves se usa <code>secrets</code> u <code>os.urandom</code>, nunca <code>random</code>.`; };
  $$('input', el).forEach(i => i.oninput = upd); upd();
};

// ---------- línea de tiempo
W.timeline = el => {
  const EV = [['1900 a.C.', 'Egipto', 'Jeroglíficos cambiados en una tumba. No era para esconder: era para que se viera “elegante”. Es el antepasado más viejo.'], ['s. V a.C.', 'Escítala', 'Los espartanos enrollaban una tira de cuero en un palo. Solo se leía con un palo del MISMO grosor. Es <b>transposición</b>: las letras son las mismas, cambia el orden.'], ['s. I a.C.', 'César', 'Julio César corría cada letra 3 lugares: CRIPTO → FULSWR. Es <b>sustitución</b>.'], ['s. IX', 'Al-Kindi', 'Inventó el <b>análisis de frecuencias</b>: cuenta qué letra aparece más; en español suele ser E o A. ¡Así se rompe César!'], ['1553', 'Vigenère', 'Usa una palabra clave: cada letra se corre distinto. Fue “indescifrable” 300 años.'], ['1863', 'Kasiski', 'Encontró cómo averiguar el largo de la clave de Vigenère mirando repeticiones.'], ['1939-45', 'Enigma', 'Máquina alemana con rotores: la misma letra casi nunca se cifra igual dos veces.'], ['1976', 'Diffie-Hellman', 'Dos personas acuerdan un secreto hablando en público, sin haberse visto nunca.'], ['1977', 'DES y RSA', 'DES: primer estándar de cifrado por bloques. RSA: primer sistema de clave pública práctico.'], ['2001', 'AES', 'El candado moderno: protege WiFi, WhatsApp, bancos y discos.']];
  el.innerHTML = '<div class="tl">' + EV.map((e, i) => `<div class="ev" data-i="${i}"><b>${e[0]}</b>${e[1]}</div>`).join('') + '</div><div class="out" style="margin-top:.8vh">👆 Toca un momento de la historia.</div>';
  $$('.ev', el).forEach(d => d.onclick = () => { $$('.ev', el).forEach(x => x.classList.remove('on')); d.classList.add('on'); const e = EV[+d.dataset.i]; $('.out', el).innerHTML = `<b class="ye">${e[0]} · ${e[1]}:</b> ${e[2]}`; });
};

// ---------- práctica infinita
W.practica = el => {
  el.innerHTML = `<div class="ctl"><select class="tp"><option value="inv">Inverso modular</option><option value="pow">Potencia con Euler</option><option value="lin">Congruencia ax ≡ b</option><option value="crt">Sistema (TCR) de 3</option><option value="rsa">RSA: hallar d</option><option value="mcd">MCD con Euclides</option><option value="xor">XOR de dos bytes</option><option value="cesar">César</option></select><button class="b or nw">🎲 Nuevo ejercicio</button></div>
  <div class="q out" style="margin-top:.6vh;font-size:1.15em"></div><div class="ctl">Tu respuesta: <input type="text" class="ans" style="width:14em"><button class="b gr ck">Comprobar</button><button class="b sol">👀 Ver solución</button></div><div class="fb2"></div><div class="so out" style="display:none"></div>`;
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const PR = [3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
  let cur = null;
  const gens = {
    inv: () => { let m, a; do { m = R(7, 60); a = R(2, m - 1); } while (gcd(a, m) !== 1); return { q: `Halla el inverso de <b>${a}</b> módulo <b>${m}</b>: ${a}x ≡ 1 (mod ${m})`, a: String(inv(a, m)), s: inverseHTML(a, m) }; },
    pow: () => { const n = [7, 11, 13, 15, 21, 26, 35, 17, 19][R(0, 8)]; let a; do { a = R(2, 30); } while (gcd(a, n) !== 1); const k = R(50, 999); return { q: `Calcula <b>${a}<sup>${k}</sup> mod ${n}</b>`, a: String(bpow(a, k, n)), s: powHTML(a, k, n) }; },
    lin: () => { const m = R(6, 30), a = R(2, m - 1), b = R(1, m - 1); const g = gcd(a, m); const ok = b % g === 0; let sols = []; if (ok) { const x0 = mod(inv(a / g, m / g) * (b / g), m / g); for (let k = 0; k < g; k++) sols.push(x0 + k * m / g); } return { q: `Resuelve <b>${a}x ≡ ${b} (mod ${m})</b> <span class="mut sm">(escribe las soluciones separadas por coma, o “no”)</span>`, a: ok ? sols.join(',') : 'no', s: linearHTML(a, b, m) }; },
    crt: () => { const ms = [[7, 11, 13], [5, 7, 9], [3, 5, 7], [9, 11, 13], [5, 8, 9]][R(0, 4)]; const eqs = ms.map(m => { let a; do { a = R(1, m - 1); } while (gcd(a, m) !== 1); return { a, b: R(0, m - 1), m }; }); const r = crtHTML(eqs); return { q: 'Resuelve el sistema:<br>' + eqs.map(e => `${e.a}x ≡ ${e.b} (mod ${e.m})`).join('<br>') + '<br><span class="mut sm">(da x entre 0 y N−1)</span>', a: String(r.X), s: r.html }; },
    rsa: () => { let p, q; do { p = PR[R(1, 9)]; q = PR[R(1, 13)]; } while (p === q); const ph = (p - 1) * (q - 1); let e; do { e = R(3, ph - 1); } while (gcd(e, ph) !== 1); return { q: `RSA con p = ${p}, q = ${q}, e = ${e}. Halla <b>d</b>.`, a: String(inv(e, ph)), s: `n = ${p * q}, φ = ${p - 1}·${q - 1} = ${ph}. d = ${e}⁻¹ mod ${ph}:` + inverseHTML(e, ph) }; },
    mcd: () => { const g = R(2, 30), a = g * R(5, 60), b = g * R(3, 40); return { q: `Calcula <b>mcd(${a}, ${b})</b> con Euclides`, a: String(gcd(a, b)), s: euclidHTML(a, b) }; },
    xor: () => { const a = R(32, 126), k = R(1, 255); return { q: `¿Cuánto es <b>${a} ⊕ ${k}</b>? (en decimal)`, a: String(a ^ k), s: `${a} = ${a.toString(2).padStart(8, '0')}<br>${k} = ${k.toString(2).padStart(8, '0')}<br>⊕ = ${(a ^ k).toString(2).padStart(8, '0')} = <b>${a ^ k}</b><br><span class="mut">Regla: bits iguales → 0, distintos → 1.</span>` }; },
    cesar: () => { const w = ['SECRETO', 'CLAVE', 'BANDERA', 'PYTHON', 'MODULO', 'PRIMO'][R(0, 5)], k = R(1, 25); const c = [...w].map(ch => AL26[(AL26.indexOf(ch) + k) % 26]).join(''); return { q: `Cifra <b>${w}</b> con César k = ${k} (alfabeto de 26)`, a: c, s: [...w].map(ch => `${ch}(${AL26.indexOf(ch)}) + ${k} = ${AL26.indexOf(ch) + k} → mod 26 = ${(AL26.indexOf(ch) + k) % 26} → ${AL26[(AL26.indexOf(ch) + k) % 26]}`).join('<br>') }; }
  };
  const nw = () => { cur = gens[$('.tp', el).value](); $('.q', el).innerHTML = cur.q; $('.ans', el).value = ''; $('.fb2', el).innerHTML = ''; $('.so', el).style.display = 'none'; };
  $('.nw', el).onclick = nw; $('.tp', el).onchange = nw;
  $('.ck', el).onclick = () => { const a = $('.ans', el).value.toUpperCase().replace(/\s+/g, '').replace(/;/g, ','), ok = a === cur.a.toUpperCase().replace(/\s+/g, ''); $('.fb2', el).innerHTML = ok ? '<p class="ok">✔ ¡Perfecto! Ya lo dominas. Prueba otro 🎲</p>' : `<p class="bad">✘ Todavía no. Revisa con “Ver solución”.</p>`; };
  $('.sol', el).onclick = () => { $('.so', el).innerHTML = cur.s + `<p class="ye"><b>Respuesta: ${cur.a}</b></p>`; $('.so', el).style.display = 'block'; };
  nw();
};

/* ---- montar todos los widgets ---- */
$$('[data-w]').forEach(el => { try { W[el.dataset.w](el); } catch (e) { el.innerHTML = '<span class="bad">Error en el ejercicio: ' + esc(e.message) + '</span>'; console.error(e); } });

/* ---- arrancar ---- */
go(Math.max(0, (parseInt(location.hash.slice(1), 10) || 1) - 1));
