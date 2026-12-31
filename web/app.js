/* ===== กลุ่มบริหารวิชาการ โรงเรียนดอกคำใต้วิทยาคม : app ===== */
(function () {
  "use strict";
  const CFG = window.SITE_CONFIG;
  const WORKS = CFG.WORKS;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- Icons ---------- */
  const P = {
    book: '<path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6.5A2.5 2.5 0 0 0 4 21.5v-2Z"/><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H19"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 16v-4M12 16V8M17 16v-7"/>',
    id: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="11" r="2.5"/><path d="M5.5 17c.8-1.7 2-2.5 3.5-2.5s2.7.8 3.5 2.5M15 9h3M15 13h3"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    "user-plus": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    clipboard: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5M12 3v12"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z"/>',
    arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    "arrow-up-right": '<path d="M7 17 17 7M7 7h10v10"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    megaphone: '<path d="m3 11 18-5v12L3 14v-3Z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
    student: '<path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    teacher: '<rect x="3" y="3" width="18" height="12" rx="2"/><path d="M7 21l3-6M17 21l-3-6M8 8h8M8 11h5"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>'
  };
  const ic = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true">${P[n] || P.link}</svg>`;

  /* ---------- Helpers ---------- */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const safeUrl = (u) => {
    u = String(u || "").trim();
    if (!u) return "";
    if (/^(https?:|mailto:|tel:|#|assets\/)/i.test(u)) return u;
    return "";
  };
  const driveId = (u) => (String(u).match(/\/d\/([\w-]{20,})/) || String(u).match(/[?&]id=([\w-]{20,})/) || [])[1];
  const imgUrl = (u) => {
    u = String(u || "").trim();
    if (!u) return "";
    if (CFG.PHOTO_MAP && CFG.PHOTO_MAP[u]) return CFG.PHOTO_MAP[u];
    const id = /drive\.google\.com/.test(u) && driveId(u);
    if (id) return `https://drive.google.com/thumbnail?id=${id}&sz=w1600`;
    if (/photos\.app\.goo\.gl/i.test(u)) return "";
    return safeUrl(u);
  };
  const isExternal = (u) => /^https?:/i.test(u);
  const isSoon = (u) => !u || u === "#";
  const linkAttrs = (u) => (isExternal(u) ? ' target="_blank" rel="noopener"' : "");

  function formatPhone(raw) {
    let s = String(raw || "").trim();
    if (!s) return { display: "", tel: "" };
    const digits = s.replace(/\D/g, "");
    if (/^\d{8}$/.test(digits)) {
      const full = "0" + digits;
      return { display: `${full.slice(0, 3)}-${full.slice(3, 6)}-${full.slice(6)}`, tel: full };
    }
    if (/^0\d{8}$/.test(digits)) {
      return { display: `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`, tel: digits };
    }
    if (/^\d{9}$/.test(digits) && !digits.startsWith("0")) {
      const full = "0" + digits;
      return { display: `${full.slice(0, 3)}-${full.slice(3, 6)}-${full.slice(6)}`, tel: full };
    }
    return { display: s, tel: digits || s };
  }

  function parseDate(v) {
    if (!v) return null;
    v = String(v).trim();
    let m = v.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
    let y, mo, d;
    if (m) { y = +m[1]; mo = +m[2]; d = +m[3]; }
    else if ((m = v.match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{4})/))) { d = +m[1]; mo = +m[2]; y = +m[3]; }
    else if ((m = v.match(/^Date\((\d+),(\d+),(\d+)/))) { y = +m[1]; mo = +m[2] + 1; d = +m[3]; }
    else return null;
    if (y > 2400) y -= 543;
    const dt = new Date(y, mo - 1, d);
    return isNaN(dt) ? null : dt;
  }
  const fmt = (o) => new Intl.DateTimeFormat("th-TH-u-nu-latn", o);
  const fDate = (d) => (d ? fmt({ day: "numeric", month: "long", year: "numeric" }).format(d) : "");
  const fShort = (d) => (d ? fmt({ day: "numeric", month: "short", year: "2-digit" }).format(d) : "");
  const fDay = (d) => (d ? d.getDate() : "");
  const fMon = (d) => (d ? fmt({ month: "short" }).format(d) : "");
  const fMonY = (d) => fmt({ month: "long", year: "numeric" }).format(d);

  function parseCSV(text) {
    const rows = []; let row = []; let f = ""; let q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) {
        if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; }
        else f += c;
      } else if (c === '"') q = true;
      else if (c === ",") { row.push(f); f = ""; }
      else if (c === "\n") { row.push(f); rows.push(row); row = []; f = ""; }
      else if (c !== "\r") f += c;
    }
    if (f !== "" || row.length) { row.push(f); rows.push(row); }
    const head = (rows.shift() || []).map((h) => h.trim());
    return rows
      .filter((r) => r.some((x) => x.trim() !== ""))
      .map((r) => Object.fromEntries(head.map((h, i) => [h, (r[i] || "").trim()])));
  }

  /* ---------- Toast ---------- */
  let toastEl, toastTimer;
  function showToast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3200);
  }

  /* ---------- Data ---------- */
  const DB = { news: [], documents: [], staff: [], calendar: [], links: [], settings: {} };
  let demo = false;

  async function fetchSheet(name) {
    const url = `https://docs.google.com/spreadsheets/d/${CFG.SHEET_ID}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(name)}&_=${Date.now()}`;
    const r = await fetch(url);
    if (!r.ok) throw new Error(name + " " + r.status);
    return parseCSV(await r.text());
  }

  async function loadData() {
    const S = CFG.SHEETS;
    const keys = Object.keys(S);
    let raw = {};
    if (CFG.SHEET_ID) {
      const res = await Promise.allSettled(keys.map((k) => fetchSheet(S[k])));
      res.forEach((r, i) => {
        raw[keys[i]] = r.status === "fulfilled" && r.value.length ? r.value : (window.SAMPLE_DATA[S[keys[i]]] || []);
        if (r.status === "rejected") console.warn("โหลดแผ่นงานไม่สำเร็จ:", S[keys[i]], r.reason);
      });
    } else {
      demo = Boolean(CFG.SHOW_DEMO_BANNER);
      keys.forEach((k) => (raw[k] = window.SAMPLE_DATA[S[k]] || []));
    }

    raw.settings.forEach((r) => { if (r["รายการ"]) DB.settings[r["รายการ"]] = r["ค่า"] || ""; });

    DB.news = raw.news
      .filter((r) => r["หัวข้อ"])
      .map((r) => ({
        date: parseDate(r["วันที่"]), title: r["หัวข้อ"], cat: r["หมวด"] || "ทั่วไป", work: r["งาน"] || "",
        body: r["รายละเอียด"] || "", img: imgUrl(r["รูปภาพ"]), link: safeUrl(r["ลิงก์"]),
        pin: /^(ใช่|y|yes|true|1|✓)$/i.test(r["ปักหมุด"] || "")
      }))
      .sort((a, b) => (b.date || 0) - (a.date || 0))
      .map((n, i) => ({ ...n, id: i + 1 }));

    DB.documents = raw.documents
      .filter((r) => r["ชื่อเอกสาร"])
      .map((r) => ({ name: r["ชื่อเอกสาร"], cat: r["หมวด"] || "อื่น ๆ", work: r["งาน"] || "", link: safeUrl(r["ลิงก์"]) || "#", date: parseDate(r["วันที่"]) }))
      .sort((a, b) => (b.date || 0) - (a.date || 0));

    DB.staff = raw.staff
      .filter((r) => r["ชื่อ-สกุล"])
      .map((r) => ({ name: r["ชื่อ-สกุล"].replace(/\s+/g, " "), pos: r["ตำแหน่ง"] || "", role: r["หน้าที่"] || "", work: r["งาน"] || "", img: imgUrl(r["รูปภาพ"]), order: +r["ลำดับ"] || 999 }))
      .sort((a, b) => a.order - b.order);

    DB.calendar = raw.calendar
      .map((r) => ({ start: parseDate(r["วันที่เริ่ม"]), end: parseDate(r["วันที่สิ้นสุด"]), title: r["กิจกรรม"], type: r["ประเภท"] || "ทั่วไป" }))
      .filter((e) => e.start && e.title)
      .sort((a, b) => a.start - b.start);

    DB.links = raw.links
      .filter((r) => r["ชื่อ"])
      .map((r) => ({ name: r["ชื่อ"], desc: r["คำอธิบาย"], link: safeUrl(r["ลิงก์"]) || "#", group: r["กลุ่ม"], icon: r["ไอคอน"] || "link" }));
  }

  /* ---------- Shared fragments ---------- */
  const COLORS = ["c-purple", "c-yellow", "c-teal", "c-rose", "c-blue", "c-orange", "c-green", "c-indigo"];

  const pageHero = (title, desc, crumbs = []) => `
    <section class="page-hero"><div class="container">
      <nav class="crumbs" aria-label="breadcrumb"><a href="#/">หน้าแรก</a>${crumbs.map((c) => `<span>/</span>${c[1] ? `<a href="${c[1]}">${esc(c[0])}</a>` : `<span>${esc(c[0])}</span>`}`).join("")}<span>/</span><span>${esc(title)}</span></nav>
      <h1>${esc(title)}</h1>${desc ? `<p>${esc(desc)}</p>` : ""}
    </div></section>`;

  const sectionHead = (kicker, title, more) => `
    <div class="section-head"><div><span class="kicker">${esc(kicker)}</span><h2>${esc(title)}</h2></div>
    ${more ? `<a class="link-more" href="${more[1]}">${esc(more[0])} ${ic("arrow")}</a>` : ""}</div>`;

  const quickCard = (l, i) => {
    const soon = isSoon(l.link);
    const iconHtml = l.img
      ? `<span class="ic ic-3d"><img src="${esc(l.img)}" alt="" width="64" height="64"></span>`
      : `<span class="ic">${ic(l.icon)}</span>`;
    return `
    <a class="quick-card ${COLORS[i % COLORS.length]} ${soon ? "is-soon" : ""} reveal" href="${soon ? "javascript:void(0)" : esc(l.link)}"${soon ? ' data-soon="1"' : linkAttrs(l.link)}>
      ${iconHtml}<strong>${esc(l.name)}</strong>${l.desc ? `<small>${esc(l.desc)}</small>` : ""}
      ${soon ? `<span class="soon-pill">เร็ว ๆ นี้</span>` : `<span class="arrow">${ic("arrow-up-right")}</span>`}
    </a>`;
  };

  const newsItem = (n) => `
    <a class="news-item reveal" href="#/news/${n.id}">
      <div class="date-box"><b>${fDay(n.date)}</b><small>${fMon(n.date)}</small></div>
      <div><div class="meta"><span class="tag">${esc(n.cat)}</span>${n.work ? `<span>${esc(n.work)}</span>` : ""}</div><h4>${esc(n.title)}</h4></div>
    </a>`;

  const newsCard = (n) => `
    <a class="news-card reveal" href="#/news/${n.id}">
      <div class="thumb">${n.img ? `<img src="${esc(n.img)}" alt="" loading="lazy" onerror="this.src='assets/logo-256.png';this.className='ph'">` : `<img class="ph" src="assets/logo-256.png" alt="">`}</div>
      <div class="body">
        <div class="meta"><span class="tag">${esc(n.cat)}</span>${n.pin ? `<span class="tag tag-pin">ปักหมุด</span>` : ""}<span>${fShort(n.date)}</span></div>
        <h3>${esc(n.title)}</h3><p>${esc(n.body)}</p>
      </div>
    </a>`;

  const calItem = (e) => `
    <div class="cal-item type-${esc(e.type)} reveal">
      <div class="cal-date"><div class="m">${fMon(e.start)}</div><div class="d">${fDay(e.start)}</div></div>
      <div><h4>${esc(e.title)}</h4><div class="meta"><span class="tag">${esc(e.type)}</span><span>${fShort(e.start)}${e.end ? " - " + fShort(e.end) : ""}</span></div></div>
    </div>`;

  const calListHtml = (items) => {
    const cls = items.length === 2 || items.length === 4 ? "cal-list cols-2" : "cal-list";
    return `<div class="${cls}">${items.map(calItem).join("")}</div>`;
  };

  const docItem = (d) => {
    const soon = isSoon(d.link);
    return `
    <a class="doc-item ${soon ? "is-soon" : ""} reveal" href="${soon ? "javascript:void(0)" : esc(d.link)}"${soon ? ' data-soon="1"' : linkAttrs(d.link)}>
      <span class="doc-ic">${ic("file")}</span>
      <span class="info"><h4>${esc(d.name)}</h4><span class="meta"><span class="tag">${esc(d.cat)}</span>${d.work ? `<span>${esc(d.work)}</span>` : ""}${d.date ? `<span>${fShort(d.date)}</span>` : ""}</span></span>
      <span class="dl">${soon ? "เร็ว ๆ นี้" : ic("download")}</span>
    </a>`;
  };

  const staffCard = (s) => {
    const mainTitle = s.role || s.pos;
    const subTitle = s.role && s.pos ? s.pos : "";
    return `
    <div class="staff-card reveal">
      <div class="photo">${s.img ? `<img src="${esc(s.img)}" alt="${esc(s.name)}" loading="lazy" onerror="this.parentElement.innerHTML='${ic("user").replace(/'/g, "&#39;")}'">` : ic("user")}</div>
      <div class="body"><h3>${esc(s.name)}</h3>${mainTitle ? `<div class="role">${esc(mainTitle)}</div>` : ""}${subTitle ? `<div class="pos">${esc(subTitle)}</div>` : ""}</div>
    </div>`;
  };

  const empty = (t) => `<div class="empty">${esc(t)}</div>`;

  function upcoming(n) {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const up = DB.calendar.filter((e) => (e.end || e.start) >= today);
    return (up.length ? up : DB.calendar.slice(-n)).slice(0, n);
  }

  /* ---------- Pages ---------- */
  const pages = {};

  pages.home = () => {
    const st = DB.settings;
    const feature = DB.news.find((n) => n.pin) || DB.news[0];
    const rest = DB.news.filter((n) => n !== feature).slice(0, 4);
    const quick = [
      { name: "สำหรับนักเรียน", desc: "ตารางเรียน ผลการเรียน คำร้อง", link: "#/students", icon: "student", img: "assets/icons/student.png" },
      { name: "สำหรับครู", desc: "ตารางสอน แบบฟอร์ม คู่มือ", link: "#/teachers", icon: "teacher", img: "assets/icons/teacher.png" },
      { name: "ปฏิทินวิชาการ", desc: "กำหนดการสำคัญตลอดภาคเรียน", link: "#/calendar", icon: "calendar", img: "assets/icons/calendar.png" },
      { name: "ดาวน์โหลดเอกสาร", desc: "แบบฟอร์มและระเบียบต่าง ๆ", link: "#/downloads", icon: "download", img: "assets/icons/download.png" }
    ];
    return `
    <section class="hero">
      <div class="hero-bg" style="background-image:url('${esc(imgUrl(st["รูปปก"]) || "assets/hero.jpg")}')"></div>
      <div class="container"><div class="hero-inner">
        <span class="hero-eyebrow">ยินดีต้อนรับสู่</span>
        <h1>กลุ่มบริหารวิชาการ<span>โรงเรียนดอกคำใต้วิทยาคม</span></h1>
        <p>${esc(st["ข้อความต้อนรับ"] || "")}</p>
        <div class="hero-actions">
          <a class="btn btn-yellow" href="#/news" id="hero-news">${ic("megaphone")} ข่าวประกาศล่าสุด</a>
          <a class="btn btn-ghost" href="#/about" id="hero-about">รู้จักกลุ่มวิชาการ</a>
        </div>
      </div></div>
      <div class="hero-accent"></div>
    </section>

    <div class="quick-wrap"><div class="container"><div class="quick-grid">${quick.map(quickCard).join("")}</div></div></div>

    <section class="section"><div class="container">
      ${sectionHead("ข่าวประชาสัมพันธ์", "ข่าวและประกาศล่าสุด", ["ดูข่าวทั้งหมด", "#/news"])}
      ${feature ? `<div class="news-layout">
        <a class="news-feature reveal" href="#/news/${feature.id}">
          <img src="${esc(feature.img || "assets/school-campus.jpg")}" alt="">
          <div class="body"><div class="meta"><span class="tag tag-yellow">${esc(feature.cat)}</span><span style="color:#e4d8f3">${fDate(feature.date)}</span></div>
          <h3>${esc(feature.title)}</h3><p>${esc(feature.body)}</p></div>
        </a>
        <div class="news-list">${rest.map(newsItem).join("")}</div>
      </div>` : empty("ยังไม่มีข่าว")}
    </div></section>

    <section class="section section-alt"><div class="container">
      ${sectionHead("โครงสร้างงาน", "งานในกลุ่มบริหารวิชาการ", ["ดูโครงสร้าง", "#/about#structure"])}
      <div class="works-grid">${WORKS.map((w) => `
        <a class="work-card reveal" href="#/work/${w.slug}">
          <span class="ic ic-3d-work" style="--wc:${w.color}"><img src="assets/icons/${w.slug}.png" alt="" width="68" height="68" loading="lazy"></span>
          <h3>${esc(w.name)}</h3><p>${esc(w.summary)}</p>
          <span class="link-more">รายละเอียด ${ic("arrow")}</span>
        </a>`).join("")}</div>
    </div></section>

    <section class="section"><div class="container">
      ${sectionHead("ปฏิทินวิชาการ", "กำหนดการที่กำลังจะมาถึง", ["ดูปฏิทินทั้งหมด", "#/calendar"])}
      ${DB.calendar.length ? calListHtml(upcoming(6)) : empty("ยังไม่มีกำหนดการ")}
    </div></section>`;
  };

  pages.about = () => {
    const st = DB.settings;
    const missions = (st["พันธกิจ"] || "").split(/\||\n/).map((s) => s.trim()).filter(Boolean);
    const leaders = DB.staff.filter((s) => !s.work);
    const tierCls = ["top", "mid", "sub"];
    const orgLeadersHtml = leaders.length
      ? leaders.map((l, idx) => `
          ${idx > 0 ? '<div class="org-line"></div>' : ""}
          <div class="org-node ${tierCls[Math.min(idx, 2)]}">
            ${l.img ? `<img class="org-av" src="${esc(l.img)}" alt="${esc(l.name)}">` : ""}
            <div><strong>${esc(l.name)}</strong><small>${esc(l.role || l.pos)}</small></div>
          </div>`).join("")
      : `<div class="org-node top"><div><strong>หัวหน้ากลุ่มบริหารวิชาการ</strong></div></div>`;

    return `${pageHero("เกี่ยวกับเรา", "วิสัยทัศน์ พันธกิจ และโครงสร้างกลุ่มบริหารวิชาการ")}
    <section class="section"><div class="container">
      <div class="grid-2">
        <div class="card vision reveal"><span class="kicker" style="color:#e9dcf8">Vision</span><h2>วิสัยทัศน์</h2><p>${esc(st["วิสัยทัศน์"] || "-")}</p></div>
        <div class="card reveal"><span class="kicker">Mission</span><h2 style="color:var(--purple-900)">พันธกิจ</h2>
          <ol class="mission-list">${missions.map((m) => `<li>${esc(m)}</li>`).join("") || "<li>-</li>"}</ol></div>
      </div>
    </div></section>

    <section class="section section-alt" id="structure"><div class="container">
      ${sectionHead("Organization", "โครงสร้างกลุ่มบริหารวิชาการ", ["ทำเนียบบุคลากร", "#/staff"])}
      <div class="org reveal">
        ${orgLeadersHtml}
        <div class="org-line"></div>
        <div class="org-row">${WORKS.map((w) => {
          const h = DB.staff.find((s) => s.work === w.name);
          return `<a class="org-node" style="background:${w.color}" href="#/work/${w.slug}">
            ${h && h.img ? `<img class="org-av" src="${esc(h.img)}" alt="${esc(h.name)}">` : ""}
            <div><strong>${esc(w.name)}</strong>${h ? `<small>${esc(h.name)}</small>` : ""}</div>
          </a>`;
        }).join("")}</div>
      </div>
    </div></section>

    <section class="section"><div class="container">
      ${sectionHead("บรรยากาศสถานศึกษา", "โรงเรียนดอกคำใต้วิทยาคม")}
      <div class="grid-3">
        <figure class="campus-card reveal" style="margin:0"><img src="assets/hero.jpg" alt="อาคารเรียนและอาคารพระราชมงคลวิสุทธิ์" loading="lazy"><figcaption>อาคารเรียนและอาคารพระราชมงคลวิสุทธิ์</figcaption></figure>
        <figure class="campus-card reveal" style="margin:0"><img src="assets/school-campus.jpg" alt="อาคาร 100 ปี พระราชมงคลวิสุทธิ์" loading="lazy"><figcaption>อาคาร 100 ปี พระราชมงคลวิสุทธิ์</figcaption></figure>
        <figure class="campus-card reveal" style="margin:0"><img src="assets/school-park.jpg" alt="อุทยานการเรียนรู้ โรงเรียนดอกคำใต้วิทยาคม" loading="lazy"><figcaption>อุทยานการเรียนรู้ โรงเรียนดอกคำใต้วิทยาคม</figcaption></figure>
      </div>
    </div></section>`;
  };

  pages.staff = () => {
    const lead = DB.staff.filter((s) => !s.work);
    const others = DB.staff.filter((s) => s.work);
    let leadHtml = "";
    if (lead.length >= 3) {
      leadHtml = `
        <div class="staff-tier">${staffCard(lead[0])}</div>
        <div class="staff-tier">${lead.slice(1).map(staffCard).join("")}</div>`;
    } else if (lead.length > 0) {
      leadHtml = `<div class="staff-tier">${lead.map(staffCard).join("")}</div>`;
    }
    return `${pageHero("ทำเนียบบุคลากร", "ผู้บริหารและคณะครูกลุ่มบริหารวิชาการ โรงเรียนดอกคำใต้วิทยาคม", [["เกี่ยวกับเรา", "#/about"]])}
    <section class="section"><div class="container">
      ${DB.staff.length ? `
        ${leadHtml}
        ${others.length ? `<div class="staff-divider"><span>หัวหน้างานในกลุ่มบริหารวิชาการ</span></div><div class="staff-grid">${others.map(staffCard).join("")}</div>` : ""}
      ` : empty("ยังไม่มีข้อมูลบุคลากร")}
    </div></section>`;
  };

  pages.work = (slug) => {
    const w = WORKS.find((x) => x.slug === slug);
    if (!w) return pages.notfound();
    const staff = DB.staff.filter((s) => s.work === w.name);
    const news = DB.news.filter((n) => n.work === w.name).slice(0, 5);
    const docs = DB.documents.filter((d) => d.work === w.name);
    return `${pageHero(w.name, w.summary, [["งานในกลุ่ม", ""]])}
    <section class="section"><div class="container grid-side">
      <div style="display:flex;flex-direction:column;gap:28px">
        <div class="card reveal"><h2 style="color:var(--purple-900);font-size:24px">ภารกิจหลัก</h2>
          <ul class="duty-list">${w.duties.map((d) => `<li>${ic("check")}<span>${esc(d)}</span></li>`).join("")}</ul></div>
        <div><h2 style="color:var(--purple-900);font-size:24px">เอกสารที่เกี่ยวข้อง</h2>
          ${docs.length ? `<div class="doc-list">${docs.map(docItem).join("")}</div>` : empty("ยังไม่มีเอกสาร")}</div>
        <div><h2 style="color:var(--purple-900);font-size:24px">ข่าวจาก${esc(w.name)}</h2>
          ${news.length ? `<div class="news-list">${news.map(newsItem).join("")}</div>` : empty("ยังไม่มีข่าว")}</div>
      </div>
      <aside style="display:flex;flex-direction:column;gap:20px">
        ${staff.map(staffCard).join("")}
        <div class="card"><h3 style="font-size:18px">งานอื่นในกลุ่มวิชาการ</h3>
          <ul class="duty-list">${WORKS.filter((x) => x !== w).map((x) => `<li><span class="dot" style="width:10px;height:10px;border-radius:50%;background:${x.color};margin-top:9px;flex-shrink:0"></span><a href="#/work/${x.slug}">${esc(x.name)}</a></li>`).join("")}</ul></div>
      </aside>
    </div></section>`;
  };

  const audiencePage = (group, title, desc) => {
    const links = DB.links.filter((l) => l.group === group);
    const docs = DB.documents.filter((d) => d.cat === group);
    return `${pageHero(title, desc)}
    <section class="section"><div class="container">
      ${sectionHead("บริการออนไลน์", "เมนูลัด" + title)}
      ${links.length ? `<div class="quick-grid">${links.map(quickCard).join("")}</div>` : empty("ยังไม่มีลิงก์")}
    </div></section>
    <section class="section section-alt"><div class="container">
      ${sectionHead("เอกสาร", "แบบฟอร์มและเอกสาร", ["ดูเอกสารทั้งหมด", "#/downloads"])}
      ${docs.length ? `<div class="doc-list">${docs.map(docItem).join("")}</div>` : empty("ยังไม่มีเอกสาร")}
    </div></section>
    <section class="section"><div class="container">
      ${sectionHead("ปฏิทิน", "กำหนดการที่ควรรู้", ["ดูปฏิทินทั้งหมด", "#/calendar"])}
      ${DB.calendar.length ? calListHtml(upcoming(4)) : empty("ยังไม่มีกำหนดการ")}
    </div></section>`;
  };
  pages.students = () => audiencePage("นักเรียน", "สำหรับนักเรียน", "บริการงานวิชาการสำหรับนักเรียนและผู้ปกครอง");
  pages.teachers = () => audiencePage("ครู", "สำหรับครู", "ตารางสอน แบบฟอร์ม ระบบงาน และคู่มือสำหรับคุณครู");

  pages.news = (id) => {
    if (id) {
      const n = DB.news.find((x) => String(x.id) === id);
      if (!n) return pages.notfound();
      return `${pageHero("ข่าวประกาศ", "", [])}
      <section class="section"><div class="container"><article class="article">
        <div class="meta" style="margin-bottom:10px"><span class="tag">${esc(n.cat)}</span>${n.work ? `<span>${esc(n.work)}</span>` : ""}<span>${fDate(n.date)}</span></div>
        <h1>${esc(n.title)}</h1>
        ${n.img ? `<div class="article-cover"><img src="${esc(n.img)}" alt=""></div>` : ""}
        <div class="prose">${esc(n.body)}</div>
        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:24px">
          ${n.link ? `<a class="btn btn-purple" href="${esc(n.link)}"${linkAttrs(n.link)}>${ic("file")} เปิดเอกสารแนบ</a>` : ""}
          <a class="btn btn-outline" href="#/news">กลับไปหน้าข่าว</a>
        </div>
      </article></div></section>`;
    }
    const cats = [...new Set(DB.news.map((n) => n.cat))];
    return `${pageHero("ข่าวประกาศ", "ข่าวสาร ประกาศ และกิจกรรมของกลุ่มบริหารวิชาการ")}
    <section class="section"><div class="container">
      <div class="toolbar"><label class="search">${ic("search")}<input id="news-search" type="search" placeholder="ค้นหาข่าว..." aria-label="ค้นหาข่าว"></label></div>
      <div class="chips" id="news-chips"><button class="chip active" data-v="">ทั้งหมด</button>${cats.map((c) => `<button class="chip" data-v="${esc(c)}">${esc(c)}</button>`).join("")}</div>
      <div id="news-results"></div>
    </div></section>`;
  };

  pages.downloads = () => {
    const cats = [...new Set(DB.documents.map((d) => d.cat))];
    return `${pageHero("ดาวน์โหลดเอกสาร", "แบบฟอร์ม คำร้อง ระเบียบ และคู่มือ")}
    <section class="section"><div class="container">
      <div class="toolbar">
        <label class="search">${ic("search")}<input id="doc-search" type="search" placeholder="ค้นหาชื่อเอกสาร..." aria-label="ค้นหาเอกสาร"></label>
        <select class="select" id="doc-work" aria-label="กรองตามงาน"><option value="">ทุกงาน</option>${WORKS.map((w) => `<option>${esc(w.name)}</option>`).join("")}</select>
      </div>
      <div class="chips" id="doc-chips"><button class="chip active" data-v="">ทั้งหมด</button>${cats.map((c) => `<button class="chip" data-v="${esc(c)}">${esc(c)}</button>`).join("")}</div>
      <div id="doc-results"></div>
    </div></section>`;
  };

  pages.calendar = () => {
    const groups = {};
    DB.calendar.forEach((e) => { const k = fMonY(e.start); (groups[k] = groups[k] || []).push(e); });
    return `${pageHero("ปฏิทินวิชาการ", "กำหนดการสำคัญของกลุ่มบริหารวิชาการ")}
    <section class="section"><div class="container" style="display:flex;flex-direction:column;gap:36px">
      ${Object.keys(groups).map((k) => `<div><h2 style="color:var(--purple-900);font-size:22px">${esc(k)}</h2>${calListHtml(groups[k])}</div>`).join("") || empty("ยังไม่มีกำหนดการ")}
    </div></section>`;
  };

  pages.contact = () => {
    const st = DB.settings;
    const map = safeUrl(st["แผนที่"]);
    return `${pageHero("ติดต่อเรา", "ติดต่อสอบถามงานวิชาการ โรงเรียนดอกคำใต้วิทยาคม")}
    <section class="section"><div class="container grid-2">
      <div class="card reveal"><h2 style="color:var(--purple-900)">กลุ่มบริหารวิชาการ</h2>
        <ul class="contact-list">${contactRows().map((r) => `<li><span class="ic">${ic(r[0])}</span><div><b>${r[1]}</b>${r[2]}</div></li>`).join("")}</ul></div>
      ${map ? `<iframe class="map reveal" src="${esc(map)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="แผนที่โรงเรียน"></iframe>` : ""}
    </div></section>`;
  };

  pages.notfound = () => `${pageHero("ไม่พบหน้าที่ต้องการ", "หน้านี้อาจถูกย้ายหรือไม่มีอยู่")}
    <section class="section"><div class="container"><a class="btn btn-purple" href="#/">กลับหน้าแรก</a></div></section>`;

  function contactRows() {
    const st = DB.settings; const rows = [];
    if (st["ที่อยู่"]) rows.push(["pin", "ที่อยู่", esc(st["ที่อยู่"])]);
    if (st["โทรศัพท์"]) {
      const ph = formatPhone(st["โทรศัพท์"]);
      rows.push(["phone", "โทรศัพท์", `<a href="tel:${esc(ph.tel)}">${esc(ph.display)}</a>`]);
    }
    if (st["อีเมล"]) rows.push(["mail", "อีเมล", `<a href="mailto:${esc(st["อีเมล"])}">${esc(st["อีเมล"])}</a>`]);
    if (st["Facebook"]) {
      const fb = String(st["Facebook"]).trim();
      const fbUrl = safeUrl(fb);
      if (fbUrl) rows.push(["facebook", "Facebook", `<a href="${esc(fbUrl)}" target="_blank" rel="noopener">เพจ Facebook โรงเรียนดอกคำใต้วิทยาคม</a>`]);
      else if (/^[a-zA-Z0-9._-]+$/.test(fb)) rows.push(["facebook", "Facebook", `<a href="https://www.facebook.com/${encodeURIComponent(fb)}" target="_blank" rel="noopener">fb.com/${esc(fb)}</a>`]);
      else rows.push(["facebook", "Facebook", `<a href="https://www.facebook.com/search/top?q=${encodeURIComponent(fb)}" target="_blank" rel="noopener">${esc(fb)}</a>`]);
    }
    if (st["เวลาทำการ"]) rows.push(["clock", "เวลาทำการ", esc(st["เวลาทำการ"])]);
    return rows;
  }

  /* ---------- Page behaviours (filters) ---------- */
  function bindFilter(prefix, list, render, match) {
    const input = $(`#${prefix}-search`), chips = $(`#${prefix}-chips`), out = $(`#${prefix}-results`), sel = $(`#${prefix}-work`);
    if (!out) return;
    let cat = "";
    const run = () => {
      const q = (input.value || "").trim().toLowerCase();
      const items = list.filter((x) => (!cat || x.cat === cat) && (!sel || !sel.value || x.work === sel.value) && (!q || match(x).toLowerCase().includes(q)));
      out.innerHTML = items.length ? render(items) : empty("ไม่พบรายการที่ค้นหา");
      reveal();
    };
    input.addEventListener("input", run);
    sel && sel.addEventListener("change", run);
    chips.addEventListener("click", (e) => {
      const b = e.target.closest(".chip"); if (!b) return;
      $$(".chip", chips).forEach((c) => c.classList.toggle("active", c === b));
      cat = b.dataset.v; run();
    });
    run();
  }

  /* ---------- Router ---------- */
  const TITLES = { about: "เกี่ยวกับเรา", staff: "ทำเนียบบุคลากร", students: "สำหรับนักเรียน", teachers: "สำหรับครู", news: "ข่าวประกาศ", downloads: "ดาวน์โหลดเอกสาร", calendar: "ปฏิทินวิชาการ", contact: "ติดต่อเรา" };

  function route() {
    const raw = location.hash.replace(/^#/, "") || "/";
    const [path, anchor] = raw.split("#");
    const parts = path.split("/").filter(Boolean);
    const name = parts[0] || "home";
    const fn = pages[name] || pages.notfound;
    const main = $("#main");
    main.innerHTML = fn(parts[1]);
    main.style.animation = "none"; void main.offsetWidth; main.style.animation = "";

    let t = TITLES[name];
    if (name === "work") t = (WORKS.find((w) => w.slug === parts[1]) || {}).name;
    document.title = (t ? t + " | " : "") + "กลุ่มบริหารวิชาการ โรงเรียนดอกคำใต้วิทยาคม";

    if (name === "news" && !parts[1]) bindFilter("news", DB.news, (items) => `<div class="news-grid">${items.map(newsCard).join("")}</div>`, (n) => n.title + " " + n.body);
    if (name === "downloads") bindFilter("doc", DB.documents, (items) => `<div class="doc-list">${items.map(docItem).join("")}</div>`, (d) => d.name);

    $$(".main-nav a, .sub-toggle").forEach((a) => a.classList.remove("active"));
    const navMap = { home: "home", students: "students", teachers: "teachers", news: "news", downloads: "downloads", contact: "contact", calendar: null };
    if (navMap[name]) $(`.main-nav [data-route="${navMap[name]}"]`)?.classList.add("active");
    if (["about", "staff"].includes(name)) $("#nav-about").classList.add("active");
    if (name === "work") $("#nav-works").classList.add("active");

    closeMenu();
    if (anchor) setTimeout(() => document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth" }), 60);
    else window.scrollTo(0, 0);
    reveal();
  }

  /* ---------- Reveal on scroll ---------- */
  let io;
  function reveal() {
    if (!("IntersectionObserver" in window)) { $$(".reveal").forEach((el) => el.classList.add("in")); return; }
    io = io || new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -40px 0px" });
    $$(".reveal:not(.in)").forEach((el, i) => { el.style.transitionDelay = (i % 6) * 50 + "ms"; io.observe(el); });
  }

  /* ---------- Nav / chrome ---------- */
  const nav = $("#main-nav"), btn = $("#menu-btn");
  function closeMenu() {
    nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); document.body.style.overflow = "";
    $$(".has-sub").forEach((li) => { li.classList.remove("open"); $(".sub-toggle", li).setAttribute("aria-expanded", "false"); });
  }
  btn.addEventListener("click", () => {
    const open = !nav.classList.contains("open");
    document.documentElement.style.setProperty("--nav-top", $("#site-header").getBoundingClientRect().bottom + "px");
    nav.classList.toggle("open", open); btn.setAttribute("aria-expanded", open); document.body.style.overflow = open ? "hidden" : "";
  });
  $$(".sub-toggle").forEach((b) => b.addEventListener("click", (e) => {
    e.stopPropagation();
    const li = b.parentElement, open = !li.classList.contains("open");
    $$(".has-sub").forEach((x) => x !== li && x.classList.remove("open"));
    li.classList.toggle("open", open); b.setAttribute("aria-expanded", open);
  }));
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".has-sub")) $$(".has-sub").forEach((x) => x.classList.remove("open"));
    const soonEl = e.target.closest("[data-soon='1']");
    if (soonEl) {
      e.preventDefault();
      showToast("รายการนี้กำลังเตรียมลิงก์เอกสาร/ระบบ กรุณาติดตามเร็ว ๆ นี้");
    }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });

  const header = $("#site-header"), toTop = $("#to-top");
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", scrollY > 10);
    toTop.classList.toggle("show", scrollY > 600);
  }, { passive: true });
  toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

  function renderChrome() {
    const st = DB.settings;
    $("#submenu-works").innerHTML = WORKS.map((w) => `<li><a href="#/work/${w.slug}"><span class="dot" style="background:${w.color}"></span>${esc(w.name)}</a></li>`).join("");
    $("#footer-works").innerHTML = WORKS.map((w) => `<li><a href="#/work/${w.slug}">${esc(w.name)}</a></li>`).join("");
    $("#footer-contact").innerHTML = contactRows().filter((r) => r[0] !== "pin").map((r) => `<li>${ic(r[0])}<span>${r[2]}</span></li>`).join("");
    $("#footer-address").textContent = st["ที่อยู่"] || "";
    const ph = formatPhone(st["โทรศัพท์"]);
    $("#topbar-contact").innerHTML = [
      ph.display && `<span>${ic("phone")} <a href="tel:${esc(ph.tel)}">${esc(ph.display)}</a></span>`,
      st["อีเมล"] && `<span>${ic("mail")} <a href="mailto:${esc(st["อีเมล"])}">${esc(st["อีเมล"])}</a></span>`
    ].filter(Boolean).join("");
    if (safeUrl(st["เว็บไซต์โรงเรียน"])) $("#link-school").href = st["เว็บไซต์โรงเรียน"];
    $("#year").textContent = new Date().getFullYear() + 543;
    $("#demo-banner").hidden = !demo;
  }

  /* ---------- Boot ---------- */
  $("#main").innerHTML = `<div class="container" style="padding:60px 0;display:grid;gap:16px"><div class="skeleton" style="height:260px"></div><div class="skeleton" style="height:120px"></div></div>`;
  loadData()
    .catch((e) => console.error(e))
    .finally(() => { renderChrome(); route(); window.addEventListener("hashchange", route); });
})();
