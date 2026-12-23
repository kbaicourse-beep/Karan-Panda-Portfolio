/* ==========================================================================
   CASE-STUDY.JS — renders case-study.html?id=PROJECT_ID from PROJECTS
   in data.js. One template, reused for every project. Block rendering
   itself lives in js/blocks.js (shared with the Archive post template).
   ========================================================================== */

/**
 * Renders the opt-in "illustrated" hero: light gradient, CSS-drawn phone
 * mockup, floating problem-flag cards, layered typography. Used only when
 * a project sets caseStudy.heroLayout === "illustrated" — every other
 * case study keeps the plain hero untouched.
 */
function renderIllustratedHero(project, cs) {
  const flags = (cs.heroFlags || [])
    .map(
      (f) => `
      <div class="hero-flag">
        <span class="dot ${f.level || "info"}">${f.mark || "!"}</span>
        <span class="txt">${f.label}${f.stat ? `<span class="stat">${f.stat}</span>` : ""}</span>
      </div>`
    )
    .join("");

  const icons = (cs.heroIcons || []).map((i) => `<div class="hero-il-icon-chip">${i}</div>`).join("");

  const metaCols = cs.meta
    .map((m) => `<div><span class="m-label">${m.label}</span><span class="m-val">${m.val}</span></div>`)
    .join("");

  return `
    <div class="hero-illustrated-bg"></div>
    <div class="hero-illustrated-topbar">
      <a class="back-link" href="work.html">← Back to Work</a>
      <span class="hero-context">${cs.heroContext || `Case Study — ${cs.tag}`}</span>
    </div>
    <div class="hero-illustrated-grid wrap">
      <div class="hero-il-left">
        <div class="hero-il-wordmark">${project.title}</div>
        <div class="hero-il-progress"></div>
        <div class="hero-il-subtag">${cs.heroSubtag || ""}</div>
        <div class="hero-il-eyebrow"><span class="idx">${cs.indexLabel}</span> — ${cs.tag.toUpperCase()}</div>
        ${icons ? `<div class="hero-il-icon-row">${icons}</div>` : ""}
        <div class="hero-il-title">${project.title}</div>
        <div class="hero-il-tagline">${cs.tagline}</div>
      </div>
      <div class="hero-il-right">
        <div class="hero-phone">
          <div class="ph-topbar">
            <span class="ph-brand">${project.title.toLowerCase()}</span>
            <span class="ph-icons"><span class="ph-avatar"></span></span>
          </div>
          <div class="ph-greet">Hello Karan</div>
          <div class="ph-sub">Ready to print your next project?</div>
          <div class="ph-card">
            <div class="ph-tag">FAST · SIMPLE · SECURE</div>
            <div class="ph-line">Upload and print your documents in seconds.</div>
            <div class="ph-cta">Quick Print Now →</div>
          </div>
          <div class="ph-orders-head"><span>Orders</span><span>See All ›</span></div>
          <div class="ph-list-row">
            <span>Assignment.pdf · 12pg · Colour</span>
            <span class="ph-status">Printing</span>
          </div>
          <div class="ph-progress-track"></div>
        </div>
        <div class="hero-flags">${flags}</div>
      </div>
    </div>
    <div class="hero-il-meta">${metaCols}</div>
  `;
}

/**
 * Opt-in "editorial" hero (caseStudy.heroLayout === "editorial").
 * Dark, type-led opening: project name, one-line headline, short summary,
 * project facts, then the strongest real product screen full-width.
 * Every other case study keeps the default hero.
 */
function renderEditorialHero(project, cs) {
  const h = cs.editorialHero || {};
  const meta = (cs.meta || [])
    .map((m) => `<div class="edh-meta-item"><span class="m-label">${m.label}</span><span class="m-val">${m.val}</span></div>`)
    .join("");
  // Opt-in "stage": devices on the project's own colour, visible on the first
  // screen, with the summary and facts below. Without it, nothing changes.
  if (h.stage) {
    return `
    <div class="edh-stage" style="--stage-a:${h.stage.from};--stage-b:${h.stage.mid};--stage-c:${h.stage.to}">
      <div class="wrap edh-stage-in">
        <div class="edh-stage-text">
          <div class="edh-eyebrow"><span>${cs.indexLabel || ""}</span><span>${cs.tag || ""}</span></div>
          <h1 class="edh-title${/\S{8,}/.test(h.title || project.title) ? " is-long" : ""}">${h.title || project.title}</h1>
          <p class="edh-headline">${h.headline || cs.tagline || ""}</p>
        </div>
        <img class="edh-stage-img" src="${h.stage.image}" width="${h.stage.w}" height="${h.stage.h}" alt="${h.alt || ""}" fetchpriority="high" decoding="async">
      </div>
    </div>
    <div class="edh edh-below wrap">
      <div class="edh-cols">
        <p class="edh-summary">${h.summary || ""}</p>
        <div class="edh-meta">${meta}</div>
      </div>
      ${h.caption ? `<p class="edh-note">${h.caption}</p>` : ""}
    </div>`;
  }
  return `
    <div class="edh wrap">
      <div class="edh-eyebrow"><span style="color:var(--accent)">${cs.indexLabel || ""}</span><span>${cs.tag || ""}</span></div>
      <h1 class="edh-title${/\S{8,}/.test(project.title) ? " is-long" : ""}">${project.title}</h1>
      <p class="edh-headline">${h.headline || cs.tagline || ""}</p>
      <div class="edh-cols">
        <p class="edh-summary">${h.summary || ""}</p>
        <div class="edh-meta">${meta}</div>
      </div>
    </div>
    ${h.image ? `
    <figure class="edh-figure wrap">
      <div class="edh-figure-media"${h.aspect ? ` style="aspect-ratio:${h.aspect}"` : ""}><img src="${h.image}" alt="${h.alt || ""}" fetchpriority="high" decoding="async"></div>
      ${h.caption ? `<figcaption>${h.caption}</figcaption>` : ""}
    </figure>` : ""}`;
}

/**
 * Opt-in link card to a sibling case study (caseStudy.sibling): two
 * products that share one story, such as the two Vitto pages.
 */
function renderSibling(s, draft) {
  return `
    <section class="wrap ed-sibling">
      <a class="sib-card" href="case-study.html?id=${s.id}${draft ? "&draft" : ""}" data-transition>
        <div class="sib-media"><img src="${s.image}" alt="${s.alt || ""}" loading="lazy" decoding="async"></div>
        <div class="sib-text">
          <span class="ed-kicker">${s.kicker}</span>
          <h2>${s.title}</h2>
          <p>${s.text}</p>
          <span class="sib-cta">${s.cta} <span aria-hidden="true">→</span></span>
        </div>
      </a>
    </section>`;
}

function renderCaseStudy() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const project = PROJECTS.find((p) => p.id === id) || PROJECTS[0];
  const cs = project.caseStudy;

  // "Coming Soon" projects aren't linked to anywhere in the UI, but if
  // someone still lands here directly (an old link, a search result),
  // send them back to Work instead of showing a case study that isn't
  // ready yet.
  // Adding &draft to the address lets the author preview it anyway.
  if (project.comingSoon && !params.has("draft")) {
    window.location.replace("work.html");
    return;
  }

  document.title = `${project.title} — Case Study — ${SITE.name}`;

  const heroPlain = document.getElementById("hero-plain");
  const heroIllustratedMount = document.getElementById("hero-illustrated-mount");
  const heroSection = document.getElementById("cs-hero-section");

  // A project can carry its own page theme (caseStudy.theme), see css/vitto-app.css.
  if (cs.theme) document.body.classList.add(`cs-${cs.theme}`);

  // Author-only notes (todo blocks) appear only with ?draft in the URL.
  if (params.has("draft")) document.body.classList.add("show-draft");

  if (cs.heroLayout === "editorial" && heroIllustratedMount) {
    if (heroPlain) heroPlain.style.display = "none";
    heroIllustratedMount.style.display = "";
    heroIllustratedMount.innerHTML = renderEditorialHero(project, cs);
    if (heroSection) heroSection.classList.add("hero-editorial");
    document.body.classList.add("cs-editorial");
  } else if (cs.heroLayout === "illustrated" && heroIllustratedMount) {
    if (heroPlain) heroPlain.style.display = "none";
    heroIllustratedMount.style.display = "";
    heroIllustratedMount.innerHTML = renderIllustratedHero(project, cs);
    if (heroSection) heroSection.classList.add("hero-illustrated");
  } else {
    // Default path — unchanged behaviour for every other case study.
    const heroBg = document.getElementById("hero-bg-img");
    if (heroBg) {
      if (cs.heroImage) {
        heroBg.src = cs.heroImage;
        heroBg.style.display = "";
        // Graceful fallback: if the file isn't there yet, hide the hero
        // background instead of showing a broken-image icon — same
        // auto-detect behaviour as every other image on the site.
        heroBg.onerror = () => { heroBg.style.display = "none"; };
      } else {
        heroBg.style.display = "none";
      }
    }

    const indexLabel = document.getElementById("cs-index-label");
    if (indexLabel) {
      indexLabel.innerHTML = `<span style="color:var(--accent)">${cs.indexLabel}</span> <span style="color:var(--t-60)">— ${cs.tag.toUpperCase()}</span>`;
    }

    const title = document.getElementById("cs-title");
    if (title) title.textContent = project.title.toUpperCase();

    const tagline = document.getElementById("cs-tagline");
    if (tagline) tagline.textContent = cs.tagline;

    const meta = document.getElementById("cs-meta");
    if (meta) {
      meta.innerHTML = cs.meta
        .map((m) => `<div><span class="m-label">${m.label}</span><span class="m-val">${m.val}</span></div>`)
        .join("");
    }
  }

  const blocksMount = document.getElementById("cs-blocks");
  if (blocksMount) {
    const built = extractNavSections(cs.blocks, BLOCK_RENDERERS);
    blocksMount.innerHTML = `<div class="wrap">${built.html}</div>`;
    buildTocRail(built.navSections);
    initSizingCalculators(blocksMount);
    initSwitchers(blocksMount);
    if (cs.sibling) blocksMount.insertAdjacentHTML("beforeend", renderSibling(cs.sibling, params.has("draft")));
  }

  // Next project — whichever one comes after this in PROJECTS (wraps around).
  // The card's background is that next project's own hero image, pulled
  // live from its caseStudy.heroImage — change that image and this teaser
  // updates automatically, no separate image to keep in sync.
  // A sibling already has its own card above, so it is skipped here.
  const idx = PROJECTS.findIndex((p) => p.id === project.id);
  let next = PROJECTS[(idx + 1) % PROJECTS.length];
  if (cs.sibling && next.id === cs.sibling.id) next = PROJECTS[(idx + 2) % PROJECTS.length];
  const nextMount = document.getElementById("next-project");
  if (nextMount && next) {
    const nextHero = next.caseStudy.heroImage || next.thumbnail;
    nextMount.innerHTML = `
      <a href="case-study.html?id=${next.id}" class="next-project-card" data-transition>
        <div class="next-bg"><img src="${nextHero}" alt="" loading="lazy" onerror="this.style.display='none';"></div>
        <div class="next-project-inner">
          <div class="label">Next Project</div>
          <h3>${next.title}</h3>
          <span class="btn">View Case Study
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M7 17L17 7M17 7H8M17 7V16"/></svg>
          </span>
        </div>
      </a>
    `;
  }

  initReveal();
  initCounters();
  initReadingProgress();
}

document.addEventListener("DOMContentLoaded", renderCaseStudy);
