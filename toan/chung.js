/* Dạng câu và hình dùng chung cho các lớp. Nạp sau khuon.js, trước cN.js. Trong cN.js: const {…} = TOAN.D.
   d(id, bài, hàm tạo câu, khó?) = một dạng. Hàm tạo câu dùng S(đề, đáp số, giải, thêm) hoặc Ch(đề, đáp án, [sai], giải, thêm); thêm = {dv, hinh, viec}. */
TOAN.D = (function (A) {
  const { ng, nk, mot, tron, so } = A, D = { ng, nk, mot, tron, so, ng1: A.ng1, dt: A.dt, tri: A.tri, bbt: A.bbt, doThi: A.doThi, svg: A.svg, trucSo: A.trucSo, khung10: A.khung10, soDo: A.soDo }, abs = Math.abs, lop = () => TOAN_LOP.lop;
  const tron6 = D.tron6 = x => Math.round(x * 1e6) / 1e6;
  /* số viết kiểu Việt Nam: 12 345,6 */
  const ti = D.ti = n => { if (typeof n !== "number") return String(n); n = tron6(n); const [a, b] = String(abs(n)).split("."); return (n < 0 ? "−" : "") + (a.length > 3 ? a.replace(/\B(?=(\d{3})+$)/g, "\u00a0") : a) + (b ? "," + b : ""); };
  D.ucln = (a, b) => b ? D.ucln(b, a % b) : abs(a); D.bcnn = (a, b) => abs(a * b) / D.ucln(a, b);
  /* phân số a/b dạng $\f{a}{b}$; rg = rút gọn */
  D.ps = (a, b) => (a < 0 !== b < 0 && a ? "$-" : "$") + "\\f{" + abs(a) + "}{" + abs(b) + "}$";
  D.rg = (a, b) => { const g = D.ucln(a, b); a /= g; b /= g; if (b < 0) { a = -a; b = -b; } return b === 1 ? "$" + a + "$" : D.ps(a, b); };
  D.gt = (a, b) => a > b ? "&gt;" : a < b ? "&lt;" : "=";

  const d = D.d = (id, b, tao, kho) => ({ id, b, tao, kho: !!kho });
  /* lũy thừa viết bằng chữ thường, dùng cho trò chơi */
  D.mu = (a, n) => a + String(n).split("").map(c => "⁰¹²³⁴⁵⁶⁷⁸⁹"[+c] || "⁻").join("");
  /* đa thức một biến [hệ số cao → thấp]: cộng (k = -1 là trừ), nhân, ngẫu nhiên bậc n */
  D.congdt = (a, b, k) => { const n = Math.max(a.length, b.length), r = []; for (let i = 0; i < n; i++) r.push((a[a.length - n + i] || 0) + (k || 1) * (b[b.length - n + i] || 0)); while (r.length > 1 && !r[0]) r.shift(); return r; };
  D.nhandt = (a, b) => { const r = Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => { r[i + j] += x * y; })); return r; };
  /* đa thức hai biến: danh sách [hệ số, mũ x, mũ y]; gon2 thu gọn, dt2 viết ra kiểu $…$ */
  D.gon2 = p => { const m = {}; p.forEach(([c, a, b]) => { m[a + "," + b] = (m[a + "," + b] || 0) + c; }); return Object.keys(m).filter(k => m[k]).map(k => [m[k]].concat(k.split(",").map(Number))).sort((s, t) => t[1] + t[2] - s[1] - s[2] || t[1] - s[1]); };
  D.nhan2 = (p, q) => D.gon2([].concat(...p.map(s => q.map(t => [s[0] * t[0], s[1] + t[1], s[2] + t[2]]))));
  D.dt2 = (p, o) => { o = o || ["x", "y"]; const mu = (c, n) => n ? c + (n > 1 ? "^{" + n + "}" : "") : ""; return p.map(([c, a, b], i) => (c < 0 ? (i ? " - " : "-") : i ? " + " : "") + (abs(c) === 1 && a + b ? "" : so(abs(c))) + mu(o[0], a) + mu(o[1], b)).join("") || "0"; };
  /* căn: can(k, n) = k√n đã đưa thừa số ra ngoài, kiểu $…$; canc là chữ thường cho trò chơi */
  D.rutcan = (k, n) => { for (let i = Math.floor(Math.sqrt(n)); i > 1; i--) if (n % (i * i) === 0) return [k * i, n / i / i]; return [k, n]; };
  D.can = (k, n) => { [k, n] = D.rutcan(k, n); return "$" + (n === 1 || !k || !n ? n && k : (k === 1 ? "" : k === -1 ? "-" : k) + "\\r{" + n + "}") + "$"; };
  D.canc = (k, n) => { [k, n] = D.rutcan(k, n); return n === 1 ? ti(k) : (k === 1 ? "" : k === -1 ? "−" : ti(k)) + "√" + n; };
  /* đa thức viết bằng chữ thường (x² − 3x + 2), dùng cho trò chơi */
  D.dtc = (hs, x) => A.dt(hs, x).replace(/\^\{?(\d+)\}?/g, (_, n) => D.mu("", n)).replace(/ ?- ?/g, (m, i) => i ? " − " : "−");
  const S = D.S = (de, dap, giai, o) => Object.assign({ k: "so", de, dap: typeof dap === "number" ? String(tron6(dap)).replace(".", ",") : dap, giai }, o);
  /* đáp án sai: bỏ trùng, thiếu thì thêm số lân cận */
  const Ch = D.Ch = (de, dap, nhieu, giai, o) => {
    const v = ti(dap), r = []; nhieu.concat(typeof dap === "number" ? [dap + 1, dap - 1, dap + 2, dap + 3, dap + 4].filter(x => dap < 0 || x >= 0 || nhieu.some(y => y < 0)) : []).forEach(x => { x = ti(x); if (r.length < 3 && x !== v && r.indexOf(x) < 0) r.push(x); });
    return Object.assign({ k: "chon", de, dap: v, nhieu: r, giai }, o);
  };
  const Gi = D.Gi = (de, ds, dap, giai, o) => Object.assign({ k: "chon", giu: true, ds, de, dap, giai }, o);   /* giữ thứ tự lựa chọn */
  const DS = D.DS = (de, dap, giai, o) => Object.assign({ k: "ds", de, dap, giai }, o);
  const X = D.X = (de, ds, giai, o) => Object.assign({ k: "xep", de, ds: ds.slice().sort((a, b) => a - b), giai }, o);
  /* ngân hàng câu soạn sẵn: [đề, đáp án, [sai], giải, hình] và [câu, đúng?, giải] */
  D.bang = (id, b, ds, kho) => d(id, b, () => { const x = mot(ds); return Ch(x[0], x[1], x[2], x[3] || "", x[4] ? { hinh: x[4] } : {}); }, kho);
  D.dung = (id, b, ds, kho) => d(id, b, () => { const x = mot(ds); return DS(x[0], x[1], x[2]); }, kho);

  /* ---- bốn phép tính ---- */
  const nhan = () => lop() < 6 ? "×" : "·";
  D.pt = (a, o, b) => ti(a) + " " + (o === "*" ? nhan() : o === "-" ? "−" : o === "/" ? ":" : o) + " " + (b < 0 ? "(" + ti(b) + ")" : ti(b));
  const tinh = D.tinhra = (a, o, b) => tron6(o === "+" ? a + b : o === "-" ? a - b : o === "*" ? a * b : a / b);
  const HANG = ["đơn vị", "chục", "trăm", "nghìn", "chục nghìn", "trăm nghìn", "triệu", "chục triệu", "trăm triệu"], cs = (n, i) => Math.floor(n / Math.pow(10, i)) % 10;
  const gtinh = D.gtinh = (a, o, b) => {
    const r = tinh(a, o, b), kq = "<br>Vậy " + D.pt(a, o, b) + " = <b>" + ti(r) + "</b>."; let t = [], nho = 0, i;
    if ([a, b, r].some(x => x % 1)) {   /* số thập phân */
      if (o === "+" || o === "-") return "Đặt dấu phẩy thẳng cột với dấu phẩy, rồi " + (o === "+" ? "cộng" : "trừ") + " như số tự nhiên." + kq;
      if (o === "*") { const l = x => (String(tron6(x)).split(".")[1] || "").length, n = l(a) + l(b), m = Math.round(a * Math.pow(10, l(a))), p = Math.round(b * Math.pow(10, l(b))); return "Nhân như số tự nhiên: " + ti(m) + " × " + ti(p) + " = " + ti(m * p) + ". Hai thừa số có tất cả " + n + " chữ số ở phần thập phân nên tách " + n + " chữ số từ phải sang." + kq; }
      return "Chuyển dấu phẩy để số chia là số tự nhiên rồi chia." + kq + "<br>Thử lại: " + D.pt(r, "*", b) + " = " + ti(a) + ".";
    }
    if (o === "+") {
      if (r <= 20) { const l = Math.max(a, b), n = Math.min(a, b); return l < 10 && r > 10 ? "Tách " + n + " thành " + (10 - l) + " và " + (n - 10 + l) + ". " + l + " + " + (10 - l) + " = 10, thêm " + (n - 10 + l) + " được " + r + "." + kq : "Bắt đầu từ " + l + ", đếm thêm " + n + "." + kq; }
      for (i = 0; i < String(r).length; i++) { const x = cs(a, i), y = cs(b, i), s = x + y + nho; if (!(x + y) && nho) { t.push("Hàng " + HANG[i] + ": thêm 1 nhớ."); } else if (x + y || i < String(Math.max(a, b)).length) t.push("Hàng " + HANG[i] + ": " + x + " + " + y + (nho ? " + 1 (nhớ)" : "") + " = " + s + (s > 9 ? ", viết " + s % 10 + " nhớ 1." : ".")); nho = s > 9 ? 1 : 0; }
      return t.join("<br>") + kq;
    }
    if (o === "-") {
      if (a <= 20 && b < 10) { const e = a - 10; return a > 10 && b > e && e ? "Tách " + b + " thành " + e + " và " + (b - e) + ". " + a + " − " + e + " = 10, rồi 10 − " + (b - e) + " = " + r + "." + kq : "Bắt đầu từ " + a + ", đếm lùi " + b + "." + kq + " Thử lại: " + r + " + " + b + " = " + a + "."; }
      for (i = 0; i < String(a).length; i++) { let x = cs(a, i), y = cs(b, i) + nho; const m = x < y; t.push("Hàng " + HANG[i] + ": " + (m ? x + 10 : x) + " − " + cs(b, i) + (nho ? " − 1 (nhớ)" : "") + " = " + (m ? x + 10 - y + ", nhớ 1." : x - y + ".")); nho = m ? 1 : 0; }
      return t.join("<br>") + kq;
    }
    if (o === "*") {
      if (a <= 10 && b <= 10) return "Theo bảng nhân " + a + ": " + a + " × " + b + " là " + b + " lần " + a + "." + kq;
      if (b < 10) { for (i = 0; i < String(a).length; i++) { const s = cs(a, i) * b + nho; t.push(b + " × " + cs(a, i) + (nho ? " + " + nho + " (nhớ)" : "") + " = " + s + (s > 9 && i < String(a).length - 1 ? ", viết " + s % 10 + " nhớ " + Math.floor(s / 10) : "")); nho = Math.floor(s / 10); } return t.join("; ") + "." + kq; }
      for (i = String(b).length - 1; i >= 0; i--) if (cs(b, i)) t.push(ti(a) + " × " + ti(cs(b, i) * Math.pow(10, i)) + " = " + ti(a * cs(b, i) * Math.pow(10, i)));
      return t.join("<br>") + (t.length > 1 ? "<br>Cộng lại được " + ti(r) + "." : "") + kq;
    }
    if (r <= 10 && b <= 10) return "Vì " + ti(b) + " × " + ti(r) + " = " + ti(a) + "." + kq;
    if (b < 10) { let du = 0, bd = false; String(a).split("").forEach(c => { const s = du * 10 + +c; if (s < b && !bd) { du = s; return; } bd = true; t.push(s + " chia " + b + " được " + Math.floor(s / b) + (s % b ? " dư " + s % b : "")); du = s % b; }); return "Chia từ trái sang phải: " + t.join("; ") + "." + kq; }
    return "Đặt tính rồi chia." + kq + "<br>Thử lại: " + D.pt(r, "*", b) + " = " + ti(a) + ".";
  };
  const gan = D.gan = (r, o, a, b) => {   /* đáp án sai hay gặp */
    const v = abs(r), m = v % 1 ? 0.1 : v >= 100 ? 10 : 1, k = [r + m, r - m, r + 10 * m, r - 10 * m, r + 2 * m, r - 2 * m]; if (v % 1) k.push(r * 10, r / 10); if (o === "*" && b > 1) k.push(r + a, r - a); if (o === "/" && v > 2) k.push(r * 10);
    return tron(k.map(tron6).filter(x => x > 0));
  };
  /* gen() → [a, phép, b] */
  D.tinh = (id, b, gen, o) => d(id, b, () => { const [x, p, y] = gen(), r = tinh(x, p, y), de = D.pt(x, p, y) + " = ?", g = gtinh(x, p, y); return Math.random() < 0.5 || (o && o.so) ? S(de, r, g) : Ch(de, r, gan(r, p, x, y), g); }, o && o.kho);
  D.thieu = (id, b, gen) => d(id, b, () => {
    const [x, p, y] = gen(), r = tinh(x, p, y), dau = Math.random() < 0.5, P = p === "*" ? " " + nhan() + " " : p === "-" ? " − " : p === "/" ? " : " : " + ", tim = dau ? x : y;
    const g = p === "+" ? "Lấy tổng trừ số hạng đã biết: " + D.pt(r, "-", dau ? y : x) : p === "*" ? "Lấy tích chia cho thừa số đã biết: " + D.pt(r, "/", dau ? y : x) : p === "-" ? (dau ? "Lấy hiệu cộng số trừ: " + D.pt(r, "+", y) : "Lấy số bị trừ trừ hiệu: " + D.pt(x, "-", r)) : dau ? "Lấy thương nhân số chia: " + D.pt(r, "*", y) : "Lấy số bị chia chia cho thương: " + D.pt(x, "/", r);
    return S((dau ? "?" : ti(x)) + P + (dau ? ti(y) : "?") + " = " + ti(r), tim, g + " = <b>" + ti(tim) + "</b>.", { viec: "Tìm số còn thiếu" });
  });
  /* gen() → [chữ trái, giá trị, chữ phải, giá trị, lời giải?] */
  D.ss = (id, b, gen) => d(id, b, () => { const [t1, v1, t2, v2, g] = gen(); return Gi(t1 + ' <span class="o">?</span> ' + t2, ["&gt;", "&lt;", "="], D.gt(v1, v2), g || "Ta có " + (t1 === ti(v1) ? "" : t1 + " = ") + ti(v1) + (t2 === ti(v2) ? "" : " và " + t2 + " = " + ti(v2)) + "; " + ti(v1) + (v1 > v2 ? " lớn hơn " : v1 < v2 ? " bé hơn " : " bằng ") + ti(v2) + ".", { viec: "Chọn dấu đúng" }); });
  D.dst = (id, b, gen) => d(id, b, () => { const [x, p, y] = gen(), r = tinh(x, p, y), k = Math.random() < 0.5; return DS(D.pt(x, p, y) + " = " + ti(k ? r : gan(r, p, x, y)[0]), k, gtinh(x, p, y)); });
  D.xep = (id, b, gen, g) => d(id, b, () => { const s = []; while (s.length < 4) { const x = gen(); if (s.indexOf(x) < 0) s.push(x); } return X("Xếp các số từ bé đến lớn", s, g || "Số có nhiều chữ số hơn thì lớn hơn. Cùng số chữ số thì so từng hàng từ trái sang phải."); });
  /* ---- phân số [tử, mẫu] ---- */
  const gon = D.gon = (a, b) => { const g = D.ucln(a, b) || 1, s = b < 0 ? -1 : 1; return [s * a / g, s * b / g]; }, RG = x => D.rg(x[0], x[1]);
  /* gen() → [đề, [tử, mẫu], [các đáp án sai], giải]; đáp án luôn rút gọn (trừ khi nguyen) */
  D.chps = (id, b, gen, o) => d(id, b, () => { const [de, dap, sai, giai, hinh] = gen(), viet = o && o.nguyen ? x => D.ps(x[0], x[1]) : RG, co = [gon(...dap).join()], r = []; const them = (x, bat) => { if (!x[1] || (!bat && x[0] < 0 && dap[0] >= 0)) return; const k = gon(...x).join(); if (co.indexOf(k) < 0 && r.length < 3) { co.push(k); r.push(viet(x)); } }; sai.forEach(x => them(x)); for (let i = 1; r.length < 3 && i < 9; i++) { them([dap[0] + i, dap[1]]); them([dap[0], abs(dap[1]) + i]); } return Object.assign({ k: "chon", de, dap: viet(dap), nhieu: r, giai }, hinh ? { hinh } : {}); }, o && o.kho);
  /* cộng trừ nhân chia phân số: gen() → [a, b, phép, c, e] nghĩa là a/b phép c/e; b hoặc e = 1 là số nguyên */
  const vps = (a, b) => b === 1 ? "$" + (a < 0 ? "(" + a + ")" : a) + "$" : a < 0 ? "$(-\\f{" + -a + "}{" + b + "})$" : D.ps(a, b), vps1 = (a, b) => b === 1 ? "$" + a + "$" : D.ps(a, b);
  D.ptps = (a, b, o, c, e) => vps1(a, b) + " " + (o === "*" ? nhan() : o === "-" ? "−" : o === "/" ? ":" : "+") + " " + vps(c, e);
  D.tinhps = (a, b, o, c, e) => gon(...(o === "+" ? [a * e + c * b, b * e] : o === "-" ? [a * e - c * b, b * e] : o === "*" ? [a * c, b * e] : [a * e, b * c]));
  D.pst = (id, b, gen, o) => D.chps(id, b, () => {
    const [a, m, p, c, e] = gen(), r = D.tinhps(a, m, p, c, e), M = D.bcnn(m, e); let g, sai;
    if (p === "+" || p === "-") { const x = a * M / m, y = c * M / e, t = p === "+" ? x + y : x - y, dau = (n) => (n < 0 ? "(" + n + ")" : n); g = (m === e ? "Cùng mẫu số thì " + (p === "+" ? "cộng" : "trừ") + " hai tử số, giữ nguyên mẫu số: " : "Quy đồng về mẫu số chung " + M + ": ") + "$\\f{" + x + " " + p + " " + dau(y) + "}{" + M + "}$ = " + D.ps(t, M); sai = p === "+" ? [[a + c, m + e], [t + 1, M], [a + c, M], [t - 1, M], [t, M * 2]] : [[Math.abs(a - c), Math.abs(m - e) || m], [t + 1, M], [t - 1, M], [x + y, M], [t + 2, M]]; if (gon(t, M).join() !== [t, M].join()) g += " = <b>" + RG(r) + "</b> (rút gọn)"; }
    else if (p === "*") { g = "Tử nhân tử, mẫu nhân mẫu: $\\f{" + a + " * " + (c < 0 ? "(" + c + ")" : c) + "}{" + m + " * " + e + "}$ = <b>" + RG(r) + "</b>"; sai = [[a * e, m * c], [a + c, m * e], [a * c, m + e], [a * c + 1, m * e]]; }
    else { g = "Nhân với phân số đảo ngược của số chia: " + D.ptps(a, m, "*", c < 0 ? -e : e, abs(c)) + " = <b>" + RG(r) + "</b>"; sai = [[a * c, m * e], [m * c, a * e], [a * e + 1, m * c], [a * e, m * c + 1]]; }
    return [D.ptps(a, m, p, c, e) + " = ?", r, sai, g + "."];
  }, o);
  D.rutgon = (id, b, gen) => D.chps(id, b, () => { const [a, m, k] = gen(); return ["Rút gọn phân số " + D.ps(a * k, m * k) + " về phân số tối giản", gon(a, m), [[a + 1, m], [a, m + 1], [a * k - k + 1, m], [m, a]], "Chia cả tử và mẫu cho " + k * D.ucln(a, m) + ": <b>" + RG([a, m]) + "</b>."]; });
  D.ssps = (id, b, gen) => D.ss(id, b, () => { const [a, m, c, e] = gen(), M = D.bcnn(m, e); return [vps1(a, m), a / m, vps1(c, e), c / e, m === e ? "Cùng mẫu số, phân số nào có tử số lớn hơn thì lớn hơn." : a === c && a > 0 ? "Cùng tử số, phân số nào có mẫu số bé hơn thì lớn hơn." : "Quy đồng mẫu số " + M + ": " + D.ps(a * M / m, M) + " và " + D.ps(c * M / e, M) + "."]; });
  /* phân số tối giản ngẫu nhiên có mẫu từ lo đến hi, bé hơn 1 nếu be */
  D.pstg = (lo, hi, lon) => { let a, b; do { b = ng(lo, hi); a = ng(1, lon ? b * lon : b - 1); } while (D.ucln(a, b) > 1); return [a, b]; };

  /* bài toán một phép tính: gen() → [đề, a, phép, b, đơn vị, hình] */
  D.loi = (id, b, gen, kho) => d(id, b, () => { const [de, x, p, y, dv, hinh] = gen(); return S(de, tinh(x, p, y), gtinh(x, p, y), Object.assign({ dv }, hinh ? { hinh } : {})); }, kho);
  /* đổi đơn vị: ds = [[to, nhỏ, 1 to = mấy nhỏ, số lớn nhất]] */
  D.doi = (id, b, ds) => d(id, b, () => { const [u, v, k, m] = mot(ds), n = ng(1, m || 9), x = Math.random() < 0.55; return S(x ? ti(n) + " " + u + " = ? " + v : ti(n * k) + " " + v + " = ? " + u, x ? n * k : n, "1 " + u + " = " + ti(k) + " " + v + " nên " + ti(n) + " " + u + " = " + ti(n * k) + " " + v + ".", { dv: x ? v : u }); });
  /* đổi kiểu 3 m 5 cm = ? cm */
  D.doi2 = (id, b, ds) => d(id, b, () => { const [u, v, k, m] = mot(ds), a = ng(1, m || 9), c = ng(1, Math.min(k - 1, k > 100 ? 999 : k - 1)); return S(ti(a) + " " + u + " " + ti(c) + " " + v + " = ? " + v, a * k + c, ti(a) + " " + u + " = " + ti(a * k) + " " + v + ", thêm " + ti(c) + " " + v + " được <b>" + ti(a * k + c) + " " + v + "</b>.", { dv: v }); });
  D.ssdv = (id, b, ds) => D.ss(id, b, () => { const [u, v, k, m] = mot(ds), n = ng(1, m || 9), x = Math.max(1, n * k + mot([0, 0, 1, -1, k, -k, Math.ceil(k / 2)])); return [ti(n) + " " + u, n * k, ti(x) + " " + v, x, "Đổi về cùng đơn vị: " + ti(n) + " " + u + " = " + ti(n * k) + " " + v + "."]; });
  /* cộng, trừ, nhân, chia số đo */
  D.tinhdv = (id, b, ds, gen) => d(id, b, () => { const u = mot(ds), [x, p, y] = gen(), r = tinh(x, p, y), t = p === "*" || p === "/" ? ti(x) + " " + u + (p === "*" ? " " + nhan() + " " : " : ") + ti(y) : ti(x) + " " + u + (p === "+" ? " + " : " − ") + ti(y) + " " + u; return S(t + " = ? " + u, r, "Tính như số bình thường rồi viết thêm " + u + ": <b>" + ti(r) + " " + u + "</b>.", { dv: u }); });
  /* đọc số tự nhiên dưới 1 tỉ */
  const CS = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"];
  const doc3 = (n, du) => { const t = Math.floor(n / 100), c = Math.floor(n / 10) % 10, v = n % 10, r = []; if (t || du) r.push(CS[t] + " trăm"); if (c) r.push(c === 1 ? "mười" : CS[c] + " mươi"); else if (v && (t || du)) r.push("linh"); if (v) r.push(v === 1 && c > 1 ? "mốt" : v === 5 && c ? "lăm" : v === 4 && c > 1 ? "tư" : CS[v]); return r.join(" "); };
  const doc = D.doc = n => { if (!n) return CS[0]; const r = []; let k = 0; [[1e6, "triệu"], [1e3, "nghìn"], [1, ""]].forEach(([u, t]) => { const x = Math.floor(n / u) % 1000; if (x) { r.push((doc3(x, k > 0) + " " + t).trim()); } if (x) k = 1; }); return r.join(" "); };
  D.docso = (id, b, gen) => d(id, b, () => { const n = gen(), s = String(n), i = ng(0, s.length - 2), dao = +(s.slice(0, i) + s[i + 1] + s[i] + s.slice(i + 2)), u = Math.pow(10, ng(0, s.length - 2)); if (Math.random() < 0.5) return S("Số “" + doc(n) + "” viết thế nào?", n, "Viết từng lớp từ trái sang phải: <b>" + ti(n) + "</b>."); return Ch("Số " + ti(n) + " đọc là gì?", doc(n), tron([dao, n + u, n - u, n + 10 * u, n + 1, n + 10].filter(x => x !== n && String(x).length === s.length)).map(doc), "Đọc từng lớp từ trái sang phải: <b>" + doc(n) + "</b>."); });
  const TENH = D.TENH = ["đơn vị", "chục", "trăm", "nghìn", "chục nghìn", "trăm nghìn", "triệu", "chục triệu", "trăm triệu"];
  /* chữ số nào ở hàng nào, giá trị bao nhiêu */
  D.hang = (id, b, gen) => d(id, b, () => { const n = gen(), s = String(n), k = ng(0, s.length - 1), c = +s[s.length - 1 - k]; if (s.split(String(c)).length === 2 && c && Math.random() < 0.6) return S("Trong số " + ti(n) + ", chữ số " + c + " có giá trị là bao nhiêu?", c * Math.pow(10, k), "Chữ số " + c + " ở hàng " + TENH[k] + " nên có giá trị <b>" + ti(c * Math.pow(10, k)) + "</b>."); return S("Chữ số hàng " + TENH[k] + " của số " + ti(n) + " là mấy?", c, "Đếm từ phải sang: đơn vị, chục, trăm… Hàng " + TENH[k] + " là chữ số <b>" + c + "</b>."); });
  D.tongcs = (id, b, gen) => d(id, b, () => { const n = gen(), p = String(n).split("").map((c, i, a) => c * Math.pow(10, a.length - 1 - i)).filter(Boolean), k = ng(0, p.length - 1); return p.length < 2 || Math.random() < 0.5 ? S(p.map(ti).join(" + ") + " = ?", n, "Ghép giá trị từng hàng: <b>" + ti(n) + "</b>.") : S(ti(n) + " = " + p.map((x, i) => i === k ? "?" : ti(x)).join(" + "), p[k], "Viết số thành tổng giá trị từng hàng: " + p.map(ti).join(" + ") + "."); });
  /* làm tròn đến hàng k = 1 (chục), 2 (trăm)… */
  D.lamtron = (id, b, gen, hang) => d(id, b, () => { const k = mot(hang), u = Math.pow(10, k), n = gen(k), c = Math.floor(n / (u / 10)) % 10, r = Math.floor(n / u + 0.5) * u, h = TENH[k]; return Ch("Làm tròn số " + ti(n) + " đến hàng " + h, r, [r + (r > n ? -u : u), Math.floor(n / (u / 10)) * u / 10, r + 10 * u, Math.floor(n / (u * 10) + 0.5) * u * 10, r + u, r - u, r + 2 * u].filter(x => x > 0), "Nhìn chữ số hàng " + TENH[k - 1] + " là " + c + (c < 5 ? " (bé hơn 5) nên giữ nguyên hàng " : " (từ 5 trở lên) nên thêm 1 vào hàng ") + h + ", các hàng sau thay bằng 0: <b>" + ti(r) + "</b>."); });
  D.lien = (id, b, gen) => d(id, b, () => { const n = gen(), s = Math.random() < 0.5; return S("Số liền " + (s ? "sau" : "trước") + " của " + ti(n) + " là số nào?", s ? n + 1 : n - 1, (s ? "Thêm" : "Bớt") + " 1 được <b>" + ti(s ? n + 1 : n - 1) + "</b>."); });
  D.day = (id, b, buoc, a) => d(id, b, () => { const u = mot(buoc), x = a(u), t = [0, 1, 2, 3, 4].map(i => x + i * u), k = ng(2, 4); return S(t.map((y, i) => i === k ? "?" : ti(y)).join("; "), t[k], "Mỗi số hơn số trước " + ti(u) + " đơn vị.", { viec: "Tìm số còn thiếu" }); });
  /* biểu thức hai phép tính, đúng thứ tự: gen() → [a, p, b, q, c, ngoặc trái?, ngoặc phải?] */
  D.hai2 = (id, b, gen, kho) => d(id, b, () => { let a, p, x, q, c, n; for (;;) { [a, p, x, q, c, n] = gen(); const sau = n === 2 || (!n && /[*/]/.test(q) && /[+-]/.test(p)), t = sau ? tinh(x, q, c) : tinh(a, p, x), r = sau ? tinh(a, p, t) : tinh(t, q, c); if (r < 0 || t < 0 || t % 1 || r % 1) continue; const o = (k) => k === "*" ? nhan() : k === "-" ? "−" : k === "/" ? ":" : k, A1 = ti(a) + " " + o(p) + " " + ti(x), B1 = ti(x) + " " + o(q) + " " + ti(c), chu = n === 1 ? "(" + A1 + ") " + o(q) + " " + ti(c) : n === 2 ? ti(a) + " " + o(p) + " (" + B1 + ")" : A1 + " " + o(q) + " " + ti(c); return S(chu + " = ?", r, (n ? "Trong ngoặc tính trước" : sau ? "Nhân, chia trước; cộng, trừ sau" : "Tính từ trái sang phải") + ": " + (sau ? B1 : A1) + " = " + ti(t) + ", rồi " + (sau ? ti(a) + " " + o(p) + " " + ti(t) : ti(t) + " " + o(q) + " " + ti(c)) + " = <b>" + ti(r) + "</b>."); } }, kho);
  /* xem giờ: gen() → [giờ, phút] */
  const gp = D.gp = (h, m) => h + " giờ" + (m ? " " + m + " phút" : "");
  D.xemgio = (id, b, gen) => d(id, b, () => { const [h, m] = gen(), dg = gp(h, m); return Ch("Đồng hồ chỉ mấy giờ?", dg, tron([gp(h % 12 + 1, m), gp((h + 10) % 12 + 1, m), gp(h, (m + 5) % 60), gp(h, (m + 55) % 60)].filter(x => x !== dg)), "Kim ngắn " + (m ? "đã qua số " : "chỉ số ") + h + ", kim dài chỉ " + (m || 60) + " phút" + (m ? "" : " (số 12)") + ": <b>" + dg + "</b>.", { hinh: D.dongHo(h, m) }); });
  /* biểu thức viết sẵn: gen() → [chữ, giá trị, giải] */
  D.bt = (id, b, gen, kho) => d(id, b, () => { const [t, v, g] = gen(); return S(t + " = ?", v, g + "<br>Kết quả <b>" + ti(v) + "</b>."); }, kho);
  /* cặp cho trò chơi từ danh sách [a, phép, b] */
  D.cap = ds => { const r = []; ds.forEach(([a, o, b]) => r.push([ti(tinh(a, o, b)), D.pt(a, o, b), o])); return r; };
  D.capn = (n, gen) => D.cap(Array.from({ length: n }, gen));
  /* cặp khái niệm: "kết quả | đề ngắn", mỗi dòng một cặp */
  D.capchu = (s, loai) => s.trim().split("\n").map(x => x.split("|").map(y => y.trim())).map(x => [x[0], x[1], loai || "k"]);

  D.THU = ["Thỏ", "Sóc", "Gấu", "Khỉ", "Mèo", "Rùa", "Vịt", "Nhím", "Cún", "Voi"]; D.hai = () => tron(D.THU).slice(0, 2);
  D.DO = ["quả táo", "cái kẹo", "viên bi", "bông hoa", "quyển vở", "que tính", "con tem", "quả cam"];

  /* ---- hình ---- */
  const chu = (x, y, t, c, neo) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (neo || "middle") + '"' + (c ? ' class="' + c + '"' : "") + ">" + t + "</text>", net = (p, c) => '<path d="' + p + '" class="' + (c || "net") + '"/>', svg = A.svg; D.chuS = chu; D.net = net;
  D.dem = (n, h, cot) => { cot = cot || 5; const w = 46, r = Math.ceil(n / cot); let t = ""; for (let i = 0; i < n; i++) t += '<image href="../../starters/hinh/' + h + '.svg" x="' + (i % cot) * w + '" y="' + Math.floor(i / cot) * w + '" width="40" height="40"/>'; return svg(cot * w, r * w, t, "Hình để đếm"); };
  D.dongHo = (h, m) => { let t = '<circle cx="80" cy="80" r="75" class="matdh"/>'; for (let i = 1; i <= 60; i++) { const a = i * Math.PI / 30, r = i % 5 ? 71 : 67; t += net("M" + (80 + 74 * Math.sin(a)).toFixed(1) + " " + (80 - 74 * Math.cos(a)).toFixed(1) + "L" + (80 + r * Math.sin(a)).toFixed(1) + " " + (80 - r * Math.cos(a)).toFixed(1)); if (i % 5 === 0) t += chu((80 + 56 * Math.sin(a)).toFixed(1), (85 - 56 * Math.cos(a)).toFixed(1), i / 5); } const kim = (g, l, c) => net("M80 80L" + (80 + l * Math.sin(g)).toFixed(1) + " " + (80 - l * Math.cos(g)).toFixed(1), c); return svg(160, 160, t + kim((h % 12 + m / 60) * Math.PI / 6, 33, "kimgio") + kim(m * Math.PI / 30, 50, "kimphut") + '<circle cx="80" cy="80" r="4" class="dd"/>', "Đồng hồ"); };
  /* hình tổng quát: p = {A: [x, y]}, doan = "AB BC" (dut: nét đứt), o: {ten: chấm và tên đỉnh, vuong: ["ABC"], goc: [["ABC", chữ]], nhan: [[x, y, chữ]], canh: [["AB", chữ]], tron: [[tâm, r]], to: ["ABC"]} */
  D.ve = (w, h, p, doan, o) => {
    o = o || {}; let t = ""; const P = k => p[k], cx = w / 2, cy = h / 2;
    (o.to || []).forEach(s => { t += '<path d="M' + s.split("").map(k => P(k).join(" ")).join("L") + 'Z" class="to"/>'; });
    (o.tron || []).forEach(c => { t += '<circle cx="' + P(c[0])[0] + '" cy="' + P(c[0])[1] + '" r="' + c[1] + '" class="net"/>'; });
    const ve1 = (s, c) => s.split(" ").filter(Boolean).forEach(k => { t += net("M" + P(k[0]).join(" ") + "L" + P(k[1]).join(" "), c); }); ve1(doan || "", "net"); ve1(o.dut || "", "dut");
    const vec = (a, b) => { const x = P(b)[0] - P(a)[0], y = P(b)[1] - P(a)[1], l = Math.hypot(x, y) || 1; return [x / l, y / l]; };
    (o.vuong || []).forEach(s => { const u = vec(s[1], s[0]), v = vec(s[1], s[2]), B = P(s[1]), q = 10; t += net("M" + (B[0] + u[0] * q) + " " + (B[1] + u[1] * q) + "l" + v[0] * q + " " + v[1] * q + "L" + (B[0] + v[0] * q) + " " + (B[1] + v[1] * q), "dogoc"); });
    (o.goc || []).forEach(([s, n]) => { const u = vec(s[1], s[0]), v = vec(s[1], s[2]), B = P(s[1]), q = 18, f = u[0] * v[1] - u[1] * v[0] > 0 ? 1 : 0, m = [u[0] + v[0], u[1] + v[1]], l = Math.hypot(m[0], m[1]) || 1; t += net("M" + (B[0] + u[0] * q) + " " + (B[1] + u[1] * q) + "A" + q + " " + q + " 0 0 " + f + " " + (B[0] + v[0] * q) + " " + (B[1] + v[1] * q), "dogoc"); if (n) t += chu((B[0] + m[0] / l * 36).toFixed(1), (B[1] + m[1] / l * 34 + 5).toFixed(1), n, "do1"); });
    (o.canh || []).forEach(([s, n]) => { const a = P(s[0]), b = P(s[1]), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], v = vec(s[0], s[1]); let nx = -v[1], ny = v[0]; if ((m[0] + nx - cx) * nx + (m[1] + ny - cy) * ny < 0) { nx = -nx; ny = -ny; } t += chu((m[0] + nx * (14 + abs(nx) * String(n).length * 2.6)).toFixed(1), (m[1] + ny * 14 + 5).toFixed(1), n, "nho1"); });
    if (o.ten !== false) for (const k in p) if (/[A-Z]/.test(k)) { const a = P(k), x = a[0] - cx, y = a[1] - cy, l = Math.hypot(x, y) || 1; t += (o.cham ? '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="3" class="dd"/>' : "") + chu((a[0] + x / l * 13).toFixed(1), (a[1] + y / l * 13 + 5).toFixed(1), k, "ten1"); }
    (o.nhan || []).forEach(n => { t += chu(n[0], n[1], n[2], n[3] || "nho1"); }); return svg(w, h, t + (o.them || ""), o.mota || "Hình vẽ");
  };
  /* aπ/b đã rút gọn, kiểu $…$; pic là chữ thường cho trò chơi */
  D.pi = (a, b) => { const g = D.ucln(Math.abs(a), b || 1) || 1; a /= g; b = (b || 1) / g; const t = a === 0 ? "0" : (Math.abs(a) === 1 ? "" : Math.abs(a)) + "π"; return "$" + (a < 0 ? "-" : "") + (b === 1 || !a ? t : "\\f{" + t + "}{" + b + "}") + "$"; };
  D.pic = (a, b) => { const g = D.ucln(Math.abs(a), b || 1) || 1; a /= g; b = (b || 1) / g; return a === 0 ? "0" : (a < 0 ? "−" : "") + (Math.abs(a) === 1 ? "" : Math.abs(a)) + "π" + (b === 1 ? "" : "/" + b); };
  /* hình không gian: chop({cao: "SA" hoặc "SO", doan, …}) đáy ABCD; hopABCD: hình hộp ABCD.A′B′C′D′ (đỉnh trên tên E F G H) */
  D.chop = o => { o = o || {}; const p = { A: [75, 150], B: [40, 205], C: [170, 205], D: [205, 150] }; p.O = [122.5, 177.5]; p.S = o.cao === "SO" ? [122.5, 25] : [75, 25]; const n = [["S", 0, -8], ["A", o.cao === "SO" ? 16 : -12, o.cao === "SO" ? -5 : 0], ["B", -10, 12], ["C", 8, 14], ["D", 12, 5]].concat(o.O || o.cao === "SO" ? [["O", 0, 16]] : []); return D.ve(245, 230, p, "SB SC SD BC CD " + (o.doan || ""), Object.assign({}, o, { ten: false, dut: "SA AB AD " + (o.O || o.cao === "SO" ? "AC BD " : "") + (o.cao === "SO" ? "SO " : "") + (o.dut || ""), nhan: n.map(x => [p[x[0]][0] + x[1], p[x[0]][1] + x[2], x[0], "ten1"]).concat(o.nhan || []) })); };
  D.hopABCD = o => { o = o || {}; const p = { A: [70, 130], B: [25, 190], C: [160, 190], D: [205, 130], E: [70, 35], F: [25, 95], G: [160, 95], H: [205, 35] }, t = { A: /AG/.test(o.dut) ? ["A", -11, 2] : ["A", 12, -4], B: ["B", -10, 12], C: ["C", 8, 14], D: ["D", 12, 5], E: ["A′", -6, -8], F: ["B′", -13, 0], G: ["C′", 12, 12], H: ["D′", 8, -6] }; return D.ve(235, 212, p, "BC CD BF CG DH EF FG GH HE " + (o.doan || ""), Object.assign({}, o, { ten: false, dut: "AB AD AE " + (o.dut || ""), nhan: Object.keys(t).map(k => [p[k][0] + t[k][1], p[k][1] + t[k][2], t[k][0], "ten1"]).concat(o.nhan || []) })); };
  /* đường tròn tâm O với các điểm ở góc cho trước (độ): dtron({A: 90, B: 210}, "OA AB", o); điểm ngoài: [x, y] */
  D.dtron = (g, doan, o) => { const p = { O: [120, 100] }, n = [[120 + (o && o.lechO ? o.lechO[0] : 0), 100 + (o && o.lechO ? o.lechO[1] : 17), "O", "ten1"]]; for (const k in g) { if (Array.isArray(g[k])) { p[k] = g[k]; const dx = g[k][0] - 120, dy = g[k][1] - 100, l = Math.hypot(dx, dy) || 1; n.push([g[k][0] + dx / l * 14, g[k][1] + dy / l * 14 + 5, k, "ten1"]); } else { const a = g[k] * Math.PI / 180; p[k] = [120 + 75 * Math.cos(a), 100 - 75 * Math.sin(a)]; n.push([120 + 89 * Math.cos(a), 105 - 89 * Math.sin(a), k, "ten1"]); } } return D.ve(o && o.rong || 240, 200, p, doan, Object.assign({ tron: [["O", 75]], ten: false }, o, { nhan: n.concat(o && o.nhan || []), them: '<circle cx="120" cy="100" r="3" class="dd"/>' + (o && o.them || "") })); };
  D.cn = (a, b, n1, n2) => { const w = 200, h = Math.max(50, Math.min(150, 200 * b / a)); return D.ve(w + 90, h + 50, { a: [40, 16], b: [40 + w, 16], c: [40 + w, 16 + h], d: [40, 16 + h] }, "ab bc cd da", { ten: false, vuong: ["dab"], nhan: [[40 + w / 2, h + 36, n1]], them: chu(48 + w, 21 + h / 2, n2, "nho1", "start") }); };
  D.vuong = n => D.ve(170, 160, { a: [30, 10], b: [140, 10], c: [140, 120], d: [30, 120] }, "ab bc cd da", { ten: false, vuong: ["dab", "bcd"], nhan: [[85, 140, n]] });
  /* hình khối: lapphuong, hop, tru, cau, non, chop */
  D.khoi = (l, n) => {
    n = n || []; let t = "", w = 180, h = 150;
    if (l === "lapphuong" || l === "hop") { const a = l === "hop" ? 100 : 74, b = l === "hop" ? 58 : 74, k = 30, x = 24, y = 46; t = '<path d="M' + x + " " + y + "h" + a + "v" + b + "h-" + a + "zM" + x + " " + y + "l" + k + "-" + k + "h" + a + "l-" + k + " " + k + "M" + (x + a) + " " + (y + b) + "l" + k + "-" + k + "v-" + b + '" class="net"/>' + net("M" + x + " " + (y + b) + "l" + k + "-" + k + "h" + a + "M" + (x + k) + " " + (y + b - k) + "v-" + b, "khuat"); t += chu(x + a / 2, y + b + 18, n[0] || "", "nho1") + chu(x + a + 20, y + b - 2, n[1] || "", "nho1", "start") + chu(x + a + k + 5, y - k + b / 2 + 5, n[2] || "", "nho1", "start"); w = 210; h = y + b + 26; }
    else if (l === "tru") t = net("M40 30v80a45 14 0 0 0 90 0v-80") + '<ellipse cx="85" cy="30" rx="45" ry="14" class="net"/>' + net("M40 110a45 14 0 0 1 90 0", "khuat") + (n[0] ? net("M85 110h45", "dogoc") + chu(107, 105, n[0], "do1") : "") + chu(136, 75, n[1] || "", "nho1", "start");
    else if (l === "cau") t = '<circle cx="85" cy="70" r="55" class="net"/>' + net("M30 70a55 17 0 0 0 110 0") + net("M30 70a55 17 0 0 1 110 0", "khuat") + (n[0] ? net("M85 70h55", "dogoc") + chu(112, 65, n[0], "do1") : "");
    else if (l === "non") t = net("M40 115L85 15L130 115a45 14 0 0 1-90 0") + net("M40 115a45 14 0 0 1 90 0", "khuat") + (n[0] || n[1] ? net("M85 15v100h45", "dogoc") + chu(107, 111, n[0] || "", "do1") + chu(72, 75, n[1] || "", "do1") : "") + chu(120, 60, n[2] || "", "nho1", "start");
    else t = net("M25 110L80 15L145 110L100 135ZM80 15L100 135") + net("M25 110L70 92L145 110M80 15L70 92", "khuat") + (n[0] ? chu(55, 138, n[0], "nho1") : "") + (n[1] ? net("M80 15L85 112", "dogoc") + chu(n[1].length > 1 ? 124 : 94, n[1].length > 1 ? 52 : 80, n[1], "do1", n[1].length > 1 ? "start" : "middle") : "");
    return svg(w, h, t, "Hình khối");
  };
  /* biểu đồ cột, bảng số liệu, hình quạt tròn, phần tô màu của phân số */
  D.cot = (ds, max, dv) => { const w = 60 + ds.length * 54, H = 130; max = max || Math.max(...ds.map(x => x[1])); let t = net("M44 8V" + (H + 10) + "H" + w); const b = max <= 10 ? (max > 5 ? 2 : 1) : Math.ceil(max / 50) * 10; for (let v = 0; v <= max; v += b) { const y = H + 10 - v / max * H; t += net("M44 " + y + "H" + w, "luoi") + chu(39, y + 4, ti(v), "so1", "end"); } ds.forEach((x, i) => { const h = x[1] / max * H; t += '<rect x="' + (58 + i * 54) + '" y="' + (H + 10 - h) + '" width="32" height="' + h + '" class="cotb"/>' + chu(74 + i * 54, H + 5 - h, ti(x[1]), "nho1") + chu(74 + i * 54, H + 26, x[0], "nho1"); }); return svg(w + 4, H + 46, '<g transform="translate(0 12)">' + t + (dv ? chu(48, 18, dv, "so1", "start") : "") + "</g>", "Biểu đồ cột"); };
  D.bangSo = hang => { if (hang.length === 2 && hang[0].length > 4 && hang[0].some(x => String(x).length > 3)) hang = hang[0].map((_, i) => hang.map(h => h[i])); return '<table class="bs">' + hang.map(h => "<tr>" + h.map((x, i) => (i ? "<td>" : "<th>") + (typeof x === "number" ? ti(x) : x) + (i ? "</td>" : "</th>")).join("") + "</tr>").join("") + "</table>"; };
  D.quat = ds => { let a = 0, t = ""; ds.forEach((x, i) => { const g = x[1] / 100 * 2 * Math.PI, P = z => (90 + 80 * Math.sin(z)).toFixed(1) + " " + (90 - 80 * Math.cos(z)).toFixed(1), m = a + g / 2; t += '<path d="M90 90L' + P(a) + "A80 80 0 " + (g > Math.PI ? 1 : 0) + " 1 " + P(a + g) + 'Z" class="q' + i + '"/>' + chu((90 + 50 * Math.sin(m)).toFixed(1), (94 - 50 * Math.cos(m)).toFixed(1), x[2] || x[1] + "%", "qc") + '<rect x="185" y="' + (22 + i * 26) + '" width="16" height="16" class="q' + i + '"/>' + chu(207, 35 + i * 26, x[0], "nho1", "start"); a += g; }); return svg(300, 180, t, "Biểu đồ hình quạt tròn"); };
  D.phan = (n, k) => { const c = n <= 6 ? n : n % 2 ? n : n / 2, r = Math.ceil(n / c), u = Math.min(44, 260 / c); let t = ""; for (let i = 0; i < n; i++) t += '<rect x="' + (2 + (i % c) * u) + '" y="' + (2 + Math.floor(i / c) * u) + '" width="' + u + '" height="' + u + '" class="' + (i < k ? "c1" : "o1") + '"/>'; return svg(c * u + 4, r * u + 4, t, "Hình chia " + n + " phần, tô màu " + k + " phần"); };
  D.thuoc = (n, a, b, h) => { const u = 300 / n, X0 = i => 14 + i * u; let t = '<rect x="4" y="42" width="320" height="40" class="thuoc"/>'; for (let i = 0; i <= n; i++) t += net("M" + X0(i) + " 42v12") + chu(X0(i), 72, i, "nho1"); return svg(328, 86, t + '<rect x="' + X0(a) + '" y="22" width="' + (b - a) * u + '" height="13" rx="5" class="c1"/>' + net("M" + X0(a) + " 22V42M" + X0(b) + " 22V42", "dut"), "Thước đo từ vạch " + a + " đến vạch " + b); };
  return D;
})(window.TOAN);
