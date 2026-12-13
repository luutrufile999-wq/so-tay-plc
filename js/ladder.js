/* Vẽ ladder bằng SVG và mô phỏng quét PLC đơn giản.
 * Dữ liệu một dòng (rung):
 *   { s: [phần tử nối tiếp...], o: [ngõ ra...], c: 'ghi chú dòng' }
 * Phần tử:
 *   {k:'no'|'nc'|'p'|'f', a:'X0', n:'tên'}      tiếp điểm thường mở / thường đóng / sườn lên / sườn xuống
 *   {k:'cmp', op:'>=', a:'D0', b:'K50', t:{fx:'..', xj:'..'}}   tiếp điểm so sánh
 *   {k:'par', b:[[...],[...]]}                    nhánh song song
 * Ngõ ra:
 *   {k:'coil'|'set'|'rst', a:'Y0', n:'tên'}
 *   {k:'box', t:{fx:'..', xj:'..'} | '..', op:{...}}   lệnh dạng hộp
 */
(function () {
  'use strict';
  const CW = 96, RH = 66, L = 16, OUTW = 190, TOP = 8;

  function txt(t, brand) {
    if (t == null) return '';
    if (typeof t === 'string') return t;
    return t[brand] || t.xj || t.fx || '';
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }
  function wEl(e) { return e.k === 'par' ? Math.max(...e.b.map(wSeq)) : (e.k === 'cmp' ? 1.7 : 1); }
  function wSeq(s) { return s.reduce((a, e) => a + wEl(e), 0); }
  function hEl(e) { return e.k === 'par' ? e.b.reduce((a, b) => a + hSeq(b), 0) : 1; }
  function hSeq(s) { return s.length ? Math.max(...s.map(hEl)) : 1; }

  function cmpLabel(e, brand) {
    if (e.t) return txt(e.t, brand);
    const sym = { '>=': '≥', '<=': '≤', '<>': '≠' }[e.op] || e.op;
    return `${e.a} ${sym} ${e.b}`;
  }

  /* ---------- Vẽ ---------- */
  function render(rungs, opt) {
    opt = opt || {};
    const brand = opt.brand || 'xj';
    const P = (opt.sim && opt.sim.P) || {};
    const sim = opt.sim;
    let W = 2;
    rungs.forEach(r => { W = Math.max(W, wSeq(r.s)); });
    const xOut = L + W * CW;
    let y = TOP, parts = [];
    rungs.forEach((r, ri) => {
      if (r.c) { parts.push(`<text x="${L}" y="${y + 12}" class="lc">${esc(r.c)}</text>`); y += 20; }
      const h = Math.max(hSeq(r.s), r.o.length);
      const yMid = y + RH / 2;
      const path = 'r' + ri;
      const endP = drawSeq(r.s, L, y, path, parts, brand, P, sim, true);
      const endX = L + wSeq(r.s) * CW;
      parts.push(wire(endX, yMid, xOut, yMid, endP));
      // ngõ ra
      r.o.forEach((o, oi) => {
        const yo = y + oi * RH + RH / 2;
        if (oi > 0) parts.push(wire(xOut, y + (oi - 1) * RH + RH / 2, xOut, yo, endP));
        drawOut(o, xOut, y + oi * RH, parts, brand, endP, sim);
      });
      y += h * RH + 6;
    });
    const H = y + 4, Wt = xOut + OUTW + 18;
    // thanh nguồn hai bên
    parts.unshift(`<line x1="${L}" y1="${TOP}" x2="${L}" y2="${H - 6}" class="rail"/>`,
      `<line x1="${Wt - 8}" y1="${TOP}" x2="${Wt - 8}" y2="${H - 6}" class="rail"/>`);
    return `<svg class="ladder" viewBox="0 0 ${Wt} ${H}" width="${Wt}" height="${H}" xmlns="http://www.w3.org/2000/svg" role="img">${parts.join('')}</svg>`;
  }

  function wire(x1, y1, x2, y2, on) {
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="w${on ? ' on' : ''}"/>`;
  }

  function drawSeq(seq, x, y, path, parts, brand, P, sim, firstIsRail) {
    let last = sim ? !!(P[path + '.in']) : false;
    if (!seq.length) return sim ? !!P[path + '.in'] : false;
    seq.forEach((e, i) => {
      const p = path + '.' + i;
      const st = P[p] || {};
      const w = wEl(e) * CW;
      if (e.k === 'par') {
        let yy = y;
        const tops = [];
        e.b.forEach((b, bi) => {
          const bp = p + '.b' + bi;
          const bout = drawSeq(b, x, yy, bp, parts, brand, P, sim);
          const bw = wSeq(b) * CW;
          if (bw < w) parts.push(wire(x + bw, yy + RH / 2, x + w, yy + RH / 2, bout));
          if (!b.length) parts.push(wire(x, yy + RH / 2, x + w, yy + RH / 2, !!st.i));
          tops.push(yy + RH / 2);
          yy += hSeq(b) * RH;
        });
        const yl = tops[tops.length - 1];
        parts.push(wire(x, tops[0], x, yl, !!st.i));
        parts.push(wire(x + w, tops[0], x + w, yl, !!st.o));
        last = !!st.o;
        x += w;
        return;
      }
      drawEl(e, x, y, w, parts, brand, st, sim);
      last = !!st.o;
      x += w;
    });
    return last;
  }

  function drawEl(e, x, y, w, parts, brand, st, sim) {
    const ym = y + RH / 2;
    const cx = x + w / 2;
    const conduct = !!st.c;
    if (e.k === 'cmp') {
      const bw = w - 16;
      parts.push(wire(x, ym, x + 8, ym, !!st.i), wire(x + w - 8, ym, x + w, ym, !!st.o));
      parts.push(`<rect x="${x + 8}" y="${ym - 15}" width="${bw}" height="30" rx="4" class="cbox${conduct && sim ? ' on' : ''}"/>`);
      parts.push(`<text x="${cx}" y="${ym + 4}" class="ct">${esc(cmpLabel(e, brand))}</text>`);
      return;
    }
    const g = 9; // nửa khe tiếp điểm
    parts.push(wire(x, ym, cx - g, ym, !!st.i), wire(cx + g, ym, x + w, ym, !!st.o));
    const click = /^X\d/.test(e.a) && sim ? ` data-a="${e.a}" class="hit"` : ' class="nohit"';
    parts.push(`<g${click}>`);
    parts.push(`<rect x="${cx - g - 4}" y="${ym - 16}" width="${2 * g + 8}" height="32" class="cfill${conduct && sim ? ' on' : ''}"/>`);
    parts.push(`<line x1="${cx - g}" y1="${ym - 13}" x2="${cx - g}" y2="${ym + 13}" class="cb"/>`,
      `<line x1="${cx + g}" y1="${ym - 13}" x2="${cx + g}" y2="${ym + 13}" class="cb"/>`);
    if (e.k === 'nc') parts.push(`<line x1="${cx - g - 3}" y1="${ym + 12}" x2="${cx + g + 3}" y2="${ym - 12}" class="cb"/>`);
    if (e.k === 'p') parts.push(`<path d="M${cx} ${ym + 9} V${ym - 8} M${cx - 4} ${ym - 3} L${cx} ${ym - 9} L${cx + 4} ${ym - 3}" class="cb thin"/>`);
    if (e.k === 'f') parts.push(`<path d="M${cx} ${ym - 9} V${ym + 8} M${cx - 4} ${ym + 3} L${cx} ${ym + 9} L${cx + 4} ${ym + 3}" class="cb thin"/>`);
    parts.push(`<text x="${cx}" y="${ym - 20}" class="ta">${esc(txt(e.ta, brand) || e.a)}</text>`);
    if (e.n) parts.push(`<text x="${cx}" y="${ym + 28}" class="tn">${esc(e.n)}</text>`);
    parts.push('</g>');
  }

  function drawOut(o, x, y, parts, brand, pin, sim) {
    const ym = y + RH / 2;
    const on = sim ? sim.outOn(o) : false;
    if (o.k === 'box') {
      const t = txt(o.t, brand);
      const bw = Math.min(OUTW, Math.max(90, t.length * 7.6 + 18));
      parts.push(wire(x, ym, x + 6, ym, pin));
      parts.push(`<rect x="${x + 6}" y="${ym - 15}" width="${bw}" height="30" rx="3" class="box${pin && sim ? ' on' : ''}"/>`);
      parts.push(`<text x="${x + 6 + bw / 2}" y="${ym + 4}" class="bt">${esc(t)}</text>`);
      const extra = sim ? sim.boxNote(o) : '';
      if (extra) parts.push(`<text x="${x + 6 + bw / 2}" y="${ym + 28}" class="tn">${esc(extra)}</text>`);
      parts.push(wire(x + 6 + bw, ym, x + OUTW + 10, ym, false));
      return;
    }
    const cx = x + 48;
    parts.push(wire(x, ym, cx - 14, ym, pin), wire(cx + 14, ym, x + OUTW + 10, ym, false));
    parts.push(`<circle cx="${cx}" cy="${ym}" r="14" class="coil${on ? ' on' : ''}"/>`);
    if (o.k === 'set' || o.k === 'rst') parts.push(`<text x="${cx}" y="${ym + 5}" class="cl">${o.k === 'set' ? 'S' : 'R'}</text>`);
    parts.push(`<text x="${cx}" y="${ym - 20}" class="ta">${esc(txt(o.ta, brand) || o.a)}</text>`);
    if (o.n) parts.push(`<text x="${cx}" y="${ym + 28}" class="tn">${esc(o.n)}</text>`);
  }

  /* ---------- Mô phỏng ---------- */
  function Sim(ex) {
    this.ex = ex;
    this.reset();
  }
  Sim.prototype.reset = function () {
    this.b = {}; this.w = {}; this.prev = {}; this.tm = {}; this.ct = {}; this.P = {}; this.t = 0;
    const d = this.ex.dau || {};
    Object.keys(d).forEach(k => { if (typeof d[k] === 'boolean') this.b[k] = d[k]; else this.w[k] = d[k]; });
    (this.ex.nhap || []).forEach(n => { if (this.w[n.a] == null) this.w[n.a] = n.gt != null ? n.gt : 0; });
  };
  Sim.prototype.val = function (a) {
    if (typeof a === 'number') return a;
    if (a == null) return 0;
    const s = String(a);
    if (/^K-?\d+$/.test(s)) return parseInt(s.slice(1), 10);
    if (/^H[0-9A-F]+$/i.test(s)) return parseInt(s.slice(1), 16);
    let m = s.match(/^TD(\d+)$/); if (m) return Math.floor((this.tm['T' + m[1]] || 0));
    m = s.match(/^CD(\d+)$/); if (m) return this.ct['C' + m[1]] || 0;
    m = s.match(/^HTD(\d+)$/); if (m) return Math.floor((this.tm['HT' + m[1]] || 0));
    return this.w[s] || 0;
  };
  Sim.prototype.bit = function (a) { return !!this.b[a]; };
  Sim.prototype.setW = function (a, v) { this.w[a] = Math.max(-2147483648, Math.min(2147483647, Math.trunc(v))); };

  Sim.prototype.test = function (e, key) {
    if (e.k === 'cmp') {
      const x = this.val(e.a), y = this.val(e.b);
      return { '=': x === y, '<>': x !== y, '>': x > y, '<': x < y, '>=': x >= y, '<=': x <= y }[e.op];
    }
    const cur = this.bit(e.a);
    if (e.k === 'no') return cur;
    if (e.k === 'nc') return !cur;
    const pv = !!this.prev[key];
    this.prev[key] = cur;
    if (e.k === 'p') return cur && !pv;
    if (e.k === 'f') return !cur && pv;
    return false;
  };

  Sim.prototype.evalSeq = function (seq, pin, path) {
    this.P[path + '.in'] = pin;
    seq.forEach((e, i) => {
      const p = path + '.' + i;
      if (e.k === 'par') {
        let o = false;
        e.b.forEach((b, bi) => { if (this.evalSeq(b, pin, p + '.b' + bi)) o = true; });
        this.P[p] = { i: pin, o: o };
        pin = o;
        return;
      }
      const c = this.test(e, p);
      const o = pin && c;
      this.P[p] = { i: pin, o: o, c: c };
      pin = o;
    });
    return pin;
  };

  Sim.prototype.scan = function (dt) {
    // Cờ hệ thống: luôn ON, vòng quét đầu, xung nhịp (đặt cùng lúc cho cả tên FX lẫn Xinje)
    const first = !this.t;
    this.t = (this.t || 0) + dt;
    const t = this.t;
    const sys = { 0: true, 1: false, 2: first, 3: !first, 12: (t % 100) < 50, 13: (t % 1000) < 500, 14: (t % 60000) < 30000 };
    Object.keys(sys).forEach(k => { this.b['SM' + k] = sys[k]; this.b['M80' + String(k).padStart(2, '0')] = sys[k]; });
    this.ex.ladderSim.forEach((r, ri) => {
      const pin = this.evalSeq(r.s, true, 'r' + ri);
      r.o.forEach((o, oi) => this.exec(o, pin, 'r' + ri + '.o' + oi, dt));
    });
  };

  Sim.prototype.exec = function (o, pin, key, dt) {
    const pv = !!this.prev[key];
    this.prev[key] = pin;
    if (o.k === 'coil') { this.b[o.a] = pin; return; }
    if (o.k === 'set') { if (pin) this.b[o.a] = true; return; }
    if (o.k === 'rst') {
      if (!pin) return;
      if (/^H?T\d/.test(o.a)) { this.tm[o.a] = 0; this.b[o.a] = false; }
      else if (/^H?C\d/.test(o.a)) { this.ct[o.a] = 0; this.b[o.a] = false; }
      else if (/^(H?D|SD|HSD)\d/.test(o.a)) { this.w[o.a] = 0; }
      else this.b[o.a] = false;
      return;
    }
    const op = o.op;
    if (!op) return;
    switch (op.op) {
      case 'tmr': {
        const pre = this.val(op.pre);
        if (pin) this.tm[op.a] = Math.min(32767, (this.tm[op.a] || 0) + dt / op.unit);
        else if (!op.keep) this.tm[op.a] = 0;
        this.b[op.a] = (this.tm[op.a] || 0) >= pre && pre >= 0 && (this.tm[op.a] || 0) > 0;
        break;
      }
      case 'cnt': {
        if (pin && !pv) this.ct[op.a] = (this.ct[op.a] || 0) + (op.xuong ? -1 : 1);
        const pre = this.val(op.pre);
        this.b[op.a] = op.xuong ? (this.ct[op.a] || 0) <= -pre : (this.ct[op.a] || 0) >= pre;
        break;
      }
      case 'mov': if (pin) this.setW(op.d, this.val(op.s)); break;
      case 'add': if (pin) this.setW(op.d, this.val(op.a) + this.val(op.b)); break;
      case 'sub': if (pin) this.setW(op.d, this.val(op.a) - this.val(op.b)); break;
      case 'mul': if (pin) this.setW(op.d, this.val(op.a) * this.val(op.b)); break;
      case 'div': if (pin) { const q = this.val(op.b); if (q) { this.setW(op.d, Math.trunc(this.val(op.a) / q)); if (op.du) this.setW(op.du, this.val(op.a) % q); } } break;
      case 'inc': if (pin) this.setW(op.d, this.val(op.d) + 1); break;
      case 'dec': if (pin) this.setW(op.d, this.val(op.d) - 1); break;
      case 'alt': if (pin) this.b[op.a] = !this.b[op.a]; break;
      case 'pls': this.b[op.a] = pin && !pv; break;
      case 'plf': this.b[op.a] = !pin && pv; break;
      case 'zrst': if (pin) op.list.forEach(a => { if (/^[MYS]/.test(a)) this.b[a] = false; else this.w[a] = 0; }); break;
      case 'fmov': if (pin) op.list.forEach(a => this.setW(a, this.val(op.s))); break;
      case 'cmp3': if (pin) { const x = this.val(op.a), y = this.val(op.b); this.b[op.d[0]] = x > y; this.b[op.d[1]] = x === y; this.b[op.d[2]] = x < y; } break;
      case 'zcp': if (pin) { const lo = this.val(op.lo), hi = this.val(op.hi), v = this.val(op.s); this.b[op.d[0]] = v < lo; this.b[op.d[1]] = v >= lo && v <= hi; this.b[op.d[2]] = v > hi; } break;
      default: break;
    }
  };

  Sim.prototype.outOn = function (o) { return !!this.b[o.a]; };
  Sim.prototype.boxNote = function (o) {
    const op = o.op; if (!op) return '';
    if (op.op === 'tmr') {
      const v = Math.floor(this.tm[op.a] || 0);
      const tdName = op.a.replace(/^(H?)T/, '$1TD');
      const sec = (v * op.unit / 1000).toLocaleString('vi-VN', { maximumFractionDigits: 2 });
      return `${tdName} = ${v}  (${sec} s)`;
    }
    if (op.op === 'cnt') return `${op.a.replace(/^(H?)C/, '$1CD')} = ${this.ct[op.a] || 0}`;
    return '';
  };

  window.Ladder = { render: render, Sim: Sim, txt: txt };
})();
