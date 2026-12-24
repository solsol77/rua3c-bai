/* Đóng vai – phần thu giọng. Bản thu là Blob nằm trong bộ nhớ của trang đang mở: không lưu vào máy, không gửi đi đâu, rời đoạn hoặc đóng trang là mất.
   KHÔNG dùng nhận dạng giọng nói của trình duyệt (SpeechRecognition), vì nó có thể gửi tiếng của bé lên máy chủ của hãng.
   Micro chỉ mở trong lúc thu; thu xong là tắt (đèn micro tắt theo, loa iPhone trở lại to bình thường).
   GHI.bat({toiDa: giây, sanSang(), muc(độ to 0–1), xong({url, muc: [độ to mỗi 50 ms], phan: nhận xét}), loi(mã)}); GHI.dung(); GHI.huy()
   Mã lỗi: "khong" máy hoặc app không cho thu, "chan" chưa cho phép micro, "thieu" không thấy micro, "ban" lỗi khác. */
window.GHI = (function () {
  var G = {}, NHIP = 50, luot = 0, dang = null, ctx;
  G.co = function () { return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder && (window.AudioContext || window.webkitAudioContext)); };
  var kieu = function () { return ["audio/webm;codecs=opus", "audio/mp4", "audio/webm", "audio/ogg"].filter(function (k) { return MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(k); })[0]; };
  var phien = function (k) { try { if (navigator.audioSession) navigator.audioSession.type = k; } catch (e) {} };   /* chỉ Safari mới có */

  /* chỉ đo độ to, độ dài, chỗ ngừng; không biết bé phát âm đúng hay sai */
  G.phanTich = function (m) {
    var nen = m.slice().sort(function (a, b) { return a - b; })[Math.floor(m.length * 0.1)] || 0, ng = Math.max(0.012, Math.min(nen * 3, 0.05)), dau = -1, cuoi = -1, co = 0, dinh = 0, ngung = 0, im = 0;
    m.forEach(function (x, i) { if (x > dinh) dinh = x; if (x > ng) { co++; if (dau < 0) dau = i; else if (im * NHIP >= 700) ngung++; cuoi = i; im = 0; } else im++; });
    return { nghe: co * NHIP >= 250, nho: dinh < 0.05, ngung: ngung, tu: dau, den: cuoi, dai: dau < 0 ? 0 : (cuoi - dau + 1) * NHIP };
  };

  G.huy = function () { luot++; if (dang) { dang.bo = true; dang.tat(); } };
  G.dung = function () { if (dang) dang.tat(); };
  G.bat = function (o) {
    if (!G.co()) return o.loi("khong");
    G.huy(); var so = luot;
    /* mở bộ đo ngay trong cú chạm, Safari mới cho chạy */
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state !== "running") ctx.resume();
    phien("play-and-record");
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }).then(function (luong) {
      var dong = function () { luong.getTracks().forEach(function (t) { t.stop(); }); phien("auto"); };
      if (so !== luot) return dong();
      var may, manh = [], muc = [], nguon, do_, dem, het, kt = kieu();
      try {
        may = new MediaRecorder(luong, kt ? { mimeType: kt } : undefined);
        nguon = ctx.createMediaStreamSource(luong); do_ = ctx.createAnalyser(); do_.fftSize = 2048; nguon.connect(do_);
      } catch (e) { dong(); return o.loi("ban"); }
      var tui = new Float32Array(do_.fftSize), im = 0, daNoi = 0, san = 1, toi = {
        tat: function () { if (dang !== toi) return; dang = null; clearInterval(dem); clearTimeout(het); nguon.disconnect(); if (may.state !== "inactive") may.stop(); else dong(); }
      };
      may.ondataavailable = function (e) { if (e.data && e.data.size) manh.push(e.data); };
      may.onstop = function () {
        toi.tat(); dong(); if (toi.bo) return;
        if (!manh.length) return o.loi("ban");
        o.xong({ url: URL.createObjectURL(new Blob(manh, { type: may.mimeType || kt || "audio/mp4" })), muc: muc, phan: G.phanTich(muc) });
      };
      dang = toi; may.start();
      dem = setInterval(function () {
        do_.getFloatTimeDomainData(tui); var t = 0, i, v; for (i = 0; i < tui.length; i++) t += tui[i] * tui[i]; v = Math.sqrt(t / tui.length);
        muc.push(v); o.muc(v); san = Math.min(san, v);
        /* nói xong mà im 2 giây thì tự dừng */
        if (v > Math.max(0.012, Math.min(san * 3, 0.05))) { daNoi++; im = 0; } else im++;
        if (daNoi * NHIP >= 400 && im * NHIP >= 2000) toi.tat();
      }, NHIP);
      het = setTimeout(toi.tat, o.toiDa * 1000);
      o.sanSang();
    }).catch(function (e) {
      phien("auto"); if (so !== luot) return;
      var n = e && e.name; o.loi(n === "NotAllowedError" || n === "SecurityError" ? "chan" : n === "NotFoundError" ? "thieu" : "ban");
    });
  };
  return G;
})();
