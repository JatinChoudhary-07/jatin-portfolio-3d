// Renders the extended profile sections inside the About page.
// Content comes from assets/profile-data.js, which scripts/apply-config.mjs
// regenerates from portfolio.config.json.
import data from "./profile-data.js";

const esc = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const external = (url) => /^https?:/i.test(url);
const attr = (url) => (external(url) ? ` target="_blank" rel="noreferrer"` : "");

const tags = (items = []) =>
  items.length ? `<ul class="pf-tags">${items.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : "";

const points = (items = []) =>
  items.length ? `<ul class="pf-points">${items.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : "";

function section(id, index, title, lede, body) {
  return `<section class="pf-sec" id="${id}">
    <span class="pf-eyebrow">[ ${String(index).padStart(2, "0")} — ${esc(title)} ]</span>
    <h2 class="pf-h2">${esc(title)}</h2>
    ${lede ? `<p class="pf-lede">${esc(lede)}</p>` : ""}
    ${body}
  </section>`;
}

const NAV = [
  ["pf-experience", "Experience"],
  ["pf-education", "Education"],
  ["pf-skills", "Skills"],
  ["pf-projects", "Projects"],
  ["pf-research", "Research"],
  ["pf-awards", "Hackathons"],
  ["pf-design", "Design"],
  ["pf-beyond", "Beyond"],
  ["pf-profiles", "Profiles"],
  ["pf-contact", "Contact"],
];

function jump() {
  return `<nav class="pf-jump" aria-label="Profile sections">
    <span class="pf-eyebrow">[ Profile ]</span>
    ${NAV.map(([id, label]) => `<a href="#${id}">${esc(label)}</a>`).join("")}
  </nav>`;
}

function facts() {
  const rows = (data.facts || [])
    .map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`)
    .join("");
  const portrait = data.portrait
    ? `<img src="${esc(data.portrait)}" alt="Portrait of Jatin Choudhary" width="84" height="84" loading="lazy" decoding="async" />`
    : "";
  return `<div class="pf-facts">${portrait}<dl>${rows}</dl></div>`;
}

function experience() {
  const rows = (data.experience || [])
    .map(
      (job) => `<article class="pf-row">
      <div class="pf-when">
        <span class="pf-period">${esc(job.period)}</span>
        ${job.logo ? `<img class="pf-logo" src="${esc(job.logo)}" alt="" loading="lazy" decoding="async" />` : ""}
      </div>
      <div class="pf-main">
        <h3 class="pf-h3">${esc(job.role)}</h3>
        <p class="pf-org">${esc(job.org)}</p>
        ${points(job.points)}
        ${tags(job.tags)}
      </div>
    </article>`
    )
    .join("");
  return section("pf-experience", 1, "Experience", "Work with clubs and clients, and what came out of it.", `<div class="pf-rows">${rows}</div>`);
}

function education() {
  const rows = (data.education || [])
    .map(
      (school) => `<article class="pf-row">
      <div class="pf-when"><span class="pf-period">${esc(school.period)}</span></div>
      <div class="pf-main">
        <h3 class="pf-h3">${esc(school.school)}</h3>
        <p class="pf-org">${esc(school.place)}</p>
        <p class="pf-body">${esc(school.degree)}</p>
        ${school.note ? `<p class="pf-period">${esc(school.note)}</p>` : ""}
        ${school.body ? `<p class="pf-body">${esc(school.body)}</p>` : ""}
        ${tags(school.tags)}
      </div>
    </article>`
    )
    .join("");
  return section("pf-education", 2, "Education", "Where the coursework comes from.", `<div class="pf-rows">${rows}</div>`);
}

function skills() {
  const groups = (data.skills || [])
    .map(
      ([label, items]) => `<dl class="pf-skill">
      <dt>${esc(label)}</dt>
      <dd>${tags(items)}</dd>
    </dl>`
    )
    .join("");
  return section(
    "pf-skills",
    3,
    "Skills",
    "What I have actually used in the projects above, and the tools I reach for.",
    `<div class="pf-skills">${groups}</div>`
  );
}

function projects() {
  const rows = (data.projects || [])
    .map(
      (p) => `<a class="pf-link" href="${esc(p.href)}"${attr(p.href)}>
      <b>${esc(p.title)}</b>
      <span>${esc(p.external ? p.action : "Case study")} ${p.external ? "↗" : "→"}</span>
      <em>${esc(p.kind)}</em>
    </a>`
    )
    .join("");
  return section("pf-projects", 4, "Projects", "Six builds, four of them with a room in the atrium.", `<div class="pf-list">${rows}</div>`);
}

function research() {
  const r = data.research;
  if (!r) return "";
  const paper = r.image
    ? `<figure><img src="${esc(r.image)}" alt="First page of the manuscript" loading="lazy" decoding="async" /><figcaption>Manuscript, first page</figcaption></figure>`
    : "";
  return section(
    "pf-research",
    5,
    "Research",
    "A conference paper that came out of the railway project.",
    `<div class="pf-paper">
      <div class="pf-main">
        <span class="pf-org">${esc(r.label)}</span>
        <h3 class="pf-h3">${esc(r.title)}</h3>
        <p class="pf-sub">${esc(r.subtitle)}</p>
        <p class="pf-body">${esc(r.body)}</p>
        <p class="pf-authors">${esc(r.authors)}</p>
        <p class="pf-body">${esc(r.meta)}${r.note ? `. ${esc(r.note)}` : ""}</p>
        ${
          r.certificate
            ? `<p><a class="pf-link" href="${esc(r.certificate)}" target="_blank" rel="noreferrer"><b>Presentation certificate</b><span>Open ↗</span></a></p>`
            : ""
        }
      </div>
      ${paper}
    </div>`
  );
}

function card(item) {
  const body = `<div><b>${esc(item.title)}</b><p>${esc(item.kind)}${item.when ? ` · ${esc(item.when)}` : ""}</p><p>${esc(item.detail)}</p></div>`;
  const inner = `${item.image ? `<img src="${esc(item.image)}" alt="${esc(item.title)} certificate" loading="lazy" decoding="async" />` : ""}${body}`;
  return item.image
    ? `<a class="pf-award" href="${esc(item.image)}" target="_blank" rel="noreferrer">${inner}</a>`
    : `<div class="pf-award">${inner}</div>`;
}

function awards() {
  const hackathons = (data.awards || []).map(card).join("");
  const courses = (data.courses || []).map(card).join("");
  return section(
    "pf-awards",
    6,
    "Hackathons and certificates",
    "Certificates open at full size.",
    `<div class="pf-awards">${hackathons}</div>${
      courses ? `<h3 class="pf-h3" style="margin-top:36px">Courses</h3><div class="pf-awards">${courses}</div>` : ""
    }`
  );
}

function design() {
  const d = data.design || {};
  const ui = (d.ui || [])
    .map((item) => {
      const image = `<img src="${esc(item.image)}" alt="${esc(item.title)} — ${esc(item.kind)}" loading="lazy" decoding="async" />`;
      return `<article>
        ${item.link ? `<a href="${esc(item.link[1])}"${attr(item.link[1])}>${image}</a>` : image}
        <span class="pf-org">UI design, Xenon Media</span>
        <h3 class="pf-h3">${esc(item.title)}</h3>
        <p class="pf-sub">${esc(item.kind)}</p>
        <p class="pf-body">${esc(item.body)}</p>
        ${tags(item.tags)}
        ${item.link ? `<p class="pf-authors"><a href="${esc(item.link[1])}"${attr(item.link[1])} style="color:inherit">${esc(item.link[0])} ↗</a></p>` : ""}
      </article>`;
    })
    .join("");
  const graphic = (d.graphic || [])
    .map(
      (item) => `<figure>
        <img src="${esc(item.image)}" alt="${esc(item.title)} — ${esc(item.kind)}" loading="lazy" decoding="async" />
        <figcaption>${esc(item.title)} · ${esc(item.kind)}</figcaption>
      </figure>`
    )
    .join("");
  return section(
    "pf-design",
    7,
    "Design",
    "Interfaces, design systems and graphics, the work that happens before the code.",
    `<div class="pf-ui">${ui}</div>
     <h3 class="pf-h3" style="margin-top:40px">Graphic designs</h3>
     <p class="pf-lede">Campaigns, posters, social posts and invitations.</p>
     <div class="pf-wall">${graphic}</div>`
  );
}

function beyond() {
  const items = (data.beyond || [])
    .map(
      (item) => `<article>
      <img src="${esc(item.image)}" alt="${esc(item.title)}" loading="lazy" decoding="async" />
      <h3>${esc(item.title)}</h3>
      <p>${esc(item.body)}</p>
    </article>`
    )
    .join("");
  return section("pf-beyond", 8, "Beyond the code", "What I read, play and follow when I'm not working.", `<div class="pf-beyond">${items}</div>`);
}

function profiles() {
  const rows = (data.profiles || [])
    .map(
      (p) => `<a class="pf-link" href="${esc(p.url)}"${attr(p.url)}>
      <b>${esc(p.label)}</b>
      <span>Open ↗</span>
      <em>${esc(p.value)} · ${esc(p.desc)}</em>
    </a>`
    )
    .join("");
  return section("pf-profiles", 9, "Profiles", "Code, work history and contest practice.", `<div class="pf-list">${rows}</div>`);
}

function contact() {
  const links = (data.profiles || [])
    .map((p) => `<a href="${esc(p.url)}"${attr(p.url)}>${esc(p.label)}</a>`)
    .join("");
  const mail = "choudharyjatin.3110@gmail.com";
  return section(
    "pf-contact",
    10,
    "Contact",
    "Open to internships and freelance interface work, and happy to talk about scheduling problems.",
    `<div class="pf-contact">
      <a class="pf-mail" href="mailto:${esc(mail)}">${esc(mail)}</a>
      <div class="pf-actions">${links}${data.resume ? `<a href="${esc(data.resume)}" target="_blank" rel="noreferrer">Résumé</a>` : ""}</div>
    </div>`
  );
}

export function mount(host) {
  if (!host || host.dataset.mounted === "true") return;
  host.dataset.mounted = "true";
  host.classList.add("pf");
  host.innerHTML =
    jump() +
    facts() +
    experience() +
    education() +
    skills() +
    projects() +
    research() +
    awards() +
    design() +
    beyond() +
    profiles() +
    contact();
}

function boot() {
  if (document.querySelector("#pf-sections")) return;
  const article = document.querySelector("article");
  if (!article || !article.textContent.includes("[ Who ]")) return;
  const host = document.createElement("div");
  host.id = "pf-sections";
  article.appendChild(host);
  mount(host);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}

new MutationObserver(boot).observe(document.documentElement, { childList: true, subtree: true });
