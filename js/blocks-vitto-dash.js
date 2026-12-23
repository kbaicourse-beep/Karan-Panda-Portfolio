/* ==========================================================================
   BLOCKS-VITTO-DASH.JS — extra block types for the Vitto Dashboard case
   study, including the clickable prototype. Loaded after blocks-vitto.js.
   Styles are in css/vitto-dash.css.

   Every screen is a real export. Lender, borrower and staff names, phone
   numbers and loan IDs were replaced in the copies.
   ========================================================================== */

const VD = "images/vitto-dashboard/";

/* A screen that opens full size, so it can be read on a phone. */
const vdImg = (s, sizes = "") => `
  <a class="vd-img" href="${VD}${s.src}" target="_blank" rel="noopener" aria-label="Open full size: ${s.name || s.alt}">
    <img src="${VD}${s.src}" width="${s.w || 1440}" height="${s.h || 900}" alt="${s.alt}" loading="lazy" decoding="async" ${sizes}>
  </a>`;
const vdPair = (b) => `
  <div class="vd-pair${b.plain ? " is-plain" : ""}">${[["Before", b.before], ["After", b.after]].map(([k, s]) => `
    <figure class="${k === "After" ? "is-after" : ""}"><span class="vd-tag">${s.tag || k}</span>${vdImg(s)}<figcaption>${s.caption}</figcaption></figure>`).join("")}
  </div>`;

Object.assign(BLOCK_RENDERERS, {
  // One idea: a large screen, one headline, a few words.
  vdShot(b) {
    return `
      <div class="cs-block cs-flush va vd-shot">
        <div class="vd-shot-text"><h3>${b.heading}</h3><p>${b.body}</p></div>
        <figure>${vdImg(b.image)}${b.image.caption ? `<figcaption>${b.image.caption}</figcaption>` : ""}</figure>
      </div>`;
  },

  // Three cards, each led by a close-up of a real screen.
  vdCards(b) {
    return `
      <div class="cs-block cs-flush va vd-cards">
        ${b.heading ? vaHead(b) : ""}
        <ul>${b.items.map((c) => `<li>${vdImg({ w: 1080, h: 720, ...c.image })}<h${b.heading ? 4 : 3}>${c.title}</h${b.heading ? 4 : 3}>${c.quote ? `<p class="vd-q">${c.quote}</p>` : ""}<p>${c.text}</p></li>`).join("")}</ul>
        ${b.note ? `<p class="va-note">${b.note}</p>` : ""}
      </div>`;
  },

  // Before and after, side by side.
  vdCompare(b) {
    return `<div class="cs-block cs-flush va vd-compare">${vaHead(b)}${vdPair(b)}</div>`;
  },

  // A decision: the screens, then problem, options, choice, reason, price.
  vdDecision(b) {
    const parts = [["Problem", b.problem], ["Options", b.options], ["Choice", b.choice], ["Reason", b.reason], ["Trade-off", b.cost]];
    return `
      <div class="cs-block cs-flush va vd-decision">
        <h3><span>${b.num}</span>${b.title}</h3>
        ${b.before ? vdPair(b) : `<figure class="vd-single">${vdImg(b.image)}<figcaption>${b.image.caption}</figcaption></figure>`}
        <dl>${parts.map(([k, t]) => `<div class="${k === "Choice" ? "is-choice" : ""}"><dt>${k}</dt><dd>${t}</dd></div>`).join("")}</dl>
      </div>`;
  },

  // The structure before and after, as one diagram. Each row is one move.
  vdMap(b) {
    const box = (x) => `<li class="${x.on ? "is-new" : ""}"><b>${x.t}</b>${x.d ? `<span>${x.d}</span>` : ""}</li>`;
    return `
      <div class="cs-block cs-flush va vd-map">
        <div class="vd-map-k" aria-hidden="true"><span>Before</span><span></span><span>After</span></div>
        <ol>${b.rows.map((r) => `
          <li class="${r.same ? "is-same" : ""}">
            <h3>${r.module}</h3>
            <div class="vd-map-row">
              <div><span class="vd-side">Before</span><ul style="--n:${r.from.length}">${r.from.map(box).join("")}</ul></div>
              <p class="vd-how"><b>${r.how}</b><span>${r.why}</span></p>
              <div><span class="vd-side">After</span><ul style="--n:${r.to.length}">${r.to.map(box).join("")}</ul></div>
            </div>
          </li>`).join("")}</ol>
        ${b.note ? `<p class="va-note">${b.note}</p>` : ""}
      </div>`;
  },

  // Dated rounds with the screen from each.
  vdTimeline(b) {
    return `
      <div class="cs-block cs-flush va vd-time">
        <ol>${b.items.map((r, i) => `
          <li>
            <p class="vd-date"><time datetime="${r.iso}">${r.date}</time><span>Round ${i + 1}</span></p>
            ${vdImg(r.image)}
            <h3>${r.title}</h3><p>${r.text}</p>
          </li>`).join("")}</ol>
      </div>`;
  },

  // Numbers before and after, as a real table.
  vdCount(b) {
    return `
      <div class="cs-block cs-flush va vd-count">
        <table><caption>${b.caption}</caption>
          <thead><tr>${b.head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead>
          <tbody>${b.rows.map((r) => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td><td><b>${r[2]}</b></td></tr>`).join("")}</tbody>
        </table>
        <p class="va-note">${b.note}</p>
      </div>`;
  },

  vdProto(b) {
    return `
      <div class="cs-block cs-flush va vd-proto" data-proto>
        <div class="vp-tasks" role="group" aria-label="Pick a task to try">
          ${VP_TASKS.map((t, i) => `<button type="button" data-task="${i}" aria-pressed="false">${t.name}</button>`).join("")}
        </div>
        <p class="vp-hint" aria-live="polite"></p>
        <div class="vp-frame">
          <div class="vp-bar">
            <h3 class="vp-name"></h3>
            <div><button type="button" data-act="back">Back</button><button type="button" data-act="restart">Restart</button><button type="button" data-act="links" aria-pressed="false">Show links</button></div>
          </div>
          <div class="vp-view" tabindex="0" role="region" aria-label="Prototype screen, scrolls sideways on small screens"><div class="vp-stage"></div></div>
        </div>
        <p class="va-note">${b.note}</p>
      </div>`;
  },
});

/* ==========================================================================
   The prototype. Links are the ones set in the Figma prototype, as
   [x, y, width, height, target, name] on a 1440 × 900 screen.
   ========================================================================== */
const VP_AI = [[272, 12, 400, 40, "A2", "Ask Vitto AI"], [1352, 812, 56, 56, "A2", "Open Vitto AI"]];
const VP_SIDE = {
  insights: [[8, 133, 223, 40, "MI", "My insights"], [8, 175, 223, 40, "MO", "Management overview"], [8, 217, 223, 40, "OI", "Operations insights"], [0, 460, 239, 49, "LQ1", "Loan Origination System"], [0, 509, 239, 73, "M1", "Loan Management System"], [0, 582, 239, 49, "X9", "Payments"]],
  origin: [[0, 76, 239, 49, "MI", "Insights"], [8, 377, 223, 40, "L1", "Loan products"], [8, 419, 223, 40, "X3", "Loan drafts"], [8, 461, 223, 40, "LQ1", "Loan requests"], [8, 503, 223, 40, "L4", "Agreements"], [8, 545, 223, 40, "L6", "Rules engines"], [0, 593, 239, 73, "M1", "Loan Management System"], [0, 666, 239, 49, "X9", "Payments"]],
  manage: [[0, 76, 239, 49, "MI", "Insights"], [0, 320, 239, 49, "LQ1", "Loan Origination System"], [8, 450, 223, 40, "M1", "Active loans"], [8, 492, 223, 40, "X4", "Demands"], [8, 534, 223, 40, "X5", "Collections"], [8, 576, 223, 40, "X6", "Repayments"], [8, 618, 223, 40, "X7", "Ledger"], [8, 660, 223, 40, "X8", "Reports"], [0, 708, 239, 49, "X9", "Payments"]],
  pay: [[0, 76, 239, 49, "MI", "Insights"], [0, 320, 239, 49, "LQ1", "Loan Origination System"], [0, 369, 239, 73, "M1", "Loan Management System"]],
};
/* side: which sidebar links apply · page: height of the scrolling content ·
   over: the screen opens on top of the one before it */
const VP_SCREENS = {
  MI: { name: "My insights", alt: "The credit officer’s page. Four approvals, two documents to check and nine promises to pay are waiting, followed by this month’s totals and money sent.", side: "insights", page: 1718, links: [[1079, 103, 135, 40, "CE1", "Customise"], [1222, 103, 122, 40, "OV5", "Add card"], [505, 351, 83, 40, "R1", "Review approvals"], [882, 351, 72, 40, "LQ1", "Open documents to check"], [1247, 351, 72, 40, "X5", "Open promises to pay"]] },
  MO: { name: "Management overview", alt: "The credit head’s page. Growth, risk and collection figures for 14 branches, each marked better or worse than last month.", side: "insights", page: 2390, links: [[1222, 103, 122, 40, "OV5", "Add card"]] },
  OI: { name: "Operations insights", alt: "The branch manager’s page. Cards for today’s loan requests, reviews, documents, payments due and field officers, each with a link to its queue.", side: "insights", page: 2036, links: [[1222, 103, 122, 40, "OV5", "Add card"], [658, 631, 110, 40, "R1", "Open reviews"], [293, 1241, 122, 40, "X4", "Open demands"], [658, 1241, 140, 40, "X6", "Open repayments"], [1024, 1279, 132, 40, "X5", "Open collections, first EMI overdue"], [293, 1537, 132, 40, "X5", "Open collections, promises to pay"], [658, 1559, 140, 40, "X6", "Open repayments, auto-debit failures"], [1024, 1537, 126, 40, "X9", "Open payments"]] },
  CE1: { name: "Customise My insights", alt: "My insights being customised. Every card has a handle, move buttons and a menu above it.", side: "insights", links: [[1142, 118, 80, 40, "MI", "Cancel"], [496, 466, 83, 40, "R1", "Review approvals"], [873, 466, 72, 40, "LQ1", "Open documents to check"], [1238, 466, 72, 40, "X5", "Open promises to pay"]] },
  MIa: { name: "My insights, card added", alt: "My insights with a fourth card, Collected today vs target, and a message with an Undo button.", side: "insights", links: [[1079, 103, 135, 40, "CE1", "Customise"], [1222, 103, 122, 40, "OV5", "Add card"], [688, 305, 83, 40, "R1", "Review approvals"], [1247, 305, 72, 40, "LQ1", "Open documents to check"], [699, 469, 72, 40, "X5", "Open promises to pay"], [1247, 469, 72, 40, "X5", "Open collected today"]] },
  LQ1: { name: "Loan requests", alt: "Loan requests, 92 of them needing action, sorted by how long each has waited.", side: "origin" },
  R1: { name: "Loan request, Borrower A", alt: "One request for ₹50,000. Checks passed, what was asked for, a summary from Vitto AI and a timeline.", side: "origin", links: [[1226, 103, 118, 40, "R2", "Approve"]] },
  R2: { name: "Confirm the approval", alt: "A dialog: approve ₹50,000 for Borrower A? It says no money moves yet and that this can be undone for 10 minutes.", modal: true, links: [[896, 329, 40, 40, "R1", "Close"], [692, 539, 80, 40, "R1", "Cancel"], [784, 539, 152, 40, "R3", "Approve loan"]] },
  R3: { name: "Loan request, sanctioned", alt: "The request is approved. A green message says it is waiting in Payments, with Undo and Go to Payments buttons.", side: "origin", links: [[1094, 103, 72, 40, "R1", "Undo"], [1174, 103, 170, 40, "X9", "Go to Payments"]] },
  X3: { name: "Loan drafts", alt: "Nine applications started but not submitted, with what is missing from each.", side: "origin" },
  L1: { name: "Loan products", alt: "A table of loan products with type, repayment, amount range, interest and status.", side: "origin" },
  L4: { name: "Loan agreements", alt: "Agreement templates with version, signing method and status.", side: "origin" },
  L6: { name: "Rules engines", alt: "Three draft rules engines and a message that none of them is published yet.", side: "origin" },
  M1: { name: "Active loans", alt: "47 active loans with amount, tenure, interest and first EMI date.", side: "manage" },
  X4: { name: "Demands", alt: "Payments due this month: ₹18.4 lakh due, ₹2.10 lakh overdue, ₹12.9 lakh collected, then a list by borrower.", side: "manage" },
  X5: { name: "Collections", alt: "Overdue loans with days late, the agent following up and the next step.", side: "manage" },
  X6: { name: "Repayments", alt: "Money received, with how it was paid and whether it was received, part paid or bounced.", side: "manage" },
  X7: { name: "Ledger", alt: "Every rupee in and out by loan, with debit, credit and balance.", side: "manage" },
  X8: { name: "Reports", alt: "Six ready-made reports with download links.", side: "manage" },
  X9: { name: "Payments", alt: "Approved loans waiting to be sent to borrowers’ bank accounts, sent this month and failed.", side: "pay" },
  OV5: { name: "Add a card", alt: "A dialog listing cards that can be added, grouped by origination and collections.", over: true, links: [[1015, 115, 40, 40, "BACK", "Close"], [952, 700, 90, 40, "MIa", "Add Collected today vs target"]] },
  A2: { name: "Vitto AI", alt: "The Vitto AI panel with three suggested questions.", over: true, links: [[1367, 174, 32, 32, "BACK", "Close Vitto AI"], [1033, 351, 334, 32, "A3", "Why did disbursement drop in November?"], [1033, 391, 245, 32, "R1", "What needs me before 6 pm?"]] },
  A3: { name: "Vitto AI, answer", alt: "Vitto AI answers that disbursement has not dropped yet, names its source and lists what slowed it.", over: true, links: [[1367, 174, 32, 32, "BACK", "Close Vitto AI"], [1033, 621, 200, 32, "R1", "Show the 11 approvals"], [1033, 661, 254, 32, "MO", "Compare with November 2025"]] },
  A4: { name: "Vitto AI, check before sending", alt: "Vitto AI has drafted a payment reminder to nine borrowers and asks for confirmation.", over: true, links: [[1367, 174, 32, 32, "BACK", "Close Vitto AI"], [1055, 739, 183, 40, "A5", "Confirm and send"]] },
  A5: { name: "Vitto AI, sent", alt: "The reminder was sent to nine borrowers. An Undo button lasts nine more minutes.", over: true, links: [[1367, 174, 32, 32, "BACK", "Close Vitto AI"], [1245, 348, 122, 40, "A4", "Undo"], [1033, 571, 167, 32, "X5", "Show who replied"]] },
};
/* Each step: the screen you are on, the link to press, what to do. */
const VP_TASKS = [
  { name: "Approve a loan", steps: [["MI", "R1", "Press Review on “Approvals waiting for you”."], ["R1", "R2", "Read the checks, then press Approve."], ["R2", "R3", "No money moves yet. Press Approve loan."], ["R3", "X9", "Approved. Press Go to Payments."], ["X9", null, "Done. Sending the money is a separate step, with a typed code."]] },
  { name: "Follow the money", steps: [["OI", "X4", "Scroll to “EMIs due” and press Open demands."], ["X4", "X5", "What is due and what is late. Now open Collections."], ["X5", "X6", "Who is chasing each late payment. Now open Repayments."], ["X6", "X7", "What came in. Now open Ledger."], ["X7", null, "Done. Every rupee in and out, by loan."]] },
  { name: "Ask Vitto AI", steps: [["MI", "A2", "Press Ask Vitto AI at the top."], ["A2", "A3", "Pick the first question."], ["A3", "R1", "It corrects the question and names its source. Press Show the 11 approvals."], ["R1", null, "Done. It opened the work. Approving is still up to you."]] },
  { name: "Send a reminder", steps: [["A4", "A5", "You asked Vitto AI to remind everyone who promised to pay today. Check the message, then confirm."], ["A5", null, "Done. Nothing was sent until you confirmed, and you can still undo it."]] },
  { name: "Arrange your page", steps: [["MI", "OV5", "Press Add card."], ["OV5", "MIa", "Add “Collected today vs target”."], ["MIa", "CE1", "It’s on the page, with Undo. Now press Customise."], ["CE1", null, "Done. Every card can be moved, resized or removed where it is."]] },
];

function initProto(root) {
  const q = (s) => root.querySelector(s);
  const view = q(".vp-view"), stage = q(".vp-stage"), hint = q(".vp-hint"), nameEl = q(".vp-name");
  const src = (k) => `${VD}proto/${k}.webp`;
  const pct = (v, of) => `${(v / of) * 100}%`;
  let state = { base: "MI", over: null }, history = [], task = -1, step = 0;

  // The link the current task is waiting for, if we are on its screen.
  const next = () => {
    const s = task >= 0 && VP_TASKS[task].steps[step];
    return s && s[0] === (state.over || state.base) ? s : null;
  };

  function links(list, w, h, dx, dy, wanted) {
    let marked = false;
    return list.map(([x, y, bw, bh, to, name]) => {
      const mark = !marked && wanted && wanted[1] === to;
      if (mark) marked = true;
      return `<button type="button" class="vp-link${mark ? " is-next" : ""}" data-to="${to}" aria-label="${name}" style="left:${pct(x - dx, w)};top:${pct(y - dy, h)};width:${pct(bw, w)};height:${pct(bh, h)}"></button>`;
    }).join("");
  }

  function draw(moveFocus) {
    const key = state.base, s = VP_SCREENS[key], o = state.over && VP_SCREENS[state.over], now = next();
    const own = s.links || [], fixed = [...(s.side ? VP_SIDE[s.side].filter((l) => l[4] !== key) : []), ...(s.modal ? [] : VP_AI)];
    const wantBase = o ? null : now;
    // Mark one link only: the page's own comes before the sidebar's.
    const wantFixed = wantBase && own.some((l) => l[4] === wantBase[1]) ? null : wantBase;
    let html = `<div class="vp-base"${o ? " inert" : ""}><img src="${src(key)}" width="1440" height="900" alt="${s.alt}" decoding="async">`;
    if (s.page) {
      html += `<div class="vp-scroll" tabindex="0" role="region" aria-label="${s.name}, scrolls"><div style="aspect-ratio:1200/${s.page}"><img src="${src(key + "-page")}" width="1200" height="${s.page}" alt="" decoding="async">${links(own, 1200, s.page, 240, 64, wantBase)}</div></div><img class="vp-fab" src="${src("FAB")}" width="64" height="64" alt="">`;
    } else html += links(own, 1440, 900, 0, 0, wantBase);
    html += `${links(fixed, 1440, 900, 0, 0, wantFixed)}</div>`;
    if (o) html += `<div class="vp-over"><img src="${src(state.over)}" width="1440" height="900" alt="${o.alt}" decoding="async">${links(o.links, 1440, 900, 0, 0, now)}</div>`;
    stage.innerHTML = html;
    nameEl.textContent = (o || s).name;
    q('[data-act="back"]').disabled = !history.length;
    root.querySelectorAll("[data-task]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.task === task)));
    const t = task >= 0 && VP_TASKS[task];
    hint.innerHTML = t
      ? `<b>${step + 1} of ${t.steps.length}</b> ${now ? now[2] : "You’ve left the task. Press Back to return to it, or carry on exploring."}`
      : "Pick a task, or press anything on the screen.";
    if (moveFocus) view.focus({ preventScroll: true });
    // On a small screen, bring the next link into view inside the frame.
    const mark = stage.querySelector(".is-next");
    if (mark && view.scrollWidth > view.clientWidth + 1) {
      const m = mark.getBoundingClientRect(), v = view.getBoundingClientRect();
      view.scrollLeft += m.left + m.width / 2 - v.left - v.width / 2;
    }
  }

  function go(to) {
    const now = next();
    if (to === "BACK") { state = { base: state.base, over: null }; return draw(true); }
    history.push({ ...state, task, step });
    const s = VP_SCREENS[to];
    state = s.over ? { base: state.base, over: to } : { base: to, over: null };
    if (now && now[1] === to) step += 1;
    draw(true);
  }

  function start(i) {
    task = i; step = 0; history = [];
    const first = VP_TASKS[i].steps[0][0];
    state = VP_SCREENS[first].over ? { base: "MI", over: first } : { base: first, over: null };
    draw(false);
  }

  root.addEventListener("click", (e) => {
    const link = e.target.closest(".vp-link");
    if (link) return go(link.dataset.to);
    const t = e.target.closest("[data-task]");
    if (t) return start(+t.dataset.task);
    const act = e.target.closest("[data-act]");
    if (act) {
      const a = act.dataset.act;
      if (a === "links") act.setAttribute("aria-pressed", String(stage.classList.toggle("show-links")));
      else if (a === "restart") { if (task >= 0) start(task); else { state = { base: "MI", over: null }; history = []; draw(false); } }
      else if (history.length) { const h = history.pop(); state = { base: h.base, over: h.over }; task = h.task; step = h.step; draw(false); }
      return;
    }
    // Pressing beside a panel closes it. Elsewhere, show what can be pressed.
    if (e.target.closest(".vp-over")) return go("BACK");
    if (e.target.closest(".vp-stage")) {
      stage.classList.add("is-flash");
      setTimeout(() => stage.classList.remove("is-flash"), 700);
    }
  });
  root.addEventListener("keydown", (e) => { if (e.key === "Escape" && state.over) go("BACK"); });

  start(0);
}

/* Built only when it is close, so its images don't slow the page. */
window.addEventListener("load", () => {
  document.querySelectorAll("[data-proto]").forEach((el) => {
    if (!("IntersectionObserver" in window)) return initProto(el);
    const io = new IntersectionObserver((en) => { if (en.some((x) => x.isIntersecting)) { io.disconnect(); initProto(el); } }, { rootMargin: "800px" });
    io.observe(el);
  });
});
