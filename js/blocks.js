/* ==========================================================================
   BLOCKS.JS — shared long-form content renderer.
   Used by both case-study.js (Work) and archive-post.js (Archive blog
   posts) so both templates draw from one set of block types. See the
   reference list at the bottom of js/data.js for every block type and its
   fields.
   ========================================================================== */

function paragraphs(text = "") {
  return text
    .split("\n\n")
    .map((p) => `<p>${p}</p>`)
    .join("");
}

/**
 * Renders an image OR — when no src is given yet — a clearly-labelled
 * placeholder box, so pages can be laid out before real images exist.
 * Once you have the image, just add a "src" field to that block in
 * data.js; the placeholder disappears automatically.
 */
/**
 * Renders an image OR — when no src is given, or the src fails to load —
 * a clearly-labelled placeholder box, so pages can be laid out before
 * real images exist. This is the auto-detect mechanism: once a block has
 * a "src" pointing at a path, the browser tries to load it; if the file
 * isn't there yet, it silently falls back to the placeholder box instead
 * of a broken-image icon. Drop a correctly-named file at that exact path
 * and it appears automatically on next refresh — no code edits needed.
 * See IMAGES-GUIDE.md for the naming convention.
 */
function renderMedia({ src, placeholder, tag, caption, alt, aspect, maxWidth }) {
  const styles = [];
  if (aspect) styles.push(`aspect-ratio:${aspect}`);
  if (maxWidth) styles.push(`max-width:${maxWidth}px`, `margin-left:auto`, `margin-right:auto`);
  const aspectStyle = styles.length ? ` style="${styles.join(";")}"` : "";
  const placeholderBox = `
    <div class="cs-placeholder"${src ? ' style="display:none"' : ""}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
      <span>${placeholder || "Image pending"}</span>
    </div>`;
  const img = src
    ? `<img src="${src}" alt="${alt || caption || ""}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">`
    : "";
  const tagHtml = tag ? `<span class="cs-tag">${tag}</span>` : "";
  const captionHtml = !tag && caption ? `<div class="cs-caption">${caption}</div>` : "";
  return `<div class="cs-media"${aspectStyle}>${img}${placeholderBox}${tagHtml}</div>${captionHtml}`;
}

/* Editorial blocks: if an image file is missing, its frame shows a quiet
   "Image pending" box instead of a broken-image icon. */
const ED_FALLBACK = `onerror="this.parentElement.classList.add('is-missing')"`;

/* Loan status and progress samples for the systemTwins block, built from
   each product's own colour values so they stay sharp at any size. */
const TWIN_SAMPLES = {
  button: {
    app: `<span class="tw-btn tw-btn-app">Pay Now</span><span class="tw-spec">#EC224E · 4.28:1</span>`,
    dash: `<span class="tw-btn tw-btn-dash">Approve loan</span><span class="tw-spec">#D91947 · 5.0:1</span>`,
  },
  progress: {
    app: `<ol class="tw-steps"><li class="done"><i>✓</i>Applied</li><li class="now"><i>2</i>Pre-Credit</li><li><i>3</i>Sanctioned</li><li><i>4</i>Active</li></ol>`,
    dash: `<span class="tw-row"><span class="tw-tag tw-tag-pre">Pre-credit</span><span class="tw-late">3 days · late</span></span><span class="tw-next">2 of 4 steps · next: verify bank statement</span>`,
  },
  status: {
    app: `<span class="tw-tag tw-tag-overdue">Overdue</span><span class="tw-spec">#B00020</span>`,
    dash: `<span class="tw-tag tw-tag-rejected">Rejected</span><span class="tw-spec">#B00020</span>`,
  },
};

const BLOCK_RENDERERS = {
  twoColText(b) {
    const hasBody = b.body && b.body.trim().length;
    return `
      <div class="cs-block cs-two-col${hasBody ? "" : " cs-two-col-heading-only"}">
        <div><div class="idx">${b.index || ""}</div><h2>${b.heading}</h2></div>
        ${hasBody ? `<div class="body">${paragraphs(b.body)}</div>` : ""}
      </div>`;
  },

  image(b) {
    return `<div class="cs-block">${renderMedia(b)}</div>`;
  },

  imageGrid(b) {
    const cols = b.cols || 2;
    const gap = b.gap != null ? b.gap : 20;
    return `
      <div class="cs-block">
        <div class="cs-image-grid" style="grid-template-columns:repeat(${cols},1fr);gap:${gap}px">
          ${b.images.map((img) => `<div>${renderMedia({ aspect: b.aspect, ...img })}</div>`).join("")}
        </div>
      </div>`;
  },

  quote(b) {
    return `
      <div class="cs-block cs-quote">
        <blockquote>&ldquo;${b.text}&rdquo;</blockquote>
      </div>`;
  },

  statGrid(b) {
    return `
      <div class="cs-block">
        ${b.heading ? `<div class="cs-stats-head">${b.heading}</div>` : ""}
        <div class="cs-stat-grid">
          ${b.stats
            .map((s) => `<div class="cs-stat"><div class="val">${s.value}</div><div class="lab">${s.label}</div></div>`)
            .join("")}
        </div>
      </div>`;
  },

  personaGrid(b) {
    return `
      <div class="cs-block">
        ${b.heading ? `<div class="cs-persona-head">${b.heading}</div>` : ""}
        <div class="cs-persona-grid">
          ${b.people
            .map(
              (p) => `
            <div class="persona-card">
              <div class="name">${p.name}</div>
              <div class="role">${p.role}</div>
              <div class="bio">${p.bio}</div>
            </div>`
            )
            .join("")}
        </div>
      </div>`;
  },

  hmw(b) {
    return `
      <div class="cs-block cs-hmw">
        <h2>${b.heading}</h2>
        <ul>${b.items.map((i) => `<li>${i}</li>`).join("")}</ul>
      </div>`;
  },

  evolution(b) {
    return `
      <div class="cs-block cs-evolution">
        <h2>${b.heading}</h2>
        <div class="evo-stages">
          ${b.stages
            .map(
              (s, i) => `
            <div class="evo-stage">
              <div class="n">${s.marker || `0${i + 1}`}</div>
              <div><div class="t">${s.title}</div><div class="b">${s.body}</div></div>
            </div>`
            )
            .join("")}
        </div>
      </div>`;
  },

  challenges(b) {
    return `
      <div class="cs-block cs-challenges">
        <h2>${b.heading}</h2>
        ${b.sub ? `<div class="sub3">${b.sub}</div>` : ""}
        <div class="chal-grid">
          ${b.items
            .map(
              (c, i) => `
            <div class="chal-card">
              <div class="n">${c.label || `Challenge 0${i + 1}`}</div>
              <div class="q">${c.q}</div>
              <div class="a">${c.a}</div>
            </div>`
            )
            .join("")}
        </div>
      </div>`;
  },

  calloutMedia(b) {
    return `
      <div class="cs-block">
        <div style="text-align:center;margin-bottom:40px;">
          ${b.eyebrow ? `<div class="eyebrow">${b.eyebrow}</div>` : ""}
          <h2 style="font-size:clamp(24px,5vw,44px);font-weight:900;text-transform:uppercase;margin-top:10px;">${b.heading}</h2>
        </div>
        <div class="cs-callouts">
          <div class="callout-col">
            ${b.left.map((c) => `<div class="callout"><div class="n">${c.n}</div><div class="b">${c.b}</div></div>`).join("")}
          </div>
          <div class="center-media">${renderMedia({ src: b.media, placeholder: b.mediaPlaceholder })}</div>
          <div class="callout-col right">
            ${b.right.map((c) => `<div class="callout"><div class="n">${c.n}</div><div class="b">${c.b}</div></div>`).join("")}
          </div>
        </div>
      </div>`;
  },

  /* ---- new block types ---- */

  // A row of image+title+body cards. Good for "five moments", concept
  // tiles, or any small collection that's better browsed side-by-side
  // than read as a stacked list.
  cardGrid(b) {
    const cols = b.cols || 3;
    return `
      <div class="cs-block">
        <div class="cs-card-grid-head">
          ${b.heading ? `<h2>${b.heading}</h2>` : ""}
          ${b.intro ? `<div class="intro">${b.intro}</div>` : ""}
        </div>
        <div class="cs-card-grid" style="grid-template-columns:repeat(${cols},1fr)">
          ${b.items
            .map(
              (c) => `
            <div class="cs-card ${!c.src && !c.placeholder ? "no-media" : ""}">
              ${c.src || c.placeholder ? renderMedia(c) : ""}
              <div>
                <div class="ct-title">${c.title}</div>
                ${c.body ? `<div class="ct-body">${c.body}</div>` : ""}
                ${c.note ? `<div class="ct-note">${c.note}</div>` : ""}
                ${c.noteBody ? `<div class="ct-note-body">${c.noteBody}</div>` : ""}
              </div>
            </div>`
            )
            .join("")}
        </div>
      </div>`;
  },

  // Colour swatch cards — chip, name, hex, one-line source/description.
  swatchGrid(b) {
    return `
      <div class="cs-block">
        ${b.heading ? `<div class="cs-card-grid-head"><h2>${b.heading}</h2>${b.intro ? `<div class="intro">${b.intro}</div>` : ""}</div>` : ""}
        <div class="cs-swatch-grid">
          ${b.swatches
            .map(
              (s) => `
            <div class="cs-swatch">
              <div class="chip" style="background:${s.hex}"></div>
              <div class="info">
                <div class="name">${s.name}</div>
                ${s.hex ? `<div class="hex">${s.hex}</div>` : ""}
                ${s.label ? `<div class="lab">${s.label}</div>` : ""}
              </div>
            </div>`
            )
            .join("")}
        </div>
      </div>`;
  },

  // Small word/label pills — brand values, personality tags, etc.
  tagPills(b) {
    return `
      <div class="cs-block">
        ${b.heading ? `<div class="cs-pills-head">${b.heading}</div>` : ""}
        <div class="cs-pills">${b.tags.map((t) => `<span class="cs-pill">${t}</span>`).join("")}</div>
      </div>`;
  },

  // Personality-mapping sliders: label — track+dot — label.
  sliderRow(b) {
    return `
      <div class="cs-block">
        ${b.heading ? `<div class="cs-pills-head" style="text-align:center;">${b.heading}</div>` : ""}
        <div class="cs-sliders">
          ${b.sliders
            .map(
              (s) => `
            <div class="cs-slider-row">
              <span class="lab">${s.left}</span>
              <div class="cs-slider-track"><span class="cs-slider-dot" style="left:${s.value}%"></span></div>
              <span class="lab right">${s.right}</span>
            </div>`
            )
            .join("")}
        </div>
      </div>`;
  },

  // Label:value spec strip — e.g. package benchmark measurements.
  defList(b) {
    return `
      <div class="cs-block">
        ${b.heading ? `<div class="cs-card-grid-head"><h2>${b.heading}</h2>${b.intro ? `<div class="intro">${b.intro}</div>` : ""}</div>` : ""}
        <div class="cs-deflist">
          ${b.items.map((i) => `<div class="item"><div class="label">${i.label}</div><div class="value">${i.value}</div></div>`).join("")}
        </div>
      </div>`;
  },

  // Big, bold, centred accent-coloured statement — mission lines,
  // pull-quotes, and closing reflections that need more weight than the
  // regular "quote" block.
  bigStatement(b) {
    return `
      <div class="cs-block cs-big-statement">
        ${b.eyebrow ? `<span class="eyebrow">${b.eyebrow}</span>` : ""}
        <p>${b.text}</p>
        ${b.cite ? `<span class="cite">${b.cite}</span>` : ""}
      </div>`;
  },

  // Small highlighted callout box — a single noteworthy fact.
  noteBox(b) {
    return `
      <div class="cs-block">
        <div class="cs-notebox">
          ${b.label ? `<span class="label">${b.label}</span>` : ""}
          <p>${b.text}</p>
        </div>
      </div>`;
  },

  // Full-bleed colour/illustration band with paired text — used to break
  // up long stretches of stacked text-only sections with atmosphere.
  colorBand(b) {
    return `
      <div class="cs-colorband ${b.reverse ? "reverse" : ""}">
        <div class="cs-colorband-inner">
          <div class="cb-media">${renderMedia({ src: b.image, placeholder: b.imagePlaceholder })}</div>
          <div class="cb-text">
            ${b.eyebrow ? `<div class="eyebrow">${b.eyebrow}</div>` : ""}
            <h2>${b.heading}</h2>
            <div class="body">${paragraphs(b.body)}</div>
            ${b.note ? `<div class="cs-notebox" style="margin-top:24px;">${b.noteLabel ? `<span class="label">${b.noteLabel}</span>` : ""}<p>${b.note}</p></div>` : ""}
          </div>
        </div>
      </div>`;
  },

  // Standalone placeholder slot, for a pending image not tied to any
  // other block (e.g. a full-width hero image still to come).
  placeholder(b) {
    return `<div class="cs-block">${renderMedia({ placeholder: b.label })}</div>`;
  },

  // A big, centred outbound call-to-action — e.g. "Play the game" linking
  // to an external build. Reuses the site's existing .btn styling so it
  // matches every other button on the site with no new visual language.
  ctaLink(b) {
    return `
      <div class="cs-block cs-cta-link">
        <a class="btn btn-accent" href="${b.href}" target="_blank" rel="noopener">${b.label}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M7 17L17 7M17 7H8M17 7V16"/></svg>
        </a>
        ${b.sub ? `<div class="cs-cta-sub">${b.sub}</div>` : ""}
      </div>`;
  },

  // An actually-playable embed, right inside the case study — a phone-style
  // frame wrapping an iframe pointed at a self-contained HTML game (or any
  // playable build). No click-through required to try it.
  gameEmbed(b) {
    return `
      <div class="cs-block cs-game-embed">
        <div class="game-frame">
          <div class="game-frame-notch"></div>
          <iframe src="${b.src}" title="${b.title || "Playable demo"}" loading="lazy" allow="autoplay; fullscreen" allowfullscreen></iframe>
        </div>
        ${b.caption ? `<div class="cs-caption">${b.caption}</div>` : ""}
      </div>`;
  },

  // A connective paragraph (or two) with no new heading — used between
  // component blocks within the same section, so the section header
  // doesn't have to repeat every time the copy continues.
  textBlock(b) {
    return `
      <div class="cs-block cs-text-block">
        <div class="body ${b.lede ? "lede" : ""}">${paragraphs(b.body)}</div>
      </div>`;
  },

  // A large, centred placeholder standing in for a video (a full
  // click-through walkthrough, a motion prototype, etc.) rather than a
  // static image — a bigger frame with a play affordance instead of the
  // plain "image pending" box. aspect defaults to a phone screen.
  // If a "src" is given, a real dummy .mp4 already sits at that path (see
  // IMAGES-GUIDE.md) — swap that file for your real video, same filename,
  // and it plays right here automatically.
  videoPlaceholder(b) {
    const aspect = b.aspect || "393/852";
    const hasSrc = !!b.src;
    const frameStyle = `aspect-ratio:${aspect}${b.maxWidth ? `;width:min(${b.maxWidth}px, 92%)` : ""}`;
    return `
      <div class="cs-block cs-video-placeholder${b.flush ? " cs-flush" : ""}${b.wide ? " is-wide" : ""}">
        <div class="cs-video-frame" style="${frameStyle}">
          ${hasSrc ? `<video src="${b.src}" controls playsinline preload="metadata"${b.poster ? ` poster="${b.poster}"` : ""}${b.loop ? " muted loop" : ""}${b.title ? ` aria-label="${b.title}"` : ""} onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"></video>` : ""}
          <div class="cs-video-fallback"${hasSrc ? ' style="display:none"' : ""}>
            <span class="cs-video-play">▶</span>
          </div>
        </div>
        <div class="cs-video-caption">${b.label || "Video pending"}</div>
      </div>`;
  },

  // A live, interactive calculator: drag a slider for viewing distance,
  // watch the required letter height (and a scaled sample letter) update
  // in real time. legibleDistance ≈ letterHeight × factor.
  sizingCalculator(b) {
    const factor = b.factor || 0.3;
    const min = b.min || 3;
    const max = b.max || 30;
    const start = b.start || 12;
    return `
      <div class="cs-block cs-sizing-calc">
        ${b.heading ? `<h2>${b.heading}</h2>` : ""}
        ${b.body ? `<div class="intro">${paragraphs(b.body)}</div>` : ""}
        <div class="sc-widget" data-factor="${factor}">
          <div class="sc-visual">
            <span class="sc-letter" id="sc-letter">A</span>
            <div class="sc-baseline"></div>
          </div>
          <div class="sc-controls">
            <label for="sc-range">Reading distance</label>
            <input type="range" id="sc-range" min="${min}" max="${max}" step="1" value="${start}">
            <div class="sc-readout">
              <div><span class="sc-num" id="sc-distance">${start}</span><span class="sc-unit">m away</span></div>
              <span class="sc-eq">≈</span>
              <div><span class="sc-num" id="sc-height">${Math.round(start * factor * 100)}</span><span class="sc-unit">mm caps</span></div>
            </div>
          </div>
        </div>
      </div>`;
  },
  /* ======================================================================
     EDITORIAL CASE-STUDY BLOCKS (added Dec 2026 for the PANDA rewrite).
     Opt-in: other case studies don't use these, so nothing else changes.
     ====================================================================== */

  // Chapter opener — number, label, big heading, short lede. Starts each
  // stage of the story (Problem, Discovery, ...). Adds a ToC entry via
  // navLabel like any other block.
  chapter(b) {
    return `
      <div class="cs-block ed-chapter">
        <div class="ed-chapter-meta"><span class="ed-num">${b.num || ""}</span><span class="ed-label">${b.label || ""}</span></div>
        <h2 class="ed-chapter-title">${b.heading}</h2>
        ${b.lede ? `<p class="ed-lede">${b.lede}</p>` : ""}
      </div>`;
  },

  // One dominant statement, optionally with 2–3 supporting points.
  statement(b) {
    const pts = (b.points || []).map((p) => `<div class="ed-point"><div class="ed-point-k">${p.k}</div><div class="ed-point-t">${p.t}</div></div>`).join("");
    return `
      <div class="cs-block cs-flush ed-statement">
        ${b.label ? `<div class="ed-kicker">${b.label}</div>` : ""}
        <p class="ed-statement-text">${b.text}</p>
        ${pts ? `<div class="ed-points">${pts}</div>` : ""}
      </div>`;
  },

  // Two or more side-by-side lenses on the problem (e.g. student vs vendor).
  lenses(b) {
    const cols = b.items.map((c) => `
      <div class="ed-lens">
        <div class="ed-kicker">${c.label}</div>
        <h3>${c.title}</h3>
        <ul>${c.points.map((p) => `<li>${p}</li>`).join("")}</ul>
      </div>`).join("");
    return `<div class="cs-block cs-flush ed-lenses" style="--cols:${b.items.length}">${cols}</div>`;
  },

  // Large editorial figure. size: "wide" (container) | "full" (bleed) | "narrow".
  figure(b) {
    const size = b.size || "wide";
    const style = b.aspect ? ` style="aspect-ratio:${b.aspect}"` : "";
    return `
      <figure class="cs-block cs-flush ed-figure ed-${size}${b.frame ? " ed-framed" : ""}">
        <div class="ed-figure-media"${style}><img src="${b.src}" alt="${b.alt || ""}" loading="lazy" decoding="async" ${ED_FALLBACK}></div>
        ${b.caption ? `<figcaption>${b.label ? `<span class="ed-cap-label">${b.label}</span>` : ""}${b.caption}</figcaption>` : ""}
      </figure>`;
  },

  // Observation → Insight → Opportunity → Design response, one row per finding.
  insights(b) {
    const head = ["Observation", "What it revealed", "Opportunity", "Design response"];
    const rows = b.items.map((r, i) => `
      <div class="ed-ins-row">
        <div class="ed-ins-n">${String(i + 1).padStart(2, "0")}</div>
        ${[r.observation, r.insight, r.opportunity, r.response].map((c, j) => `<div class="ed-ins-cell${j === 3 ? " is-response" : ""}"><span class="ed-ins-mobile-k">${head[j]}</span>${c}</div>`).join("")}
      </div>`).join("");
    return `
      <div class="cs-block cs-flush ed-insights">
        <div class="ed-ins-head"><div></div>${head.map((h) => `<div>${h}</div>`).join("")}</div>
        ${rows}
        ${b.note ? `<p class="ed-note">${b.note}</p>` : ""}
      </div>`;
  },

  // Vertical cascade: needs → opportunities → priorities → direction.
  cascade(b) {
    const levels = b.levels.map((l, i) => `
      <div class="ed-cas-level">
        <div class="ed-kicker">${l.label}</div>
        <div class="ed-cas-items">${l.items.map((it) => `<span class="ed-cas-item${l.strong ? " is-strong" : ""}">${it}</span>`).join("")}</div>
      </div>${i < b.levels.length - 1 ? '<div class="ed-cas-arrow" aria-hidden="true">↓</div>' : ""}`).join("");
    return `<div class="cs-block cs-flush ed-cascade">${levels}</div>`;
  },

  // Horizontal journey of numbered steps (wraps on small screens).
  flow(b) {
    const steps = b.steps.map((s, i) => `
      <li class="ed-flow-step${s.key ? " is-key" : ""}">
        <span class="ed-flow-n">${String(i + 1).padStart(2, "0")}</span>
        <span class="ed-flow-t">${s.title}</span>
        ${s.body ? `<span class="ed-flow-b">${s.body}</span>` : ""}
      </li>`).join("");
    return `
      <div class="cs-block cs-flush ed-flow">
        ${b.heading ? `<h3 class="ed-sub">${b.heading}</h3>` : ""}
        <ol class="ed-flow-list">${steps}</ol>
        ${b.note ? `<p class="ed-note">${b.note}</p>` : ""}
      </div>`;
  },

  // Who does what, on which surface, around one shared order record.
  platforms(b) {
    const cols = b.columns.map((c) => `
      <div class="ed-plat">
        <div class="ed-kicker">${c.surface}</div>
        <h3>${c.title}</h3>
        <p>${c.why}</p>
        <ul>${c.tasks.map((t) => `<li>${t}</li>`).join("")}</ul>
      </div>`).join("");
    return `
      <div class="cs-block cs-flush ed-platforms">
        ${b.heading ? `<h3 class="ed-sub">${b.heading}</h3>` : ""}
        <div class="ed-plat-grid">${cols}</div>
        ${b.shared ? `<div class="ed-plat-shared"><span class="ed-kicker">Shared by both</span>${b.shared}</div>` : ""}
      </div>`;
  },

  // Before / after (or A / B) comparison with a one-line verdict.
  compare(b) {
    const side = (x, tag) => `
      <figure class="ed-cmp-side">
        <div class="ed-cmp-tag">${tag}</div>
        <div class="ed-cmp-media"${x.aspect ? ` style="aspect-ratio:${x.aspect}"` : ""}><img src="${x.src}" alt="${x.alt || ""}" loading="lazy" decoding="async" ${ED_FALLBACK}${x.fit ? ` style="object-fit:${x.fit}"` : ""}></div>
        <figcaption><strong>${x.label}</strong>${x.caption ? ` — ${x.caption}` : ""}</figcaption>
      </figure>`;
    return `
      <div class="cs-block cs-flush ed-compare">
        ${b.heading ? `<h3 class="ed-sub">${b.heading}</h3>` : ""}
        <div class="ed-cmp-grid"${b.cols ? ` style="grid-template-columns:${b.cols}"` : ""}>${side(b.before, b.beforeTag || "Before")}${side(b.after, b.afterTag || "After")}</div>
        ${b.verdict ? `<p class="ed-verdict">${b.verdict}</p>` : ""}
      </div>`;
  },

  // Design-decision story: annotated screen with numbered pins plus
  // Problem / Decision / Rationale / Trade-off / Result.
  decision(b) {
    const pins = (b.pins || []).map((p, i) => `<span class="ed-pin" style="left:${p.x}%;top:${p.y}%">${i + 1}</span>`).join("");
    const notes = (b.pins || []).map((p, i) => `<li><span class="ed-pin-n">${i + 1}</span>${p.label}</li>`).join("");
    const rows = [["Problem", b.problem], ["Decision", b.decision], ["Rationale", b.rationale], ["Trade-off", b.tradeoff], ["Result", b.result]]
      .filter((r) => r[1]).map((r) => `<div class="ed-dec-row"><div class="ed-dec-k">${r[0]}</div><div class="ed-dec-v">${r[1]}</div></div>`).join("");
    return `
      <div class="cs-block ed-decision">
        <div class="ed-dec-head"><span class="ed-num">${b.num}</span><h3>${b.title}</h3></div>
        ${!b.src ? "" : `<div class="ed-dec-shot${notes ? "" : " is-solo"}">
          <div class="ed-dec-media"${b.aspect || b.maxWidth ? ` style="${b.aspect ? `aspect-ratio:${b.aspect};` : ""}${b.maxWidth ? `max-width:${b.maxWidth}px;` : ""}"` : ""}><img src="${b.src}" alt="${b.alt || ""}" loading="lazy" decoding="async" ${ED_FALLBACK}>${pins}</div>
          ${notes ? `<ol class="ed-pin-list">${notes}</ol>` : ""}
        </div>`}
        <div class="ed-dec-rows">${rows}</div>
      </div>`;
  },

  // A task-based sequence of phone screens (2–4), larger than a gallery grid.
  phoneFlow(b) {
    const screens = b.screens.map((s, i) => `
      <figure class="ed-phone">
        <div class="ed-phone-media"><img src="${s.src}" alt="${s.alt || ""}" loading="lazy" decoding="async" ${ED_FALLBACK}></div>
        <figcaption><span class="ed-flow-n">${String(i + 1).padStart(2, "0")}</span>${s.caption}</figcaption>
      </figure>`).join("");
    return `
      <div class="cs-block cs-flush ed-phoneflow">
        <div class="ed-pf-head"><div class="ed-kicker">${b.label || "Workflow"}</div><h3 class="ed-sub">${b.heading}</h3>${b.body ? `<p>${b.body}</p>` : ""}</div>
        <div class="ed-pf-row" style="--n:${b.screens.length}">${screens}</div>
      </div>`;
  },

  // Desktop workflow: one main screen + 1–2 detail crops + short explanation.
  workflow(b) {
    const details = (b.details || []).map((d) => `
      <figure class="ed-wf-detail">
        <div class="ed-wf-detail-media"${d.aspect ? ` style="aspect-ratio:${d.aspect}"` : ""}><img src="${d.src}" alt="${d.alt || ""}" loading="lazy" decoding="async" ${ED_FALLBACK}${d.position ? ` style="object-position:${d.position}"` : ""}></div>
        <figcaption>${d.caption}</figcaption>
      </figure>`).join("");
    return `
      <div class="cs-block ed-workflow">
        <div class="ed-wf-text">
          <div class="ed-kicker">${b.label}</div>
          <h3 class="ed-sub">${b.heading}</h3>
          ${b.body ? `<p>${b.body}</p>` : ""}
          ${b.points ? `<ul class="ed-ticks">${b.points.map((p) => `<li>${p}</li>`).join("")}</ul>` : ""}
        </div>
        <figure class="ed-wf-main"><div class="ed-wf-main-media"${b.aspect ? ` style="aspect-ratio:${b.aspect}"` : ""}><img src="${b.src}" alt="${b.alt || ""}" loading="lazy" decoding="async" ${ED_FALLBACK}${b.position ? ` style="object-position:${b.position}"` : ""}></div>${b.caption ? `<figcaption>${b.caption}</figcaption>` : ""}</figure>
        ${details ? `<div class="ed-wf-details">${details}</div>` : ""}
      </div>`;
  },

  // Plain-text columns for outcomes: what was designed / delivered / still open.
  ledger(b) {
    const cols = b.columns.map((c) => `
      <div class="ed-led-col${c.muted ? " is-muted" : ""}">
        <div class="ed-kicker">${c.label}</div>
        <ul>${c.items.map((i) => `<li>${i}</li>`).join("")}</ul>
      </div>`).join("");
    return `<div class="cs-block cs-flush ed-ledger" style="--cols:${b.columns.length}">${b.heading ? `<h3 class="ed-sub">${b.heading}</h3>` : ""}<div class="ed-led-grid">${cols}</div></div>`;
  },

  // Author-only reminder for missing facts. Hidden on the live page;
  // visible only when the URL has ?draft (e.g. case-study.html?id=x&draft).
  todo(b) {
    return `<div class="cs-block cs-flush ed-todo" data-draft-only><span class="ed-kicker">Needs your input</span><p>${b.text}</p></div>`;
  },

  /* ---- added for the two Vitto case studies ---- */

  // The case in four lines, for someone who reads nothing else.
  brief(b) {
    return `
      <div class="cs-block cs-flush ed-brief">
        <h2 class="ed-sub">${b.heading}</h2>
        <dl>${b.items.map((i) => `<div><dt>${i.k}</dt><dd>${i.t}</dd></div>`).join("")}</dl>
      </div>`;
  },

  // Simple readable table. First cell of each row is its heading.
  dataTable(b) {
    return `
      <div class="cs-block cs-flush ed-table">
        <h3 class="ed-sub">${b.heading}</h3>
        ${b.intro ? `<p class="tb-intro">${b.intro}</p>` : ""}
        <table class="tw-table is-even">
          <thead><tr>${b.head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead>
          <tbody>${b.rows.map((r) => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map((c, i) => `<td data-k="${b.head[i + 1]}">${c}</td>`).join("")}</tr>`).join("")}</tbody>
        </table>
      </div>`;
  },

  // One phone, many states. Tabs swap the screen, a title and one line.
  // states: [{ group, label, src, alt, title, text }]
  stateScrubber(b) {
    const uid = "ss" + Math.abs([...(b.heading || "")].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7));
    const groups = [];
    b.states.forEach((s, i) => {
      let g = groups.find((x) => x.name === s.group);
      if (!g) groups.push((g = { name: s.group, items: [] }));
      g.items.push(i);
    });
    const tab = (i) => `<button type="button" role="tab" class="sw-tab" id="${uid}-t${i}" aria-controls="${uid}-p${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${b.states[i].label}</button>`;
    return `
      <div class="cs-block cs-flush ed-scrubber" data-switcher>
        <div class="sc-side">
          ${b.kicker ? `<div class="ed-kicker">${b.kicker}</div>` : ""}
          <h3 class="ed-sub">${b.heading}</h3>
          ${b.body ? `<p class="sc-intro">${b.body}</p>` : ""}
          <div role="tablist" aria-label="${b.heading}" class="sc-tabs">
            ${groups.map((g) => `<div class="sc-group" role="presentation"><span class="sc-group-k" aria-hidden="true">${g.name}</span><div class="sc-group-tabs" role="presentation">${g.items.map(tab).join("")}</div></div>`).join("")}
          </div>
        </div>
        <div class="sw-panels">
          ${b.states.map((s, i) => `
          <div role="tabpanel" class="sw-panel sc-panel${i === 0 ? " is-active" : ""}" id="${uid}-p${i}" aria-labelledby="${uid}-t${i}" tabindex="0">
            <div class="ed-phone-media" style="aspect-ratio:${b.aspect || "824/1560"}"><img src="${s.src}" alt="${s.alt || ""}" loading="lazy" decoding="async" ${ED_FALLBACK}></div>
            <div class="sc-cap"><strong>${s.title}</strong><span>${s.text}</span></div>
          </div>`).join("")}
        </div>
      </div>`;
  },

  // Full-width screen that changes with who is looking at it.
  // roles: [{ label, question, opens, src, alt }]
  roleSwitcher(b) {
    return `
      <div class="cs-block cs-flush ed-roles" data-switcher>
        <div role="tablist" aria-label="Choose a role" class="rl-tabs">
          ${b.roles.map((r, i) => `<button type="button" role="tab" class="sw-tab rl-tab" id="rl-t${i}" aria-controls="rl-p${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${r.label}</button>`).join("")}
        </div>
        <div class="sw-panels">
          ${b.roles.map((r, i) => `
          <div role="tabpanel" class="sw-panel${i === 0 ? " is-active" : ""}" id="rl-p${i}" aria-labelledby="rl-t${i}" tabindex="0">
            <div class="rl-text"><p class="rl-q">“${r.question}”</p><p class="rl-o">${r.opens}</p></div>
            <div class="ed-figure-media" style="aspect-ratio:${b.aspect || "1440/900"}"><img src="${r.src}" alt="${r.alt || ""}" loading="lazy" decoding="async" ${ED_FALLBACK}></div>
          </div>`).join("")}
        </div>
      </div>`;
  },

  // The same component in two products, side by side, with the reason they
  // differ. kind: "button" | "progress" | "status" (see TWIN_SAMPLES).
  systemTwins(b) {
    const items = b.items.map((t) => {
      const s = TWIN_SAMPLES[t.kind] || { app: "", dash: "" };
      return `
      <div class="tw-item">
        <h3 class="tw-label">${t.label}</h3>
        <div class="tw-pair">
          <div class="tw-side"><span class="tw-k">Borrower app</span><div class="tw-stage">${s.app}</div></div>
          <div class="tw-side"><span class="tw-k">Dashboard</span><div class="tw-stage">${s.dash}</div></div>
        </div>
        <p class="tw-why">${t.why}</p>
      </div>`;
    }).join("");
    const t = b.table;
    const table = t ? `
        <h3 class="ed-sub tw-table-h">${t.heading}</h3>
        <table class="tw-table">
          <thead><tr>${t.head.map((h) => (h ? `<th scope="col">${h}</th>` : `<td></td>`)).join("")}</tr></thead>
          <tbody>${t.rows.map((r) => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map((c, i) => `<td data-k="${t.head[i + 1]}">${c}</td>`).join("")}</tr>`).join("")}</tbody>
        </table>` : "";
    return `
      <div class="cs-block cs-flush ed-twins">
        ${items}
        ${table}
        ${b.close ? `<p class="ed-verdict">${b.close}</p>` : ""}
      </div>`;
  },
};

/* Tabs behaviour shared by stateScrubber and roleSwitcher: click, tap,
   arrow keys, Home and End. All panels are in the page from the start. */
function initSwitchers(root = document) {
  root.querySelectorAll("[data-switcher]").forEach((el) => {
    const tabs = [...el.querySelectorAll('[role="tab"]')];
    const panels = tabs.map((t) => el.querySelector("#" + t.getAttribute("aria-controls")));
    // Load the other screens once the first one is near, so switching is instant.
    const warm = () => panels.forEach((p) => p.querySelectorAll("img").forEach((im) => (im.loading = "eager")));
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((en) => { if (en.some((e) => e.isIntersecting)) { warm(); io.disconnect(); } }, { rootMargin: "400px" });
      io.observe(el);
    } else warm();
    const show = (i, focus) => {
      tabs.forEach((t, j) => {
        t.setAttribute("aria-selected", j === i);
        t.tabIndex = j === i ? 0 : -1;
        panels[j].classList.toggle("is-active", j === i);
      });
      if (focus) tabs[i].focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => show(i));
      t.addEventListener("keydown", (e) => {
        const go = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (go === undefined) return;
        e.preventDefault();
        show((go + tabs.length) % tabs.length, true);
      });
    });
  });
}
