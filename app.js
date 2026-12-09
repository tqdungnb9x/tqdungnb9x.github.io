/* Hiển thị portfolio từ data.js. Thường không cần sửa file này. */
{
const D = window.PORTFOLIO;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
const fg = c => { const n = parseInt(String(c).slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255; return (r * 299 + g * 587 + b * 114) / 1000 > 150 ? "#1a0f1f" : "#fff"; };
const ICON = {};  // id -> url icon lấy tự động từ App Store
const icon = p => {
  const src = p.logo || ICON[p.id];
  return src
    ? `<i data-pid="${esc(p.id)}" style="background:${esc(p.color || "#333")}"><img src="${esc(src)}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:inherit"></i>`
    : `<i data-pid="${esc(p.id)}" style="background:${esc(p.color)};color:${fg(p.color)}">${esc(p.icon)}</i>`;
};
const storeType = u => /apps\.apple\.com|itunes\.apple\.com/.test(u) ? "ios" : /play\.google\.com/.test(u) ? "android" : "web";
const storeBtns = p => (p.stores || []).length ? `<div class="stores">${p.stores.map(st => {
  const t = storeType(st.url), lab = st.label || (t === "ios" ? "App Store" : t === "android" ? "Google Play" : "Website");
  const ico = t === "ios" ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.6c0-2.5 2-3.6 2.1-3.7-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.7.9-.8 0-2-.9-3.3-.9-1.7 0-3.2 1-4.1 2.5-1.8 3-.5 7.6 1.2 10.1.8 1.2 1.8 2.6 3.1 2.5 1.3 0 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8-.1 0-2.5-1-2.4-4.2zM14 5.2c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.6 2.8-1.4z"/></svg>' : t === "android" ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3.6 2.3 13.4 12l-9.8 9.7c-.4-.2-.6-.6-.6-1.1V3.4c0-.5.2-.9.6-1.1zm11 8.5 2.5-2.5 3.4 2c.9.5.9 1.8 0 2.3l-3.4 2-2.5-2.6zm-1-1L5 1.4l10.8 6.2-2.2 2.2zm0 4.4 2.2 2.2L5 22.6l8.6-8.4z"/></svg>' : "";
  return `<a class="store" href="${esc(st.url)}" target="_blank" rel="noopener">${ico}${esc(lab)}</a>`;
}).join("")}</div>` : "";

/* Tự lấy icon từ App Store (iTunes Lookup API, JSONP). Lưu cache 7 ngày trong trình duyệt. */
const lookup = (id, country) => new Promise((res, rej) => {
  const cb = "__icon_" + id + "_" + country, sc = document.createElement("script");
  const done = () => { try { delete window[cb]; } catch (e) {} sc.remove(); };
  const t = setTimeout(() => { done(); rej(); }, 8000);
  window[cb] = d => { clearTimeout(t); done(); const r = d && d.results && d.results[0]; r ? res(r.artworkUrl512 || r.artworkUrl100) : rej(); };
  sc.onerror = () => { clearTimeout(t); done(); rej(); };
  sc.src = `https://itunes.apple.com/lookup?id=${id}&country=${country}&callback=${cb}`;
  document.head.appendChild(sc);
});
const paintIcon = (pid, url) => document.querySelectorAll(`i[data-pid="${CSS.escape(pid)}"]`).forEach(el => {
  el.innerHTML = `<img src="${esc(url)}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:inherit">`;
});
const autoIcons = () => P.forEach(async p => {
  if (p.logo || p.autoIcon === false) return;
  const ios = (p.stores || []).find(st => storeType(st.url) === "ios"); if (!ios) return;
  const m = ios.url.match(/\/id(\d+)/); if (!m) return;
  const id = m[1], key = "portfolio-icon-" + id;
  try { const c = JSON.parse(localStorage.getItem(key) || "null"); if (c && Date.now() - c.t < 6048e5) { ICON[p.id] = c.u; paintIcon(p.id, c.u); return; } } catch (e) {}
  const cc = (ios.url.match(/apple\.com\/([a-z]{2})\//) || [])[1];
  for (const country of [...new Set([cc, "vn", "us", "kr"].filter(Boolean))]) {
    try { const u = await lookup(id, country); ICON[p.id] = u; paintIcon(p.id, u); try { localStorage.setItem(key, JSON.stringify({ u, t: Date.now() })); } catch (e) {} return; } catch (e) {}
  }
});
const P = D.projects, pr = D.profile;
const now = new Date(), nowY = now.getFullYear() + now.getMonth() / 12;
const ext = u => /^https?:/.test(u) ? ' target="_blank" rel="noopener"' : "";

/* Hồ sơ */
document.title = pr.name + " · Portfolio";
$("brand").textContent = pr.name;
$("nm").textContent = pr.name;
$("loc").textContent = pr.location + (pr.nickname ? " · goes by " + pr.nickname : "");
const initials = pr.name.split(" ").filter(Boolean).map(w => w[0]).slice(-2).join("");
$("ava").innerHTML = pr.avatar ? `<img src="${esc(pr.avatar)}" alt="${esc(pr.name)}" width="96" height="96">` : esc(initials);
$("cta").innerHTML = `<a class="btn p" href="mailto:${esc(pr.email)}">${esc(pr.email)}</a>`
  + pr.links.map(l => `<a class="btn" href="${esc(l.url)}"${ext(l.url)}>${esc(l.label)}</a>`).join("")
  + `<a class="btn" href="#work">See projects</a>`;
$("closing").textContent = pr.closing;
$("contactBox").innerHTML = `<p>Email: <a href="mailto:${esc(pr.email)}">${esc(pr.email)}</a></p>`
  + pr.links.map(l => `<p>${esc(l.label)}: <a href="${esc(l.url)}"${ext(l.url)}>${esc(l.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""))}</a></p>`).join("")
  + `<p style="margin-bottom:16px">Based in ${esc(pr.location.split(",")[0])}${pr.languages ? " · " + esc(pr.languages) : ""}</p>`
  + `<a class="btn" href="mailto:${esc(pr.email)}">Get in touch</a>`;
$("foot").textContent = "© " + now.getFullYear() + " " + pr.name;

/* Điện thoại */
const phoneApps = P.filter(p => p.onPhone !== false).slice(0, 12);
$("apps").innerHTML = phoneApps.map(p => `<a class="app" data-id="${esc(p.id)}" href="#p-${esc(p.id)}">${icon(p)}<span>${esc(p.name.split(" ")[0])}</span></a>`).join("");
const yrs = D.career.map(c => c.from);
const startY = Math.floor(Math.min(...yrs));
$("clock").textContent = startY + "–" + String(now.getFullYear()).slice(2);
$("appcount").textContent = P.filter(p => p.views.includes("mobile")).length + " apps shipped to App Store & Google Play";
$("dock").innerHTML = (D.dock || []).map(d => `<i style="background:${esc(d.bg)};color:${esc(d.color)}">${esc(d.text)}</i>`).join("");

/* Kinh nghiệm */
const mn = startY, mx = Math.ceil(nowY + .01);
$("tl").innerHTML = D.career.map(j => {
  const to = j.to === "now" ? nowY : j.to;
  return `<div class="row"><div class="when">${esc(j.when)}</div><div><h3>${esc(j.company)}<small>${esc(j.title)}</small></h3><p>${esc(j.text)}</p><div class="bar"><span style="left:${(j.from - mn) / (mx - mn) * 100}%;width:${Math.max(2, (to - j.from) / (mx - mn) * 100)}%"></span></div></div></div>`;
}).join("");

const boxes = arr => arr.map(b => `<div class="box"><h3>${esc(b.group)}</h3><ul>${b.items.map(([a, n, u]) => `<li>${u ? `<a href="${esc(u)}"${ext(u)}>${esc(a)} ↗</a>` : esc(a)}<span>${esc(n)}</span></li>`).join("")}</ul></div>`).join("");
$("credCols").innerHTML = boxes(D.credentials);

/* Hai phiên bản */
const keys = Object.keys(D.views);
$("v-mobile").textContent = D.views.mobile.tab;
$("v-lead").textContent = D.views.lead.tab;
let view = keys.includes(location.hash.slice(1)) ? location.hash.slice(1) : "mobile";
const render = () => {
  const d = D.views[view];
  $("headline").innerHTML = rich(d.headline).replace(/<strong>/g, "<b>").replace(/<\/strong>/g, "</b>");
  $("pitch").textContent = d.pitch;
  $("facts").innerHTML = d.facts.map(f => `<div><b>${esc(f[0])}</b><span>${esc(f[1])}</span></div>`).join("");
  $("workTitle").textContent = d.projectsTitle;
  $("workSub").textContent = d.projectsSub;
  const list = P.filter(p => p.views.includes(view));
  $("cards").innerHTML = list.map(p => `<article class="card" id="p-${esc(p.id)}"><div class="ct">${icon(p)}<div><h3>${esc(p.name)}${p.isNew ? '<span class="new">new</span>' : ""}</h3><small>${esc(p.client)} · ${esc(p.when)}</small></div></div><div class="meta"><span><b>${esc(p.role)}</b></span><span>${esc(p.domain)}</span>${p.team ? `<span>Team of ${esc(p.team)}</span>` : ""}</div><ul>${p.highlights.map(h => `<li>${rich(h)}</li>`).join("")}</ul>${storeBtns(p)}<div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div></article>`).join("");
  $("apps").querySelectorAll(".app").forEach(a => a.classList.toggle("dim", !list.some(p => p.id === a.dataset.id)));
  $("skillCols").innerHTML = boxes(D.skills[view] || []);
  $("v-mobile").setAttribute("aria-pressed", view === "mobile");
  $("v-lead").setAttribute("aria-pressed", view === "lead");
};
const setView = v => { view = v; render(); if (!location.hash.startsWith("#p-")) history.replaceState(null, "", "#" + v); };
$("v-mobile").addEventListener("click", () => setView("mobile"));
$("v-lead").addEventListener("click", () => setView("lead"));
$("apps").addEventListener("click", e => {
  const a = e.target.closest(".app"); if (!a) return;
  const p = P.find(x => x.id === a.dataset.id);
  if (p && !p.views.includes(view)) setView(p.views[0]);
  setTimeout(() => { const c = $("p-" + a.dataset.id); if (c) { c.scrollIntoView({ behavior: "smooth" }); c.classList.add("hl"); setTimeout(() => c.classList.remove("hl"), 1600); } }, 50);
});
window.addEventListener("hashchange", () => { const h = location.hash.slice(1); if (keys.includes(h)) { view = h; render(); } });
render();
autoIcons();
}
