/* Tạo app/goi.js và app/ds-tep.json: mỗi lớp cần tải những tệp nào để học khi mất mạng.
   Chạy lại sau mỗi lần thêm, sửa hoặc xóa bài:   node app/tao-ds.js        (chỉ kiểm danh sách còn mới không: thêm --kiem)
   Bài của từng lớp lấy từ luyen/the.js nên thẻ mới tự vào danh sách. */
const fs = require("fs"), path = require("path"), zlib = require("zlib"), crypto = require("crypto"), { execSync } = require("child_process");
const GOC = path.join(__dirname, "..");
process.chdir(GOC);
const co = execSync("git -c core.quotepath=off ls-files -co --exclude-standard", { encoding: "utf8", maxBuffer: 1e8 }).split("\n")
  .filter(f => /\.(html|js|css|svg|mp3|png|jpg|woff2|webmanifest)$/.test(f) && f.includes("/") && fs.existsSync(f)).concat("dem.js", "logo.jpg", "manifest.webmanifest");
const bo = new Set(["app/goi.js", "app/ds-tep.json", "app/tao-ds.js", "app/bieu-tuong-512.png", "app/bieu-tuong-vien-512.png"]), tep = new Set(co);
const window = {}; eval(fs.readFileSync("luyen/the.js", "utf8"));
const CHUNG = ["luyen/", "nuoi-thu/", "on-hom-nay/", "tro-choi/choi.", "tro-choi/bang.js", "tro-choi/noi-cap.js", "tro-choi/co-dien.js", "tro-choi/cap-tu.js", "tro-choi/bo.js", "starters/app.", "starters/bai.js", "starters/hinh/", "app/"], TRUYEN = /^truyen\/lop-\d+\/truyen-\d+\.js$/;   /* trang chọn truyện nạp truyện của mọi lớp */

/* tệp của một thư mục bài; thư mục chia theo lớp (lop-2/, lop-2.html, lop-2-cap-xa.html) thì chỉ lấy lớp này và phần dùng chung */
const thuoc = (dau, lop) => co.filter(f => { if (!f.startsWith(dau + "/")) return false; const m = /\/lop-(\d+)(?=[-\/.])/.exec(f); return !m || +m[1] === lop; });
const noi = {}, mau = /(?:\.\.\/)+([\w-]+(?:\/[\w.-]+)*\.(?:svg|js|css|mp3|png|jpg|woff2))/g;
const nhacToi = f => noi[f] || (noi[f] = /\.(html|js|css)$/.test(f) ? [...fs.readFileSync(f, "utf8").matchAll(mau)].map(m => m[1]) : []);

const goi = {}, ds = { tep: [], dau: [], lop: {}, ban: {} }, so = {}, nang = {}, bam = {};
const nen = f => nang[f] || (nang[f] = /\.(mp3|jpg|png|woff2)$/.test(f) ? fs.statSync(f).size : zlib.gzipSync(fs.readFileSync(f)).length);
const dau = f => bam[f] || (bam[f] = crypto.createHash("md5").update(fs.readFileSync(f)).digest("hex"));
for (let lop = 1; lop <= 12; lop++) {
  const lay = new Set(co.filter(f => !f.includes("/") || CHUNG.some(c => f.startsWith(c)) || TRUYEN.test(f)));
  thuoc("toan", lop).forEach(f => lay.add(f)); thuoc("tieng-anh-" + lop, lop).forEach(f => lay.add(f));
  window.THE.filter(t => t.status === "active" && t.grades.includes(lop)).forEach(t => thuoc(t.url.replace("{lop}", lop).split("/")[0], lop).forEach(f => lay.add(f)));
  for (let hang = [...lay]; hang.length;) nhacToi(hang.pop()).forEach(f => { if (tep.has(f) && !lay.has(f)) { lay.add(f); hang.push(f); } });
  const xep = [...lay].filter(f => !bo.has(f)).sort();
  ds.lop[lop] = xep.map(f => so[f] ?? (ds.dau.push(dau(f).slice(0, 6)), so[f] = ds.tep.push(f) - 1));
  goi[lop] = [Math.max(1, Math.round(xep.reduce((a, f) => a + nen(f), 0) / 1e6)), crypto.createHash("md5").update(xep.map(f => f + dau(f)).join()).digest("hex").slice(0, 8)]; ds.ban[lop] = goi[lop][1];
}
const ra = { "app/goi.js": "/* Do app/tao-ds.js tạo, đừng sửa tay. lớp: [số MB phải tải, dấu của bản này] */\nwindow.GOI = " + JSON.stringify(goi) + ";\n", "app/ds-tep.json": JSON.stringify(ds) + "\n" };
if (process.argv.includes("--kiem")) {
  const cu = Object.keys(ra).filter(f => !fs.existsSync(f) || fs.readFileSync(f, "utf8") !== ra[f]);
  console.log(cu.length ? "CŨ RỒI, chạy lại: node app/tao-ds.js" : "Danh sách còn đúng"); process.exit(cu.length ? 1 : 0);
}
Object.keys(ra).forEach(f => fs.writeFileSync(f, ra[f]));
Object.keys(goi).forEach(l => console.log("lớp " + l + ": " + ds.lop[l].length + " tệp, khoảng " + goi[l][0] + " MB"));
