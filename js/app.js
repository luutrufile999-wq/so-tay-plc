(function () {
  'use strict';
  const D = window.SOTAY;
  const $ = (s, el) => (el || document).querySelector(s);
  const app = $('#app');
  const LS = {
    get(k, d) { try { const v = localStorage.getItem('sotay.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('sotay.' + k, JSON.stringify(v)); } catch (e) { /* bỏ qua */ } }
  };
  let brand = LS.get('brand', 'both');
  let fav = new Set(LS.get('fav', []));
  let timer = null;
  const byId = {};
  D.lenh.forEach(c => { byId[c.id] = c; });

  const NHAN = {
    giong: ['t-giong', '✓ Giống nhau'],
    khac: ['t-khac', '≠ Khác cú pháp'],
    bay: ['t-bay', '⚠ Bẫy'],
    'chi-fx': ['t-chi', 'Chỉ có ở FX3U'],
    'chi-xj': ['t-chi', 'Chỉ có ở Xinje']
  };
  const MUC = { 'co-ban': 'Cơ bản', 'hay-dung': 'Hay dùng', 'nang-cao': 'Nâng cao' };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  function norm(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'd').toLowerCase(); }
  // Cho phép **đậm** và `mã` trong văn bản dữ liệu
  function rich(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`(.+?)`/g, '<code>$1</code>'); }
  function tag(n) { const t = NHAN[n]; return t ? `<span class="tag ${t[0]}">${t[1]}</span>` : ''; }
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 1600); }
  function copy(text) {
    const ok = () => toast('Đã chép vào bộ nhớ tạm');
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(ok, () => fallback(text, ok));
    else fallback(text, ok);
  }
  function fallback(text, ok) {
    const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); ok(); } catch (e) { toast('Không chép được, hãy bôi đen để chép'); }
    ta.remove();
  }
  const REPO = 'https://github.com/luutrufile999-wq/so-tay-plc';
  function baoLoi(tieuDe) {
    return REPO + '/issues/new?template=bao-loi.md&title=' + encodeURIComponent(tieuDe);
  }
  function devOf(id) { return D.thietbi.filter(d => d.chinh.includes(id) || d.them.includes(id)); }
  function showFx() { return brand !== 'xj'; }
  function showXj() { return brand !== 'fx'; }

  /* ---------- Thanh trên ---------- */
  function paintBrand() {
    document.querySelectorAll('.brand button').forEach(b => b.classList.toggle('on', b.dataset.b === brand));
  }
  document.querySelectorAll('.brand button').forEach(b => b.addEventListener('click', () => {
    brand = b.dataset.b; LS.set('brand', brand); paintBrand(); route();
  }));
  const q = $('#q');
  q.addEventListener('input', () => {
    const v = q.value.trim();
    const target = v ? '#/tim/' + encodeURIComponent(v) : '#/';
    if (location.hash.startsWith('#/tim/')) history.replaceState(null, '', target); else history.pushState(null, '', target);
    route();
  });

  /* ---------- Định tuyến ---------- */
  window.addEventListener('hashchange', route);
  function route() {
    if (timer) { clearInterval(timer); timer = null; }
    const h = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    const p = h.split('/')[0].split('?')[0];
    const a = h.split('/').slice(1).join('/');
    document.querySelectorAll('[data-nav]').forEach(n => n.classList.toggle('on', n.dataset.nav === (p || 'home')));
    if (p !== 'tim' && document.activeElement !== q) q.value = '';
    if (p === 'lenh' && a) pageCmd(a);
    else if (p === 'lenh') pageList();
    else if (p === 'thiet-bi' && a) { pageDevice(a.split('/')[0], a.split('/')[1]); return; }
    else if (p === 'thiet-bi') pageDevices();
    else if (p === 'doi-chieu') pageCompare(a);
    else if (p === 'hoc') pageLearn();
    else if (p === 'tim') pageSearch(a);
    else pageHome();
    if (p !== 'tim') window.scrollTo(0, 0);
  }

  /* ---------- Trang chủ ---------- */
  function pageHome() {
    document.title = 'Sổ tay PLC — GX Works2 ↔ XDPPro';
    const nBay = D.lenh.filter(c => c.nhan === 'bay').length;
    app.innerHTML = `
      <section class="hero">
        <h1>Sổ tay lệnh PLC: GX Works2 ⇄ XDPPro</h1>
        <p>Tra lệnh Mitsubishi FX3U và Xinje XD/XL, đặt cạnh nhau để so sánh. Mỗi lệnh giải thích bằng lời thường, có ladder bấm thử được.
        Gõ vào ô tìm kiếm phía trên: tên lệnh của hãng nào cũng được, hoặc gõ việc cần làm như <i>"trễ 5 giây"</i>.</p>
      </section>
      <div class="grid g3">
        <a class="door" href="#/lenh"><div class="big">📘</div><h2>Tra lệnh</h2><p>${D.lenh.length} lệnh hay dùng, xếp theo chức năng. Mỗi lệnh có cú pháp hai hãng, ví dụ và lỗi hay gặp.</p></a>
        <a class="door" href="#/thiet-bi"><div class="big">🔧</div><h2>Theo thiết bị</h2><p>Cảm biến, relay/xi lanh, servo/step, biến tần, encoder, HMI, analog: nhớ nhanh, mạch thử, dò lỗi.</p></a>
        <a class="door" href="#/hoc"><div class="big">🎓</div><h2>Học từ đầu</h2><p>14 bài ngắn ôn lại nền tảng, theo một máy băng tải đơn giản.</p><span class="soon">Đang soạn — đợt 2</span></a>
      </div>
      ${D.moi ? `<details class="fold moi" open><summary>🆕 Có gì mới ở bản ${esc(D.moi.ban)} <span class="muted small">(${esc(D.moi.ngay)})</span></summary>
        <ul>${D.moi.cac.map(x => `<li><a href="${x.to}">${esc(x.t)}</a></li>`).join('')}</ul>
        <p class="small muted" style="margin:0 1rem .7rem">Chi tiết từng chỗ sửa, kèm nguồn manual: <a href="${REPO}/blob/main/CHANGELOG.md" target="_blank" rel="noopener">nhật ký thay đổi trên GitHub</a>. Người thử: xin xem kỹ các phần này.</p></details>` : ''}
      <div class="strip">
        <a href="#/doi-chieu/dia-chi">⇄ Đổi địa chỉ FX3U → Xinje</a>
        <a href="#/doi-chieu/co">🚩 Cờ hệ thống M8000 → SM0</a>
        <a href="#/doi-chieu/bay">⚠ ${nBay + D.bay.length} bẫy khi chuyển hãng</a>
        ${fav.size ? `<a href="#/lenh?fav">★ Lệnh hay dùng của bạn (${fav.size})</a>` : ''}
      </div>
      <div class="foot">Phiên bản đợt 1${D.moi ? ', bản ' + esc(D.moi.ban.split('–').pop()) : ''}. Cú pháp Xinje đối chiếu theo <i>XD/XL Instruction Manual</i> và <i>Positioning Manual</i> của Xinje.
      Cú pháp và số liệu FX3U đối chiếu theo manual Mitsubishi FX3U (Hardware, Programming, Positioning, Data Communication, Analog). Hãy kiểm tra lại trên máy thật trước khi chạy.
      <br>Bản đang thử nghiệm: thấy sai hoặc thiếu, xin <a href="${baoLoi('Góp ý chung: ')}" target="_blank" rel="noopener">📝 báo lỗi / góp ý</a> hoặc <a href="${REPO}/issues" target="_blank" rel="noopener">xem các lỗi đã báo</a>.</div>`;
  }

  /* ---------- Danh sách lệnh ---------- */
  let listCat = 'all', listLv = 'all';
  function cmdItem(c) {
    const chips = [];
    if (showFx()) chips.push(c.fx ? `<span class="code-chip fx"><span class="b">FX</span>${esc(c.fx.lenh)}</span>` : `<span class="code-chip fx"><span class="b">FX</span>—</span>`);
    if (showXj()) chips.push(c.xj ? `<span class="code-chip xj"><span class="b">XJ</span>${esc(c.xj.lenh)}</span>` : `<span class="code-chip xj"><span class="b">XJ</span>—</span>`);
    return `<a class="item" href="#/lenh/${c.id}">
      <div class="row1"><h3>${fav.has(c.id) ? '★ ' : ''}${esc(c.ten)}</h3>${tag(c.nhan)}</div>
      <div class="desc">${rich(c.tom)}</div>
      <div class="codes">${chips.join('')}</div></a>`;
  }
  function pageList() {
    document.title = 'Tra lệnh — Sổ tay PLC';
    const favOnly = location.hash.includes('?fav');
    const cats = [{ id: 'all', ten: 'Tất cả' }].concat(D.nhom);
    let items = D.lenh.filter(c => (listCat === 'all' || c.nhom === listCat) && (listLv === 'all' || c.muc === listLv) && (!favOnly || fav.has(c.id)));
    let body = '';
    if (listCat === 'all') {
      D.nhom.forEach(g => {
        const its = items.filter(c => c.nhom === g.id);
        if (its.length) body += `<h2 class="cat-h">${esc(g.ten)}</h2><div class="list">${its.map(cmdItem).join('')}</div>`;
      });
    } else body = `<div class="list">${items.map(cmdItem).join('')}</div>`;
    if (!items.length) body = `<div class="empty">Không có lệnh nào khớp bộ lọc.</div>`;
    app.innerHTML = `
      <h1>${favOnly ? '★ Lệnh hay dùng của bạn' : 'Tra lệnh'}</h1>
      <p class="muted small">Bấm vào một lệnh để xem cú pháp hai hãng, ladder mô phỏng và lỗi hay gặp. Nhãn: ${tag('giong')} ${tag('khac')} ${tag('bay')}</p>
      <div class="pills" id="cats">${cats.map(g => `<button class="pill${g.id === listCat ? ' on' : ''}" data-c="${g.id}">${esc(g.ten)}</button>`).join('')}</div>
      <div class="pills" id="lvs">${[['all', 'Mọi mức']].concat(Object.entries(MUC)).map(([k, v]) => `<button class="pill${k === listLv ? ' on' : ''}" data-l="${k}">${v}</button>`).join('')}
      ${favOnly ? '<a class="pill" href="#/lenh">Bỏ lọc ★</a>' : (fav.size ? '<a class="pill" href="#/lenh?fav">★ Chỉ lệnh đã đánh dấu</a>' : '')}</div>
      ${body}`;
    $('#cats').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (b) { listCat = b.dataset.c; pageList(); } });
    $('#lvs').addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (b) { listLv = b.dataset.l; pageList(); } });
  }

  /* ---------- Trang một lệnh ---------- */
  function side(c, k) {
    const s = c[k];
    const name = k === 'fx' ? 'GX Works2 · FX3U' : 'XDPPro · Xinje XD/XL';
    if (!s) {
      return `<div class="side ${k}"><div class="side-h">${name}</div><div class="side-b"><p class="none">${rich(c['khong_' + k] || 'Hãng này không có lệnh tương ứng.')}</p></div></div>`;
    }
    const params = (s.ts || []).map(p => `<tr><td>${esc(p[0])}</td><td>${rich(p[1])}</td></tr>`).join('');
    return `<div class="side ${k}"><div class="side-h">${name}<button class="btn" data-copy="${esc(s.lenh)}">Chép</button></div><div class="side-b">
      <div class="big-code">${esc(s.lenh)}</div>
      ${s.cu ? `<div class="syntax">${esc(s.cu)}</div>` : ''}
      ${params ? `<table class="params">${params}</table>` : ''}
      ${s.ghi ? `<div class="note">${rich(s.ghi)}</div>` : ''}
    </div></div>`;
  }
  function ilHtml(code) {
    return code.split('\n').map(line => {
      const i = line.indexOf(';');
      const main = i >= 0 ? line.slice(0, i) : line;
      const cm = i >= 0 ? line.slice(i) : '';
      const m = main.match(/^(\s*)(\S+)(.*)$/);
      const left = m ? `${esc(m[1])}<span class="k">${esc(m[2])}</span>${esc(m[3])}` : esc(main);
      return left + (cm ? `<span class="c">${esc(cm)}</span>` : '');
    }).join('\n');
  }
  function stripComments(code) { return code.split('\n').map(l => l.replace(/;.*$/, '').trimEnd()).filter(l => l.trim()).join('\n'); }

  function pageCmd(id) {
    const c = byId[id];
    if (!c) { app.innerHTML = `<div class="empty">Không tìm thấy lệnh "${esc(id)}". <a href="#/lenh">Về danh sách</a></div>`; return; }
    document.title = c.ten + ' — Sổ tay PLC';
    const g = D.nhom.find(n => n.id === c.nhom);
    const sides = [];
    if (showFx()) sides.push(side(c, 'fx'));
    if (showXj()) sides.push(side(c, 'xj'));
    const cl = { bay: 'bay', khac: 'khac', giong: 'giong', 'chi-fx': 'chi', 'chi-xj': 'chi' }[c.nhan];
    const exs = c.vidu ? (Array.isArray(c.vidu) ? c.vidu : [c.vidu]) : [];
    const devs = devOf(c.id);
    app.innerHTML = `
      <div class="crumb"><a href="#/lenh">Tra lệnh</a> › ${esc(g ? g.ten : '')}</div>
      <div class="cmd-head">
        <div><h1>${esc(c.ten)}</h1>
          <div class="tags">${tag(c.nhan)}<span class="tag t-lv">${MUC[c.muc] || ''}</span>${devs.map(d => `<a class="tag t-lv" href="#/thiet-bi/${d.id}">${d.icon} ${esc(d.ten)}</a>`).join('')}</div></div>
        <button class="star${fav.has(c.id) ? ' on' : ''}" id="star" title="Đánh dấu lệnh hay dùng" aria-label="Đánh dấu">${fav.has(c.id) ? '★' : '☆'}</button>
      </div>
      <div class="simple"><b>Nói đơn giản:</b> ${rich(c.tom)}</div>
      ${c.hieu ? `<p>${rich(c.hieu)}</p>` : ''}
      <div class="grid g2">${sides.join('')}</div>
      ${c.khac ? `<div class="callout ${cl}"><h3>${c.nhan === 'giong' ? 'Giống nhau' : c.nhan === 'bay' ? '⚠ Điểm dễ nhầm khi chuyển hãng' : 'Khác nhau ở đâu'}</h3>${Array.isArray(c.khac) ? `<ul>${c.khac.map(x => `<li>${rich(x)}</li>`).join('')}</ul>` : `<p>${rich(c.khac)}</p>`}</div>` : ''}
      ${exs.map((ex, i) => exampleHtml(c, ex, i)).join('')}
      ${c.tq && showFx() ? `<div class="callout tq"><h3>PLC FX3U Trung Quốc (KW3U, KK3U…)</h3>${Array.isArray(c.tq) ? `<ul>${c.tq.map(x => `<li>${rich(x)}</li>`).join('')}</ul>` : `<p>${rich(c.tq)}</p>`}<p class="muted small">Theo manual KW3U. Loại khác có thể khác nữa: xem manual đi kèm máy.</p></div>` : ''}
      ${c.loi && c.loi.length ? `<h2>Lỗi hay gặp</h2><div class="card"><ul>${c.loi.map(x => `<li>${rich(x)}</li>`).join('')}</ul></div>` : ''}
      ${c.lq && c.lq.length ? `<h2>Lệnh liên quan</h2><div class="rel">${c.lq.filter(x => byId[x]).map(x => `<a href="#/lenh/${x}">${esc(byId[x].ten)}</a>`).join('')}</div>` : ''}
      <div class="foot">Thấy sai sót hoặc thiếu gì ở lệnh này? <a href="${baoLoi('[' + c.id + '] ' + c.ten)}" target="_blank" rel="noopener">📝 Báo lỗi trên GitHub</a> (cần tài khoản GitHub miễn phí).</div>`;
    $('#star').addEventListener('click', () => {
      if (fav.has(c.id)) fav.delete(c.id); else fav.add(c.id);
      LS.set('fav', [...fav]); pageCmd(id);
    });
    app.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', () => copy(b.dataset.copy)));
    exs.forEach((ex, i) => mountExample(c, ex, i));
  }

  function exBrands(c, ex) {
    const has = { fx: !!(ex.il && ex.il.fx), xj: !!(ex.il && ex.il.xj) };
    let list = [];
    if (showFx() && has.fx) list.push('fx');
    if (showXj() && has.xj) list.push('xj');
    if (!list.length) list = has.xj ? ['xj'] : ['fx'];
    return list;
  }
  function exampleHtml(c, ex, i) {
    const bs = exBrands(c, ex);
    return `<h2>${esc(ex.tieu || 'Ví dụ')}</h2>
      <div class="card" id="ex${i}">
        ${ex.tinh ? `<p>${rich(ex.tinh)}</p>` : ''}
        <div class="il-head"><div class="ex-tabs">${bs.length > 1 ? bs.map(b => `<button data-b="${b}">${b === 'fx' ? 'GX Works2' : 'XDPPro'}</button>`).join('') : `<span class="tag ${bs[0] === 'fx' ? 't-fx' : 't-xj'}">${bs[0] === 'fx' ? 'GX Works2 · FX3U' : 'XDPPro · Xinje'}</span>`}</div>
        ${ex.sim ? '<button class="btn" data-reset>↺ Chạy lại</button>' : ''}</div>
        <div class="lad-wrap" data-lad></div>
        ${ex.sim ? `<div class="sim-panel" data-in></div><div class="hint">👆 Bấm giữ nút hoặc bấm thẳng vào tiếp điểm X trên ladder. Đường xanh là "dòng điện" đang chạy qua.</div><div class="watch" data-watch style="margin-top:.5rem"></div>` : '<div class="hint">Hình minh họa (lệnh này chưa có mô phỏng bấm thử).</div>'}
        <div class="il-head"><b class="small">Dạng lệnh (IL)</b><span><button class="btn" data-cp="1">Chép</button> <button class="btn" data-cp="0">Chép, bỏ ghi chú</button></span></div>
        <pre class="il" data-il></pre>
        ${ex.ghi ? `<div class="note">${rich(ex.ghi)}</div>` : ''}
      </div>`;
  }
  function mountExample(c, ex, i) {
    const root = $('#ex' + i);
    const bs = exBrands(c, ex);
    let cur = bs[bs.length - 1];
    let sim = null;
    const held = new Set();
    function rungsFor(b) { return Array.isArray(ex.ladder) ? ex.ladder : (ex.ladder[b] || ex.ladder.xj || ex.ladder.fx); }
    function draw() {
      const wrap = $('[data-lad]', root);
      wrap.innerHTML = Ladder.render(rungsFor(cur), { brand: cur, sim: sim });
      // Màn hình hẹp: thu nhỏ ladder tối đa 70% cho vừa, rộng hơn nữa thì cho cuộn ngang
      const svg = wrap.firstElementChild, W = +svg.getAttribute('width'), avail = wrap.clientWidth - 8;
      if (W > avail) { svg.style.width = Math.max(avail, W * 0.7) + 'px'; svg.style.height = 'auto'; }
      if (sim) {
        $('[data-watch]', root).innerHTML = (ex.xem || []).map(a => {
          const isWord = /^(K|H?D|TD|CD|HTD|HCD|HSD|SD)\d/.test(a) || /^D/.test(a);
          if (isWord) return `<span>${a} = ${sim.val(a)}</span>`;
          return `<span class="${sim.bit(a) ? 'on' : ''}">${a} ${sim.bit(a) ? 'ON' : 'OFF'}</span>`;
        }).join('');
        root.querySelectorAll('[data-in] .btn-in').forEach(b => b.classList.toggle('on', sim.bit(b.dataset.a)));
      }
    }
    function setBrand(b) {
      cur = b;
      root.querySelectorAll('.ex-tabs button').forEach(x => x.classList.toggle('on', x.dataset.b === b));
      $('[data-il]', root).innerHTML = ilHtml(ex.il[b] || '');
      if (sim) { sim.ex.ladderSim = rungsFor(b); sim.reset(); }
      draw();
    }
    if (ex.sim) {
      sim = new Ladder.Sim({ ladderSim: rungsFor(cur), dau: ex.dau, nhap: ex.nhap });
      const pane = $('[data-in]', root);
      pane.innerHTML = (ex.vao || []).map(v => `<button class="btn-in" data-a="${v.a}" data-kind="${v.kieu || 'nut'}">${esc(v.a)} · ${esc(v.n)}<small>${v.kieu === 'gat' ? 'bấm để bật/tắt' : 'bấm giữ'}</small></button>`).join('') +
        (ex.nhap || []).map(n => `<label class="slider">${esc(n.a)} ${esc(n.n)} <input type="range" min="${n.min}" max="${n.max}" step="${n.buoc || 1}" value="${n.gt || 0}" data-w="${n.a}"><b>${n.gt || 0}</b></label>`).join('');
      const kindOf = a => { const v = (ex.vao || []).find(x => x.a === a); return v ? (v.kieu || 'nut') : 'gat'; };
      const press = a => { if (kindOf(a) === 'gat') sim.b[a] = !sim.b[a]; else { sim.b[a] = true; held.add(a); } draw(); };
      const releaseAll = () => { held.forEach(a => { sim.b[a] = false; }); held.clear(); };
      root.addEventListener('pointerdown', e => {
        const t = e.target.closest('[data-a]');
        if (!t || !root.contains(t)) return;
        e.preventDefault();
        press(t.dataset.a);
      });
      window.addEventListener('pointerup', releaseAll);
      window.addEventListener('pointercancel', releaseAll);
      pane.addEventListener('input', e => {
        const r = e.target.closest('[data-w]'); if (!r) return;
        sim.w[r.dataset.w] = Number(r.value); r.nextElementSibling.textContent = r.value;
      });
      $('[data-reset]', root).addEventListener('click', () => {
        sim.reset();
        pane.querySelectorAll('[data-w]').forEach(r => { r.value = sim.w[r.dataset.w] || 0; r.nextElementSibling.textContent = r.value; });
        draw();
      });
      if (!timer) {
        timer = setInterval(() => { (window.__sims || []).forEach(f => f()); }, 50);
        window.__sims = [];
      }
      window.__sims.push(() => { sim.scan(50); draw(); });
    }
    root.querySelectorAll('.ex-tabs button').forEach(b => b.addEventListener('click', () => setBrand(b.dataset.b)));
    root.querySelectorAll('[data-cp]').forEach(b => b.addEventListener('click', () => {
      const code = ex.il[cur] || '';
      copy(b.dataset.cp === '1' ? code : stripComments(code));
    }));
    setBrand(cur);
  }

  /* ---------- Thiết bị ---------- */
  function pageDevices() {
    document.title = 'Theo thiết bị — Sổ tay PLC';
    app.innerHTML = `<h1>Theo thiết bị</h1>
      <p class="muted">Chọn thiết bị bạn đang làm việc, sổ tay gom sẵn các lệnh cần dùng.</p>
      <div class="quick"><b>⚡ Quên nhanh:</b>${D.quennhanh.map(x => `<a href="#/thiet-bi/${x.to}">${esc(x.t)}</a>`).join('')}</div>
      <div class="grid g3">${D.thietbi.map(d =>
        `<a class="door" href="#/thiet-bi/${d.id}"><div class="big">${d.icon}</div><h2>${esc(d.ten)}</h2><p>${esc(d.gom)}</p><p class="small" style="margin-top:.4rem">${d.chinh.length} lệnh chính${d.tinh ? ' · có bộ tính' : ''}</p></a>`).join('')}</div>`;
  }
  function nhoRows(d) {
    const fx = showFx(), xj = showXj();
    return d.nho.map(r => {
      if (r.c) return `<tr><th>${rich(r.t)}</th><td colspan="${fx && xj ? 2 : 1}">${rich(r.c)}</td></tr>`;
      return `<tr><th>${rich(r.t)}</th>${fx ? `<td class="fxc">${rich(r.fx)}</td>` : ''}${xj ? `<td class="xjc">${rich(r.xj)}</td>` : ''}</tr>`;
    }).join('');
  }
  function pageDevice(id, open) {
    const d = D.thietbi.find(x => x.id === id);
    if (!d) { pageDevices(); return; }
    document.title = d.ten + ' — Sổ tay PLC';
    const fx = showFx(), xj = showXj();
    const chips = ids => ids.filter(x => byId[x]);
    const lenhChinh = chips(d.chinh).map(x => byId[x]);
    const isOpen = open && d.doloi.some(z => z.id === open);
    app.innerHTML = `<div class="crumb"><a href="#/thiet-bi">Thiết bị</a></div>
      <h1>${d.icon} ${esc(d.ten)}</h1>
      <p class="lead">${rich(d.la_gi)}</p>
      ${d.tinh ? `<div class="card calc" id="calc"></div>` : ''}
      <h2>🧠 Nhớ nhanh</h2>
      <div class="tbl-wrap"><table class="tb nho">${fx && xj ? '<thead><tr><th></th><th class="fxc">FX3U</th><th class="xjc">Xinje XD</th></tr></thead>' : ''}<tbody>${nhoRows(d)}</tbody></table></div>
      ${d.tq && fx ? `<div class="callout tq"><h3>PLC FX3U Trung Quốc (KW3U, KK3U…)</h3><ul>${d.tq.map(x => `<li>${rich(x)}</li>`).join('')}</ul><p class="muted small">Theo manual KW3U. Loại khác xem manual đi kèm máy.</p></div>` : ''}
      <h2>✅ 4 bước cho chạy</h2>
      <ol class="steps">${d.buoc.map(x => `<li>${rich(x)}</li>`).join('')}</ol>
      ${exampleHtml(d, d.mach, 0)}
      <h2>📘 Lệnh chính</h2>
      <div class="list">${lenhChinh.map(cmdItem).join('')}</div>
      ${d.them.length ? `<p class="small muted">Xem thêm khi làm nâng cao: ${chips(d.them).map(x => `<a href="#/lenh/${x}">${esc(byId[x].ten)}</a>`).join(' · ')}</p>` : ''}
      <details class="fold"><summary>⚠ Đấu dây & bẫy hay quên</summary><ul>${d.dauday.map(x => `<li>${rich(x)}</li>`).join('')}</ul></details>
      <details class="fold"${isOpen ? ' open' : ''}><summary>🔍 Không chạy? Dò lỗi theo thứ tự</summary>
        ${d.doloi.map(z => `<div class="dl${z.id === open ? ' hit' : ''}" id="dl-${z.id}"><h3>${esc(z.hoi)}</h3><ol>${z.b.map(x => `<li>${rich(x)}</li>`).join('')}</ol></div>`).join('')}
      </details>
      <div class="foot">Nguồn đối chiếu: ${esc(d.nguon)} (số trang là thứ tự trang trong file PDF).
      <br>Thấy sai hoặc thiếu? <a href="${baoLoi('[thiet-bi/' + d.id + '] ' + d.ten)}" target="_blank" rel="noopener">📝 Báo lỗi trên GitHub</a></div>`;
    app.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', () => copy(b.dataset.copy)));
    mountExample(d, d.mach, 0);
    if (d.tinh) mountCalc(d.tinh, $('#calc'));
    if (isOpen) { const el = $('#dl-' + open); setTimeout(() => el.scrollIntoView({ block: 'start' }), 0); }
    else window.scrollTo(0, 0);
  }

  /* ---------- Bộ tính nhỏ ---------- */
  function num(v) { const n = parseFloat(String(v).replace(',', '.')); return isFinite(n) ? n : 0; }
  function fmt(n, d) { return Number(n).toLocaleString('vi-VN', { maximumFractionDigits: d == null ? 2 : d }); }
  function field(id, label, val, unit) {
    return `<label class="fld"><span>${label}</span><input id="${id}" inputmode="decimal" value="${val}"><small>${unit || ''}</small></label>`;
  }
  function mountCalc(kind, el) {
    if (kind === 'xung') {
      el.innerHTML = `<h3>🧮 Đổi mm ⇄ xung</h3><div class="flds">
        ${field('c-mm', 'Quãng đường', 10, 'mm')}${field('c-pitch', 'Bước vít me / chu vi puly', 5, 'mm mỗi vòng')}
        ${field('c-ppr', 'Số xung / vòng (cài trên driver)', 1000, 'xung')}${field('c-gear', 'Tỉ số hộp số (động cơ : trục)', 1, 'vòng')}
        ${field('c-v', 'Tốc độ muốn chạy', 20, 'mm/s')}</div><div class="out" id="c-out"></div>`;
      const run = () => {
        const mm = num($('#c-mm').value), pitch = num($('#c-pitch').value), ppr = num($('#c-ppr').value), gear = num($('#c-gear').value) || 1, v = num($('#c-v').value);
        const perMm = pitch ? ppr * gear / pitch : 0;
        const p = Math.round(mm * perMm), f = Math.round(v * perMm);
        $('#c-out').innerHTML = pitch ? `Số xung: <b>${fmt(p, 0)}</b> · Tần số: <b>${fmt(f, 0)} Hz</b> · 1 xung = ${fmt(1 / perMm, 4)} mm
          <div class="small muted">Xinje: <code>DRVI K${p} K${f} K100 Y0 Y4</code> · FX3U: <code>DDRVI K${p} K${f} Y0 Y4</code></div>
          ${f > 100000 ? '<div class="warn">⚠ Quá 100 kHz: vượt khả năng Y0 của FX3U và XD3 thường. Giảm tốc độ hoặc giảm số xung/vòng.</div>' : ''}` : 'Nhập bước vít me.';
      };
      el.addEventListener('input', run); run();
    } else if (kind === 'hex') {
      el.innerHTML = `<h3>🧮 Đổi địa chỉ Modbus 4xxxx ⇄ Hex</h3><div class="flds">
        ${field('c-4x', 'Địa chỉ kiểu 4xxxx (trong manual)', 40101, '')}${field('c-hex', 'Hoặc nhập Hex', '', 'ví dụ 2001')}${field('c-dec', 'Hoặc nhập thập phân', '', '')}</div><div class="out" id="c-out"></div>`;
      const show = n => {
        if (!(n >= 0) || n > 65535) { $('#c-out').textContent = 'Địa chỉ phải từ 0 đến 65535.'; return; }
        const h = n.toString(16).toUpperCase();
        $('#c-out').innerHTML = `Thập phân: <b>K${n}</b> · Hex: <b>H${h}</b>
          <div class="small muted">Xinje: <code>REGR K1 H${h} K1 D20 K2</code> · FX3U: <code>ADPRW H1 H3 H${h} K1 D20</code></div>`;
      };
      el.addEventListener('input', e => {
        const t = e.target.id, v = e.target.value.trim();
        if (!v) return;
        if (t === 'c-4x') { $('#c-hex').value = ''; $('#c-dec').value = ''; const n = parseInt(v, 10); show(n >= 40001 ? n - 40001 : NaN); }
        if (t === 'c-hex') { $('#c-4x').value = ''; $('#c-dec').value = ''; show(/^[0-9a-f]+$/i.test(v.replace(/^h/i, '')) ? parseInt(v.replace(/^h/i, ''), 16) : NaN); }
        if (t === 'c-dec') { $('#c-4x').value = ''; $('#c-hex').value = ''; show(/^\d+$/.test(v) ? parseInt(v, 10) : NaN); }
      });
      show(40101 - 40001);
      el.insertAdjacentHTML('beforeend', '<p class="small muted">Quy ước thường gặp: 40001 là thanh ghi đầu tiên (địa chỉ 0). Một số hãng ghi thẳng địa chỉ Hex (ví dụ 2001H) thì nhập vào ô Hex.</p>');
    } else if (kind === 'analog') {
      const presets = [['Xinje XD-E4AD (0–16383)', 0, 16383], ['FX3U-4AD, 4–20 mA (0–16000)', 0, 16000], ['KW3U trên bo (0–4000)', 0, 4000]];
      el.innerHTML = `<h3>🧮 Quy đổi analog ra giá trị thật</h3>
        <div class="pills">${presets.map((p, i) => `<button class="pill${i ? '' : ' on'}" data-p="${i}">${p[0]}</button>`).join('')}</div><div class="flds">
        ${field('c-r0', 'Số thô nhỏ nhất', 0, '')}${field('c-r1', 'Số thô lớn nhất', 16383, '')}
        ${field('c-e0', 'Giá trị thật nhỏ nhất', 0, 'ví dụ 0 bar')}${field('c-e1', 'Giá trị thật lớn nhất', 10, 'ví dụ 10 bar')}
        ${field('c-raw', 'Số thô đang đọc', 8192, '')}</div><div class="out" id="c-out"></div>`;
      const run = () => {
        const r0 = num($('#c-r0').value), r1 = num($('#c-r1').value), e0 = num($('#c-e0').value), e1 = num($('#c-e1').value), raw = num($('#c-raw').value);
        if (r1 === r0) { $('#c-out').textContent = 'Số thô lớn nhất phải khác nhỏ nhất.'; return; }
        const val = e0 + (raw - r0) * (e1 - e0) / (r1 - r0);
        const span = r1 - r0;
        $('#c-out').innerHTML = `Giá trị thật: <b>${fmt(val, 3)}</b>
          <div class="small muted">Trong PLC (ra 0–1000 để giữ một chữ số lẻ): <code>MUL D0 K1000 D100</code> rồi <code>DDIV D100 K${span} D110</code>${r0 ? ` (trừ trước <code>SUB D0 K${r0} D0</code>)` : ''}. Sau đó đổi 0–1000 ra ${fmt(e0)}–${fmt(e1)} theo cùng cách.</div>`;
      };
      el.addEventListener('click', e => {
        const b = e.target.closest('[data-p]'); if (!b) return;
        const p = presets[+b.dataset.p];
        el.querySelectorAll('[data-p]').forEach(x => x.classList.toggle('on', x === b));
        $('#c-r0').value = p[1]; $('#c-r1').value = p[2]; run();
      });
      el.addEventListener('input', run); run();
    }
  }

  /* ---------- Đối chiếu ---------- */
  function pageCompare(tab) {
    tab = tab || 'dia-chi';
    document.title = 'Đối chiếu FX3U ⇄ Xinje — Sổ tay PLC';
    const tabs = [['dia-chi', 'Địa chỉ vùng nhớ'], ['co', 'Cờ & thanh ghi hệ thống'], ['bay', '⚠ Bẫy khi chuyển hãng'], ['phan-mem', 'Thao tác phần mềm']];
    let body = '';
    if (tab === 'dia-chi' || tab === 'co') {
      const rows = tab === 'dia-chi' ? D.diachi : D.co;
      body = `<div class="tbl-wrap"><table class="tb"><thead><tr><th>FX3U</th><th>Xinje XD3</th><th>Ý nghĩa / ghi chú</th></tr></thead><tbody>
        ${rows.map(r => `<tr class="${r.bay ? 'bay' : ''}"><td class="m fxc">${esc(r.fx)}</td><td class="m xjc">${esc(r.xj)}</td><td>${rich(r.y)}</td></tr>`).join('')}</tbody></table></div>`;
    } else if (tab === 'bay') {
      const fromCmd = D.lenh.filter(c => c.nhan === 'bay');
      body = `<p class="muted">Những chỗ chép nguyên từ GX Works2 sang sẽ <b>sai mà không báo lỗi</b>, hoặc chạy khác đi. Đọc lại danh sách này trước khi viết chương trình Xinje.</p>
        <div class="grid g2">${D.bay.map(b => `<div class="callout bay"><h3>${esc(b.ten)}</h3><p>${rich(b.y)}</p>${b.lenh ? `<a href="#/lenh/${b.lenh}">Xem lệnh →</a>` : ''}</div>`).join('')}
        ${fromCmd.map(c => `<div class="callout bay"><h3>${esc(c.ten)}</h3><p>${rich(Array.isArray(c.khac) ? c.khac[0] : c.khac)}</p><a href="#/lenh/${c.id}">Xem lệnh →</a></div>`).join('')}</div>`;
    } else {
      body = `<div class="tbl-wrap"><table class="tb"><thead><tr><th>Việc cần làm</th><th>GX Works2</th><th>XDPPro</th></tr></thead><tbody>
        ${D.phanmem.map(r => `<tr><td>${esc(r.viec)}</td><td class="fxc">${rich(r.fx)}</td><td class="xjc">${rich(r.xj)}</td></tr>`).join('')}</tbody></table></div>`;
    }
    app.innerHTML = `<h1>Đối chiếu FX3U ⇄ Xinje</h1>
      <div class="pills">${tabs.map(([k, v]) => `<a class="pill${k === tab ? ' on' : ''}" href="#/doi-chieu/${k}">${v}</a>`).join('')}</div>${body}`;
  }

  /* ---------- Học (đợt 2) ---------- */
  function pageLearn() {
    document.title = 'Học từ đầu — Sổ tay PLC';
    app.innerHTML = `<h1>🎓 Học từ đầu</h1>
      <div class="callout khac"><h3>Đang soạn — sẽ có ở đợt 2</h3><p>Mỗi bài khoảng 5 phút, có mô phỏng bấm thử và câu hỏi. Ví dụ xuyên suốt là một <b>máy băng tải đóng thùng</b>, mỗi bài thêm một chức năng. Trong lúc chờ, các lệnh cơ bản đã có ở mục Tra lệnh.</p></div>
      <div class="list">${D.baihoc.map((b, i) => `<div class="item"><div class="row1"><h3>Bài ${i + 1}. ${esc(b.ten)}</h3></div><div class="desc">${rich(b.y)}</div>
        ${b.lenh ? `<div class="codes">${b.lenh.filter(x => byId[x]).map(x => `<a class="code-chip xj" href="#/lenh/${x}">${esc(byId[x].ten)}</a>`).join('')}</div>` : ''}</div>`).join('')}</div>`;
  }

  /* ---------- Tìm kiếm ---------- */
  const index = D.lenh.map(c => ({
    c: c,
    name: norm(c.ten),
    codes: norm([c.fx && c.fx.lenh, c.fx && c.fx.cu, c.xj && c.xj.lenh, c.xj && c.xj.cu].concat(c.ma || []).join(' ')),
    body: norm([c.tom, c.hieu, (c.tu || []).join(' '), Array.isArray(c.khac) ? c.khac.join(' ') : c.khac, [].concat(c.tq || []).join(' '), c.tq ? 'kw3u kk3u trung quoc fx3u nhai' : ''].join(' ')),
    raw: [c.ten, c.tom, c.hieu].join(' ').toLowerCase()
  }));
  function pageSearch(raw) {
    const qs = norm(raw).trim();
    if (document.activeElement !== q) q.value = raw;
    document.title = 'Tìm: ' + raw + ' — Sổ tay PLC';
    const toks = qs.split(/\s+/).filter(Boolean);
    const reEsc = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const wre = toks.map(t => new RegExp('(^|[^a-z0-9])' + reEsc(t)));
    // Ưu tiên khớp ở đầu từ ("tre" khớp "trễ" chứ không khớp "trên"); không có thì mới tìm khớp bất kỳ.
    const hitW = s => wre.every(r => r.test(s));
    const hitS = s => toks.every(t => s.includes(t));
    const pick = (list, text) => { const w = list.filter(x => hitW(text(x))); return w.length ? w : list.filter(x => hitS(text(x))); };
    const cmds = pick(index, x => x.name + ' ' + x.codes + ' ' + x.body).map(x => {
      let sc = 0;
      wre.forEach(r => { if (r.test(x.codes)) sc += 5; if (r.test(x.name)) sc += 4; if (r.test(x.body)) sc += 1; });
      if (hitS(x.codes)) sc += 2;
      // Gõ có dấu thì ưu tiên chỗ khớp đúng dấu ("trễ" hơn "trên")
      raw.toLowerCase().split(/\s+/).filter(Boolean).forEach(t => { if (t !== norm(t) && x.raw.includes(t)) sc += 8; });
      return { c: x.c, sc: sc };
    }).sort((a, b) => b.sc - a.sc).map(x => x.c);
    const rows = pick(D.diachi.concat(D.co), r => norm(r.fx + ' ' + r.xj + ' ' + r.y));
    const devs = pick(D.thietbi, d => norm(d.ten + ' ' + d.gom + ' ' + (d.tu || '')));
    const fixes = pick(D.thietbi.flatMap(d => d.doloi.map(z => ({ d: d, z: z }))), x => norm(x.d.ten + ' ' + x.z.hoi + ' ' + x.z.b.join(' ')));
    let html = `<h1>Kết quả cho "${esc(raw)}"</h1>`;
    if (devs.length) html += `<div class="res-sec">Thiết bị</div><div class="rel">${devs.map(d => `<a href="#/thiet-bi/${d.id}">${d.icon} ${esc(d.ten)}</a>`).join('')}</div>`;
    if (fixes.length) html += `<div class="res-sec">Dò lỗi</div><div class="rel">${fixes.slice(0, 8).map(x => `<a href="#/thiet-bi/${x.d.id}/${x.z.id}">${x.d.icon} ${esc(x.z.hoi)}</a>`).join('')}</div>`;
    if (rows.length) html += `<div class="res-sec">Địa chỉ & cờ hệ thống</div><div class="tbl-wrap"><table class="tb"><thead><tr><th>FX3U</th><th>Xinje</th><th>Ý nghĩa</th></tr></thead><tbody>${rows.slice(0, 12).map(r => `<tr class="${r.bay ? 'bay' : ''}"><td class="m fxc">${esc(r.fx)}</td><td class="m xjc">${esc(r.xj)}</td><td>${rich(r.y)}</td></tr>`).join('')}</tbody></table></div>`;
    if (cmds.length) html += `<div class="res-sec">Lệnh (${cmds.length})</div><div class="list">${cmds.map(cmdItem).join('')}</div>`;
    if (!cmds.length && !rows.length && !devs.length && !fixes.length) html += `<div class="empty">Không tìm thấy. Thử gõ ngắn hơn, ví dụ <b>timer</b>, <b>dem</b>, <b>xung</b>, <b>M8000</b>.</div>`;
    app.innerHTML = html;
  }

  /* ---------- Khởi động ---------- */
  paintBrand();
  route();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
})();
