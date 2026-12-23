/* ==========================================================================
   BLOCKS-VITTO.JS — extra block types for the Vitto App case study.
   Loaded after blocks.js and added to the same BLOCK_RENDERERS list. Only
   the "vitto-app" project uses them; styles are in css/vitto-app.css.

   Interface parts (buttons, fields, tags, cards) are drawn in HTML from the
   values in the app's Figma file, so they stay sharp at any size. Screens
   are real exports and are always shown whole.
   ========================================================================== */

const VA_ICON = {
  chev: '<svg class="ui-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5"/></svg>',
  info: '<svg class="ui-i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/></svg>',
  tick: '<svg class="ui-tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
};

/* ---- App parts, drawn from the Figma values ---- */
const VA_UI = {
  button: (t, k = "") => `<span class="ui-btn ${k}">${t}</span>`,
  field: ({ label, value, ph, state = "", help, chev, prefix }) => `
    <span class="ui-field ${state}">
      <span class="ui-label">${label}</span>
      <span class="ui-input">${prefix ? `<span class="ui-prefix">${prefix}</span>` : ""}<span class="${value ? "ui-val" : "ui-ph"}">${value || ph || ""}</span>${state === "is-focus" ? '<i class="ui-caret"></i>' : ""}${chev ? VA_ICON.chev : ""}</span>
      ${help ? `<span class="ui-help">${help}</span>` : ""}
    </span>`,
  tag: (t, fg, bg, pay) => `<span class="ui-tag${pay ? " is-pay" : ""}" style="color:${fg};background:${bg}">${t}</span>`,
  pill: (t, on) => `<span class="ui-pill${on ? " is-on" : ""}">${t}</span>`,
  check: (on) => `<span class="ui-check${on ? " is-on" : ""}">${on ? VA_ICON.tick : ""}</span>`,
  banner: (t, kind) => `<span class="ui-banner is-${kind}">${VA_ICON.info}<span>${t}</span></span>`,
  steps: (now) => `<ol class="ui-steps">${["Applied", "Pre-Credit", "Sanctioned", "Active"].map((s, i) => `<li class="${i < now ? "done" : i === now ? "now" : ""}"><i>${i < now ? VA_ICON.tick : i + 1}</i>${s}</li>`).join("")}</ol>`,
  emi: ({ tag, note, kind, pay, or }) => `
    <div class="ui-emi">
      <div class="ui-emi-top"><span>Loan ID:<b>xxxxxxxxxxxx</b></span>${tag}</div>
      <div class="ui-emi-mid"><strong>₹xxxx</strong><span>Due Date<b>May 15, 2025</b></span></div>
      ${VA_UI.banner(note, kind)}
      ${or ? '<div class="ui-or">or</div>' : ""}
      ${pay ? VA_UI.button("Pay Now") : ""}
    </div>`,
};
const VA_TAG = {
  due: VA_UI.tag("Due", "#FF6F3B", "#FDDBD6", true),
  overdue: VA_UI.tag("Overdue", "#B00020", "#FCE3EA", true),
  paid: VA_UI.tag("Paid", "#003B0B", "#A6E4AF", true),
  part: VA_UI.tag("Partially Paid", "#6B5707", "#FDEBA1", true),
};

/* ---- Page helpers ---- */
const vaImg = (s, cls = "") => `<img class="${cls}" src="images/vitto-app/${s.src}" width="${s.w}" height="${s.h}" alt="${s.alt || ""}" loading="lazy" decoding="async" ${ED_FALLBACK}>`;
const vaPhone = (s, i) => `
  <figure class="va-phone">
    <div class="va-screen">${vaImg(s)}${(s.pins || []).map((p) => `<span class="va-pin" style="left:${p.x}%;top:${p.y}%">${p.n}</span>`).join("")}</div>
    ${s.caption ? `<figcaption>${i === undefined ? "" : `<span class="va-n">${i + 1}</span>`}<span>${s.caption}</span></figcaption>` : ""}
  </figure>`;
const vaHead = (b) => `
  <header class="va-head">
    ${b.kicker ? `<span class="va-kicker">${b.kicker}</span>` : ""}
    <h3>${b.heading}</h3>
    ${b.body ? `<p>${b.body}</p>` : ""}
  </header>`;
const vaMoves = (list) => `<ul class="va-move-list">${list.map((m) => `<li><span class="va-from">${m.from}</span><span class="va-to"><span class="va-how">${m.how}</span> <b>${m.to}</b></span><span class="va-why">${m.why}</span></li>`).join("")}</ul>`;
const vaSpec = (rows) => `<dl class="va-spec">${rows.map((r) => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join("")}</dl>`;

Object.assign(BLOCK_RENDERERS, {
  // The change in the borrower's question, next to two whole screens.
  vShift(b) {
    return `
      <div class="cs-block cs-flush va va-shift">
        <div class="va-shift-text">
          ${b.sides.map((s) => `<div class="va-ask${s.on ? " is-on" : ""}"><span class="va-kicker">${s.label}</span><p>${s.ask}</p><span>${s.note}</span></div>`).join('<span class="va-down" aria-hidden="true"></span>')}
          <p class="va-line">${b.verdict}</p>
        </div>
        <div class="va-phones" style="--n:2;--w:230px">${b.screens.map((s) => vaPhone(s)).join("")}</div>
      </div>`;
  },

  // Three or four short facts on one row.
  vFacts(b) {
    return `<div class="cs-block cs-flush va va-facts">${vaHead(b)}<dl>${b.items.map((i) => `<div><dt>${i.k}</dt><dd>${i.t}</dd></div>`).join("")}</dl>${b.note ? `<p class="va-note">${b.note}</p>` : ""}</div>`;
  },

  // What the business was, what it is now. A real table, so each pair is
  // read together. Used on both Vitto pages.
  pivot(b) {
    return `
      <div class="cs-block cs-flush va va-pivot">
        <table>
          <caption>${b.caption}</caption>
          <thead><tr><td></td>${b.head.slice(1).map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead>
          <tbody>${b.rows.map((r) => `<tr><th scope="row">${r[0]}</th><td data-k="${b.head[1]}">${r[1]}</td><td data-k="${b.head[2]}">${r[2]}</td></tr>`).join("")}</tbody>
        </table>
      </div>`;
  },

  // Where each part of the old structure went, and the reason.
  vMoves(b) {
    return `<div class="cs-block cs-flush va va-moves">${vaHead(b)}${vaMoves(b.moves)}${b.note ? `<p class="va-note">${b.note}</p>` : ""}</div>`;
  },

  // The same, next to the screen before and the screen after.
  vStructure(b) {
    return `
      <div class="cs-block cs-flush va va-structure">
        <div class="va-phones" style="--n:2;--w:240px">${vaPhone(b.before)}${vaPhone(b.after)}</div>
        <div class="va-moves">${vaHead(b)}${vaMoves(b.moves)}</div>
      </div>`;
  },

  // The sidebar's modules and the question each one answers.
  loanPath(b) {
    return `
      <div class="cs-block cs-flush va va-path">
        ${vaHead(b)}
        <ol>${b.items.map((i) => `<li class="${i.key ? "is-key" : ""}"><b>${i.name}</b><span>${i.t}</span></li>`).join("")}</ol>
        ${b.note ? `<p class="va-note">${b.note}</p>` : ""}
      </div>`;
  },

  // Journey in four stages: the borrower's question leads, steps follow.
  vStages(b) {
    let n = 0;
    return `
      <div class="cs-block cs-flush va va-stages">
        <ol>${b.items.map((s) => `
          <li>
            <h3><span class="va-kicker">${s.name}</span>“${s.q}”</h3>
            <ol start="${n + 1}">${s.steps.map((t) => { n += 1; return `<li><span class="va-n" aria-hidden="true">${n}</span><div><b>${t[0]}</b><span>${t[1]}</span></div></li>`; }).join("")}</ol>
          </li>`).join("")}</ol>
        ${b.note ? `<p class="va-note">${b.note}</p>` : ""}
      </div>`;
  },

  // Decisions: the choice and its reason lead, the alternative and the
  // price sit beside them in a quieter column.
  vDecisions(b) {
    return `
      <div class="cs-block cs-flush va va-decisions">${b.items.map((d) => `
        <article>
          <div><h3>${d.title}</h3><p>${d.why}</p></div>
          <dl><div><dt>Instead of</dt><dd>${d.instead}</dd></div><div><dt>What it costs</dt><dd>${d.cost}</dd></div></dl>
        </article>`).join("")}</div>`;
  },

  // Secondary detail, closed until someone asks for it.
  vMore(b) {
    return `
      <details class="cs-block cs-flush va va-more">
        <summary><span><b>${b.label}</b><span>${b.hint}</span></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary>
        <div class="va-more-in">${b.blocks.map((x) => BLOCK_RENDERERS[x.type](x)).join("")}</div>
      </details>`;
  },

  // Information architecture: the way in, then five tabs and what they hold.
  vMap(b) {
    return `
      <div class="cs-block cs-flush va va-map">
        ${vaHead(b)}
        <div class="va-map-in"><span class="va-map-k">Way in</span><ol>${b.entry.map((e) => `<li>${e}</li>`).join("")}</ol></div>
        <div class="va-map-tabs">${b.tabs.map((t) => `
          <div class="va-map-tab${t.key ? " is-key" : ""}">
            <h4>${t.name}</h4><p>${t.job}</p>
            <ul>${t.items.map((i) => `<li>${i}</li>`).join("")}</ul>
          </div>`).join("")}</div>
        ${b.note ? `<p class="va-note">${b.note}</p>` : ""}
      </div>`;
  },

  // Colour: three ramps, neutrals, then meaning with measured contrast.
  vColour(b) {
    const ramp = (r) => `
      <div class="va-ramp${r.main ? " is-main" : ""}">
        <div class="va-ramp-k"><b>${r.name}</b><span>${r.use}</span></div>
        <div class="va-ramp-row">${r.steps.map((s) => `<span style="background:${s[1]};color:${s[2] ? "#fff" : "#000"}"${s[3] ? ' class="is-base"' : ""}><i>${s[0]}</i>${s[3] ? `<em>${s[1].toUpperCase()}</em>` : ""}</span>`).join("")}</div>
      </div>`;
    return `
      <div class="cs-block cs-flush va va-colour">
        ${vaHead(b)}
        <div class="va-colour-grid">
          <div>${b.ramps.map(ramp).join("")}</div>
          <div class="va-sem">
            <h4>${b.semTitle}</h4>
            <ul>${b.sem.map((s) => `<li>${VA_UI.tag(s.t, s.fg, s.bg, s.pay)}<span>${s.use}</span><span class="va-ratio${s.r < 4.5 ? " is-low" : ""}">${s.r.toFixed(2)}${s.r < 4.5 ? " low" : ""}</span></li>`).join("")}</ul>
            <p class="va-note">${b.semNote}</p>
          </div>
        </div>
      </div>`;
  },

  // Type: one big specimen and the scale as it is used.
  vType(b) {
    return `
      <div class="cs-block cs-flush va va-type">
        ${vaHead(b)}
        <div class="va-type-grid">
          <div class="va-type-big ui"><span aria-hidden="true">Aa</span><p>Noto Sans</p><div class="va-scripts">${b.scripts.map((s) => `<span lang="${s[2]}">${s[0]}<i>${s[1]}</i></span>`).join("")}</div></div>
          <table class="va-type-scale"><thead><tr><th scope="col">Sample</th><th scope="col">Style</th><th scope="col">Size / line</th></tr></thead>
          <tbody>${b.scale.map((s) => `<tr><td class="ui" style="font-size:${s.size}px;line-height:${s.lh}px;font-weight:${s.w}">${s.sample}</td><td>${s.name}</td><td>${s.size} / ${s.lh}</td></tr>`).join("")}</tbody></table>
        </div>
      </div>`;
  },

  // Layout frame, spacing, corners, elevation and icons in one panel.
  vLayout(b) {
    return `
      <div class="cs-block cs-flush va va-layout">
        ${vaHead(b)}
        <div class="va-layout-grid">
          <div class="va-tile va-frame"><h4>Frame</h4><div class="va-frame-d" aria-hidden="true"><span>16</span><b>380</b><span>16</span></div><p>${b.frame}</p></div>
          <div class="va-tile"><h4>Spacing</h4><div class="va-spaces">${b.spaces.map((s) => `<span><i style="height:${s * 2}px"></i>${s}</span>`).join("")}</div><p>${b.spaceNote}</p></div>
          <div class="va-tile"><h4>Corners</h4><div class="va-radii">${b.radii.map((r) => `<span><i style="border-top-left-radius:${r[0]}px"></i><b>${r[0]}</b>${r[1]}</span>`).join("")}</div><p>${b.radiusNote}</p></div>
          <div class="va-tile"><h4>Borders and elevation</h4><div class="va-elev"><span class="e0">Grey 300 line</span><span class="e1">Soft shadow</span></div><p>${b.elevNote}</p></div>
          <div class="va-tile va-icons"><h4>Icons</h4><div class="va-icon-img">${vaImg(b.nav)}</div><p>${b.iconNote}</p></div>
        </div>
      </div>`;
  },

  // Component library: every part with its variants and states.
  vLibrary(b) {
    const cell = (label, html, cls = "") => `<div class="va-c ${cls}"><div class="va-c-s">${html}</div><span>${label}</span></div>`;
    const row = (name, use, cells, cls = "") => `<section class="va-lib-row ${cls}"><div class="va-lib-k"><h4>${name}</h4><p>${use}</p></div><div class="va-lib-cells">${cells}</div></section>`;
    const U = VA_UI;
    return `
      <div class="cs-block cs-flush va va-library">
        ${vaHead(b)}
        <div class="va-lib ui">
          ${row("Button", b.use.button, cell("Primary", U.button("Apply Now")) + cell("Secondary", U.button("Pay Now", "is-line")) + cell("Disabled", U.button("Next", "is-off")))}
          ${row("Text field", b.use.field,
            cell("Empty", U.field({ label: "Loan amount", ph: "Enter amount", prefix: "₹" })) +
            cell("Focused", U.field({ label: "Loan amount", state: "is-focus", prefix: "₹" })) +
            cell("Filled", U.field({ label: "Loan amount", value: "50,000", prefix: "₹" })) +
            cell("Error", U.field({ label: "Loan amount", value: "25,000", prefix: "₹", state: "is-error", help: "Enter more than ₹50,000" })) +
            cell("Disabled", U.field({ label: "Loan amount", ph: "Enter amount", prefix: "₹", state: "is-off" })) +
            cell("Dropdown", U.field({ label: "Enter loan tenure", value: "24 months", chev: true })), "is-fields")}
          ${row("Selection", b.use.select, cell("Filter, on and off", U.pill("All", true) + U.pill("Active") + U.pill("Close")) + cell("Checkbox", U.check(false) + U.check(true)))}
          ${row("Banner", b.use.banner, cell("Heads-up", U.banner("Keep enough balance in your account.", "warn")) + cell("Error", U.banner("Your EMI is overdue.", "error")) + cell("Success", U.banner("EMI paid successfully.", "ok")))}
          ${row("Progress", b.use.steps, cell("Step two of four", U.steps(1), "is-wide"))}
        </div>
      </div>`;
  },

  // One card, five variants.
  vVariants(b) {
    const v = [
      ["Autopay on", { tag: VA_TAG.due, note: "The amount will be auto-debited via Autopay.", kind: "warn", pay: true, or: true }],
      ["Overdue", { tag: VA_TAG.overdue, note: "Your EMI is overdue. Pay soon to avoid extra charges.", kind: "error", pay: true }],
      ["Partly paid", { tag: VA_TAG.part, note: "We got part of your EMI. Please pay the rest soon.", kind: "warn", pay: true }],
      ["Paid", { tag: VA_TAG.paid, note: "EMI paid successfully. Thanks for staying on track!", kind: "ok" }],
    ];
    return `<div class="cs-block cs-flush va va-variants">${vaHead(b)}<div class="va-var-row ui">${v.map((x) => `<figure>${VA_UI.emi(x[1])}<figcaption>${x[0]}</figcaption></figure>`).join("")}</div></div>`;
  },

  // Annotated part or screen: labels left and right, joined by thin lines.
  // y is in px for the card and in % for a screen; reach is how far the
  // line runs into it, in px.
  vAnatomy(b) {
    const isCard = b.subject === "emi";
    const subject = isCard
      ? `<div class="ui">${VA_UI.emi({ tag: VA_TAG.due, note: "The amount will be auto-debited via Autopay. Keep enough balance in your account.", kind: "warn", pay: true, or: true })}</div>`
      : `<div class="va-screen">${vaImg(b.screen)}</div>`;
    let n = 0;
    const side = (list, cls) => `<ol class="va-an-side ${cls}" start="${n + 1}">${list.map((l) => { n += 1; return `<li style="--y:${l.y}${isCard ? "px" : "%"};--reach:${l.reach}px"><span class="va-an-pill"><b>${l.t}</b>${l.d ? `<span>${l.d}</span>` : ""}</span><i aria-hidden="true"></i></li>`; }).join("")}</ol>`;
    return `
      <div class="cs-block cs-flush va va-anatomy ${isCard ? "is-card" : "is-screen"}">
        ${vaHead(b)}
        <div class="va-an-stage">${side(b.left, "is-left")}<div class="va-an-mid">${subject}</div>${side(b.right, "is-right")}</div>
      </div>`;
  },

  // A workflow: what it is for, its screens in order, and how it behaves.
  // layout: "top" (screens under the heading) | "side" (text beside them).
  vWork(b) {
    const phones = `<div class="va-phones" style="--n:${b.screens.length};--w:${b.w || 200}px">${b.screens.map((s, i) => vaPhone(s, i)).join("")}</div>`;
    return `
      <div class="cs-block cs-flush va va-work is-${b.layout || "side"}">
        <div class="va-work-text">${vaHead(b)}${b.layout === "top" ? "" : vaSpec(b.spec)}</div>
        ${phones}
        ${b.layout === "top" ? vaSpec(b.spec) : ""}
      </div>`;
  },

  // Rows of how a flow behaves, on its own (used under the state switcher).
  vSpec(b) { return `<div class="cs-block cs-flush va va-specs">${vaSpec(b.rows)}</div>`; },

  // One loan page and the three ways a lender can answer.
  vLenders(b) {
    return `
      <div class="cs-block cs-flush va va-lenders">
        <div class="va-work-text">${vaHead(b)}${vaSpec(b.spec)}</div>
        ${vaPhone(b.screen)}
        <div class="va-lend-cards">${b.cards.map((c) => `<figure>${vaImg(c)}<figcaption>${c.caption}</figcaption></figure>`).join("")}</div>
      </div>`;
  },

  // A long form shown in two halves with numbered notes.
  vForm(b) {
    return `
      <div class="cs-block cs-flush va va-form">
        <div class="va-work-text">${vaHead(b)}<ol class="va-notes">${b.notes.map((n) => `<li><b>${n.k}</b><span>${n.t}</span></li>`).join("")}</ol></div>
        <div class="va-phones" style="--n:2;--w:250px">${b.screens.map((s) => vaPhone(s)).join("")}</div>
      </div>`;
  },

  // Close-ups of real screens, whole parts only, in a row of tiles.
  vTiles(b) {
    return `
      <div class="cs-block cs-flush va va-tiles">
        ${vaHead(b)}
        <div class="va-tile-row" style="--n:${b.items.length}">${b.items.map((t) => `<figure><div class="va-tile-m">${vaImg(t)}</div><figcaption><b>${t.title}</b><span>${t.text}</span></figcaption></figure>`).join("")}</div>
      </div>`;
  },

  // The finished product, in the order a borrower meets it.
  vFinal(b) {
    return `
      <div class="cs-block cs-flush va va-final">
        <div class="va-final-stage"><div class="va-phones" style="--n:${b.screens.length};--w:200px">${b.screens.map((s) => vaPhone(s)).join("")}</div></div>
      </div>`;
  },
});

/* Rows of phones scroll sideways on small screens. While one does, it can
   be reached and scrolled from the keyboard, and it has a name. */
function markScrollRows() {
  document.querySelectorAll(".va-phones").forEach((row) => {
    if (row.scrollWidth > row.clientWidth + 1) {
      row.tabIndex = 0;
      row.setAttribute("role", "region");
      row.setAttribute("aria-label", "Screens, scroll sideways");
    } else ["tabindex", "role", "aria-label"].forEach((a) => row.removeAttribute(a));
  });
}
window.addEventListener("load", markScrollRows);
window.addEventListener("resize", markScrollRows);
