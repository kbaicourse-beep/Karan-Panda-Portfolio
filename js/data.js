/* ==========================================================================
   DATA.JS — EVERYTHING ON THE SITE LIVES HERE.
   Change text by editing the quoted strings. Change images by editing the
   "images/xxx.jpg" paths (put your new file in the images/ folder first).
   See README.md for a full walkthrough.
   ========================================================================== */

/* ---------------------------------------------------------------------- */
/* SITE — global settings used on every page                              */
/* ---------------------------------------------------------------------- */
const SITE = {
  name: "Karan Panda",
  shortName: "KP.",
  role: "Product Designer",
  email: "kcreate.work@gmail.com",
  resumeFile: "assets/resume.pdf",
  copyrightName: "KARAN PANDA",

  nav: [
    { label: "Home", href: "index.html" },
    { label: "Work", href: "work.html" },
    { label: "About", href: "about.html" },
    { label: "Resume", href: "assets/resume.pdf", external: true, icon: true },
  ],

  // Social links shown in the footer. Swap for your real profile URLs.
  // "readcv" points at your resume PDF (opens it directly) rather than an
  // external read.cv profile — change it to a real read.cv URL any time
  // you set one up.
  links: {
    linkedin: "https://www.linkedin.com/in/karan-panda/",
    behance: "https://www.behance.net/im_karan",
    readcv: "assets/resume.pdf",
  },

  footerTagline: "Rethink. **Redo.** Realize.",
};

/* ---------------------------------------------------------------------- */
/* HOME PAGE                                                              */
/* ---------------------------------------------------------------------- */
const HOME = {
  kicker: "Hi, I'm",
  heroName: "KARAN",
  heroTagline: "aspiring **Product Designer** with a background in **Communication Design**",
  heroCta: "Explore Work",

  // Only UI/UX case studies are featured on the homepage. Branding and
  // illustration work still lives on the Work page — just not spotlighted
  // here. Add ids back to this list any time to bring a project back.
  featuredProjectIds: ["panda-print", "vitto-app", "vitto-dashboard", "rath-yatra", "grocery-wallet"],

  ctaHeading: "Interested in **seeing more?**",
  ctaButton: "Explore All Works",

  archiveHeading: "Archive",
  archiveTag: "Blogs",
  archive: [
    { title: "The Loan App That Has To Work Standing Up", tag: "[UX]", image: "images/vitto/VITTO-00-HOMEPAGE-ARCHIVE-TILE.jpg", href: "archive-post.html?id=vitto-loan-app", isNew: true },
    { title: "Process of Portfolio Building", tag: "[GEN]", image: "images/building-this-site/BUILDING-SITE-00-HOMEPAGE-ARCHIVE-TILE.jpg", href: "archive-post.html?id=building-this-site" },
    { title: "Pattachitra Painting", tag: "[PHOTO]", image: "images/patachitra/PATACHITRA-00-HOMEPAGE-ARCHIVE-TILE.jpg", href: "archive-post.html?id=patachitra" },
  ],
};

/* ---------------------------------------------------------------------- */
/* ABOUT PAGE                                                             */
/* ---------------------------------------------------------------------- */
const ABOUT = {
  eyebrow: "About Me",
  heading: "Products are only one part of who I am.",
  sub: "Everything outside design shapes how I think inside design.",
  portrait: "images/portrait.jpg",
  resumeBtn: "Download Resume ↗",

  intro: {
    hook: "I don't think design moves in a straight line.",
    eyebrow: "About",
    body: "I'm Karan Panda. I care more about why something works than how it looks — why a system quietly falls apart, why someone actually understands a screen versus just seeing it. I don't protect my first idea; I go back, question it, cut what doesn't hold, and rebuild with intention, because that's usually how I get to the better version, not a detour from it. I'm early in this, still learning — by working on real problems, watching people who think more clearly than I do, and getting things wrong somewhere that lets me actually learn from it. I go back before I move forward.",
  },

  lift: {
    heading: "I lift every day",
    body: "Home workouts keep me physically fit, mentally active, and ready for the creative challenges of every day.",
    image: "images/about/ABOUT-02-LIFT-ILLUSTRATION-DIPS.gif",
  },

  games: {
    eyebrow: "My Favorite Games",
    heading: "When I unplug, I play.",
    body: "Games inspire how I think about interaction, feedback, progression and emotion.",
    mobileLabel: "Most played on mobile",
    mobile: [
      { name: "Clash Royale", sub: "Supercell · Strategy & Tactics", icon: "images/game-icon-1.jpg" },
      { name: "Clash of Clans", sub: "Supercell · Strategy & Tactics", icon: "images/game-icon-2.jpg" },
    ],
    // Cover art for third-party games is copyrighted, so these use plain
    // placeholder covers instead of real box art. Swap in your own
    // screenshots any time — see the README for how.
    favorites: [
      { title: "Mortal Kombat 1", cover: "images/game-cover-1.jpg" },
      { title: "Marvel's Spider-Man", cover: "images/game-cover-2.jpg" },
    ],
  },

  art: {
    eyebrow: "Art",
    heading: "I draw at leisure.",
    body: "No user flows, no constraints — just shape, colour and story.",
    pieces: [
      { image: "images/art-wanderer.jpg", caption: "The Wanderer — Vector Serigraph, 2026" },
      { image: "images/art-solitary-drift.jpg", caption: "Solitary Drift — Digital Painting, 2025" },
      { image: "images/art-whispers.jpg", caption: "Whispers — Digital Painting, 2025" },
      { image: "images/art-panda-bloom.jpg", caption: "Organic Alignment — Vector Serigraph, 2026" },
    ],
  },

  honors: {
    eyebrow: "Industry Recognition",
    heading: "Honors & Credentials",
    items: [
      {
        title: "Google UX Design Certificate",
        body: "Completed Google's UX Design program, covering UX research, wireframing, prototyping, and design thinking.",
      },
      {
        title: "Top 10 Finalist — Graphic Design (2023)",
        body: "Recognized among India's Top 10 participants in the National Graphic Design competition.",
      },
      {
        title: "Fine Arts & Painting",
        body: "Awarded across multiple district and national-level painting competitions, building a strong foundation in visual storytelling and artistic expression.",
      },
      {
        title: "Industry Mentor Recognition",
        body: "Recognized by an industry mentor for excellent punctuality, integrity, and strong teamwork during a publishing-design internship.",
      },
    ],
  },

  resumeCtaText: "Looking for a more detailed CV layout?",
  resumeCtaBtn: "Download Full Resume (PDF)",
};

/* ---------------------------------------------------------------------- */
/* PROJECTS — the Work grid + every case study.                          */
/* Add a project: copy a whole { ... } block, give it a new unique "id",  */
/* and add that id to HOME.featuredProjectIds if you want it on the      */
/* homepage too. Remove a project: delete its whole block. Reorder:       */
/* cut/paste blocks up or down.                                          */
/* ---------------------------------------------------------------------- */
const PROJECTS = [
  {
    id: "panda-print",
    title: "PANDA",
    category: "Product Design / UX",
    badge: "Case Study",
    eyebrow: "Campus Print Coordination · 0→1 Product",
    description: "A print-ordering portal for college campuses. After about 20 conversations with students and print-shop owners, I redesigned my first app concept into a no-install web portal that checks whether a shop can do the job before a student travels.",
    thumbnail: "images/panda-print/PANDA-01-THUMBNAIL.jpg",
    year: "2026",
    tall: false,
    homeOutcome: {
      label: "What Changed",
      stat: null,
      text: "Moved from an install-first app to a no-install portal built around a capability check, a plain-language spec, a test print and a shop-side queue.",
    },
    caseStudy: {
      tag: "Case Study",
      indexLabel: "[02]",
      tagline: "Know before you go.",
      heroImage: "images/panda-print/PANDA-02-HERO.jpg",
      heroLayout: "editorial",
      editorialHero: {
        headline: "Know before you go: campus printing without the guesswork.",
        summary: "Students on campus find out a print shop can’t do their job only after they’ve travelled there, usually the night before a deadline. PANDA is a web portal that reads the file, turns it into a spec in plain language, and shows only the shops that can actually print it. I designed it end to end, in two versions: a native app first, then the portal that replaced it.",
        image: "images/panda-print/PANDA-41-FIND-A-SHOP-CAPABILITY.jpg",
        aspect: "1920/1088",
        alt: "PANDA portal ‘Find a print shop’ screen: shop cards marked ‘Can do this’ or ‘Can’t fulfil’ for the current file, with walking time and a note that all shops are Nirma-verified",
        caption: "The core idea in one screen: shops are matched to the file before anyone leaves the room.",
      },
      meta: [
        { label: "Role", val: "Solo product designer" },
        { label: "Platform", val: "Responsive web portal (V1: native app)" },
        { label: "Scope", val: "Research · Strategy · UX · UI · Prototype" },
        { label: "Timeline", val: "6 weeks, part-time" },
        { label: "Tools", val: "Figma · Figma Make" },
        { label: "Status", val: "Concept prototype, not launched" },
      ],
      blocks: [
        /* ================= 01 PROBLEM ================= */
        {
          type: "chapter",
          num: "01",
          label: "The problem",
          navLabel: "Problem",
          navTime: "01",
          heading: "On campus, print jobs fail before they reach the printer.",
          lede: "The night before a submission, a student calls a print shop and hears “ho jayega”, it’ll get done. She takes an auto, gets there, and finds the shop has no A3 colour, or the binder is broken, or nobody understood what she asked for. Then she tries the next shop.",
        },
        {
          type: "figure",
          src: "images/panda-print/PANDA-03-HERO-VISUAL-APP-PORTAL.jpg",
          aspect: "1672/941",
          alt: "A student holding a phone showing the first PANDA app in a classroom, with a ‘Deadline tomorrow’ reminder",
          label: "Context",
          caption: "Printing peaks around deadlines, when there’s the least time to recover from a wasted trip. (Concept visual of the first version.)",
        },
        {
          type: "lenses",
          items: [
            {
              label: "The student",
              title: "Commits before she can check.",
              points: [
                "Can’t confirm what a shop can print until she’s standing at the counter.",
                "Knows what she’s making (a poster, a thesis) but not the shop’s words for it: GSM, sides, binding.",
                "Sees the result only after the whole batch is printed and paid for.",
              ],
            },
            {
              label: "The print-shop owner",
              title: "Guesses at orders under pressure.",
              points: [
                "Orders arrive scattered across WhatsApp, calls and pen drives.",
                "Specs are missing or vague, so he fills the gaps himself.",
                "Rush hours before deadlines turn small misunderstandings into reprints.",
              ],
            },
          ],
        },
        {
          type: "statement",
          label: "The real problem",
          text: "It wasn’t speed. It was uncertainty: nobody could confirm, before committing, that a job would come out right.",
          points: [
            { k: "Capability", t: "Can this shop do this job today?" },
            { k: "Language", t: "Can I describe the job the way the shop needs it?" },
            { k: "Proof", t: "Can I see it before the whole batch is printed?" },
          ],
        },

        /* ================= 02 DISCOVERY ================= */
        {
          type: "chapter",
          num: "02",
          label: "Discovery",
          navLabel: "Discovery",
          navTime: "02",
          heading: "I spent most of the project listening.",
          lede: "I spoke with around 20 people: about 15 students from different departments, plus owners of print shops near campus. These were informal, semi-structured conversations, not a survey. I didn’t record exact counts for each finding, so this page reports recurring themes rather than percentages.",
        },
        {
          type: "todo",
          text: "Confirm the exact number of conversations and who they were with, and add 2–3 short, anonymised quotes from your notes. Remove this note once done.",
        },
        {
          type: "figure",
          size: "narrow",
          src: "images/panda-print/PANDA-05-PERSONA-MOOD-BOARD-PHOTO.jpg",
          aspect: "1200/760",
          alt: "Three composite personas: Ananya Rao, a hostel student in architecture; Priya Nair, a first-year MBA student; and Suresh Patel, a campus print-shop owner",
          label: "Personas",
          caption: "Three composite personas drawn from the conversations. Names and quotes are representative, not individual participants.",
        },
        {
          type: "insights",
          items: [
            {
              observation: "Students called ahead, heard “ho jayega”, travelled, and found the shop couldn’t do the job.",
              insight: "A shop’s capability is invisible until you’re at the counter.",
              opportunity: "Make capability visible before the trip.",
              response: "Shops are matched to the file: “Can do this” or “Can’t fulfil”.",
            },
            {
              observation: "Students described jobs by how they should look; owners asked about GSM, sides and binding.",
              insight: "The two sides don’t share a vocabulary.",
              opportunity: "Translate intent into a spec.",
              response: "Upload first. PANDA reads the file and suggests settings in plain language, with a Hindi toggle.",
            },
            {
              observation: "Mistakes like the wrong orientation or page size were spotted only after the full batch was printed.",
              insight: "There’s no checkpoint between ordering and output.",
              opportunity: "Add a cheap proof where mistakes are expensive.",
              response: "A recommended, skippable test print for posters and large formats.",
            },
            {
              observation: "Owners juggled orders across chats, calls and pen drives, and rush hours made it worse.",
              insight: "If the shop side stays chaotic, the student side breaks too.",
              opportunity: "Give shops one queue and a way to say what’s working today.",
              response: "A shop dashboard whose equipment toggles feed the student-side capability check.",
            },
          ],
          note: "Themes from my conversation notes. Each row reads left to right, from what I heard to what I designed.",
        },

        /* ================= 03 OPPORTUNITY ================= */
        {
          type: "chapter",
          num: "03",
          label: "Opportunity",
          navLabel: "Opportunity",
          navTime: "03",
          heading: "Remove the guesswork before anyone commits.",
          lede: "Every theme pointed to the same moment: the gap between deciding to print and finding out whether it will work. PANDA’s job is to close that gap for the student, without adding work for the shop.",
        },
        {
          type: "cascade",
          levels: [
            { label: "What people needed", items: ["Know a shop can do it", "Describe the job without jargon", "See it before the batch", "Keep shop orders in one place"] },
            { label: "What the product had to do", items: ["Capability check", "Plain-language spec", "Proof step", "Shop-side queue"] },
            { label: "Direction", strong: true, items: ["A no-install web portal built around one question: can this shop print this file, the way I need it?"] },
          ],
        },

        /* ================= 04 STRUCTURE ================= */
        {
          type: "chapter",
          num: "04",
          label: "Structuring the experience",
          navLabel: "Structure",
          navTime: "04",
          heading: "One order, two sides.",
          lede: "The first version mapped a linear app flow. For the portal, I restructured it around the order itself: the student builds the spec, the shop works from the same record, and the test print passes between them.",
        },
        {
          type: "figure",
          src: "images/panda-print/PANDA-06-V1-FLASH-PRINTING-HOME.jpg",
          aspect: "1536/1024",
          alt: "User flow for the first PANDA app: get started, upload and set up, place order, track order, and profile and support",
          label: "V1 flow",
          caption: "The first version’s flow: get started → upload and set up → place order → track → profile.",
        },
        {
          type: "flow",
          heading: "The portal journey",
          steps: [
            { title: "Upload", body: "Drop one or more files. No account wall, no install." },
            { title: "Describe", body: "Say what it is; PANDA suggests the settings." },
            { title: "Match a shop", body: "Only shops that can do this file can be selected.", key: true },
            { title: "Confirm", body: "Ready time and a pickup QR code." },
            { title: "Approve proof", body: "If a test print was requested, approve it or ask for a reprint.", key: true },
            { title: "Collect", body: "Show the QR at the counter." },
          ],
          note: "Highlighted steps are where the portal removes uncertainty that the first version left in place.",
        },
        {
          type: "platforms",
          heading: "Who does what, where",
          columns: [
            {
              surface: "Student · web on phone or laptop",
              title: "Order with confidence",
              why: "A link works the night before a deadline. Nothing to install.",
              tasks: ["Upload and configure files", "Match a capable shop", "Approve a test print", "Track and collect", "Group orders, gallery, urgent mode"],
            },
            {
              surface: "Print shop · web dashboard",
              title: "Run the counter",
              why: "One queue instead of chats, calls and pen drives.",
              tasks: ["Accept and track orders", "Toggle equipment and stock", "Upload test-print photos", "Handle issues", "See an end-of-day summary"],
            },
          ],
          shared: "Both sides work from one order record: the spec the student set, the shop’s equipment status and the test-print photo. That’s what makes the capability check honest.",
        },

        /* ================= 05 EXPLORATION ================= */
        {
          type: "chapter",
          num: "05",
          label: "Exploration",
          navLabel: "Exploration",
          navTime: "05",
          heading: "Version one was an app. It answered the wrong question well.",
          lede: "I started on paper, moved to wireframes, and built the first version as a native app prototype in Figma. It made ordering faster. Looking back at it against the research, it optimised for the closest shop, not the right one.",
        },
        {
          type: "compare",
          beforeTag: "Paper",
          afterTag: "Wireframes",
          before: {
            src: "images/panda-print/PANDA-07-PAPER-PROTOTYPE-EARLY-SKETCHES.jpg",
            aspect: "1448/1086",
            alt: "Paper sketches of PANDA app screens pinned to a corkboard",
            label: "Paper sketches",
            caption: "quick screen ideas, pinned up so I could rearrange the flow",
          },
          after: {
            src: "images/panda-print/PANDA-08-LOW-FIDELITY-WIREFRAMES-SHOP.jpg",
            aspect: "1600/1000",
            alt: "Low- to mid-fidelity wireframes of the PANDA mobile app on a dark background",
            label: "Wireframes",
            caption: "the flow made concrete: upload, shop choice, confirmation, tracking",
          },
        },
        {
          type: "phoneFlow",
          label: "V1 mobile · Task 1",
          heading: "Find a shop",
          body: "Home led with a quick-print action. Shops were listed by distance, wait time and queue load, with a profile for each.",
          screens: [
            { src: "images/panda-print/PANDA-09-V1-APP-HOME-FLASH.jpg", alt: "V1 app home with a Quick Print Now card and active orders", caption: "Home and quick print" },
            { src: "images/panda-print/PANDA-10-V1-APP-NEARBY-SHOP.jpg", alt: "V1 nearby shops screen with a map and shops sorted by distance and wait time", caption: "Nearby shops, by distance" },
            { src: "images/panda-print/PANDA-14-V1-APP-SHOP-PROFILE.jpg", alt: "V1 shop profile screen", caption: "Shop profile" },
          ],
        },
        {
          type: "phoneFlow",
          label: "V1 mobile · Task 2",
          heading: "Order and track",
          body: "Upload, set options, confirm, then follow the order live until pickup.",
          screens: [
            { src: "images/panda-print/PANDA-11-V1-APP-ORDER-UPLOAD.jpg", alt: "V1 upload document screen", caption: "Upload" },
            { src: "images/panda-print/PANDA-12-V1-APP-ORDER-CONFIRMATION.jpg", alt: "V1 order confirmation screen", caption: "Confirmation" },
            { src: "images/panda-print/PANDA-13-V1-APP-LIVE-ORDER.jpg", alt: "V1 live order tracking screen", caption: "Live order" },
          ],
        },
        {
          type: "videoPlaceholder",
          src: "images/panda-print/PANDA-26-V1-APP-FULL-WALKTHROUGH.mp4",
          poster: "images/panda-print/PANDA-26-V1-APP-POSTER.jpg",
          title: "Walkthrough of the first PANDA app prototype",
          aspect: "400/808",
          maxWidth: 340,
          flush: true,
          label: "V1 prototype walkthrough (Figma).",
        },
        {
          type: "compare",
          heading: "The turning point",
          cols: "minmax(0, 0.42fr) minmax(0, 1fr)",
          beforeTag: "Version 1",
          afterTag: "Portal",
          before: {
            src: "images/panda-print/PANDA-10-V1-APP-NEARBY-SHOP.jpg",
            aspect: "438/760",
            alt: "V1 nearby shops list sorted by distance and wait time",
            label: "Which shop is closest?",
            caption: "ranked by distance, wait and load",
          },
          after: {
            src: "images/panda-print/PANDA-41-FIND-A-SHOP-CAPABILITY.jpg",
            aspect: "1920/1088",
            alt: "Portal shop finder showing which shops can or can’t fulfil the current file",
            label: "Which shop can do this?",
            caption: "matched to the file’s spec, distance second",
          },
          verdict: "A nearby shop that can’t print A3 colour is still a wasted trip. The portal flips the order of the question.",
        },

        /* ================= 06 DECISIONS ================= */
        {
          type: "chapter",
          num: "06",
          label: "Key design decisions",
          navLabel: "Decisions",
          navTime: "06",
          heading: "Four decisions shaped the portal.",
          lede: "Each one traces back to a theme from the conversations, and each one cost something.",
        },
        {
          type: "decision",
          num: "6.1",
          title: "Capability before distance",
          src: "images/panda-print/PANDA-41-FIND-A-SHOP-CAPABILITY.jpg",
          aspect: "1920/1088",
          alt: "Find a print shop screen with numbered annotations",
          pins: [
            { x: 24.5, y: 26.5, label: "Each card answers one question first: can this shop do this file?" },
            { x: 58.5, y: 19, label: "A trust line: every listed shop is verified for the campus." },
            { x: 26, y: 43.8, label: "What the shop offers and how far it is, as secondary detail." },
            { x: 67.5, y: 47.8, label: "“Select shop” appears only on shops that can fulfil the order." },
          ],
          problem: "Version one ranked shops by distance and queue. A close shop that can’t do the job still costs a trip.",
          decision: "Match shops against the file’s spec before anything else. Each card says “Can do this” or “Can’t fulfil”, and only matching shops can be chosen.",
          rationale: "The failure students described was capability, not distance. Distance stays visible, but it no longer decides the ranking.",
          tradeoff: "The badge is only as honest as the shop’s data. If equipment status goes stale, the check misleads, which is why the shop dashboard has equipment toggles.",
          result: "Designed and prototyped end to end. Not yet tried with live shop data.",
        },
        {
          type: "decision",
          num: "6.2",
          title: "Start with the file, speak plainly",
          src: "images/panda-print/PANDA-29-PORTAL-CONFIGURE-FILES.jpg",
          aspect: "1890/796",
          alt: "Configure your prints screen with numbered annotations",
          pins: [
            { x: 20.8, y: 25, label: "Several files in one order, each with its own settings." },
            { x: 33.5, y: 46, label: "PANDA reads the file first: pages, format, size." },
            { x: 26.8, y: 58.5, label: "“What is this?” asks for intent, then fills in sensible defaults." },
            { x: 27.8, y: 91, label: "Suggestions are labelled as suggestions, and stay editable." },
            { x: 51.6, y: 19, label: "A Hindi toggle for students and owners more comfortable in Hindi." },
            { x: 80, y: 43, label: "A running total, with the final price confirmed at the shop." },
          ],
          problem: "Students know what they’re making, not what it’s called at the counter. Version one handed them a form full of print terms.",
          decision: "Begin with the upload. PANDA reads the file, asks what it is (document, poster or thesis) and suggests settings in plain words, like “For this file, we’d suggest A3”.",
          rationale: "Intent is easy to state; specs are not. Translating one into the other is where the misunderstandings started.",
          tradeoff: "Suggestions can be wrong, and the flow is longer than a single form. Every default stays editable, and the file details stay visible so the student can sanity-check them.",
          result: "One flow now handles multiple files with a shared summary, in English or Hindi.",
        },
        {
          type: "decision",
          num: "6.3",
          title: "A test print where mistakes are expensive",
          src: "images/panda-print/PANDA-17-PLAIN-LANGUAGE-ORDER-WIZARD - Copy (3).jpg",
          aspect: "1388/620",
          alt: "Test print recommendation card with numbered annotations",
          pins: [
            { x: 28, y: 50.5, label: "Recommended only when a redo is costly, with the reason given." },
            { x: 24.4, y: 56.5, label: "Always skippable: a rush shouldn’t be blocked." },
            { x: 38.2, y: 56.5, label: "Approve in person, or in the app from the shop’s photo." },
            { x: 26.6, y: 27, label: "Paper weight is explained in words (Lightweight, Card stock), with a help icon." },
          ],
          problem: "Mistakes like the wrong orientation or page size were spotted only after the whole batch was printed.",
          decision: "Recommend a single test print for posters and large formats. The shop uploads a photo; the student approves it or asks for a reprint before the batch runs.",
          rationale: "One sheet is cheap. A reprinted batch costs the student money and the shop paper and time.",
          tradeoff: "It adds a wait. A hard gate would frustrate people in a hurry, so it’s a recommendation, not a requirement.",
          result: "The proof step connects both sides of the order: request, shop photo, approval.",
        },
        {
          type: "decision",
          num: "6.4",
          title: "From app to web portal",
          src: "images/panda-print/PANDA-16-CAPABILITY-FINDER-HIGH-FIDELITY.jpg",
          aspect: "1920/1180",
          maxWidth: 940,
          alt: "Portal home screen asking ‘What are you printing today?’ with an upload area, top-rated shops nearby and recent orders",
          problem: "Version one was a native app. Most students print occasionally, in bursts around deadlines, and an install is a real cost the night before a submission.",
          decision: "Rebuild PANDA as a responsive web portal: open a link, drop the file, continue. The shop side runs in the browser too.",
          rationale: "My own analysis of how often and when people print. I haven’t tested this with users yet.",
          tradeoff: "A website loses some things an app gets for free, such as push notifications and a home-screen icon. Order updates have to work inside the portal.",
          result: "The same core flow on any device, with nothing to install on either side.",
        },

        /* ================= 07 FINAL EXPERIENCE ================= */
        {
          type: "chapter",
          num: "07",
          label: "The portal",
          navLabel: "Portal",
          navTime: "07",
          heading: "The finished prototype, task by task.",
          lede: "These screens are from the working prototype, grouped by what someone is trying to do.",
        },
        {
          type: "todo",
          text: "The portal is shown on desktop only. If you design or export its mobile layouts, add them here as a phoneFlow block.",
        },
        {
          type: "workflow",
          label: "Student · Start",
          heading: "Start from the file",
          body: "Home asks one question and offers the shortcuts students reach for most.",
          points: ["Drop several files at once", "Reorder a past print or book a specialty slot", "Top-rated shops nearby, already matched"],
          src: "images/panda-print/PANDA-28-PORTAL-EMPTY-STATE.jpg",
          aspect: "1890/796",
          alt: "New order screen with an empty state: ‘No files yet’ and an Add files from device button",
          caption: "New order, before any files are added.",
          details: [
            { src: "images/panda-print/PANDA-36-URGENT-MODE-HOME.jpg", aspect: "1400/796", position: "left top", alt: "Portal home in urgent mode asking ‘What do you need printed, fast?’", caption: "Urgent mode reframes home for jobs due within the hour." },
          ],
        },
        {
          type: "workflow",
          label: "Student · Pick up",
          heading: "Confirm, proof, collect",
          body: "After choosing a shop, the student gets a ready time and a pickup code. If they asked for a test print, the order waits for their approval.",
          points: ["Ready time and pickup QR", "Shop uploads a photo of the test print", "Approve or ask for a reprint"],
          src: "images/panda-print/PANDA-42-PORTAL-CONFIRMATION-PICKUP.jpg",
          aspect: "1920/1016",
          alt: "Confirmation screen with the shop name, ready time, total and a pickup QR code",
          caption: "Confirmation with the pickup QR.",
          details: [
            { src: "images/panda-print/PANDA-30-PORTAL-WAITING-TEST-PRINT.jpg", aspect: "1400/796", position: "center top", alt: "Confirmation screen waiting on the test print photo from the shop", caption: "Waiting for the shop’s test-print photo." },
            { src: "images/panda-print/PANDA-31-PORTAL-TEST-PRINT-NOTIFICATION.jpg", aspect: "1400/796", position: "right top", alt: "Notification panel with test prints ready for review and Approve or Ask for reprint buttons", caption: "Approve, or ask for a reprint, from the notification." },
          ],
        },
        {
          type: "workflow",
          label: "Student · Together",
          heading: "Print as a class",
          body: "One person creates a batch, locks a shop and shares a code. Classmates join and add their files; everyone picks up from one place.",
          points: ["Join with a code or QR", "Live count of who’s joined", "Flags anyone whose spec is still pending"],
          src: "images/panda-print/PANDA-33-GROUP-ORDER-COLLECTING.jpg",
          aspect: "1890/796",
          alt: "Group order screen showing batch code PANDA-294, the locked shop, a collecting progress bar and a list of who has joined",
          caption: "A batch collecting files before its deadline.",
          details: [
            { src: "images/panda-print/PANDA-32-GROUP-ORDER-SETUP.jpg", aspect: "1400/796", position: "center top", alt: "Group order setup asking what kind of jobs the batch will need", caption: "Setting up a batch, step 1 of 4." },
          ],
        },
        {
          type: "workflow",
          label: "Student · Reuse",
          heading: "Borrow a spec that worked",
          body: "A gallery of past prints from campus, each with the paper and finish that worked and why. One tap copies the spec into a new order.",
          points: ["Filter by department", "“Use this spec” copies the settings", "Warns if your chosen shop can’t match it"],
          src: "images/panda-print/PANDA-34-GALLERY.jpg",
          aspect: "1890/796",
          alt: "Reference gallery with approved print examples from different departments",
          caption: "The reference gallery.",
          details: [
            { src: "images/panda-print/PANDA-35-GALLERY-USE-THIS-SPEC.jpg", aspect: "1400/796", position: "center top", alt: "Gallery card showing the spec for a pharmacology poster, a Use this spec link and a warning that the current shop doesn’t offer colour", caption: "The capability check carries into the gallery." },
          ],
        },
        {
          type: "workflow",
          label: "Print shop",
          heading: "The shop’s side of the order",
          body: "Shops run their counter from one dashboard. The equipment toggles are what keep the student-side “Can do this” badges honest.",
          points: ["One queue for individual, class and urgent orders", "Equipment status updates matching immediately", "Upload test-print photos", "End-of-day summary"],
          src: "images/panda-print/PANDA-37-VENDOR-QUEUE.jpg",
          aspect: "1890/796",
          alt: "Shop dashboard with equipment status toggles and a queue of individual, class batch and urgent orders",
          caption: "The order queue, with equipment status on the left.",
          details: [
            { src: "images/panda-print/PANDA-38-VENDOR-TEST-PRINT.jpg", aspect: "1400/796", position: "center top", alt: "Shop test print screen with an upload button for the test print photo", caption: "Uploading a test-print photo." },
            { src: "images/panda-print/PANDA-39-VENDOR-END-OF-DAY.jpg", aspect: "1400/796", position: "center top", alt: "End of day summary for the shop with orders, revenue and materials used", caption: "End-of-day summary (sample data in the prototype)." },
          ],
        },
        {
          type: "videoPlaceholder",
          src: "images/panda-print/PANDA-27-PORTAL-FULL-WALKTHROUGH-VIDEO.mp4",
          poster: "images/panda-print/PANDA-27-PORTAL-POSTER.jpg",
          title: "Full walkthrough of the PANDA web portal prototype",
          aspect: "1890/796",
          maxWidth: 1180,
          wide: true,
          label: "Full portal walkthrough, student and shop.",
        },

        /* ================= 08 VALIDATION ================= */
        {
          type: "chapter",
          num: "08",
          label: "Validation",
          navLabel: "Validation",
          navTime: "08",
          heading: "What’s grounded, and what still needs testing.",
          lede: "I haven’t run formal usability tests on the portal yet. The decisions above come from the conversations and from reviewing my first version against them, not from measured results. Here is where each part stands.",
        },
        {
          type: "ledger",
          columns: [
            { label: "Grounded in the conversations", items: ["Shops’ capability is invisible before the trip", "Students and owners use different words for the same job", "Mistakes surface after the full batch", "Shop orders are scattered across channels"] },
            { label: "My design judgement", items: ["Moving from a native app to a web portal", "Recommending, not forcing, a test print", "Group orders, the gallery and urgent mode as extensions"] },
            { label: "Next to test", muted: true, items: ["Can a first-time user configure a poster without help?", "Do students trust the “Can do this” badge?", "Will shops keep equipment status up to date?", "Is a test print worth the wait in a rush?"] },
          ],
        },
        {
          type: "todo",
          text: "If you showed either prototype to anyone (classmates, a shop owner, a faculty member), add what you observed and what you changed because of it.",
        },

        /* ================= 09 OUTCOME ================= */
        {
          type: "chapter",
          num: "09",
          label: "Outcome and reflection",
          navLabel: "Reflection",
          navTime: "09",
          heading: "What I made, and what I’d do next.",
          lede: "PANDA is a concept prototype, not a launched product, so there are no usage numbers to report. What it does show is how the thinking moved between two versions.",
        },
        {
          type: "ledger",
          columns: [
            { label: "Delivered", items: ["Research synthesis and composite personas", "V1 native app prototype", "Responsive web portal prototype, student and shop sides", "End-to-end walkthrough videos"] },
            { label: "What changed between versions", items: ["Distance → capability", "Blank form → upload-first, plain-language spec", "Install → open a link", "Added a proof step and a shop-side dashboard"] },
            { label: "Next", muted: true, items: ["Test the portal with five students and two shops", "Design the portal’s mobile layouts", "Pilot with one shop near campus to see if equipment status stays current"] },
          ],
        },
        {
          type: "statement",
          label: "What I learned",
          text: "Ask what goes wrong, not what’s slow. The answer to “why is printing painful?” wasn’t speed. It was the trip you can’t take back.",
          points: [
            { k: "Design both sides", t: "A student-side promise only holds if the shop side can keep it. The equipment toggle is as important as the badge it powers." },
            { k: "Let the first version teach", t: "Version one wasn’t wasted. Putting it next to the research made the wrong question obvious." },
            { k: "Be clear about evidence", t: "Separating what I heard from what I decided made the gaps, and the next tests, easy to see." },
          ],
        },
      ],
    },
  },
  /* ======================================================================
     VITTO — two sibling case studies. Same loan, seen from both ends.
     "vitto-app" is the borrower's phone app, "vitto-dashboard" the
     lender's desktop product. To hide one, add comingSoon: true to it.
     ====================================================================== */
  {
    id: "vitto-app",
    title: "VITTO APP",
    category: "Product Design / UX",
    badge: "Case Study",
    eyebrow: "Borrower Loan App · Android",
    description: "A loan app that answers one question: what happens next? One home card follows the loan from the first visit to the last EMI, including the moments when the answer is no.",
    thumbnail: "images/vitto-app/VITTO-01-THUMBNAIL.jpg",
    year: "2026",
    tall: false,
    homeOutcome: {
      label: "What Changed",
      stat: null,
      text: "One home card now follows the loan through 17 states, and every dead end says what comes next.",
    },
    caseStudy: {
      tag: "Case Study",
      indexLabel: "[05]",
      tagline: "Designing a more connected application experience.",
      heroImage: "images/vitto-app/VITTO-02-HERO.jpg",
      heroLayout: "editorial",
      theme: "vitto",
      editorialHero: {
        title: "VITTO",
        headline: "Designing a more connected application experience.",
        summary: "Vitto began as a loan app for people. Today it makes the software that lenders run on, and the app is how their borrowers experience it. I designed the app end to end for that new role: its structure, journey, components and every state.",
        stage: { image: "images/vitto-app/VITTO-30-HERO-DEVICES-TIGHT.webp", w: 1448, h: 1146, from: "#D92350", mid: "#B31238", to: "#6E0A24" },
        alt: "Three phones showing the Vitto home screen at different points of one loan: pre-credit assessment, loan offer and payment made",
        caption: "One home screen at three points in the same loan. Names of banks and some figures are hidden or replaced with sample data throughout.",
      },
      meta: [
        { label: "Role", val: "Product designer, end to end" },
        { label: "Project type", val: "Product and design system" },
        { label: "Platform", val: "Android app" },
        { label: "Duration", val: "About 2 months, 2026" },
        { label: "Scope", val: "Onboarding, application, offer, signing, repayment" },
        { label: "Responsibilities", val: "Journey, architecture, UI, components, prototype" },
      ],
      sibling: {
        id: "vitto-dashboard",
        kicker: "The other side of this loan",
        title: "Someone has to review that application.",
        text: "While the borrower sees “Pre-credit assessment”, a credit officer sees a file with two steps left.",
        cta: "View the dashboard",
        image: "images/vitto-app/VITTO-22-SAME-STAGE.jpg",
        alt: "The same loan stage in both products: a pre-credit card on the borrower’s phone, and a pre-credit row in the officer’s list",
      },
      blocks: [

        /* ================= 01 THE SHIFT ================= */
        {
          type: "chapter",
          num: "01",
          label: "The business shift",
          navLabel: "The shift",
          navTime: "01",
          heading: "The company changed customers. The app had to change jobs.",
          lede: "Vitto started with an app for people who needed a small loan. It now sells its software to the companies that lend. The borrower still holds the same phone, but the app is no longer there to sell them a loan.",
        },
        {
          type: "pivot",
          caption: "How Vitto’s business changed, and what that asked of the app",
          head: ["", "Then", "Now"],
          rows: [
            ["Vitto’s customer", "The person borrowing", "The company lending: banks, NBFCs, cooperatives, microfinance"],
            ["What Vitto offers", "A loan app", "Software to run funds, loans and customers"],
            ["The app’s job", "Get people to apply", "Look after a borrower on the lender’s behalf, until the last EMI"],
          ],
        },
        {
          type: "vFacts",
          heading: "What that meant for the design",
          items: [
            { k: "Home had to stop selling", t: "A lender doesn’t need another advert. Their borrower needs to know where the loan stands." },
            { k: "One loan, several lenders", t: "An application can now go to more than one company, so the app had to show several answers without splitting the loan." },
            { k: "Two products, one language", t: "The lender’s team works in a dashboard I also designed. Both sides had to call each stage by the same name." },
          ],
        },

        /* ================= 02 PROBLEM ================= */
        {
          type: "chapter",
          num: "02",
          label: "The problem",
          navLabel: "Problem",
          navTime: "02",
          heading: "After you apply, the questions change.",
          lede: "Applying takes minutes. The loan lasts months. For most of that time a borrower isn’t shopping for a loan. They want to know where theirs stands.",
        },
        {
          type: "vShift",
          sides: [
            { label: "Before applying", ask: "How much can I get?", note: "Amounts, rates, a reason to start." },
            { label: "After applying, until the last EMI", ask: "What’s happening with my loan?", note: "Where is it? Is anyone waiting on me? What do I owe?", on: true },
          ],
          verdict: "My first home screen answered only the first question. After a rejection it said “wait 60 days”, with a red Apply Now button underneath.",
          screens: [
            { src: "VITTO-03-HOME-BEFORE-REJECTED.jpg", w: 824, h: 2390, alt: "My first home screen after a rejection. It says the borrower can reapply after 60 days, with a red Apply Now button directly below", caption: "<span><b>My first version.</b> Wait 60 days, but apply now.</span>" },
            { src: "VITTO-12-HOME-REJECTED.jpg", w: 824, h: 2300, alt: "Final home screen after a rejection, with one card giving the reason, the waiting time and a button to reach support", caption: "<span><b>Final version.</b> What happened, when to return, who to ask.</span>" },
          ],
        },
        {
          type: "vFacts",
          heading: "Who I designed for",
          body: "A shop owner in Ranchi, 32, applying for a loan for the first time. I had no access to borrowers, so this comes from the project brief, not from research.",
          items: [
            { k: "Comfortable with", t: "UPI payments, every day." },
            { k: "Unsure about", t: "Whether they’ll qualify, and whether the app can be trusted." },
            { k: "Needs", t: "Plain words, one next step, no surprises about money." },
          ],
        },

        /* ================= 03 STRUCTURE ================= */
        {
          type: "chapter",
          num: "03",
          label: "Information architecture",
          navLabel: "Structure",
          navTime: "03",
          heading: "From a menu of features to one loan.",
          lede: "My first home screen was a list of things Vitto offered. I reorganised it around the thing the borrower came to check. Nothing was given a place because it existed. It had to answer a question about the loan.",
        },
        {
          type: "vStructure",
          before: { src: "VITTO-63-HOME-EARLY-MENU.webp", w: 701, h: 1558, alt: "Early home screen with seven entries of similar weight: get a business loan, invite friends, schemes, risk assessment, how to get a loan, check your loan limit and EMI calculator", caption: "<span><b>Early home.</b> Seven things to open. None says how your loan is doing.</span>" },
          after: { src: "VITTO-06-HOME-PRECREDIT.jpg", w: 828, h: 2300, alt: "Final home screen, led by one card that shows the loan is in pre-credit assessment, step two of four", caption: "<span><b>Final home.</b> The loan first. Everything else supports it.</span>" },
          heading: "Where each thing went",
          moves: [
            { from: "Get a business loan", how: "Became", to: "The status card", why: "It offers a loan only until you have one." },
            { from: "Check your loan limit", how: "Merged into", to: "The same card", why: "“How much?” is the first question, not a separate feature." },
            { from: "EMI calculator, How to get a loan", how: "Moved to", to: "Quick actions", why: "Useful, but never the reason you opened the app." },
            { from: "Invite friends", how: "Moved below", to: "The loan", why: "Promotion never sits above somebody’s status." },
            { from: "Schemes, Risk assessment", how: "Removed from", to: "Home", why: "Neither helps someone who is waiting for an answer." },
          ],
        },
        {
          type: "vMap",
          heading: "The five tabs stayed. Their jobs got clearer.",
          body: "Home answers “what’s happening now?”. The other four hold what you go looking for.",
          entry: ["Language", "Phone number", "One-time code", "Home"],
          tabs: [
            { name: "Home", job: "What’s happening now", items: ["Loan status card", "Quick actions"], key: true },
            { name: "Loan", job: "Every loan, by status", items: ["Lender details", "Documents to add", "Repayment schedule"] },
            { name: "VittoAI", job: "Ask a question", items: ["Assistant"] },
            { name: "History", job: "What was paid", items: ["Paid and processing", "Failed and refunded"] },
            { name: "Profile", job: "Who I am, how to get help", items: ["Banking and KYC", "Change language", "Book a call, FAQs"] },
          ],
        },

        /* ================= 04 JOURNEY ================= */
        {
          type: "chapter",
          num: "04",
          label: "The borrower’s journey",
          navLabel: "Journey",
          navTime: "04",
          heading: "From language to last EMI.",
          lede: "Seven steps in four stages. Applying is over by the second stage, so most of the design effort went into what follows.",
        },
        {
          type: "vStages",
          items: [
            { name: "Start", q: "How much can I get?", steps: [["Choose a language", "Five to pick from, before anything else"], ["Check an amount", "A slider on home, no form yet"]] },
            { name: "Apply", q: "What do they need from me?", steps: [["Fill in the basics", "Purpose, amount, then personal details"], ["Add documents", "One task list, in any order"]] },
            { name: "Agree", q: "What am I agreeing to?", steps: [["See the offer", "Amount, tenure and EMI on one card"], ["Sign", "Four facts, the contract, then a code"]] },
            { name: "Repay", q: "What do I owe, and when?", steps: [["Pay each EMI", "The next one on home, the rest in a schedule"]] },
          ],
          note: "Business and personal loans share this path. Only the proof differs: business papers and a co-borrower for one, salary slips and a reference for the other.",
        },

        /* ================= 05 DECISIONS ================= */
        {
          type: "chapter",
          num: "05",
          label: "The decisions",
          navLabel: "Decisions",
          navTime: "05",
          heading: "Let the loan decide what people see.",
          lede: "Five decisions hold the app together. Each one closed off an easier option, and each one costs something.",
        },
        {
          type: "vDecisions",
          items: [
            { title: "Status gets one permanent place", why: "The most important message used to move from screen to screen. Now the top card always holds it.", instead: "Separate cards for status, tips and offers", cost: "Promotions lose the best spot on the screen." },
            { title: "One loan, however many lenders", why: "The split between lenders is the system’s problem, not the borrower’s.", instead: "A separate application for each lender", cost: "Two levels of status on one page." },
            { title: "Ask only when it’s needed", why: "People apply with the basics. Statements, photos and papers come after the first check.", instead: "Every document up front", cost: "The task list feels long when it arrives." },
            { title: "Explain before asking for a signature", why: "Four facts come before the contract. Consent needs understanding, not just access.", instead: "Opening the agreement as a PDF", cost: "One more screen before the money." },
            { title: "Every “no” has a next step", why: "A reason, a date and a person to talk to. The button stays off until the date arrives.", instead: "Leaving Apply Now on after a rejection", cost: "Support has to be ready for those conversations." },
          ],
        },

        /* ================= 06 DESIGN SYSTEM ================= */
        {
          type: "chapter",
          num: "06",
          label: "Design language and system",
          navLabel: "Design system",
          navTime: "06",
          heading: "A small system that speaks in status.",
          lede: "Almost every screen says one of four things: here’s where you are, here’s what’s next, this went well, this needs you. The system is built around those messages, so a new state is a new combination, not a new design.",
        },
        {
          type: "vColour",
          heading: "Colour: red asks, teal confirms",
          body: "Red belongs to the brand and to the one action that matters. Teal marks progress already made. Everything else is grey, so status colours can be heard.",
          ramps: [
            { name: "Primary", use: "Brand and main action", main: true, steps: [["50", "#fff0f1"], ["100", "#ffe3e5"], ["200", "#ffcbd1"], ["300", "#ffa0ac"], ["400", "#ff6b81"], ["500", "#fc3759", 0], ["Main", "#ec224e", 1, 1], ["700", "#c60a38", 1], ["800", "#a50c36", 1], ["900", "#8d0e35", 1], ["950", "#4f0218", 1]] },
            { name: "Secondary", use: "Completed steps", steps: [["50", "#effcfb"], ["100", "#d6f6f7"], ["200", "#b1ecf0"], ["300", "#7cdee4"], ["400", "#3fc6d1"], ["Main", "#25b1bf", 0, 1], ["600", "#20899a"], ["700", "#216e7d", 1], ["800", "#235b67", 1], ["900", "#214c58", 1], ["950", "#11313b", 1]] },
            { name: "Secondary 2", use: "Links and uploads", steps: [["50", "#f1f7fd"], ["100", "#deedfb"], ["200", "#c5e1f8"], ["300", "#9dcef3"], ["400", "#6fb3eb"], ["500", "#4d94e4"], ["Main", "#3879d8", 0, 1], ["700", "#2f65c6", 1], ["800", "#2c52a1", 1], ["900", "#284780", 1], ["950", "#1d2d4e", 1]] },
            { name: "Grey", use: "Text, lines, surfaces", steps: [["50", "#fafafa"], ["100", "#f5f5f5"], ["200", "#e5e5e5"], ["300", "#d1d1d1"], ["400", "#a3a3a3"], ["500", "#808080"], ["600", "#666666", 1], ["700", "#4d4d4d", 1], ["800", "#333333", 1], ["Text", "#1a1a1a", 1, 1], ["950", "#0d0d0d", 1]] },
          ],
          semTitle: "Status colours always carry a word",
          sem: [
            { t: "Applied", fg: "#0d47a1", bg: "#bbdefb", use: "Loan stage", r: 6.15 },
            { t: "Pre-Credit", fg: "#f57f17", bg: "#fff9c4", use: "Loan stage", r: 2.47 },
            { t: "Credit Approved", fg: "#1b5e20", bg: "#c8e6c9", use: "Loan stage", r: 5.85 },
            { t: "Sanctioned", fg: "#004d40", bg: "#b2dfdb", use: "Loan stage", r: 6.78 },
            { t: "Paid", fg: "#003b0b", bg: "#a6e4af", pay: true, use: "Payment", r: 8.79 },
            { t: "Partially Paid", fg: "#6b5707", bg: "#fdeba1", pay: true, use: "Payment", r: 5.87 },
            { t: "Due", fg: "#ff6f3b", bg: "#fddbd6", pay: true, use: "Payment", r: 2.15 },
            { t: "Overdue", fg: "#b00020", bg: "#fce3ea", pay: true, use: "Payment", r: 6.04 },
          ],
          semNote: "Numbers are text contrast. The minimum is 4.5. Two of these miss it, and they’re first on my list to fix.",
        },
        {
          type: "vLibrary",
          heading: "Components, with every state designed",
          body: "Most of a loan app is asking and answering. These parts cover both.",
          use: {
            button: "One filled button per card. Disabled keeps its place, so people can see what comes next.",
            field: "The label never leaves. The error says what would be right, not only what’s wrong.",
            select: "Filters for lists, checkboxes for consent.",
            banner: "One line of advice inside a card, never floating over it.",
            steps: "Teal is done, orange is now, grey is ahead.",
          },
        },
        {
          type: "vAnatomy",
          subject: "emi",
          heading: "Anatomy of the EMI card",
          body: "The card a borrower comes back to every month until the loan ends. It reads top to bottom as which loan, how much, what happens, what to do.",
          left: [
            { t: "Loan ID", d: "Quiet. You need it when you call support.", y: 46, reach: 20 },
            { t: "Amount", d: "The largest thing on the card.", y: 116, reach: 20 },
            { t: "What happens next", d: "Autopay will handle it.", y: 186, reach: 26 },
            { t: "The way to act now", d: "Shown only when there’s something to pay.", y: 262, reach: 44 },
          ],
          right: [
            { t: "Payment tag", d: "A word first, a colour second.", y: 46, reach: 20 },
            { t: "Due date", d: "Beside the amount. One question, one row.", y: 116, reach: 20 },
            { t: "“or”", d: "Shows that paying now is a choice.", y: 219, reach: 172 },
          ],
        },
        {
          type: "vVariants",
          heading: "Same card, four answers",
          body: "Four of its six versions. Only the tag, the advice and the button change. When there’s nothing to do, the button goes away.",
        },
        {
          type: "vTiles",
          heading: "One message, four sizes",
          body: "The same overdue EMI gets as much room as the place allows. The words and the red don’t change.",
          items: [
            { src: "VITTO-60-CU-HOME-CARD.webp", w: 738, h: 628, alt: "Overdue EMI card from home with a warning and Pay Now", title: "Home", text: "The whole card. Explain it and fix it." },
            { src: "VITTO-61-CU-LIST-CARD.webp", w: 674, h: 417, alt: "Loan card from the loans list with an Overdue tag beside Repayment Status", title: "Loans list", text: "A tag. Find the loan that needs you." },
            { src: "VITTO-62-CU-SCHEDULE.webp", w: 674, h: 330, alt: "Rows from the repayment schedule, the overdue one outlined in red", title: "Schedule", text: "An outline. See it among the others." },
            { src: "VITTO-59-LENDER-REJECTED.webp", w: 653, h: 467, alt: "Lender card with a Rejected tag and the reason", title: "Lender card", text: "The same red for a rejection, with a reason." },
          ],
        },
        {
          type: "vMore",
          label: "Type, spacing and one annotated screen",
          hint: "The rest of the system, for anyone who wants the detail",
          blocks: [
            {
              type: "vType",
              heading: "Type: one family for five languages",
              body: "Noto Sans covers every script the app offers, so a screen keeps its shape when the language changes. One scale runs from 32 for amounts down to 12 for captions.",
              scripts: [["Aa", "English", "en"], ["अ", "Hindi", "hi"], ["म", "Marathi", "mr"], ["অ", "Bengali", "bn"], ["અ", "Gujarati", "gu"]],
              scale: [
                { sample: "₹24,962", name: "Heading 1, bold", size: 32, lh: 40, w: 700 },
                { sample: "Agreement signed", name: "Heading 2, semibold", size: 24, lh: 32, w: 600 },
                { sample: "Loan application details", name: "Section title, semibold", size: 16, lh: 24, w: 600 },
                { sample: "View Status", name: "Button, medium", size: 16, lh: 24, w: 500 },
                { sample: "We’re reviewing your documents.", name: "Body, regular", size: 14, lh: 22, w: 400 },
                { sample: "Enter more than ₹50,000", name: "Caption, regular", size: 12, lh: 18, w: 400 },
              ],
            },
            {
              type: "vLayout",
              heading: "Space, corners and depth",
              frame: "Every screen is 412 wide with 16 on each side. That leaves 380 for content, so any card fits any screen.",
              spaces: [4, 8, 10, 12, 16, 20, 24],
              spaceNote: "4 to 10 inside a part, 12 to 16 between parts, 20 to 24 between groups.",
              radii: [["5", "Payment tag"], ["12", "Button, field, card"], ["16", "Panel"], ["20", "Sheet"]],
              radiusNote: "12 is the default. Loan stage tags are fully round, payment tags aren’t, so they’re easy to tell apart.",
              elevNote: "A line separates items in a list. A shadow is kept for the card that needs attention.",
              nav: { src: "VITTO-49-NAV.webp", w: 697, h: 143, alt: "Bottom navigation with outline icons for Home, Loan, VittoAI, History and Profile. Home is selected in red" },
              iconNote: "One outline style, always with a label. Red and a filled shape mark where you are.",
            },
            {
              type: "vAnatomy",
              subject: "screen",
              heading: "The system at work on one screen",
              body: "Home during repayment uses parts from every level. Every part is shared with other screens or states.",
              screen: { src: "VITTO-08-HOME-DUE.jpg", w: 824, h: 2338, alt: "Complete home screen with an EMI due: header, status card, community, quick actions, offers and bottom navigation" },
              left: [
                { t: "Foundation: Primary", d: "Red holds the greeting and the status together.", y: 6, reach: 8 },
                { t: "Pattern: status card", d: "Always first, always here.", y: 28, reach: 14 },
                { t: "Pattern: quick actions", d: "Four shortcuts, same order in every state.", y: 63, reach: 24 },
                { t: "Component: navigation", d: "Five tabs, one marked.", y: 94, reach: 12 },
              ],
              right: [
                { t: "Component: payment tag", d: "The same tag as in the loans list.", y: 20, reach: 20 },
                { t: "Component: primary button", d: "The only filled button on the page.", y: 40, reach: 40 },
                { t: "Promotion", d: "Below the loan, never above it.", y: 74, reach: 24 },
              ],
            },
          ],
        },

        /* ================= 07 WORKFLOWS ================= */
        {
          type: "chapter",
          num: "07",
          label: "Core workflows",
          navLabel: "Workflows",
          navTime: "07",
          heading: "Five flows, one loan.",
          lede: "The moments that carry the most weight, in the order a borrower meets them, each with the decision behind it.",
        },
        {
          type: "vWork",
          layout: "top",
          w: 210,
          kicker: "Flow 1",
          heading: "Getting in and applying",
          body: "A complete application, in as few decisions as possible.",
          screens: [
            { src: "VITTO-31-LANGUAGE.webp", w: 701, h: 1598, alt: "Select Language screen with five round language buttons", caption: "Pick a language" },
            { src: "VITTO-41-LOGIN.webp", w: 701, h: 1559, alt: "Phone number field, two consent checkboxes and a disabled Continue button", caption: "Phone number and consent" },
            { src: "VITTO-43-OTP.webp", w: 701, h: 1598, alt: "Six boxes for a one-time code with a Verify OTP button", caption: "Confirm with a code" },
            { src: "VITTO-33-LOAN-DETAILS.webp", w: 701, h: 1559, alt: "Loan Details, step one of three: purpose, amount and tenure", caption: "Three short steps" },
          ],
          spec: [
            ["Decision", "Language comes before login. You can’t consent to something you can’t read."],
          ],
        },
        {
          type: "chapter",
          num: "",
          label: "Flow 2",
          navLabel: "One card",
          navTime: "",
          heading: "One card that follows the loan.",
          lede: "Home has one job after someone applies: say what’s happening. So one card does that, always in the same place, for 17 different states.",
        },
        {
          type: "stateScrubber",
          heading: "Move through one loan",
          body: "Pick a moment. Watch how little of the screen changes.",
          states: [
            { group: "Applying", label: "First visit", src: "images/vitto-app/VITTO-04-HOME-FIRST-VISIT.jpg", title: "How much can I get?", text: "The only state that sells. A slider and one button.", alt: "Home on first visit with a loan amount slider and Apply Now" },
            { group: "Applying", label: "Submitted", src: "images/vitto-app/VITTO-05-HOME-SUBMITTED.jpg", title: "Did it go through?", text: "Yes, and here are the four stages ahead.", alt: "Home with Application Submitted and a four-step tracker on step one" },
            { group: "Applying", label: "Pre-credit", src: "images/vitto-app/VITTO-06-HOME-PRECREDIT.jpg", title: "Is anything happening?", text: "The lender is checking documents before deciding. The tracker moves to step two.", alt: "Home with Pre-Credit Assessment and the tracker on step two" },
            { group: "Applying", label: "Offer", src: "images/vitto-app/VITTO-07-HOME-OFFER.jpg", title: "What did I get?", text: "Amount, tenure and monthly EMI, before anything else.", alt: "Home with a loan offer showing amount, tenure and monthly EMI" },
            { group: "Repaying", label: "Due", src: "images/vitto-app/VITTO-08-HOME-DUE.jpg", title: "Do I need to do something?", text: "Autopay will take it. Keep enough balance, or pay now.", alt: "Home with an EMI due, an Autopay note and Pay Now" },
            { group: "Repaying", label: "Overdue", src: "images/vitto-app/VITTO-09-HOME-OVERDUE.jpg", title: "How bad is it?", text: "It’s late, extra charges are possible, and one button fixes it.", alt: "Home with an overdue EMI and Pay Now" },
            { group: "Repaying", label: "Paid", src: "images/vitto-app/VITTO-10-HOME-PAID.jpg", title: "Did my payment work?", text: "Yes. No button, because there’s nothing left to do.", alt: "Home with an EMI marked as paid and a thank-you message" },
            { group: "Can’t go ahead", label: "Waiting", src: "images/vitto-app/VITTO-11-HOME-WAITING.jpg", title: "When can I try again?", text: "A date and a progress bar. The button is off until then.", alt: "Home with Apply Again in 15 Days, a progress bar and a disabled button" },
            { group: "Can’t go ahead", label: "Rejected", src: "images/vitto-app/VITTO-12-HOME-REJECTED.jpg", title: "Why not?", text: "A reason, a waiting time and a person to talk to.", alt: "Home saying the loan can’t move forward, with a support button" },
            { group: "Can’t go ahead", label: "Expired", src: "images/vitto-app/VITTO-13-HOME-EXPIRED.jpg", title: "What happened to it?", text: "It ran out of time, and that wasn’t the borrower’s fault.", alt: "Home saying the loan application expired, with a support button" },
          ],
        },
        {
          type: "vSpec",
          rows: [
            ["Decision", "Change the card, not the page. Someone who opens the app once a month shouldn’t have to look for what moved."],
            ["Trade-off", "One card can lead with only one loan. With several, people swipe, so the most urgent has to come first."],
          ],
        },
        {
          type: "vWork",
          w: 195,
          kicker: "Flow 3",
          heading: "Read it, then sign it.",
          body: "A loan agreement is long, and the signature is a code typed on a phone. That makes it easy to sign something you haven’t read.",
          navLabel: "Signing",
          screens: [
            { src: "VITTO-14-SIGN-CHECKLIST.jpg", w: 824, h: 2032, alt: "Sanction step with three jobs: bank details, repayment mandate and loan agreement", caption: "Three jobs, one list" },
            { src: "VITTO-15-SIGN-SUMMARY.jpg", w: 824, h: 1834, alt: "Agreement summary with amount, tenure, instalment and frequency, a link to the full PDF and a checkbox", caption: "Four facts first" },
            { src: "VITTO-16-SIGN-OTP.jpg", w: 824, h: 1834, alt: "Six boxes for the one-time code", caption: "Sign with a code" },
            { src: "VITTO-17-SIGN-DONE.jpg", w: 824, h: 1834, alt: "Agreement signed successfully", caption: "Clear confirmation" },
          ],
          layout: "top",
          spec: [
            ["Decision", "Amount, tenure, instalment and frequency come before the PDF, which is one tap away."],
            ["Trade-off", "One more screen between the borrower and the money. I think consent is worth it."],
          ],
        },
        {
          type: "vLenders",
          kicker: "Flow 4",
          heading: "One application, several answers.",
          body: "With many lenders on Vitto, one application can go to several of them. They reply at their own pace and don’t always agree.",
          navLabel: "Lenders",
          spec: [
            ["Decision", "Keep it one loan. Each lender is a card with its own status, and opening it shows what that lender needs."],
            ["Trade-off", "Two levels of status on one page, so the wording has to keep them apart."],
          ],
          screen: { src: "VITTO-55-LENDERS.webp", w: 701, h: 1491, alt: "Loan Details with the loan at the top and three lenders below, two pre-credit approved and one rejected", caption: "One loan, three lenders" },
          cards: [
            { src: "VITTO-57-LENDER-STEPS.webp", w: 653, h: 1026, alt: "Lender A’s card, open, with KYC done and two documents to add", caption: "<b>Finish here.</b> The steps this lender still needs." },
            { src: "VITTO-58-LENDER-LEAVE.webp", w: 653, h: 471, alt: "Lender B’s card, open, with a button to continue on the lender’s platform", caption: "<b>Finish there.</b> The icon says you’re leaving the app." },
            { src: "VITTO-59-LENDER-REJECTED.webp", w: 653, h: 467, alt: "Lender C’s card, open, with the reason for the rejection", caption: "<b>No, and why.</b> The others stay open." },
          ],
        },
        {
          type: "vWork",
          w: 215,
          kicker: "Flow 5",
          heading: "Paying it back",
          body: "Home shows the next EMI. These two screens hold the rest.",
          navLabel: "Repaying",
          screens: [
            { src: "VITTO-39-LOANS-LIST.webp", w: 701, h: 2205, alt: "Loans list filtered by All, showing active loans with paid and overdue repayment tags", caption: "All loans, filtered by status" },
            { src: "VITTO-40-REPAYMENT.webp", w: 701, h: 1775, alt: "Repayment Schedule with the next payment at the top, one overdue EMI outlined in red, upcoming EMIs and paid EMIs in grey", caption: "Every EMI, past and future" },
          ],
          spec: [
            ["Decision", "Pay Now sits above the schedule. The most common task shouldn’t need scrolling."],
            ["How it reads", "Late EMIs are outlined in red. Paid ones step back into grey."],
          ],
        },

        /* ================= 08 FORMS ================= */
        {
          type: "chapter",
          num: "08",
          label: "Form and interaction design",
          navLabel: "Forms",
          navTime: "08",
          heading: "Long forms, short questions.",
          lede: "Lenders need a lot of information before they can say yes. Design can’t shorten that list, but it can change the order, the grouping and how early a mistake shows.",
        },
        {
          type: "vForm",
          heading: "The longest form in the application",
          body: "One continuous screen, shown here in two parts.",
          notes: [
            { k: "Three steps, all visible", t: "Teal for done, orange for now. This is the last one." },
            { k: "Choose before you type", t: "Education, profession and language are lists. Less typing, fewer spelling mistakes." },
            { k: "The label stays above the field", t: "Once you’ve typed, you can still see what was asked." },
            { k: "Address fields sit closer together", t: "Smaller gaps make five fields read as one answer." },
            { k: "Same as current address", t: "One tap can save a whole second address." },
          ],
          screens: [
            { src: "VITTO-34A-DETAIL-FORM-TOP.webp", w: 701, h: 1470, alt: "First part of the personal details form: progress steps, marital status, email, education, profession, language and income", caption: "First part", pins: [{ n: 1, x: 33, y: 19.2 }, { n: 2, x: 74, y: 57.5 }, { n: 3, x: 34, y: 39.8 }] },
            { src: "VITTO-34B-DETAIL-FORM-END.webp", w: 701, h: 1762, alt: "Second part of the form: current address, permanent address with a Same as current address checkbox, and Submit", caption: "Second part", pins: [{ n: 4, x: 90, y: 30 }, { n: 5, x: 66, y: 46.2 }] },
          ],
        },
        {
          type: "vWork",
          w: 205,
          kicker: "Feedback",
          heading: "The button wakes up when you’re done",
          body: "Uploading a bank statement on a slow connection can feel like nothing is happening. Each state says exactly where the file is.",
          screens: [
            { src: "VITTO-36-UPLOAD-EMPTY.webp", w: 701, h: 1598, alt: "Empty upload area with Tap to upload PDF and a disabled Submit button", caption: "Empty. Submit is off." },
            { src: "VITTO-37-UPLOAD-PROGRESS.webp", w: 701, h: 1598, alt: "Upload area with a file name, size and a progress bar. Submit is still disabled", caption: "Uploading. Still off." },
            { src: "VITTO-38-UPLOAD-DONE.webp", w: 701, h: 1598, alt: "Upload area in blue with the file name and a remove button. Submit is now active", caption: "Done. Submit turns red." },
          ],
          spec: [
            ["Decision", "The same box holds the rules, the file and the progress, so there’s one place to look."],
          ],
        },

        /* ================= 09 EDGE CASES ================= */
        {
          type: "chapter",
          num: "09",
          label: "Edge cases and states",
          navLabel: "Edge cases",
          navTime: "09",
          heading: "A “no” that says what comes next.",
          lede: "Rejection is when a borrower most needs a clear next step, and when their trust is easiest to lose. I designed these screens with the same care as the offer.",
        },
        {
          type: "vWork",
          w: 205,
          heading: "Three ways a loan can stop",
          screens: [
            { src: "VITTO-11-HOME-WAITING.jpg", w: 824, h: 2300, alt: "Home with Apply Again in 15 Days, a progress bar, the next date and a disabled Apply Now button", caption: "Waiting: a date, a bar that fills, a button that’s off" },
            { src: "VITTO-12-HOME-REJECTED.jpg", w: 824, h: 2300, alt: "Home saying the loan can’t move forward, with a reason and a support button", caption: "Rejected: a reason, a wait, a person" },
            { src: "VITTO-56-NO-LENDER.webp", w: 701, h: 1491, alt: "Loan Details saying No Lender Found and to reapply after 30 days", caption: "No lender found: when to try again" },
          ],
          spec: [
            ["Decision", "Each one says what happened and when it can change. The rule is explained, not the person."],
            ["Still weak", "“Because CIBIL” means little to many people. “Your credit score is below what this loan needs” is clearer."],
          ],
        },
        {
          type: "vTiles",
          heading: "The small failures",
          items: [
            { src: "VITTO-50-CU-PHONE.webp", w: 701, h: 200, alt: "Phone number field with the message Invalid mobile number", title: "Wrong number", text: "The message sits under the field it’s about." },
            { src: "VITTO-51-CU-OTP.webp", w: 701, h: 315, alt: "One-time code boxes outlined in red", title: "Wrong code", text: "All six boxes turn red. It still needs words, and that’s on my list." },
            { src: "VITTO-52-CU-RESEND.webp", w: 701, h: 315, alt: "One-time code boxes with Resend OTP in 25 seconds", title: "Code didn’t arrive", text: "A countdown, so people wait instead of tapping." },
            { src: "VITTO-53-CU-LIMIT.webp", w: 644, h: 753, alt: "Login Limit Reached dialog listing the numbers that can still log in", title: "Too many numbers", text: "Shows which numbers will work, not just the limit." },
          ],
        },

        /* ================= 10 FINAL ================= */
        {
          type: "chapter",
          num: "10",
          label: "The finished experience",
          navLabel: "Final product",
          navTime: "10",
          heading: "One loan, start to finish.",
          lede: "The same red, the same card, the same place to look, from the first tap to a paid EMI.",
        },
        {
          type: "vFinal",
          screens: [
            { src: "VITTO-31-LANGUAGE.webp", w: 701, h: 1598, alt: "Select Language", caption: "Start in your language" },
            { src: "VITTO-05-HOME-SUBMITTED.jpg", w: 828, h: 2300, alt: "Home with Application Submitted", caption: "See where it stands" },
            { src: "VITTO-07-HOME-OFFER.jpg", w: 824, h: 2300, alt: "Home with a loan offer", caption: "Know what you got" },
            { src: "VITTO-15-SIGN-SUMMARY.jpg", w: 824, h: 1834, alt: "Agreement summary", caption: "Know what you sign" },
            { src: "VITTO-10-HOME-PAID.jpg", w: 824, h: 2338, alt: "Home with a paid EMI", caption: "Know it’s done" },
          ],
        },

        /* ================= 11 REFLECTION ================= */
        {
          type: "chapter",
          num: "11",
          label: "Outcome and reflection",
          navLabel: "Reflection",
          navTime: "11",
          heading: "What holds up, and what still needs testing.",
          lede: "The result is a complete set of designs and a prototype: two loan flows, 17 home states and the system behind them. No borrower has tested it yet, so I’ve kept what I checked apart from what I judged.",
        },
        {
          type: "ledger",
          columns: [
            { label: "Checked", items: ["Every home state has one clear message", "Each dead end has a next step", "Colour contrast, measured from the file"] },
            { label: "My judgement", items: ["One card for every state", "A summary before the agreement", "One page for several lenders"] },
            { label: "Next to test", muted: true, items: ["Do borrowers understand why they were rejected?", "Does the agreement summary get read?", "Does it work as well in Hindi, where text can run longer?"] },
          ],
        },
        {
          type: "vFacts",
          heading: "What I’d do next, in this order",
          items: [
            { k: "1. Fix the weak contrast", t: "“Due” measures 2.15:1 and “Pre-Credit” 2.47:1. The main button, at 4.28:1, needs the dashboard’s deeper red." },
            { k: "2. Settle the minimum loan", t: "Home’s slider starts at ₹10,000, but the form asks for at least ₹50,000. One rule has to win." },
            { k: "3. Rewrite the lending words", t: "“CIBIL”, “sanctioned” and “pre-credit” need plain versions before anyone translates them." },
            { k: "4. Tighten the system", t: "Many fills in the file are still typed in by hand. Tying them to the colour variables makes the next change one edit." },
          ],
        },
        {
          type: "vMore",
          label: "How I’d judge it, once it ships",
          hint: "Three questions, what I’d watch, and what would change my mind",
          blocks: [
            {
              type: "dataTable",
              heading: "How I’d judge it, once it ships",
              head: ["Question", "What I’d watch", "What would change my mind"],
              rows: [
                ["Does home answer “what’s happening?”", "Support contacts that only ask for loan status", "People still call, so the card’s words don’t explain enough"],
                ["Does the “no” keep trust?", "How many rejected borrowers return after the waiting period", "They retry early or leave for good"],
                ["Do people read what they sign?", "Whether they can state their EMI afterwards", "They tap through the summary as fast as they did the PDF"],
              ],
            },
          ],
        },
        {
          type: "statement",
          label: "What I learned",
          text: "The most useful screens weren’t the ones that sell the loan. They were the ones people see while they wait.",
        },
      ],
    },
  },

  {
    id: "vitto-dashboard",
    title: "VITTO DASHBOARD",
    category: "Product Design / UX",
    badge: "Case Study",
    eyebrow: "Lender Dashboard & Design System",
    description: "One dashboard was doing three people’s jobs. I restructured it around who has to act next, and built the design system it needed first.",
    thumbnail: "images/vitto-dashboard/VITTO-27-THUMBNAIL.jpg",
    year: "2026",
    tall: false,
    homeOutcome: {
      label: "What Changed",
      stat: null,
      text: "One home screen became three, each opening on that person’s work, all built on a design system that can be checked by count.",
    },
    caseStudy: {
      tag: "Case Study",
      indexLabel: "[08]",
      tagline: "What needs me today?",
      heroImage: "images/vitto-dashboard/VITTO-27-THUMBNAIL.jpg",
      heroLayout: "editorial",
      editorialHero: {
        headline: "One dashboard was doing three people’s jobs.",
        summary: "Vitto’s dashboard helps lending businesses manage their daily tasks, loan applications and finances in one place. When Vitto moved from serving borrowers to selling tools to lenders, I restructured the product for that change.",
        stage: { image: "images/vitto-dashboard/VITTO-31-HERO-DEVICES.webp", w: 1720, h: 1310, from: "#7A1838", mid: "#4A0E20", to: "#1E060D" },
        alt: "The credit officer’s dashboard, opening on four approvals, two documents to check and nine promises to pay. Beside it, the borrower’s phone shows the same loan being reviewed",
        caption: "Above: My insights, the credit officer’s view. It opens on what is waiting for them. All figures are sample data.",
      },
      meta: [
        { label: "Role", val: "Product design · Design system · Accessibility" },
        { label: "Platform", val: "Desktop web" },
        { label: "Scope", val: "Insights · Customising · AI assistant · Applications" },
        { label: "Duration", val: "About 2 months, 2026" },
        { label: "Tools", val: "Figma" },
        { label: "Status", val: "Prototype of 167 screens, no usage results" },
      ],
      sibling: {
        id: "vitto-app",
        kicker: "The other side of this loan",
        title: "See what the borrower sees while they wait.",
        text: "Every row in the officer’s list is a person looking at a phone, wondering what’s happening. See the app they’re holding.",
        cta: "View the app",
        image: "images/vitto-app/VITTO-22-SAME-STAGE.jpg",
        alt: "The same loan stage in both products: a pre-credit card on the borrower’s phone, and a pre-credit row in the officer’s list",
      },
      blocks: [
        {
          type: "brief",
          heading: "The short version",
          items: [
            { k: "Purpose", t: "Help a lending business manage daily tasks, loan applications and finances in one place." },
            { k: "Problem", t: "One home screen served three different jobs, and nothing said whose turn it was." },
            { k: "What I changed", t: "Three role-based views, one list of applications, and a design system under both." },
            { k: "Still unproven", t: "No loan officer has tested it yet. Section 9 says what I’d test first." },
          ],
        },

        /* ================= 01 THE BUSINESS CHANGE ================= */
        {
          type: "chapter",
          num: "01",
          label: "The business change",
          navLabel: "The change",
          navTime: "01",
          heading: "When lenders became the customer, the dashboard became the product.",
          lede: "Vitto began with a loan app for borrowers. It now sells lending tools to companies. So the dashboard, once the back office, is what customers pay for.",
        },
        {
          type: "pivot",
          caption: "How the business changed, and what that asked of the design",
          head: ["", "Then (B2C)", "Now (B2B)"],
          rows: [
            ["The customer", "The person borrowing", "The company lending, such as a bank or an NBFC (a finance company that lends but isn’t a bank)"],
            ["What Vitto offers", "A loan app", "Tools to run tasks, loans and money"],
            ["Who the design serves", "One person with one loan", "A team with different jobs, sharing many loans"],
          ],
        },
        {
          type: "vdCards",
          heading: "Three things a lender needs in one place",
          items: [
            { image: { src: "VITTO-56-CROP-TASKS.webp", w: 930, h: 619, alt: "Close-up of three cards: four approvals waiting, two documents to check, nine promises to pay today" }, title: "Daily tasks", text: "What needs a person today, with a link straight to the work." },
            { image: { src: "VITTO-57-CROP-APPS.webp", alt: "Close-up of the Applications list, open on the tab Waiting on me" }, title: "Loan applications", text: "Each application, from the first form to the money being sent." },
            { image: { src: "VITTO-58-CROP-MONEY.webp", w: 1140, h: 760, alt: "Close-up of Demands: 18.4 lakh rupees due this month, 2.10 lakh overdue" }, title: "Finances", text: "What is due, what came in and what went out. An EMI is a borrower’s monthly payment." },
          ],
        },

        /* ================= 02 WHO USES IT ================= */
        {
          type: "chapter",
          num: "02",
          label: "Who uses it",
          navLabel: "Who uses it",
          navTime: "02",
          heading: "Three people, three first questions.",
          lede: "They work for the same lender and share the same loans, but each one opens the dashboard for a different reason.",
        },
        {
          type: "vdCards",
          items: [
            { image: { src: "VITTO-61-CROP-MINE.webp", w: 1230, h: 820, alt: "Close-up of My insights, opening on work waiting for the credit officer" }, title: "Credit officer", quote: "“Which files are waiting for me?”", text: "Decides who gets a loan. Works from a queue and needs the next step." },
            { image: { src: "VITTO-59-CROP-OPS.webp", alt: "Close-up of Operations insights, with loan requests, reviews and documents pending today" }, title: "Branch manager", quote: "“What has to happen today?”", text: "Runs the branch. Needs payments, documents and visits done by evening." },
            { image: { src: "VITTO-60-CROP-MGMT.webp", w: 915, h: 610, alt: "Close-up of Management overview, with growth and risk figures marked better or worse" }, title: "Credit head", quote: "“Is our lending healthy?”", text: "Watches every branch. Needs to see early where repayments are slipping." },
          ],
          note: "I had no access to users. These roles come from the product and the team, not from interviews.",
        },

        /* ================= 03 WHAT WAS WRONG ================= */
        {
          type: "chapter",
          num: "03",
          label: "The old structure",
          navLabel: "What was wrong",
          navTime: "03",
          heading: "The menu followed the software, not the work.",
          lede: "I went through the product screen by screen. Three problems kept coming back.",
        },
        {
          type: "vdShot",
          heading: "One home for everybody",
          body: "Everyone landed on the same totals and charts. Each person had to look past most of the page, and nothing on it said what to do first.",
          image: { src: "VITTO-40-HOME-SHARED.webp", name: "Shared home, 13 November", alt: "The shared home: four totals, a chart of money paid out, a map of loans and two more charts", caption: "The shared home as it stood on 13 November, before I split it." },
        },
        {
          type: "vdCompare",
          heading: "One application, two addresses",
          body: "An unfinished application lived in Loan drafts. Once submitted, it moved to Loan requests. To find one borrower, you first had to know how far they’d got.",
          before: { tag: "Before submitting", src: "VITTO-44-LOAN-DRAFTS.webp", w: 2160, h: 1350, name: "Loan drafts", alt: "Loan drafts: nine unfinished applications, each with what is missing", caption: "Loan drafts" },
          after: { tag: "After submitting", src: "VITTO-45-LOAN-REQUESTS.webp", w: 2160, h: 1350, name: "Loan requests", alt: "Loan requests: 92 submitted applications that need action", caption: "Loan requests" },
          plain: true,
        },
        {
          type: "vdShot",
          heading: "Names only engineers knew",
          body: "The page that decides who can borrow was split into “BRE” and “Pre-BRE”. BRE is short for business rules engine: the automatic checks a lender runs on every application.",
          image: { src: "VITTO-48-RULES-ENGINES.webp", w: 2160, h: 1350, name: "Rules engines", alt: "The Rules engines page, with tabs named BRE and Pre-BRE" },
        },

        /* ================= 04 STRUCTURE ================= */
        {
          type: "chapter",
          num: "04",
          label: "Information architecture",
          navLabel: "Structure",
          navTime: "04",
          heading: "I moved things to where the work happens.",
          lede: "Two parts of the menu changed inside, because that’s where most of the daily work is. The parts that handle money kept their shape.",
        },
        {
          type: "vdMap",
          rows: [
            { module: "Home", from: [{ t: "Home", d: "One page for everyone" }], how: "Split by role", why: "Three jobs, three first questions", to: [{ t: "My insights", d: "Credit officer", on: true }, { t: "Operations insights", d: "Branch manager", on: true }, { t: "Management overview", d: "Credit head", on: true }] },
            { module: "Loan origination: deciding on a loan", from: [{ t: "Loan drafts", d: "Not submitted yet" }, { t: "Loan requests", d: "Submitted" }], how: "Merged", why: "It’s the same application", to: [{ t: "Applications", d: "Waiting on me · In progress · Not submitted · Decided", on: true }] },
            { module: "Loan origination: the rules", from: [{ t: "Rules engines", d: "BRE · Pre-BRE" }, { t: "Loan products", d: "Active or inactive" }], how: "Renamed", why: "Say what it does", to: [{ t: "Credit rules", d: "One place for the checks", on: true }, { t: "Products", d: "Shows if each one is ready to lend", on: true }] },
            { module: "Loan management and payments: looking after the money", from: [{ t: "Active loans, Demands, Collections, Repayments, Ledger, Reports, Payments" }], how: "Kept", why: "A different job from deciding", to: [{ t: "Active loans, Demands, Collections, Repayments, Ledger, Reports, Payments" }], same: true },
          ],
          note: "Outlined boxes are new or renamed. Applications, Products and Credit rules are my proposed names. The team hadn’t agreed them when I left.",
        },
        {
          type: "vMore",
          label: "Read more: the full menu",
          hint: "Seven modules, and the question each one answers",
          blocks: [
            {
              type: "loanPath",
              heading: "One module open at a time",
              body: "The sidebar closes everything you aren’t using.",
              items: [
                { name: "Insights", t: "What needs me today?", key: true },
                { name: "Organization", t: "Which company is this?" },
                { name: "Users", t: "Who can do what?" },
                { name: "Customers", t: "Who is the borrower?" },
                { name: "Loan origination", t: "Should we lend?", key: true },
                { name: "Loan management", t: "Is it being repaid?" },
                { name: "Payments", t: "Did the money move?" },
              ],
              note: "Highlighted: the two modules I restructured inside.",
            },
          ],
        },

        /* ================= 05 KEY DECISIONS ================= */
        {
          type: "chapter",
          num: "05",
          label: "Key decisions",
          navLabel: "Decisions",
          navTime: "05",
          heading: "Five decisions, and what each one cost.",
          lede: "Every choice here gave something up. I’ve written down what, so you can judge the reasoning and not only the screens.",
        },
        {
          type: "vdDecision",
          num: "5.1",
          title: "One shared home became three views",
          before: { src: "VITTO-40-HOME-SHARED.webp", name: "Shared home", alt: "Before: one home that opens on totals and charts", caption: "Opens on totals" },
          after: { src: "VITTO-50-MY-INSIGHTS.webp", w: 2160, h: 1350, name: "My insights", alt: "After: the credit officer’s page opens on Waiting on you, with four approvals, two documents and nine promises to pay", caption: "Opens on what’s waiting for you" },
          problem: "Everyone searched the same page.",
          options: "Filter one home, or split it.",
          choice: "Three views, one per role.",
          reason: "The first thing you see should be the first thing you do.",
          cost: "Three pages must show matching numbers.",
        },
        {
          type: "vMore",
          label: "Read more: the other two views",
          hint: "What the branch manager and the credit head open on",
          blocks: [
            {
              type: "vdCompare",
              heading: "Same loans, different first screen",
              body: "The branch manager gets a link into every queue. The credit head gets each figure compared with last month, with “better” or “worse” written beside it, so colour never carries the meaning alone.",
              before: { tag: "Branch manager", src: "VITTO-51-OPERATIONS.webp", w: 2160, h: 1350, name: "Operations insights", alt: "Operations insights, with cards for loan requests, reviews and documents pending today", caption: "Operations insights" },
              after: { tag: "Credit head", src: "VITTO-52-MANAGEMENT.webp", w: 2160, h: 1350, name: "Management overview", alt: "Management overview, with growth and risk figures for 14 branches", caption: "Management overview. PAR 30 is the share of lent money that is more than 30 days late." },
              plain: true,
            },
          ],
        },
        {
          type: "vdDecision",
          num: "5.2",
          title: "Two loan lists became one",
          before: { src: "VITTO-45-LOAN-REQUESTS.webp", w: 2160, h: 1350, name: "Loan requests", alt: "Before: Loan requests, separate from Loan drafts", caption: "Loan requests, with drafts on another page" },
          after: { src: "VITTO-46-APPLICATIONS.webp", w: 2160, h: 1350, name: "Applications", alt: "After: one Applications list, open on Waiting on me, with the next step written in every row", caption: "Applications, open on “Waiting on me”" },
          problem: "One application changed page halfway.",
          options: "Link the lists, or merge them.",
          choice: "One list that opens on “Waiting on me”.",
          reason: "People look for a borrower, not a stage.",
          cost: "A longer list, so the opening tab matters more.",
        },
        {
          type: "vdDecision",
          num: "5.3",
          title: "“Live” became “Updated 10:42 am”",
          before: { src: "VITTO-54-LIVE.webp", w: 600, h: 100, name: "Live label", alt: "Before: a green label that says Live, updated just now", caption: "A promise" },
          after: { src: "VITTO-55-UPDATED.webp", w: 900, h: 150, name: "Updated time", alt: "After: Updated 10:42 am, with a refresh button beside it", caption: "A fact, with a refresh button" },
          problem: "Nobody could tell how old a number was.",
          options: "A “Live” badge, or the time.",
          choice: "The time, and a refresh button.",
          reason: "An officer can check before acting.",
          cost: "It admits data can be minutes old.",
        },
        {
          type: "vdDecision",
          num: "5.4",
          title: "Customising moved onto the page",
          before: { src: "VITTO-42-CUSTOMISE-PANEL.webp", name: "Customise in a side panel", alt: "Before: a side panel listing every card with a switch", caption: "Change a list, watch the page" },
          after: { src: "VITTO-43-CUSTOMISE-PAGE.webp", w: 2160, h: 1350, name: "Customise on the page", alt: "After: handles, arrows and a menu sit above each card on the page itself", caption: "Change the card itself" },
          problem: "The panel split your attention.",
          options: "Separate mode, side panel, or on the page.",
          choice: "Controls on each card.",
          reason: "You move the thing you’re looking at.",
          cost: "A busier page while editing.",
        },
        {
          type: "vMore",
          label: "Read more: how it works without a mouse",
          hint: "Keyboard, undo and adding cards",
          blocks: [
            { type: "vFacts", heading: "Dragging is never the only way", items: [{ k: "Arrows and a menu", t: "Every card can be moved with buttons, so a keyboard is enough." }, { k: "Undo", t: "Every removal can be taken back." }, { k: "Add card", t: "It’s a separate button, so adding never needs edit mode." }] },
          ],
        },
        {
          type: "vdDecision",
          num: "5.5",
          title: "Vitto AI helps, but never approves",
          image: { src: "VITTO-49-VOICE-APPROVE.webp", w: 2160, h: 1350, name: "Voice opens an approval", alt: "After a voice request, a dialog asks the officer to approve 50,000 rupees. A bar below says: Voice can’t approve on its own", caption: "Asked to approve by voice, it opens the approval and stops there." },
          problem: "The brief asked for voice everywhere, and speech gets misheard.",
          options: "Full voice control, or set limits.",
          choice: "It opens the approval. A person confirms.",
          reason: "A wrong approval is somebody’s loan.",
          cost: "No “approve by voice” demo.",
        },
        {
          type: "vMore",
          label: "Read more: where the limits are",
          hint: "What the assistant may do alone, and what needs a person",
          blocks: [
            { type: "vFacts", heading: "The cost of a mistake sets the limit", items: [{ k: "On its own", t: "Find, filter, summarise and open things. Every answer names its source." }, { k: "With your confirmation", t: "Send reminders. You see the message first and can undo it." }, { k: "Never", t: "Approve a loan or move money. Sending money needs a typed OTP, a one-time code sent to your phone." }] },
          ],
        },

        /* ================= 06 HOW IT EVOLVED ================= */
        {
          type: "chapter",
          num: "06",
          label: "How it evolved",
          navLabel: "Six rounds",
          navTime: "06",
          heading: "Six rounds, none overwritten.",
          lede: "Each round has its own dated page in the design file, with the reasons beside the screens. All dates are November 2026.",
        },
        {
          type: "vdTimeline",
          items: [
            { iso: "2026-11-08", date: "8 Nov", title: "Fix the base first", text: "Nothing in my first screens matched the official design file. I rebuilt them on a new version of the system.", image: { src: "VITTO-19-DS-COMPONENTS.jpg", w: 1920, h: 1200, name: "Design system", alt: "Colours, type, buttons, status labels and form fields of the design system" } },
            { iso: "2026-11-10", date: "10 Nov", title: "First prototype", text: "37 screens. Text that was too faint to read fell from 437 cases to 30.", image: { src: "VITTO-41-HOME-10-NOV.webp", name: "Home, 10 November", alt: "Home on 10 November, with a green line chart and a table of recent requests" } },
            { iso: "2026-11-13", date: "13 Nov", title: "After the first review", text: "Current data first, calmer chart colours, and an updated map of India.", image: { src: "VITTO-40-HOME-SHARED.webp", name: "Home, 13 November", alt: "Home on 13 November, with teal bars and a Live label" } },
            { iso: "2026-11-18", date: "18 Nov", title: "Three views", text: "Home was split by role. A sidebar of seven modules replaced the old one on 85 screens.", image: { src: "VITTO-53-MANAGEMENT-18-NOV.webp", name: "Management overview, 18 November", alt: "Management overview on 18 November, with eight figures and the new sidebar" } },
            { iso: "2026-11-20", date: "20 Nov", title: "End to end", text: "106 screens in one prototype, with no dead ends. Customising moved to a side panel.", image: { src: "VITTO-42-CUSTOMISE-PANEL.webp", name: "Side panel, 20 November", alt: "Customising My insights from a side panel on 20 November" } },
            { iso: "2026-11-24", date: "24 Nov", title: "Clean-up", text: "One page layout, customising on the page, and 167 screens in 18 flows.", image: { src: "VITTO-43-CUSTOMISE-PAGE.webp", w: 2160, h: 1350, name: "Customise, 24 November", alt: "Customising My insights on the page itself on 24 November" } },
          ],
        },

        /* ================= 07 DESIGN SYSTEM ================= */
        {
          type: "chapter",
          num: "07",
          label: "The design system",
          navLabel: "Design system",
          navTime: "07",
          heading: "A system you can check by counting.",
          lede: "I compared my first screens with the company’s official design file. Almost nothing matched, so I stopped drawing screens and fixed the system.",
        },
        {
          type: "vdShot",
          heading: "Every colour has a job",
          body: "A button doesn’t ask for “red”. It asks for “main action”. Change that once and it changes everywhere. The system holds 170 of these named values, 11 text styles and 3 shadows.",
          image: { src: "VITTO-19-DS-COMPONENTS.jpg", w: 1920, h: 1200, name: "Design system", alt: "The design system: colours by job, type styles, buttons, loan status labels, form fields and a card" },
        },
        {
          type: "vdCount",
          caption: "How much of each set of screens came from the system",
          head: ["", "My first screens", "Rebuilt screens"],
          rows: [
            ["Colours", "0 of 1,685", "3,610 of 3,611"],
            ["Text", "0 of 673", "1,497 of 1,497"],
            ["Components", "0 of 208", "429 of 429"],
          ],
          note: "Counted by a small Figma plugin I made, which checks any screen against six rules. It shows that a named value was used, not that it was the right one.",
        },
        {
          type: "vMore",
          label: "Read more: what was broken, and the rules I set",
          hint: "Four of the 13 gaps, the foundations and the usage rules",
          blocks: [
            {
              type: "insights",
              items: [
                { observation: "No shared text or shadow styles.", insight: "Every screen set its own sizes.", opportunity: "Name the sizes once.", response: "11 text styles and 3 shadows." },
                { observation: "Broken colour names, one with a typo in the brand red.", insight: "Components pointed at the wrong value.", opportunity: "Rebuild them in layers.", response: "Raw value, then job, then component." },
                { observation: "Components existed for mobile only.", insight: "The dashboard had nothing to build with.", opportunity: "Build a web set.", response: "Tables, dialogs, filters, page layout and cards." },
                { observation: "White on the brand red measured 4.28:1.", insight: "Every main button missed the 4.5:1 minimum for readable text.", opportunity: "Fix it at the source.", response: "A deeper red, at 5.0:1. It was waiting for approval when I left." },
              ],
            },
            {
              type: "cardGrid",
              heading: "Rules that travel with the components",
              cols: 2,
              items: [
                { title: "One main button per page", body: "If two things are red, neither is the main thing." },
                { title: "Status always has a word", body: "Colour helps you scan. The word tells you." },
                { title: "Only status gets colour", body: "Category labels stay grey. A red category label reads as an error." },
                { title: "Delete goes last", body: "At the end of the menu, after a divider, and it asks first." },
              ],
            },
            {
              type: "defList",
              heading: "The foundations",
              items: [
                { label: "Type", value: "Noto Sans, from Heading 1 at 32/40 to Label at 12/16" },
                { label: "Body text", value: "14/22, with a strong version at 14/24" },
                { label: "Spacing", value: "2, 4, 8, 12, 16, 20, 24 and 32" },
                { label: "Tables", value: "44 px header, 56 px rows" },
                { label: "Page layout", value: "240 px sidebar, 64 px top bar, 40 px between sections" },
              ],
            },
          ],
        },

        /* ================= 08 PROTOTYPE ================= */
        {
          type: "chapter",
          num: "08",
          label: "The prototype",
          navLabel: "Try it",
          navTime: "08",
          heading: "Try it yourself.",
          lede: "Pick a task and follow the outlined button, or wander. The screens and links come from the Figma prototype.",
        },
        {
          type: "vdProto",
          note: "This shows 25 of the 167 screens. All figures are sample data. Names, phone numbers and loan IDs are hidden.",
        },

        /* ================= 09 REFLECTION ================= */
        {
          type: "chapter",
          num: "09",
          label: "Where it ended up",
          navLabel: "Reflection",
          navTime: "09",
          heading: "What I delivered, what I learned, what I’d test next.",
          lede: "I can show that the prototype is consistent, readable and has no dead ends. I can’t yet show that it makes an officer’s morning easier.",
        },
        {
          type: "vdShot",
          heading: "The last part: a loan, on one page",
          body: "Seven more screens cover loan applications. This one shows where a loan has got to, what’s blocking it and the one thing to do next. Pre-credit means the checks before a lending decision, such as KYC: proving who the borrower is.",
          image: { src: "VITTO-47-APPLICATION.webp", w: 2160, h: 1350, name: "Application page", alt: "One application at step two of seven. The bank statement is missing, and the main button says Fetch bank statement again" },
        },
        {
          type: "ledger",
          columns: [
            { label: "What I delivered", items: ["A prototype of 167 screens in 18 flows", "Seven screens for loan applications", "A design system with web components", "A plugin that checks screens against it", "An accessibility audit against WCAG 2.2 AA"] },
            { label: "What I learned", items: ["Fix the base first. The audit delayed the screens, then made later rounds quick.", "Count before you argue. “0 of 1,685 colours” settles more than “it feels inconsistent”.", "Write down the reason. It makes changing your mind easy."] },
            { label: "What I’d test next", items: ["Can an officer find their first task without help?", "Which numbers does a credit head check first?", "Do “Applications” and “Credit rules” make sense to them?", "Does it work with a screen reader?"] },
          ],
        },
        {
          type: "vMore",
          label: "Read more: how I’d judge it",
          hint: "The signals I’d watch, and what would change my mind",
          blocks: [
            {
              type: "dataTable",
              heading: "Nothing here has been measured yet",
              head: ["Question", "What I’d watch", "What would change my mind"],
              rows: [
                ["Does each view match the job?", "How long it takes an officer to open their first file after logging in", "People leave their view straight away for another one"],
                ["Do files stop getting stuck?", "How long an application waits on one person", "Waiting stays the same, which means the delay isn’t about finding the work"],
                ["Is the system really in use?", "New screens passing the plugin without fixes", "The team keeps building from the old set"],
              ],
            },
          ],
        },
        {
          type: "statement",
          label: "What stays with me",
          text: "The most useful question was never “what should this screen show?” It was “who has to act next?”",
        },
      ],
    },
  },
  {
    id: "rath-yatra",
    title: "Rath Yatra Wayfinding",
    category: "Product Design / UX",
    badge: "Case Study",
    eyebrow: "Pedestrian Wayfinding & Signage System",
    description: "A temporary wayfinding system for fifteen lakh pedestrians at Puri's Rath Yatra — the layer underneath the AI cameras and traffic alerts, designed for someone on foot with a dead phone.",
    thumbnail: "images/rath-yatra/RATH-YATRA-01-THUMBNAIL.jpg",
    year: "2026",
    tall: false,
    homeOutcome: { label: "Outcome", stat: null, text: "25 sign & banner types across 5 priority tiers, 3 map formats, 25 custom pictograms, 201+ physical installs specified." },
    caseStudy: {
      tag: "Case Study",
      indexLabel: "[03]",
      tagline: "Grand Road already had a wayfinding system. It just wasn't for anyone walking.",
      heroImage: "images/rath-yatra/RATH-YATRA-25-HERO.jpg",
      meta: [
        { label: "Role", val: "Wayfinding & Signage System Design" },
        { label: "Duration", val: "Multi-Phase, Iterative" },
        { label: "Scope", val: "Sign Family, Map System, Brochure, Banners" },
        { label: "Tools", val: "Illustrator, Print & Fabrication Spec" },
        { label: "Outcome", val: "25 Sign Types · 201+ Installs Specified" },
      ],
      blocks: [
        { type: "quote", text: "The obvious brief was \u201cdesign signage for a crowded festival.\u201d The real one turned out to be narrower and harder: design for someone who can't read the language, can't get a signal, and can't afford to be wrong about which way to walk." },
        {
          type: "textBlock",
          lede: true,
          body: "I didn't start by designing a sign. I started by reading what already exists for this event, because I wanted to know exactly what gap I was actually filling — not the gap I assumed was there.",
        },
        {
          type: "statGrid",
          stats: [
            { value: "10-13L", label: "Pilgrims on the main chariot day" },
            { value: "25L", label: "Total attendance across 9 festival days" },
            { value: "3km", label: "Grand Road procession route" },
            { value: "10,000", label: "Security personnel deployed" },
          ],
        },

        {
          type: "twoColText",
          navLabel: "Notice",
          navTime: "01",
          index: "01 / Notice",
          heading: "The Problem Wasn't Signage. It Was Who Signage Was For.",
          body: "I started by reading what already existed for Rath Yatra, not by listing what was missing. Puri already runs 275+ AI-enabled cameras, drone surveillance, an integrated command centre, and a bulk-SMS alert system for traffic. On paper, that looks like a well-managed event.\n\nNone of that infrastructure is built for a pedestrian. It's built to watch the crowd, route vehicles, and push alerts to phones that mostly don't have signal once the crowd gets dense enough to need them. Someone on foot, inside 10–13 lakh other people on the main day alone, has no equivalent system telling them where they are or where to go.\n\nI didn't take that gap on faith. I mapped the actual walking route myself — parking nodes, named chakas, shuttle stops — before I designed a single sign.",
        },
        { type: "image", src: "images/rath-yatra/RATH-YATRA-02-EARLY-FIELD-MAPPED-WALKING.jpg", placeholder: "Early field-mapped walking route, hand-annotated" },
        {
          type: "colorBand",
          eyebrow: "The Safety Reality",
          heading: "This Isn't A Hypothetical Risk To Design Around.",
          image: "images/rath-yatra/RATH-YATRA-03-COMPLETE-WALKING-ROUTE-MAP-FINAL.jpg",
          body: "Crowd-crush incidents with fatalities and mass injuries have occurred in multiple recent years near Marichikota / Marichikund Chhak — the same junction independently flagged during field mapping. National disaster-management data indicates a large majority of stampede events in India happen specifically at religious gatherings.\n\nI'd flagged Marchikote Chaka as a confusing junction, without knowing why it felt that way. Cross-referencing it against public incident records afterward showed it has a real, recorded history of crowd-crush injuries. I hadn't designed around a hypothetical risk. I'd independently rediscovered a real one.",
        },
        { type: "bigStatement", text: "That coincidence is the reason safety sits above everything else in the system's priority order — not a principle I adopted because it sounded responsible." },

        {
          type: "twoColText",
          index: "01.1",
          heading: "Existing Wayfinding — What's There, What's Missing",
          body: "",
        },
        {
          type: "defList",
          items: [
            { label: "26 designated \"safe zones\" along Grand Road, tied to nearby landmarks", value: "Operationally designated, not physically sign-posted" },
            { label: "Reunion centres for separated children", value: "No visible icon or standing signage pointing toward them" },
            { label: "Multi-language PA announcements (Odia, Hindi, Telugu, Bengali)", value: "Audio-only — unusable out of earshot or in crowd noise" },
            { label: "Bulk SMS + LED displays for real-time updates", value: "Built for vehicle traffic, not someone on foot" },
          ],
        },
        { type: "noteBox", text: "Every gap above is a real, evidence-backed brief for a specific sign type — not a generic call for \"more signage.\"" },

        {
          type: "twoColText",
          navLabel: "Question",
          navTime: "02",
          index: "02 / Question",
          heading: "What Does \"Wayfinding\" Even Mean At Thirteen Lakh People?",
          body: "Every wayfinding reference I studied — a convocation campus, a nature park, a zoo — was calm, permanent, and low-stakes. I could borrow their structure: a brief-to-ethos narrative, a disciplined sign schedule, a real icon library. I couldn't borrow their content. None of them had to answer what happens if a sign is illegible from thirty metres away in a crowd that's already anxious.\n\nAll three references are calm, permanent, low-stakes environments. Rath Yatra is none of those things — the references supplied structure; the content had to be built from scratch.",
        },
        {
          type: "cardGrid",
          cols: 3,
          items: [
            { src: "images/rath-yatra/RATH-YATRA-04-NID-CONVOCATION.jpg", title: "NID Convocation", body: "Brief → problem → ethos storytelling; bilingual type pairing; viewing-distance diagram." },
            { src: "images/rath-yatra/RATH-YATRA-05-CEDAR-HOLLOW.jpg", title: "Cedar Hollow", body: "Disciplined sign schedule; technical spec drawings; staged 3D context mockups." },
            { src: "images/rath-yatra/RATH-YATRA-06-HANOI-ZOO.jpg", title: "Hanoi Zoo", body: "Complete, consistent icon library; full guideline-document packaging." },
          ],
        },
        {
          type: "textBlock",
          body: "So I built two people to design against, not a generic \"user.\" They needed almost opposite things — landmark-anchored reassurance versus fast, icon-only decisions. That tension is what forced the system to carry both, instead of optimising for one and calling it done.",
        },
        {
          type: "personaGrid",
          people: [
            { name: "Bijay — The Returning Pilgrim", role: "~50, With Family", bio: "Visited Puri often as a child in the 1980s–90s; hasn't been back in over a decade. The city he remembers doesn't match what's in front of him — new parking zones, diverted roads, barricades that make no sense to his old mental map. Needs landmark-anchored cues, clear \"you-are-here\" orientation, visible reunification points, a marked accessible route. \"I used to know this road with my eyes closed. Now I don't trust what I remember — I need something to tell me I'm still going the right way.\"" },
            { name: "Aakash — The First-Timer", role: "~23, With Friends", bio: "First visit to Puri, tech-comfortable, travelling with three college friends. His phone is nearly useless in the dense crowd — network overload, no single official map. Needs fast, icon-led decisions at junctions, a lightweight offline/SMS backup, signage that treats him as an explorer, not just a devotee. \"I don't need a lecture, I just need to know if I turn left here or keep going.\"" },
          ],
        },
        { type: "bigStatement", text: "Six principles came out of that, and I kept returning to them whenever a design choice started to feel arbitrary." },
        {
          type: "evolution",
          heading: "Design Principles",
          stages: [
            { title: "Safety Before Amenity", body: "Validated by recorded crowd-crush incidents." },
            { title: "Legible Without Literacy", body: "Icon-first for a multi-state pilgrim base." },
            { title: "Landmark-Anchored", body: "Not just distance — serves outdated mental maps." },
            { title: "Works Offline", body: "Physical & SMS-based over app-dependent." },
            { title: "Fast To Deploy & Strike", body: "Nothing that needs excavation." },
            { title: "Visible Day And Night", body: "Retroreflective or lit for evening events." },
          ],
        },
        { type: "noteBox", label: "On The Palette", text: "I almost kept the references' colour and type systems as-is. The more I sat with them, the less convincing that felt — a nature park's forest green has no reason to exist in a festival built around Jagannath's own traditional colours. I kept their discipline. I rejected their palette." },

        {
          type: "twoColText",
          index: "02.1",
          heading: "Critiquing The Initial Concepts",
          body: "The project began with two hand-built sign concepts already in progress. Rather than starting over, these were critiqued and extended into the full system.",
        },
        {
          type: "imageGrid",
          cols: 2,
          images: [
            { src: "images/rath-yatra/RATH-YATRA-07-INITIAL-CONCEPT-DIRECTIONAL-SIGN-BUG.jpg", tag: "The bug" },
            { src: "images/rath-yatra/RATH-YATRA-08-INITIAL-CONCEPT-ACCESSIBLE-ROUTE-SIGN.jpg", tag: "The fix" },
          ],
        },
        {
          type: "hmw",
          heading: "What Worked, What Needed Fixing, What Was A Real Bug",
          items: [
            "What worked: cream-on-brown contrast already passed accessibility checks; a second colour (teal) for a different sign category was a legitimate wayfinding technique, not an inconsistency.",
            "What needed fixing: the accessible-route sign's supporting text sat in low-contrast pale teal on teal — ironic on a sign meant to serve people who may already have low vision. Corrected to full cream.",
            "A real bug caught in review: the directional sign showed identical Odia text under two different English labels (\"Grand Road\" and \"Railway Station\") — a leftover copy-paste error.",
          ],
        },

        {
          type: "twoColText",
          navLabel: "Undo",
          navTime: "03",
          index: "03 / Undo",
          heading: "The First Map Was Correct. It Still Felt Wrong.",
          body: "The first map I built was a single straight line with four labelled junctions and research data — footfall percentages, timing notes — printed directly onto it. Technically accurate. I could defend every number on it.\n\nIt didn't survive review. The feedback was blunt: information was missing, and I hadn't looked hard enough. So I went the other way — cut it to two junctions, stripped the annotations, made the type bigger. Cleaner, and worse. In simplifying it, I'd deleted real route information along with the visual noise.",
        },
        { type: "bigStatement", text: "Neither version was actually wrong. Both were solving for the wrong thing." },
        {
          type: "textBlock",
          body: "The first optimised for completeness. The second optimised for clarity. The map needed both at once, and the fix wasn't a compromise between them — it was a different structure entirely.\n\nFive distinguishable route types carry the navigation layer. A numbered \"field notes\" strip along the bottom carries every piece of local knowledge, cross-referenced to small markers on the map itself — the same logic as a footnote. Nothing from the original got deleted. It stopped competing for the same visual space.",
        },
        { type: "image", src: "images/rath-yatra/RATH-YATRA-09-MAP-V1-CLUTTERED-DATA.jpg", placeholder: "Map V1 — cluttered, data printed directly onto the map" },
        { type: "image", src: "images/rath-yatra/RATH-YATRA-10-MAP-V2-OVER-SIMPLIFIED.jpg", placeholder: "Map V2 — over-simplified, real route information lost" },
        { type: "noteBox", label: "A Printed Map's Oldest Limitation", text: "I made the same call again for a printed map's oldest limitation: it can't show a live dot. Instead of pretending it could, I gave it a grid reference — A to F, one to five — so a location can be described without GPS, plus a \"you are here\" marker that's explicitly reprinted per install site, not faked as universal. This one stayed. It's the version every later map format — the brochure insert, the installed board, the locator chip on individual signs — was built from." },

        {
          type: "twoColText",
          navLabel: "Rebuild",
          navTime: "04",
          index: "04 / Rebuild",
          heading: "A System, Not A Sign.",
          body: "Once the map logic held, I stopped designing individual signs and started designing a system that twenty-five of them could belong to: one colour and icon tier for emergency, one for directional, one for accessibility, one for amenity, one for regulatory. The same red that marks a safe zone on a ground sign marks it on the overhead flag, the map legend, and the brochure. Learn it once at any single sign, and it already applies everywhere else.",
        },
        {
          type: "evolution",
          heading: "The Five-Tier Colour System",
          stages: [
            { marker: "1", title: "Emergency & Safety", body: "Help points, medical, lost-and-found, evacuation." },
            { marker: "2", title: "Directional", body: "Route arrows, distances, junction ID, gantries." },
            { marker: "3", title: "Accessibility", body: "Accessible routes, senior/PwD assistance." },
            { marker: "4", title: "Amenity", body: "Water, food, toilets, luggage, phone charging." },
            { marker: "5", title: "Regulatory", body: "Rules, closures, no-entry, restricted zones." },
          ],
        },
        { type: "image", src: "images/rath-yatra/RATH-YATRA-11-25-CUSTOM-PICTOGRAMS-SEVERAL.jpg", tag: "25 custom pictograms — several with no equivalent in generic icon sets" },
        {
          type: "textBlock",
          body: "Two decisions from that phase are worth keeping in the story, for different reasons. The first was a design call I got wrong before I got it right: my first police icon was a generic badge-and-star — legible on its own, but close enough to the general \"help point\" symbol that it didn't actually read as police at a glance. I redrew it as a peaked cap instead. Smaller decision than it sounds: the whole icon set only works if each symbol is unmistakable from the others at a distance, and \"correct\" is a much lower bar than \"unmistakable.\"",
        },
        {
          type: "noteBox",
          label: "The Second Wasn't A Design Decision At All",
          text: "It was a bug, and it taught me something a design decision couldn't have. A batch of sign files quietly failed to open in Illustrator. The cause was one unescaped ampersand in a line of body text — \"First aid & ambulance point\" — which is invalid XML, and any strict parser rejects it outright. I didn't patch the individual files. I fixed the text-generation function itself, so every string in the system now passes through one escaping rule, and regenerated the entire library in a single pass. A one-line bug in a shared function is cheaper to fix once, at the source, than twenty times downstream.",
        },

        {
          type: "sizingCalculator",
          index: "04.1",
          heading: "Sizing Methodology",
          body: "A widely used wayfinding rule of thumb: work backward from how far a sign needs to be read, then size the lettering to match. Drag the slider — a junction sign read from 12m needs ~40mm caps; a beacon sign spotted from 30m needs ~100mm.",
          min: 3,
          max: 30,
          start: 12,
          factor: 0.3,
        },
        { type: "noteBox", label: "Rule 2 — Crowd Clearance", text: "In a dense standing crowd, sightlines below ~2.1m get blocked by the people themselves. Every standing sign keeps its readable face between 1.6m and 2.9m above ground — high enough to clear heads, low enough to stay human-scaled." },

        {
          type: "twoColText",
          index: "04.2",
          heading: "The Complete Sign Family",
          body: "20 sign types across all five tiers, each designed once as a reusable template — 201+ physical installs come from printing the same file at real mapped locations.",
        },
        { type: "image", src: "images/rath-yatra/RATH-YATRA-12-COMPLETE-SIGN-FAMILY-ALL-TIERS.jpg" },
        {
          type: "imageGrid",
          cols: 2,
          images: [
            { src: "images/rath-yatra/RATH-YATRA-13-SAFE-ZONE-MARKER-TIER.jpg", tag: "Safe Zone Marker — Tier 1, sited at real recorded crowd-crush locations" },
            { src: "images/rath-yatra/RATH-YATRA-14-ACCESSIBLE-ROUTE-TIER-3.jpg", tag: "Accessible Route — Tier 3, contrast-corrected" },
          ],
        },
        {
          type: "textBlock",
          body: "Overhead & dense-crowd formats, built for visibility above head height: a Safety Beacon Flag (700×2000mm on a 4.5m pole), a Chaka Gate Banner (2500×700mm, overhead), and a Welcome & Safety Banner (3000×900mm at entry points).",
        },
        { type: "image", src: "images/rath-yatra/RATH-YATRA-15-OVERHEAD-BANNERS-ALL-THREE.jpg" },
        {
          type: "textBlock",
          body: "Shuttle service sits in Tier 2 — Directional, built out into a full transit family: stop markers, auto stands, terminal signage, and a route/schedule board.",
        },
        { type: "image", src: "images/rath-yatra/RATH-YATRA-16-TRANSIT-SIGNAGE-FAMILY.jpg" },
        {
          type: "textBlock",
          body: "The brochure: an A3 sheet, trifold with a secondary half-fold. Side A carries the map at a 2:1 ratio against its legend; Side B carries eight image-forward content panels.",
        },
        {
          type: "imageGrid",
          cols: 2,
          images: [
            { src: "images/rath-yatra/RATH-YATRA-17-SIDE-MAP-LEGEND.jpg", tag: "Side A — Map + Legend" },
            { src: "images/rath-yatra/RATH-YATRA-18-SIDE-B-CONTENT-GRID.jpg", tag: "Side B — Content Grid" },
          ],
        },

        {
          type: "twoColText",
          navLabel: "Prove",
          navTime: "05",
          index: "05 / Prove",
          heading: "Testing It Against A Real Street.",
          body: "A sign that only exists on a clean cream background hasn't actually been tested. I placed the Rules & Guidelines board — the sign carrying the most text in the whole system — into two real Puri street photographs: one quiet approach road, and one actual dense crowd at a temple gate.\n\nThe quiet version looked fine. That was never the real test. The dense-crowd version is the one that mattered, because that's the exact condition the sign was designed for, and the condition where most wayfinding quietly fails — legible type competing with real signage clutter, real people, real light. It held up. That's the closest thing this project has to proof, short of an actual installation.",
        },
        {
          type: "imageGrid",
          cols: 2,
          images: [
            { src: "images/rath-yatra/RATH-YATRA-19-QUIET-STREET.jpg", tag: "Quiet street" },
            { src: "images/rath-yatra/RATH-YATRA-20-DENSE-CROWD-TEMPLE-GATE.jpg", tag: "Dense crowd, temple gate" },
          ],
        },
        {
          type: "textBlock",
          body: "More mockups in context: the shuttle service at a roundabout and at the actual bus terminal alongside real coaches, a junction directional post mounted on an existing municipal lamp post (no new infrastructure needed), and the map board tested at two different real intersections.",
        },
        {
          type: "imageGrid",
          cols: 2,
          images: [
            { src: "images/rath-yatra/RATH-YATRA-21-MOCKUP-SHUTTLE-SERVICE-ROUNDABOUT.jpg" },
            { src: "images/rath-yatra/RATH-YATRA-22-MOCKUP-SHUTTLE-SERVICE-BUS-TERMINAL.jpg" },
            { src: "images/rath-yatra/RATH-YATRA-23-MOCKUP-DIRECTIONAL-POST-LAMP-POST.jpg" },
            { src: "images/rath-yatra/RATH-YATRA-24-MOCKUP-MAP-BOARD-COMMERCIAL-JUNCTION.jpg" },
          ],
        },
        {
          type: "statGrid",
          stats: [
            { value: "25", label: "Sign & banner types" },
            { value: "201+", label: "Physical installs specified" },
            { value: "5", label: "Priority colour tiers" },
            { value: "25", label: "Custom pictograms" },
            { value: "3", label: "Map formats" },
            { value: "1", label: "Brochure, 8 panels" },
          ],
        },

        {
          type: "twoColText",
          navLabel: "Move Forward",
          navTime: "06",
          index: "06 / Move Forward",
          heading: "What I'd Still Question.",
          body: "I'd still question the Odia translations. Every line of local-language copy in this system is marked draft, on purpose — written in good faith, but I'm not a native speaker, and a wrong word on real signage isn't a small mistake. That's not a gap I'm comfortable rounding up from.\n\nI'd also still question whether the pedestrian-volume model holds against a real headcount, and whether the chaka positions match this year's actual barricade plan rather than last year's. A model built from public advisories is a reasonable starting assumption. It isn't a substitute for walking the route again, closer to the date.",
        },
        { type: "bigStatement", text: "What changed most over the course of this project wasn't the visual system. It was how much of the work turned out to be about deciding what to say no to." },
        {
          type: "hmw",
          heading: "Next Steps",
          items: [
            "Real Odia verification — every file is marked draft; a native speaker or local vendor needs to review before fabrication.",
            "On-the-ground validation — the pedestrian volume model, chaka positions, and sign quantities should be checked against current-year advisories.",
            "Installation/elevation diagram — one drawing showing pole, banner, and flag side-by-side with the height call-outs already established.",
            "Further context mockups — more real-street placements, especially at the highest-risk junctions identified in research.",
          ],
        },
        { type: "quote", text: "A map that says less to say more. An icon redrawn because \u201ccorrect\u201d wasn't the same as \u201cunmistakable.\u201d A system built to be reprinted and repositioned, not treated as finished. I went back more times than I moved forward in a straight line. I'd still call that the more honest way to build something this many people are going to rely on — on foot, in a crowd, without a signal." },
      ],
    },
  },


  {
    id: "grocery-wallet",
    title: "Grocery Shopping As A System",
    category: "Product Design / UX",
    badge: "Systems Thinking",
    eyebrow: "Systems Thinking Coursework",
    description: "A systems-thinking study of how customers, stores, platforms, supply chains, and logistics hold up something as ordinary as buying groceries — six frameworks, a physical giga-map, and one proposed direction still to be continued.",
    thumbnail: "images/grocery-wallet/GROCERY-WALLET-01-THUMBNAIL.jpg",
    year: "2026",
    tall: true,
    homeOutcome: { label: "Outcome", stat: null, text: "Mapped grocery shopping as a system across seven dimensions and surfaced the leverage points worth designing for next." },
    caseStudy: {
      tag: "Systems Thinking",
      indexLabel: "[07]",
      tagline: "It looked like an errand. It behaved like a system.",
      heroImage: "images/grocery-wallet/GROCERY-WALLET-02-HERO.jpg",
      heroImagePosition: "center top",
      meta: [
        { label: "Role", val: "Research & Systems Mapping" },
        { label: "Type", val: "Systems Thinking Coursework" },
        { label: "Team", val: "Group 04 — 9 Members" },
        { label: "Frameworks", val: "5 Whys · Causal Loop · Iceberg · Bullwhip · Giga Map" },
      ],
      blocks: [
        {
          type: "twoColText",
          index: "01 / Notice",
          navLabel: "Notice",
          navTime: "01",
          heading: "Why An Errand Deserved A System Diagram",
          body: "Grocery shopping seemed too ordinary to study. That was exactly why we picked it. It isn't a single activity — a digital order still depends on physical inventory, workers, packaging and delivery, connecting customers, stores, platforms, suppliers, pickers and delivery partners in one motion most people finish in under ten minutes and never think about again.\n\nI noticed something else, too — I wasn't observing this system from outside it. I was inside it. Kirana for a small top-up. Supermarket for the monthly run. Quick commerce when I forgot something an hour before guests arrived. Same person, four different behaviours, switching on time, urgency, price and quantity, sometimes within the same week. If the same person behaves this differently depending on context, grocery shopping isn't a habit. It's a system responding to conditions — worth taking apart properly.",
        },
        {
          type: "tagPills",
          heading: "Four Formats, One Shopper, Depending On The Day",
          tags: ["Kirana", "Supermarket", "Quick Commerce", "Monthly Bulk Buy"],
        },

        {
          type: "twoColText",
          index: "02 / Toolkit",
          navLabel: "Toolkit",
          navTime: "02",
          heading: "How We Took It Apart",
          body: "Systems thinking gives you instruments, not answers. We used six of them, each built to catch a different kind of blindness. None gave us the system on their own — used together, they gave us enough of it to stop guessing.",
        },
        {
          type: "defList",
          items: [
            { label: "5 Whys", value: "Pushes past the first explanation to the structural one underneath it." },
            { label: "Causal Loop Diagram", value: "Shows what reinforces itself, and what would balance it out." },
            { label: "Connection Circle", value: "Traces how the far end of a system loops back to its beginning." },
            { label: "Iceberg Model", value: "Separates the event you can see from the belief system underneath it." },
            { label: "Bullwhip Check", value: "Tests how a small signal gets louder as it travels down a chain." },
            { label: "Giga Map", value: "Holds the whole system on one surface, instead of one slide at a time." },
          ],
        },

        {
          type: "twoColText",
          index: "03 / Research",
          navLabel: "Research",
          navTime: "03",
          heading: "Before The Map, The Visit",
          body: "The first draft of our understanding didn't come from a slide template. It came from walking into dark stores and asking questions we didn't already have tidy answers for — then pulling in a solo UX case study on dark-store operations as a check against what we were seeing first-hand. It described dark stores as micro-fulfilment hubs built for picking and dispatching rather than browsing, and it surfaced real complaints about undisclosed expiry dates — a useful sign that what we were noticing wasn't specific to one platform. It was structural to the format.\n\nOnce the questions were on the table, the synthesis happened on a wall, not a screen — stickies colour-coded by theme, physically moved until threads appeared. That wall became the seed for the giga map that closes this study.",
        },
        {
          type: "hmw",
          heading: "Questions We Didn't Have Tidy Answers For",
          items: [
            "Why do people still choose kirana stores over supermarkets and quick commerce?",
            "Why do delivery partners choose to work for a ten-minute-delivery platform?",
            "Why do quick-commerce companies still lose money while completing deliveries on time?",
            "How does a dark store decide which few thousand SKUs to stock?",
            "What happens to stock that expires before anyone buys it?",
          ],
        },
        { type: "noteBox", label: "Secondary Reference", text: "\u201cDark-store unlocked: A UX case study in driving sales through smart operations,\u201d Medium — Design Bootcamp, 2025." },

        {
          type: "twoColText",
          index: "04 / 5 Whys",
          navLabel: "5 Whys",
          navTime: "04",
          heading: "Why Is The Fastest Way To Shop The Hardest Way To Budget?",
          body: "We picked this question over the others because it was the only one that implicated both sides of the transaction — customer and platform — at the same time.",
        },
        {
          type: "evolution",
          heading: "Customer Side",
          stages: [
            { title: "Instant Order", body: "Almost no friction between wanting something and buying it." },
            { title: "No Pause", body: "Low friction removes the pause where a plan would normally form." },
            { title: "Unplanned Purchase", body: "Becomes the default setting, not the exception." },
            { title: "Impulsive Buying", body: "Repeated often enough, unplanned purchase becomes habit." },
            { title: "Budget Imbalance", body: "Not from one purchase, but from many small ones never weighed against each other." },
          ],
        },
        {
          type: "evolution",
          heading: "Platform Side",
          stages: [
            { title: "No Regular Pattern", body: "Orders arrive small and frequent instead of planned and consolidated." },
            { title: "Weak Demand Signal", body: "Lower customer-order-frequency signals worth planning around." },
            { title: "Fixed Cost Per Delivery", body: "A small order and a large one cost roughly the same to fulfil." },
            { title: "More Picking, Packing, Runs", body: "For the same or lower revenue per trip." },
            { title: "Operational Burnout", body: "The load shows up downstream, on the fulfilment side of the same system." },
          ],
        },
        {
          type: "bigStatement",
          text: "The interface that makes buying effortless is also the one that removes the moment where budgeting would normally happen. One convenience, two costs, on opposite ends of the same transaction.",
        },

        {
          type: "twoColText",
          index: "05 / Causal Loop",
          navLabel: "Causal Loop",
          navTime: "05",
          heading: "Convenience Feeds Itself. So Does The Pressure Behind It.",
          body: "Two reinforcing loops, drawn from the giga-map board — and they don't agree with each other.",
        },
        {
          type: "defList",
          heading: "Loop R1 — Speed Pressure",
          items: [
            { label: "Convenience \u2192", value: "More small, frequent orders" },
            { label: "More small, frequent orders \u2192", value: "More delivery activity" },
            { label: "More delivery activity \u2192", value: "More picking & packing" },
            { label: "More picking & packing \u2192", value: "Operational pressure \u2192 (which platforms answer with still more convenience, restarting the loop)" },
          ],
        },
        {
          type: "defList",
          heading: "Loop R2 — Planning Economics",
          items: [
            { label: "Household commits to a plan \u2192", value: "Consolidated order" },
            { label: "Consolidated order \u2192", value: "Order value rises" },
            { label: "Order value rises \u2192", value: "Unit economics improve" },
            { label: "Unit economics improve \u2192", value: "Funds the bonuses & offers that nudge the next household to plan" },
          ],
        },
        {
          type: "textBlock",
          body: "Neither loop is good or bad by itself. What the diagram showed us is that the system currently runs almost entirely on the first loop, and barely touches the second — planning isn't the opposite of convenience, it's what quietly pays for it.",
        },

        {
          type: "twoColText",
          index: "06 / Iceberg Model",
          navLabel: "Iceberg Model",
          navTime: "06",
          heading: "The Delivery Takes Ten Minutes. The Belief Took Longer.",
          body: "We went in expecting to study a delivery format. What we found underneath it was a belief about time — that waiting, even briefly, has become the failure state worth engineering away at almost any cost.",
        },
        {
          type: "defList",
          items: [
            { label: "Events", value: "A trending item sells out within hours. A delivery runs late. A checkout shows an item just gone out of stock." },
            { label: "Patterns", value: "The same categories run out first — fast snacks, dairy, anything trending that week. Basket sizes stay small across repeat customers." },
            { label: "Structure", value: "A curated few thousand SKUs per dark store. Fixed per-delivery cost regardless of order size. Layouts built for picking speed, not browsing." },
            { label: "Mental Models", value: "Fast is treated as the same thing as good. Waiting, even briefly, is the failure state. Price and availability are someone else's problem to track." },
          ],
        },

        {
          type: "twoColText",
          index: "07 / Bullwhip Check",
          navLabel: "Bullwhip Check",
          navTime: "07",
          heading: "A Small Spike, Shouted Down The Chain",
          body: "Grocery quick commerce is a near-perfect host for the bullwhip pattern — a small demand signal getting amplified at every stage it passes through. We didn't have sales data to prove this happens at scale. What we had was the structural precondition: no buffer layer between a viral spike and a live reorder decision. That's enough to flag it as a real fault line, not a hypothetical one.",
        },
        {
          type: "evolution",
          stages: [
            { title: "Trending Post", body: "One recipe, one influencer, one viral moment." },
            { title: "Consumer Demand", body: "A spike for one SKU at nearby dark stores." },
            { title: "Store Reorder", body: "Restocking requests jump past what the trend needs." },
            { title: "Supplier Production", body: "A demand curve read as structural, not temporary." },
          ],
        },

        {
          type: "twoColText",
          index: "08 / Findings",
          navLabel: "Findings",
          navTime: "08",
          heading: "What The Map Actually Taught Us",
          body: "",
        },
        {
          type: "hmw",
          items: [
            "Convenience and planning pull in opposite directions — the system rewards speed over foresight, and that gap is where both budget imbalance and food waste start.",
            "Speed for the customer becomes pressure somewhere else in the system — pickers, delivery partners and inventory teams absorb what the interface removes.",
            "Demand has almost no shock absorber — a single viral moment can move through the chain with very little to slow it down.",
            "Trust is thinner than it looks — hidden expiry dates and dismissive support are the system's operational opacity becoming visible one customer at a time.",
            "The system is built around the transaction, not the relationship — almost none of the seven dimensions we mapped are designed around a customer who plans and returns.",
          ],
        },

        {
          type: "twoColText",
          index: "09 / Business Lens",
          navLabel: "Business Lens",
          navTime: "09",
          heading: "The Map Isn't A Product. It's Where One Could Stand.",
          body: "We stopped at the giga map on purpose — the point of this project was never to design the fix, it was to understand the system well enough that a fix, if we ever built one, wouldn't be guessing. But a systems view like this is also, quietly, a business view.",
        },
        {
          type: "cardGrid",
          cols: 2,
          items: [
            { title: "Planning Is A Retention Lever, Not A Friction Reducer", body: "Getting customers to commit to a plan, even loosely, earns predictability — which shows up as margin, not just satisfaction." },
            { title: "Consolidation Is A Margin Lever", body: "Since delivery cost stays roughly fixed regardless of basket size, nudging baskets larger turns the same fleet into a higher-margin one." },
            { title: "Transparency Is A Differentiation Lever", body: "Every platform races on the same ten-minute promise. Almost none race on trust — visible expiry, honest stock, accountable quality." },
            { title: "Demand Amplification Is A Risk You Can Price For", body: "Once a system is known to have no shock absorber, a business can build one — buffer stock, flexible contracts, faster reorder logic." },
          ],
        },

        {
          type: "twoColText",
          index: "10 / Proposed Direction",
          navLabel: "Proposed Direction",
          navTime: "10",
          heading: "One Leverage Point, Sketched — Not Solved",
          body: "We picked the moment just before purchase as the one leverage point worth sketching further: a planning-and-budget layer, loosely explored as a \u201cGrocery Wallet\u201d concept, that lets a household commit to a monthly budget once instead of deciding, and second-guessing, on every single order.\n\nThis is a proposed direction, not a finished product. The screens exist to make one idea concrete enough to argue with — they haven't been tested, and the interaction details are still open questions. What's here is a starting sketch to be continued, not a shipped answer.",
        },
        {
          type: "image",
          src: "images/grocery-wallet/GROCERY-WALLET-03-GROCERY-WALLET-INTRO.jpg",
          placeholder: "Grocery Wallet — an early, unvalidated sketch of a monthly budget-and-category layer",
        },
        {
          type: "noteBox",
          label: "To Be Continued",
          text: "Validating this against real order-history data, usability-testing the preload moment, and designing for the edge cases that break a wallet model (refunds, partial cancellations, shared households) are all still open — this is where the next pass would start.",
        },

        {
          type: "twoColText",
          index: "11 / Giga Map",
          navLabel: "Giga Map",
          navTime: "11",
          heading: "Seven Dimensions. One Purchase.",
          body: "A causal loop shows you a mechanism. An iceberg shows you a depth. Neither shows you the whole shape — for that, we needed everything on one surface at once. This is the actual output of the project: the physical board every finding above was pulled from.",
        },
        {
          type: "cardGrid",
          cols: 4,
          items: [
            { title: "Customer", body: "Needs, habits, impulse, budget." },
            { title: "Store", body: "Assortment, layout, inventory." },
            { title: "Platform", body: "Discovery, pricing, convenience." },
            { title: "Supply Chain", body: "Supplier, manufacturer, replenishment." },
            { title: "Logistics", body: "Picking, packing, delivery." },
            { title: "Economics", body: "Basket size, cost, margins." },
            { title: "Technology & Infrastructure", body: "App, data, dark stores, roads." },
          ],
        },
        {
          type: "image",
          src: "images/grocery-wallet/GROCERY-WALLET-09-GIGAMAP-MIDBUILD.jpg",
          placeholder: "The full giga-map board — stickies colour-coded by dimension, connected by hand-drawn threads",
        },
        {
          type: "image",
          src: "images/grocery-wallet/GROCERY-WALLET-11-GIGAMAP-DETAIL.jpg",
          placeholder: "Giga-map detail — one section of the board, close up",
        },
        {
          type: "textBlock",
          body: "The board looked chaotic before it looked useful, and it stayed chaotic for a while. That was the point — a giga map that resolves too quickly usually means someone stopped looking for connections too early.",
        },

        {
          type: "quote",
          text: "I went into this project expecting to study an app category. I came out having studied a belief system about time, wrapped around a purchase most people make without thinking.",
        },
        {
          type: "noteBox",
          label: "Group 04 — Under The Guidance Of Prof. Dhaval Joshi, Prof. Chaitanya P., Prof. Ajay Goyal",
          text: "Vedanshi Joshi, Harshita Bhagtani, Karan Panda, Stuti Roy, Aarya Yenpure, Hitanshi Deliwala, Priyanshi Kalaria, Rency Patel, and Kalgi Ruparelia.",
        },
      ],
    },
  },


  {
    id: "pushpaj",
    title: "Pushpaj",
    category: "Branding",
    badge: "Branding",
    eyebrow: "Dairy & Ice Cream Brand Identity",
    description: "A brand development project reviving a third-generation Rajpipla dairy — a dot-based visual system carried across six packaging formats, from strategy to shelf-ready artwork.",
    thumbnail: "images/pushpaj/PUSHPAJ-01-THUMBNAIL.jpg",
    year: "2026",
    tall: true,
    homeOutcome: { label: "What I Owned", stat: null, text: "The visual language logic and the full packaging system end to end — six SKUs, print-ready, on a ten-person brand team." },
    caseStudy: {
      tag: "Case Study",
      indexLabel: "[07]",
      tagline: "The dot wasn't decoration. It was the whole system, scaled down.",
      heroImage: "images/pushpaj/PUSHPAJ-02-HERO.jpg",
      meta: [
        { label: "Role", val: "Visual Designer & Packaging Lead" },
        { label: "Type", val: "Group Project · Brand Identity" },
        { label: "Year", val: "2026" },
        { label: "Team", val: "10 Designers" },
      ],
      // navLabel / navTime tag a block as a stop on the left-hand jump
      // rail (see js/case-study.js) — the same timeline feature used on
      // the PANDA case study.
      blocks: [
        {
          type: "twoColText",
          navLabel: "Overview",
          navTime: "01",
          index: "01 / Overview",
          heading: "Never Serve What You Wouldn't Eat Yourself.",
          body: "Pushpaj carries the legacy of Ganesh Cold Drinks in Rajpipla, built on one rule the family kept for three generations: never serve what you wouldn't eat yourself. Fresh, local milk, no shortcuts, no preservatives — and decades of trust inside one town.\n\nOutside that town, the brand barely existed. The brief wasn't to invent a personality from nothing. It was to rebuild recognition and give three generations of trust a visual language strong enough to hold its own on a shelf full of louder, newer competitors.",
        },
        { type: "image", src: "images/pushpaj/PUSHPAJ-03-ARCHIVAL-PHOTO-GANESH-COLD.jpg", placeholder: "Archival Photo — Ganesh Cold Drinks, the founder's original shop front" },
        {
          type: "tagPills",
          heading: "Brand Personality — Everyman · Caregiver · Innocent",
          tags: ["Fresh", "Traditional", "Clean", "Honest", "Approachable", "Caring"],
        },
        { type: "noteBox", label: "Name Origin", text: "Founded by grandparents Pushpa and Jash, the name \"Pushpaj\" is an amalgamation of their names — the family legacy built directly into the word on every pack." },

        {
          type: "twoColText",
          navLabel: "My Focus",
          navTime: "02",
          index: "02 / My Focus",
          heading: "What Was Mine, On A Team Of Ten.",
          body: "Ten people worked on Pushpaj — strategy, illustration, packaging, and digital, split across the team. My part was narrower: the visual language logic, and the packaging system end to end, from structural layout studies to print-ready artwork across six SKUs — the Cassata box, cups, family pack, roll cut, cone, and candy bar.",
        },
        {
          type: "cardGrid",
          cols: 3,
          items: [
            { title: "Visual Language", body: "Illustration logic and layout grammar — translating a Bhil-inspired art direction into a repeatable system of primary, secondary, and ingredient-level graphics." },
            { title: "Packaging System", body: "Layout architecture for six formats, balancing brand consistency against the real constraints of each pack — from a small cup to a family tub." },
            { title: "Production Detail", body: "Nutrition panels, ingredient lists, FSSAI marks, barcodes — so every pack was shelf-ready and regulation-accurate, not just good-looking." },
          ],
        },

        {
          type: "twoColText",
          navLabel: "Strategy",
          navTime: "03",
          index: "03 / Strategy",
          heading: "One Dot, Doing Every Job.",
          body: "The ambition: turn a local Rajpipla name into a brand recognisable well beyond it — playful, fresh, trustworthy, vibrant — without losing the Rajwada elegance and Bhil-community warmth the family had always carried.\n\nThat warmth needed one visual anchor small enough to work everywhere: as a logo core, a bullet, a background texture, a wordmark accent — without ever being redrawn for the job. The dot became that anchor, the simplest unit in Bhil art, standing in for growth and for a story built with intention.",
        },
        { type: "image", src: "images/pushpaj/PUSHPAJ-06-BHIL-COMMUNITY-ATTIRE-ART.jpg", placeholder: "Bhil Community Attire & Art — the reference the dot-based visual language grew out of" },

        {
          type: "twoColText",
          navLabel: "Identity",
          navTime: "04",
          index: "04 / Identity",
          heading: "One Mark, Three Jobs.",
          body: "",
        },
        { type: "image", src: "images/pushpaj/PUSHPAJ-08-PRIMARY-LOGO-FULL-CIRCLE.jpg", placeholder: "Primary Logo — Full Circle" },
        {
          type: "defList",
          heading: "Three Usage Tiers",
          items: [
            { label: "Primary Logo (Full Circle)", value: "The go-to version for websites, posters, icons, and stationery." },
            { label: "Compact Logo (Half Circle)", value: "Used when space is limited, built for social media and narrow layouts." },
            { label: "Packaging Mark (¾ Circle)", value: "Exclusive to product packaging." },
          ],
        },
        {
          type: "textBlock",
          body: "Colour-coded logo variants extend the identity across categories — blue for dairy, pink for ice cream, orange for sweets — keeping every category distinct while staying unmistakably Pushpaj.",
        },
        { type: "image", src: "images/pushpaj/PUSHPAJ-40-COLOUR-CODED-LOGO-VARIANTS.jpg", placeholder: "Colour-Coded Logo Variants — dairy (blue), ice cream (pink), sweets (orange)" },

        {
          type: "twoColText",
          navLabel: "System",
          navTime: "05",
          index: "05 / System",
          heading: "Typography & Colour.",
          body: "",
        },
        {
          type: "defList",
          items: [
            { label: "Primary Typeface", value: "Bricolage Grotesque" },
            { label: "Body Typeface", value: "Outfit" },
          ],
        },
        {
          type: "swatchGrid",
          heading: "Core Palette",
          swatches: [
            { hex: "#71B35B", name: "Green" },
            { hex: "#FAEAB7", name: "Cream" },
            { hex: "#2A54A2", name: "Blue" },
          ],
        },
        { type: "noteBox", label: "Extended Visual-Language Palette", text: "A wider, muted palette drawn from Rajpipla's textiles, murals, and landscape — used across illustration and packaging accents rather than in the core mark itself." },

        {
          type: "twoColText",
          navLabel: "Language",
          navTime: "06",
          index: "06 / Language",
          heading: "Three Layers, One Lens.",
          body: "The visual language is organised into three layers, each telling the Pushpaj story through a Bhil-inspired lens. Building the logic and hierarchy of this system was part of my core contribution.",
        },
        {
          type: "cardGrid",
          cols: 3,
          items: [
            { title: "Primary Elements", body: "The core of the brand — the dairy process itself, used almost everywhere for consistency." },
            { title: "Secondary Elements", body: "Supporting graphics — Rajpipla monuments and traditional dairy tools that add place and context." },
            { title: "Ingredient Elements", body: "Stylised fruits, nuts, and natural flavours, used on packaging and flavour-specific posters." },
          ],
        },

        {
          type: "twoColText",
          navLabel: "The Packaging Problem",
          navTime: "07",
          index: "07 / The Packaging Problem",
          heading: "Six Formats Couldn't Mean Six Different Brands.",
          body: "A cup, a family tub, and a candy-bar wrapper are three completely different shapes to design for. Every pack needed to feel familiar yet refreshed — which meant building one layout architecture that could flex across all six, while keeping the logo, flavour name, tagline, and trust icons consistent no matter the shape underneath them.",
        },
        { type: "image", src: "images/pushpaj/PUSHPAJ-15-PACKAGING-LAYOUT-GRID-WIREFRAME.jpg", placeholder: "Packaging Layout Grid — the wireframe sheet the shared hierarchy was built from" },
        {
          type: "hmw",
          heading: "Design Principles",
          items: [
            "A clean, repeatable hierarchy: logo → flavour name → tagline → hero product shot → trust icons.",
            "Solid, flavour-coded backgrounds — no gradients or busy textures — for shelf clarity.",
            "Consistent placement of regulatory information: nutrition panel, ingredients, FSSAI mark, barcode.",
          ],
        },
        { type: "noteBox", label: "The One Deliberate Exception", text: "Every other format shared the same hierarchy. Cassata broke it on purpose — \"Every Slice Feels Special\" needed to read as its own moment, not another SKU falling in line, so it got a standalone diagonal-slice hero instead of the shared grammar." },

        {
          type: "twoColText",
          navLabel: "Six Formats, One Grammar",
          navTime: "08",
          index: "08 / Six Formats, One Grammar",
          heading: "Every Shape, The Same Logic Applied Differently.",
          body: "",
        },
        {
          type: "colorBand",
          eyebrow: "Cassata",
          heading: "\"Every Slice Feels Special\"",
          image: "images/pushpaj/PUSHPAJ-16-CASSATA-PACK-FRONT-FACE.jpg",
          imagePlaceholder: "Cassata Pack — Front Face",
          body: "A standalone design, using a diagonal slice illustration as the hero visual to communicate the layered, indulgent nature of the product.",
        },
        {
          type: "colorBand",
          reverse: true,
          eyebrow: "Small & Big Cups",
          heading: "A Scoop-Forward Layout",
          image: "images/pushpaj/PUSHPAJ-19-STRAWBERRY-CUP-FLAT-ARTWORK.jpg",
          imagePlaceholder: "Strawberry Cup — Flat Artwork",
          body: "The flavour name large and centred, supported by trust icons along the edge.",
        },
        {
          type: "colorBand",
          eyebrow: "Family Pack",
          heading: "A Double-Scoop Hero, Scaled Up",
          image: "images/pushpaj/PUSHPAJ-22-MANGO-FAMILY-PACK-FLAT-ARTWORK.jpg",
          imagePlaceholder: "Mango Family Pack — Flat Artwork",
          body: "The same double-scoop hero shot, scaled for the larger tub — keeping the cups' visual grammar for shelf consistency.",
        },
        {
          type: "colorBand",
          reverse: true,
          eyebrow: "Roll Cut — Sitafal",
          heading: "\"A Timeless Indian Favourite\"",
          image: "images/pushpaj/PUSHPAJ-24-SITAFAL-ROLL-CUT-FLAT-ARTWORK.jpg",
          imagePlaceholder: "Sitafal Roll Cut — Flat Artwork",
          body: "Laid out as a wraparound band, net volume and icons anchored to the logo circle.",
        },
        {
          type: "colorBand",
          eyebrow: "Cone",
          heading: "A Radial Layout For A Fan-Shaped Wrapper",
          image: "images/pushpaj/PUSHPAJ-27-CHOCOLATE-CONE-FULL-WRAPPER.jpg",
          imagePlaceholder: "Chocolate Cone — Full Wrapper",
          body: "Nutrition and barcode information running along the tapering edge.",
        },
        {
          type: "colorBand",
          reverse: true,
          eyebrow: "Candy Bar",
          heading: "A Vertical Layout, Two Marks Balanced",
          image: "images/pushpaj/PUSHPAJ-28-MANGO-DOLLY-CANDY-FULL-WRAPPER.jpg",
          imagePlaceholder: "Mango Dolly Candy — Full Wrapper",
          body: "A vertical layout balancing two logo marks against the candy illustration and the full nutritional panel.",
        },
        { type: "image", src: "images/pushpaj/PUSHPAJ-29-FULL-PACKAGING-FAMILY-FLAT.jpg", placeholder: "Full Packaging Family — flat lay / hero shot of all six SKUs together" },
        { type: "bigStatement", text: "Six formats, one consistent visual system — designed to sit together confidently on shelf while giving each flavour its own moment." },

        {
          type: "twoColText",
          navLabel: "Applications",
          navTime: "09",
          index: "09 / Applications",
          heading: "Past The Shelf.",
          body: "Every social post and poster uses a solid colour background — no gradients or busy textures — so the feed stays as clean and consistent as the packaging. The same dot motif and colour language carried into out-of-home, digital, and retail moments beyond the shelf itself.",
        },
        { type: "image", src: "images/pushpaj/PUSHPAJ-41-SOCIAL-AND-POSTER-APPLICATIONS.jpg", placeholder: "Social Posts & Posters — flavour-led layouts built for shelf-level readability at a glance" },
        { type: "image", src: "images/pushpaj/PUSHPAJ-42-EXTENDED-TOUCHPOINTS.jpg", placeholder: "Extended Touchpoints — billboard, website, retail merchandise, and delivery-van signage" },

        {
          type: "twoColText",
          navLabel: "Reflection",
          navTime: "10",
          index: "10 / Reflection",
          heading: "The Flex Was The Hard Part.",
          body: "Working on Pushpaj as packaging lead and visual designer meant translating a strategic brand story into physical, shelf-ready material — balancing regulatory detail with warmth and craft. It sharpened how I think about layout systems that need to flex across many formats without losing one recognisable identity. A logo that only works at one size, on one background, on one pack, isn't a system yet. Six formats later, this one was.",
        },
        {
          type: "videoPlaceholder",
          src: "images/pushpaj/PUSHPAJ-43-PACKAGING-TURNAROUND-VIDEO.mp4",
          aspect: "16/9",
          label: "Packaging turnaround — a full 360° video of the six-SKU family, in motion",
        },
        {
          type: "noteBox",
          label: "Project Credits — A Group Project, Batch 2023",
          text: "Created by Karan Panda, Unnati Jain, Aditya Khamkar, Jainil Shukla, Bhumika Jain, Prachi Prajapati, Laksh Bhatia, Naisha Oza, Harshita Bhagtani, Sanyarose Palliyil, Sanjana Apuri, Rishab Agrawal, Sejal Madhave, Keisha Jain, and Dhatri Patel.",
        },
        { type: "quote", text: "Follow our trail of dots to create the world of Pushpaj." },
      ],
    },
  },


  {
    id: "chilika-dairy",
    title: "Chilika Dairy",
    category: "Branding",
    badge: "Branding",
    eyebrow: "Artisanal Brand Identity",
    description: "Complete brand identity for an artisanal dairy, capturing heritage and craft through restrained visual language.",
    thumbnail: "images/chilika-dairy/CHILIKA-DAIRY-01-THUMBNAIL.jpg",
    year: "2025",
    tall: true,
    homeOutcome: { label: "Description", stat: null, text: "A contemporary dairy identity inspired by the culture and heritage of Manikpatna." },
    // Shown on the homepage instead of a single feat-media image — a tall
    // product shot beside two stacked brand-mark tiles.
    mediaGroup: ["images/chilika-dairy/CHILIKA-DAIRY-02-CHILIKA-DAIRY-PRODUCT.jpg", "images/chilika-dairy/CHILIKA-DAIRY-03-CHILIKA-DAIRY-MARK.jpg", "images/chilika-dairy/CHILIKA-DAIRY-04-CHILIKA-DAIRY-LOCKUP.jpg"],
    caseStudy: {
      tag: "Branding",
      indexLabel: "[04]",
      tagline: "Building a dairy brand around a lake, a legend, and a bowl of dahi.",
      heroImage: "images/chilika-dairy/CHILIKA-DAIRY-22-HERO.jpg",
      meta: [
        { label: "Where", val: "Chilika Lake, Odisha, India" },
        { label: "Category", val: "Dairy & Dahi (Curd)" },
        { label: "Scope", val: "Strategy, Identity, Packaging, Illustration" },
        { label: "Role", val: "Brand Strategist & Designer" },
      ],
      blocks: [
        {
          type: "twoColText",
          index: "01 / Context",
          navLabel: "Context",
          navTime: "01",
          heading: "Overview",
          body: "I gave myself this brief the way I'd want a client to give it to me: one real place, one real tension, and total creative freedom to solve it.\n\nThe place is Chilika Lake — Asia's largest brackish water lagoon, running along the Odisha coast, and one of the last homes of the Irrawaddy dolphin. The tension is something I'd noticed for years without quite being able to name it: almost every regional dairy brand reaches for the same three ingredients — a cow, a green field, a sunrise — regardless of where the milk actually comes from. None of it is specific. None of it is Chilika.\n\nThere's a story that gets told around the lake, about a devotee named Manik whose simple offering of dahi to Lord Jagannath became a symbol of purity and devotion still spoken of today. I wanted to build a brand that could hold the ecology of the lake and the folklore of the region at the same time, without turning either one into a costume.\n\nSo: a purpose-led dairy brand, rooted in Chilika — the kind that could plausibly be run by, and for, the buffalo farmers who've worked its banks for generations.",
        },
        {
          type: "twoColText",
          index: "02 / Strategy",
          navLabel: "Strategy",
          navTime: "02",
          heading: "Before The First Sketch",
          body: "Every brand exercise I run starts with the unglamorous part — the part it's tempting to skip when there's no client waiting on a strategy deck. I made myself sit through it anyway, because every design decision later in this case study traces back to something here.\n\nChilika Dairy, in short: a purpose-led dairy initiative rooted in the ecological and cultural landscape of Chilika. It exists to revive local dahi-making traditions and strengthen the livelihoods of the region's buffalo farmers, combining heritage, sustainability and responsible sourcing into something that tastes, in theory, like the balance of the lake itself.",
        },
        { type: "tagPills", heading: "Brand Values", tags: ["Authenticity", "Sustainability", "Purity & Quality", "Community Upliftment", "Cultural Preservation", "Balance"] },
        { type: "bigStatement", eyebrow: "Brand Mission", text: "&ldquo;To become Odisha's most culturally authentic and socially responsible dairy brand — known for preserving heritage, empowering farmers, and celebrating the spirit of Chilika.&rdquo;" },
        { type: "textBlock", body: "Then I mapped personality — less as a mood board, more as a set of guardrails for every decision that followed." },
        {
          type: "defList",
          heading: "Personality Spectrum",
          items: [
            { label: "Affordable \u2014 Premium", value: "Leans Affordable" },
            { label: "Fun / Easy-going \u2014 Serious / Strict", value: "Evenly balanced between the two" },
            { label: "Modern \u2014 Traditional", value: "Leans Traditional" },
            { label: "Youthful \u2014 Mature / Grown-up", value: "Leans Youthful" },
            { label: "Casual \u2014 Corporate", value: "Strongly leans Casual" },
          ],
        },
        { type: "tagPills", tags: ["Rooted", "Devotional", "Grounded", "Responsible", "Helpful", "Humble", "Auspicious", "Cultural", "Trustworthy"] },
        { type: "textBlock", body: "Two of those calls mattered more than the rest once I got to the logo stage. Leaning traditional over modern meant the identity could afford to feel handcrafted rather than tech-startup clean. And leaning casual over corporate meant illustration and warmth could do real work in the system, instead of sitting in a guideline PDF as an afterthought." },

        {
          type: "colorBand",
          eyebrow: "[03] — Concept One",
          heading: "Reading The Water",
          image: "images/chilika-dairy/CHILIKA-DAIRY-20-READING-THE-WATER-CONCEPT-ONE.jpg",
          body: "My first instinct was to design from the ecology outward. Chilika's whole identity is built on balance — freshwater meeting seawater, land meeting lagoon, a rare dolphin surviving quietly in the middle of it. I wanted a mark that carried that balance structurally, not just as a colour story.",
        },
        { type: "image", src: "images/chilika-dairy/CHILIKA-DAIRY-21-LOGOMARK-FORMULA-CONCEPT-ONE.jpg", tag: "Logomark formula" },
        { type: "textBlock", body: "The logomark is a monogram of C and D — Chilika and Dairy — built as one continuous rounded form. The outer curve reads as the C, holding its shape the way the lake's own coastline holds its water. Inside it, the negative space resolves into the tail of an Irrawaddy dolphin, which does two jobs at once: it's the brand's most literal nod to the lake's ecology, and it quietly turns the C into a D, so the mark can never be separated from the name it stands for." },
        {
          type: "challenges",
          heading: "Key Decisions",
          sub: "What the mark had to get right",
          items: [
            { label: "Decision 01", q: "Rounded geometry, no sharp terminals anywhere.", a: "Sharp corners read as industrial. Everything here needed to read as dairy first — soft, creamy, something you'd trust with a spoon." },
            { label: "Decision 02", q: "A dual-tone gradient instead of a flat fill.", a: "Chilika is defined by two kinds of water meeting inside one body. A gradient was the only honest way to represent that without bolting on a second shape." },
            { label: "Decision 03", q: "Dolphin as negative space, never as a mascot.", a: "An illustrated dolphin on a milk carton would have dated the brand within a year. Hiding it inside the mark's construction lets it read as heritage rather than decoration." },
          ],
        },
        { type: "textBlock", body: "For type, I paired Montserrat Alternates for the wordmark — its soft terminals and curved strokes echo the same water-flow logic as the mark itself — with Cormorant Garamond for anything that needed to sound like heritage rather than product spec, and Noto Sans for the unglamorous jobs: ingredients, nutrition tables, addresses." },
        { type: "textBlock", body: "Colour followed the same brief. #01ac8b and #104c99 for the mark's gradient — freshwater meeting brackish water, quite literally — #192955 as an anchor navy for trust and shelf presence, and a warm off-white, #f8f5f0, standing in for milk without resorting to a pure, clinical white." },
        {
          type: "swatchGrid",
          swatches: [
            { hex: "#01ac8b", name: "Lagoon Teal" },
            { hex: "#104c99", name: "Brackish Blue" },
            { hex: "#192955", name: "Anchor Navy" },
            { hex: "#3a9bbb", name: "Mid Water" },
            { hex: "#f8f5f0", name: "Milk White" },
          ],
        },
        { type: "image", src: "images/chilika-dairy/CHILIKA-DAIRY-08-FOUR-COLOURWAY-GRID-REVERSE.jpg", placeholder: "Four-colourway grid — reverse, tint, and single-colour use", tag: "Built for reverse, tint & single-colour use" },
        { type: "image", src: "images/chilika-dairy/CHILIKA-DAIRY-09-DELIVERY-TRUCK-SIGNAGE-PHOTO.jpg", placeholder: "Delivery-truck signage photo, full-bleed", tag: "Signage & vehicle branding" },

        {
          type: "twoColText",
          index: "04 / Concept Two",
          navLabel: "Concept Two",
          navTime: "04",
          heading: "Reading The Script",
          body: "The second direction started from a different question: what if the brand's most distinctive asset wasn't the lake, but the language spoken around it?",
        },
        { type: "image", src: "images/chilika-dairy/CHILIKA-DAIRY-10-LOGOMARK-FORMULA-CONCEPT-TWO.jpg", placeholder: "Logomark formula, Concept Two", tag: "Logomark formula" },
        { type: "textBlock", body: "Odia is the language of the region, and its letterforms show up in Indian dairy branding far less often than you'd expect. This mark takes the Odia letter ଚ (cha) — the first sound in Chilika — and rebuilds it as a clean, modern ring. The outer circle reads as containment and origin; the inner void reads, depending how long you look at it, as a drop of milk or a bowl of dahi sitting at the centre of the brand." },
        {
          type: "calloutMedia",
          eyebrow: "The Mark, Explained",
          heading: "Concept Two Anatomy",
          media: "images/chilika-dairy/CHILIKA-DAIRY-23-CONCEPT-TWO-ANATOMY-DIAGRAM.jpg",
          mediaPlaceholder: "Annotated rationale diagram — the Odia letterform ring construction",
          left: [{ n: "01. Odia Letterform", b: "Built from ଚ (cha) — the first sound in Chilika." }],
          right: [{ n: "02. Inner Void", b: "Reads as a drop of milk, or a bowl of dahi." }],
        },
        { type: "textBlock", body: "I paired it with Figtree for the wordmark — quieter and more editorial than Montserrat Alternates — the same Cormorant Garamond for heritage voice, and Noto Sans again for utility copy. Colour moved away from water entirely: a deep navy, a warm gold, and two supporting teals. Gold doesn't show up in dairy branding often, and that was the point — it reads closer to a heritage sweet shop than a supermarket chiller." },
        {
          type: "swatchGrid",
          swatches: [
            { hex: "#133154", name: "Deep Navy" },
            { hex: "#f8d236", name: "Warm Gold" },
            { hex: "#008998", name: "Teal" },
            { hex: "#84d0d6", name: "Pale Teal" },
            { hex: "#fafdfd", name: "Off White" },
          ],
        },
        { type: "image", src: "images/chilika-dairy/CHILIKA-DAIRY-11-ILLUMINATED-STOREFRONT-SIGNAGE-PHOTO.jpg", placeholder: "Illuminated storefront signage photo, full-bleed", tag: "Storefront signage" },
        { type: "textBlock", body: "It's the more sophisticated mark of the two, and for a while it was the one I was sure I'd ship." },

        {
          type: "twoColText",
          index: "05 / The Decision",
          navLabel: "The Decision",
          navTime: "05",
          heading: "Choosing A Direction",
          body: "I sat with both directions for longer than I'm usually patient enough to.\n\nConcept Two is the better piece of typography, and I still think it's the stronger logo in isolation — on a business card, on a letterhead, in a brand book. But a business card isn't where a dairy brand actually lives. A dairy brand lives on a shelf, at nine in the morning, competing for a two-second glance from someone who's already half-decided which curd they're buying.\n\nWhen I shrank both marks down to the size they'd actually appear on a 9 cm cup lid and put them side by side, Concept One won without much of a contest. It held its shape at small sizes, it read warm instead of corporate, and it carried the lake story in a way someone could feel even without knowing anything about Chilika or the Irrawaddy dolphin. Concept Two, at that size, just read as \"a nice ring.\"\n\nSo Concept One — the dolphin mark — is the one I carried into packaging and the rest of the system.",
        },
        { type: "bigStatement", text: "&ldquo;It's never love at first sight. The mark I was initially less sure about is the one that actually did the job.&rdquo;" },

        {
          type: "twoColText",
          index: "06 / Execution",
          navLabel: "Execution",
          navTime: "06",
          heading: "Packaging For A Real Shelf",
          body: "I didn't want to design packaging in a vacuum, so before sketching anything I picked up a cup of Amul Masti Dahi — the market leader most Chilika Dairy customers would already have sitting in their fridge — and measured it.",
        },
        { type: "image", src: "images/chilika-dairy/CHILIKA-DAIRY-12-AMUL-MASTI-DAHI-BENCHMARK.jpg", placeholder: "Amul Masti Dahi benchmark photo, product-only crop", tag: "Benchmark: Amul Masti Dahi" },
        {
          type: "defList",
          items: [
            { label: "Top Diameter", value: "9 cm" },
            { label: "Bottom Diameter", value: "7 cm" },
            { label: "Height", value: "3.5 cm" },
            { label: "Top Circumference", value: "28.27 cm" },
            { label: "Bottom Circumference", value: "21.99 cm" },
          ],
        },
        { type: "textBlock", body: "Those numbers weren't a starting point I was free to ignore — they're close to an industry-standard thermoformed cup size, which meant Chilika Dairy could plausibly use the same manufacturing lines and sealing equipment as everyone else on the shelf, rather than needing a custom mould before it had sold a single cup." },
        {
          type: "imageGrid",
          cols: 2,
          gap: 0,
          images: [
            { src: "images/chilika-dairy/CHILIKA-DAIRY-13-EARLY-STRUCTURAL-SKETCHES.jpg", placeholder: "Early structural sketches", tag: "Early structural sketches" },
            { src: "images/chilika-dairy/CHILIKA-DAIRY-14-FINAL-CARRIER-RENDERED.jpg", placeholder: "Final carrier, rendered", tag: "Final carrier, rendered" },
          ],
        },
        { type: "textBlock", body: "Structurally, the multipack sleeve does two jobs at once: it's a carrier with a built-in handle for the walk from the fridge to the counter, and — with its die-cut window — a shelf display that shows the product through the packaging instead of hiding it behind a printed photo of itself.\n\nThe wordmark sits reversed in white on the navy carrier band, which was a deliberate contrast call. Everywhere else in the system, navy is a supporting colour. On the shelf, next to a wall of yellow, green and red competitor packaging, it needed to be the loudest thing in the fridge." },

        {
          type: "twoColText",
          index: "07 / Sub-Brand",
          navLabel: "Sub-Brand",
          navTime: "07",
          heading: "Manikpatna Dahi",
          body: "Every brand needs at least one product that proves the story isn't just decoration. For Chilika Dairy, that's Manikpatna Dahi.\n\nManikpatna is a real fishing village on the Chilika shoreline. I borrowed the name deliberately, tying the product to both a specific place and the legend of Manik from the brand's origin story. The illustration style leans into that heritage rather than away from it: a devotee's hands cupping a bowl of dahi, a bangled arm reaching to receive it — the same gesture the legend describes, rendered as packaging art instead of temple art.",
        },
        { type: "image", src: "images/chilika-dairy/CHILIKA-DAIRY-15-ILLUSTRATION-STYLE-SHEET-CLAY.jpg", placeholder: "Illustration style sheet — clay matka pot, bejewelled arm, ceremonial horse, devotee figure", tag: "Illustration system — pattachitra-inspired" },
        {
          type: "calloutMedia",
          eyebrow: "The Illustration, Revealed",
          heading: "Manikpatna Dahi",
          media: "images/chilika-dairy/CHILIKA-DAIRY-18-MANIKPATNA-DAHI-ILLUSTRATION.jpg",
          left: [
            { n: "01. Heritage", b: "Bold outlines and jewel tones, drawn from Odisha's pattachitra tradition." },
            { n: "02. Gesture", b: "Hands cupping dahi, echoing the Manik legend directly." },
            { n: "03. Name", b: "Manikpatna ties the product to a real place on the lake." },
          ],
          right: [
            { n: "04. Case", b: "Lowercase and playful, distinct from the formal master brand." },
            { n: "05. Colour", b: "Red and cyan, loud enough to stand apart on shelf." },
            { n: "06. Hierarchy", b: "The Chilika Dairy mark stays small, vouching rather than competing." },
          ],
        },
        { type: "textBlock", body: "The wordmark treatment is deliberately less formal than the primary Chilika Dairy identity. It's meant to read as a specific product with its own personality, not just a flavour variant buried in a shelf of identical cups.\n\nWherever Manikpatna Dahi shows up, the small Chilika Dairy mark stays quietly in the corner. The master brand's job here is to vouch for the product, not compete with it." },
        { type: "image", src: "images/chilika-dairy/CHILIKA-DAIRY-16-WORDMARK-LOCKUP-OPTIONS.jpg", placeholder: "Wordmark lockup options", tag: "Wordmark options" },
        {
          type: "cardGrid",
          heading: "The Full Set",
          cols: 2,
          items: [
            { src: "images/chilika-dairy/CHILIKA-DAIRY-19-FINAL-CUP-CARD.jpg", title: "Final Cup", body: "Lid, wall, base" },
            { src: "images/chilika-dairy/CHILIKA-DAIRY-17-BILLBOARD-ENVIRONMENTAL-MOCKUP.jpg", placeholder: "Billboard / environmental mockup", title: "Out In The World", body: "Environmental & signage mockup" },
          ],
        },

        { type: "bigStatement", eyebrow: "[08] — Reflection", text: "&ldquo;It's never love at first sight.&rdquo;", cite: "— Karan Panda" },
        { type: "textBlock", body: "If I'm honest about what this project actually taught me, it's less about dolphins or Odia letterforms and more about sequencing: strategy before symbolism, benchmarking before sketching, two real options on the table before committing to either.\n\nConcept Two is still, technically, the better piece of type design. I don't regret the time spent on it — without it, I wouldn't have trusted Concept One nearly as much. That's usually how it goes." },
      ],
    },
  },

  {
    id: "last-benthrite",
    title: "The Last Benthrite",
    category: "Illustrations",
    badge: "Game Jam",
    eyebrow: "Game Art & Development",
    description: "A 2D vertical-platformer game jam prototype about a small, vulnerable deep-sea creature racing a rising toxic gas — built in three weeks with a two-person team.",
    thumbnail: "images/last-benthrite/BENTHRITE-00-THUMBNAIL.jpg",
    year: "2025",
    tall: true,
    homeOutcome: { label: "Outcome", stat: "3 Wks", text: "from a single jam theme to a complete, submitted, playable first draft." },
    caseStudy: {
      tag: "Game Jam · 2D Vertical Platformer",
      indexLabel: "[01]",
      tagline: "I didn't design a monster. I designed something too small to survive what was chasing it — and worked backward from there.",
      heroImage: "images/last-benthrite/BENTHRITE-01-HERO-KEY-ART.jpg",
      heroImagePosition: "center top",
      meta: [
        { label: "Type", val: "Game Jam · 2D Vertical Platformer" },
        { label: "Duration", val: "3 Weeks" },
        { label: "My Role", val: "Visual Designer & Illustrator" },
        { label: "Collaborator", val: "Aditya Das \u2014 Game Developer" },
      ],
      blocks: [
        {
          type: "statGrid",
          stats: [
            { value: "3", label: "Weeks, start to submission" },
            { value: "2", label: "People on the team" },
            { value: "1", label: "Jam theme: \u201cTo The Top\u201d" },
          ],
        },
        {
          type: "twoColText",
          index: "01 / Notice",
          navLabel: "Notice",
          navTime: "01",
          heading: "The Clock Starts Before The Idea Does",
          body: "We had a theme, a deadline, and no game. That order matters \u2014 it decides how you're allowed to think.\n\nThis was our first game jam as a team. Three weeks, working around everything else in our lives, to take one word \u2014 \u201cTo the Top\u201d \u2014 and turn it into something a stranger could pick up and play. Not a polished product. A complete, honest first draft.\n\nI knew how to research platformers, pull references, and pick apart how storytelling reinforces gameplay. What I didn't know \u2014 what neither of us knew yet \u2014 was how to scope a game for a hard deadline, or how much two people could actually finish in three weeks without lying to ourselves about it.",
        },
        {
          type: "defList",
          heading: "What The Constraint Forced Us To Think About",
          items: [
            { label: "What We Already Knew", value: "How to research platformers, gather references, and read how storytelling reinforces gameplay." },
            { label: "What We Didn't", value: "How to scope a game for a hard deadline, or how much content two people could realistically ship in three weeks." },
          ],
        },
        {
          type: "ctaLink",
          href: "games/burgs-ascent.html",
          label: "Play The Last Benthrite \u2197",
          sub: "Playable right in the browser \u2014 same as The Masked Murders.",
        },
        {
          type: "gameEmbed",
          src: "games/burgs-ascent.html",
          title: "The Last Benthrite — Burg's Ascent",
          caption: "Playable right here — pull back and release to launch Burg from platform to platform.",
        },
        {
          type: "twoColText",
          index: "02 / Question",
          navLabel: "Question",
          navTime: "02",
          heading: "What Does \u201cTo The Top\u201d Actually Mean?",
          body: "We had a theme, not a game. The theme could have meant almost anything \u2014 and that ambiguity was the first thing we had to solve, before a single sprite got drawn.\n\nI laid out three honest readings of the word and made myself sit with all three instead of grabbing the first one that felt right.",
        },
        {
          type: "imageGrid",
          cols: 3,
          images: [
            { src: "images/last-benthrite/BENTHRITE-20-INSPIRATION-REFERENCE-1.jpg", placeholder: "Inspiration reference 1 \u2014 a game we studied while interpreting the theme" },
            { src: "images/last-benthrite/BENTHRITE-21-INSPIRATION-REFERENCE-2.jpg", placeholder: "Inspiration reference 2 \u2014 a game we studied while interpreting the theme" },
            { src: "images/last-benthrite/BENTHRITE-22-INSPIRATION-REFERENCE-GAMEPLAY.gif", placeholder: "Inspiration reference \u2014 gameplay GIF of a game that shaped our thinking" },
          ],
        },
        {
          type: "cardGrid",
          cols: 3,
          items: [
            { title: "Direction A \u2014 Literal Vertical Climb", body: "A physical ascent \u2014 the player moves upward through a space, level by level." },
            { title: "Direction B \u2014 Abstract Progression", body: "Climbing as a stand-in for status, skill, or mastery rather than a literal direction." },
            { title: "Direction C \u2014 Narrative \u201cTop\u201d", body: "Reaching \u201cthe top\u201d as an emotional or story beat \u2014 freedom, escape, survival." },
          ],
        },
        {
          type: "noteBox",
          label: "What We Weighed",
          text: "Development feasibility, time required, gameplay potential, achievable content volume, relationship to theme, fun factor, visual opportunity, team skill fit.",
        },
        {
          type: "textBlock",
          body: "Direction A won because it made the theme the mechanic \u2014 not just the setting. A literal climb gave us a system we could prototype fast, and a story we could build around it.",
        },
        {
          type: "quote",
          text: "I almost kept Direction C \u2014 the more \u201cdesigned\u201d answer. But a three-week jam doesn't reward the answer that sounds good. It rewards the one you can actually build and still have time to make feel right.",
        },
        {
          type: "twoColText",
          index: "03 / Ideation",
          navLabel: "Ideation",
          navTime: "03",
          heading: "Three Sketches. One Survivor.",
          body: "I didn't need twenty directions. I needed to know which single idea could carry the whole game.",
        },
        {
          type: "evolution",
          heading: "Concept Exploration",
          stages: [
            { title: "Concept 1 \u2014 Ocean Depths", body: "A vertical platformer set in the deepest region of an unknown ocean \u2014 the most direct reading of the theme. It survived because the mechanics were feasible in code, and buoyant movement fit the theme without forcing it." },
            { title: "Concept 2 \u2014 Stacked Progression", body: "A more mechanically ambitious idea, combining a stacked-progression system with the climb. It didn't win." },
            { title: "Concept 3 \u2014 Fragment Collection", body: "A third direction exploring reward-based ascent \u2014 collecting fragments to progress. It didn't become the game on its own, but the fragment-collection idea carried over into the final concept." },
          ],
        },
        { type: "image", src: "images/last-benthrite/zzzz.jpg", placeholder: "Concept sketches \u2014 ocean depths / stacked progression / fragment-collection ascent." },
        {
          type: "noteBox",
          label: "Worth Filling In",
          text: "What specifically made Concept 2 riskier or slower to build \u2014 a code complexity issue, a scoping issue, or a team-vote call? A sentence of the real reason would make this decision land harder.",
        },
        {
          type: "quote",
          text: "The strongest idea in the room isn't always the one that wins outright. Sometimes it wins by donating its best part to the idea that does.",
        },
        {
          type: "twoColText",
          index: "04 / Undo",
          navLabel: "Undo",
          navTime: "04",
          heading: "The First Prototype Worked. It Didn't Feel Like Climbing.",
          body: "Grey boxes, jump, land, repeat. Technically correct. Emotionally nothing.\n\nThe first playable build let the player climb upward. It ran fine. But there was no sense of danger, no reason to keep going, no feedback telling the player they were actually making progress. I'd built the mechanic and skipped the reason for it to exist.",
        },
        { type: "image", src: "images/last-benthrite/BENTHRITE-02-EARLY-PROTOTYPE-SCREENSHOT.jpg", placeholder: "Grey-box climbing test \u2014 no art, raw movement and collision only." },
        {
          type: "bigStatement",
          text: "What was missing was stakes. A climb without a reason to rush isn't tense \u2014 it's just repetition.",
        },
        {
          type: "twoColText",
          index: "05 / Rebuild",
          navLabel: "Core Loop",
          navTime: "05",
          heading: "The Core Loop",
          body: "That gap is where the toxic-gas pursuit and the fragment-collection story came from \u2014 not as decoration on top of the mechanic, but as the thing that gave the vertical movement a reason to matter.\n\nMove \u2192 Jump \u2192 Avoid Toxic Gas \u2192 Land \u2192 Collect Fragment \u2192 Climb Higher \u2192 Repeat",
        },
        {
          type: "defList",
          items: [
            { label: "Objective", value: "Escape the rising toxic gas by climbing, while recovering fragments of Burg's lost power to survive the ascent and eventually free the other Benthrites." },
            { label: "Challenge & Reward", value: "Challenge comes from platform variety and the rising hazard below. Reward comes from power-ups \u2014 Ghost, Feather, Super Jump \u2014 that change how the player can move." },
          ],
        },
        {
          type: "twoColText",
          index: "06 / Decision",
          navLabel: "Scope Decisions",
          navTime: "06",
          heading: "Deciding What Belonged In The Game",
          body: "A three-week jam means every mechanic has to earn its place. We didn't remove a mechanic because it was bad \u2014 we removed it because it wasn't worth the development time against what it added to the experience.",
        },
        {
          type: "challenges",
          heading: "Tuning Questions",
          items: [
            { q: "How should movement feel?", a: "Predictable or floaty, how much air control, what happens on a missed jump \u2014 weighed directly against player skill and level length." },
            { q: "How difficult should the climb be?", a: "Weighed against failure frequency and how forgiving recovery should be after a fall." },
          ],
        },
        {
          type: "noteBox",
          label: "Worth Filling In",
          text: "What the final tuning decisions actually were on both of these, and what testing changed about them \u2014 this is one of the strongest decision-making sections in the whole case study once it's specific.",
        },
        {
          type: "twoColText",
          index: "07 / Research",
          navLabel: "Research",
          navTime: "07",
          heading: "Reference, Not Homework",
          body: "Research stayed practical rather than academic. I wasn't cataloguing what other games did \u2014 I was deciding what to borrow, reject, or reinterpret.",
        },
        {
          type: "cardGrid",
          cols: 2,
          items: [
            { title: "Platformers & Movement Systems", body: "Studied progression mechanics and how vertical level design paces difficulty over time." },
            { title: "Environmental Storytelling", body: "Looked at how storytelling could reinforce gameplay instead of sitting separate from it \u2014 this directly shaped the toxic-gas-as-antagonist idea." },
            { title: "Character & Game Feel", body: "Looked at how small, expressive characters read at mobile scale \u2014 this is where the large-eyes, simple-silhouette direction started." },
            { title: "UI Conventions", body: "Reviewed generic mobile-game UI to identify what felt disconnected from a hand-drawn world \u2014 which led to the organic button system." },
          ],
        },
        {
          type: "noteBox",
          label: "Worth Filling In",
          text: "The specific games or references actually pulled from, and what got borrowed versus rejected \u2014 even two or three named references makes this section unmistakably yours.",
        },
        {
          type: "twoColText",
          index: "08 / Visual Direction",
          navLabel: "Visual Direction",
          navTime: "08",
          heading: "What Should This Game Feel Like?",
          body: "Because vertical traversal is the whole experience, the environment had to communicate depth and upward progress without making the platforms hard to read.",
        },
        {
          type: "cardGrid",
          cols: 3,
          items: [
            { title: "World \u2014 Mysterious", body: "Deep blues, darkness, depth and isolation." },
            { title: "Danger \u2014 Toxic", body: "Acid green, bioluminescent glow, visual danger." },
            { title: "Character \u2014 Vulnerable", body: "Soft shapes, large eyes, nervous expressions, imperfect form." },
          ],
        },
        { type: "image", src: "images/last-benthrite/BENTHRITE-03-MOODBOARD.jpg", placeholder: "Illustration style references gathered before establishing the final visual tone." },
        {
          type: "bigStatement",
          text: "I wasn't trying to make the world look pretty. I was trying to make three things instantly separable at a glance \u2014 where you are, what's chasing you, and who you are \u2014 before the player reads a single line of anything.",
        },
        {
          type: "twoColText",
          index: "09 / Character",
          navLabel: "Character",
          navTime: "09",
          heading: "Who Is The Benthrite?",
          body: "Not a hero. A small, vulnerable deep-sea creature \u2014 slightly strange, nervous, fragile \u2014 so the climb would feel dangerous rather than heroic.\n\nBrief \u2192 Sketches \u2192 Silhouettes \u2192 Expressions \u2192 Final",
        },
        {
          type: "imageGrid",
          cols: 2,
          images: [
            { src: "images/last-benthrite/BENTHRITE-04-SILHOUETTE-EXPLORATION-01-TOO-DETAILED.jpg", placeholder: "Exploration 01 \u2014 too detailed. Taller silhouette with organic surface strands; weak readability at small scale." },
            { src: "images/last-benthrite/BENTHRITE-05-SILHOUETTE-EXPLORATION-02-FINAL-DIRECTION.jpg", placeholder: "Exploration 02 \u2014 got direction. Simplified, compact silhouette, recognisable even in pure silhouette." },
          ],
        },
        {
          type: "quote",
          text: "I wasn't trying to make the character look simpler. I was trying to make the character read faster than the danger around it. Exploration 01 looked better on its own \u2014 it also would have fallen apart the second it was thirty pixels tall on a phone screen, moving.",
        },
        {
          type: "twoColText",
          index: "10 / Decision",
          navLabel: "Final Character",
          navTime: "10",
          heading: "Why The Final Character Works",
          body: "Four decisions, each doing one specific job.",
        },
        {
          type: "calloutMedia",
          eyebrow: "The Hero, Annotated",
          heading: "Final Character Design",
          media: "images/last-benthrite/BENTHRITE-06-FINAL-CHARACTER-ANNOTATED.jpg",
          left: [
            { n: "01. Large Eyes", b: "Oversized lime-green eyes create the strongest focal point \u2014 fear and vulnerability, immediately." },
            { n: "02. Simple Silhouette", b: "A rectangular organic body stays recognisable even at small scale." },
          ],
          right: [
            { n: "03. Limited Palette", b: "Purple separates the character from the blue environment; toxic green ties it to the danger." },
            { n: "04. Exaggerated Expression", b: "Large eyebrows, wide eyes, and an open mouth keep emotion readable mid-gameplay." },
          ],
        },
        {
          type: "twoColText",
          index: "11 / Environment",
          navLabel: "Environment",
          navTime: "11",
          heading: "What Does The World Look Like As You Climb?",
          body: "More detail is not the same as more atmosphere. I learned that the wrong way first.\n\nEarly exploration used detailed rocks, vegetation, and glowing organisms \u2014 it looked richer, but reduced the visual separation between character, platforms, and hazards. The final direction uses large flat shapes, layered blue values, and minimal surface detail, trading detail for gameplay clarity.",
        },
        { type: "image", src: "images/last-benthrite/BENTHRITE-07-ENVIRONMENT-LAYERS.jpg", placeholder: "Environment layers \u2014 Depth Layer 1 \u00b7 Depth Layer 2 \u00b7 Landmark Asset \u00b7 Atmospheric FX." },
        {
          type: "bigStatement",
          text: "This was less, but more deliberate. Not less effort \u2014 less noise between the player's eye and the thing that could kill them.",
        },
        {
          type: "twoColText",
          index: "12 / Level Design",
          navLabel: "Level Design",
          navTime: "12",
          heading: "Turning A Mechanic Into A Level",
          body: "The loop is a promise. A level is where you have to keep it.",
        },
        {
          type: "imageGrid",
          cols: 2,
          images: [
            { src: "images/last-benthrite/BENTHRITE-08-LEVEL-BLOCKOUT.jpg", placeholder: "Level sketch / blockout \u2014 platform layout and vertical pacing plan." },
            { src: "images/last-benthrite/BENTHRITE-09-LEVEL-FINAL-SCREENSHOT.jpg", placeholder: "Final level screenshot \u2014 in-engine ascent with platforms, hazards and fragments." },
          ],
        },
        {
          type: "noteBox",
          label: "Worth Filling In",
          text: "Intent, the actual playtest problem hit, and the change made in response \u2014 even one described before/after (difficulty progression, checkpoint placement, obstacle spacing) turns this from a diagram into a decision.",
        },
        {
          type: "twoColText",
          index: "13 / Challenges",
          navLabel: "Challenges",
          navTime: "13",
          heading: "Problem \u2192 Options \u2192 Decision \u2192 Result",
          body: "Four specific problems that don't show up in a mood board \u2014 only in the actual playing of the game.",
        },
        {
          type: "challenges",
          items: [
            { label: "Atmosphere Without Visual Noise", q: "How does a deep-sea world feel atmospheric without becoming busy?", a: "Solved with large flat shapes and layered blue values instead of surface detail." },
            { label: "Readable At Mobile Scale", q: "How does the character stay readable when small?", a: "Solved by simplifying the silhouette and enlarging the eyes as the single strongest focal point." },
            { label: "Platform Behaviour Without Text", q: "How do platforms communicate what they do before the player touches them?", a: "Solved through material and shape language." },
            { label: "UI Belonging To The Same World", q: "Generic glossy mobile buttons felt disconnected from a hand-drawn character.", a: "Solved with an organic button system based on bioluminescent forms." },
          ],
        },
        {
          type: "twoColText",
          index: "14 / System",
          navLabel: "Platform System",
          navTime: "14",
          heading: "Platforms Had To Explain Themselves",
          body: "Instead of making every platform look the same, each one uses material and shape to suggest what it does \u2014 before the player finds out the hard way. I didn't want to add a legend. I wanted the platform to look like what it did.",
        },
        {
          type: "cardGrid",
          cols: 4,
          items: [
            { title: "Sea Grass", body: "Dense soft vegetation \u2192 high friction, slower movement." },
            { title: "Shell Tile", body: "Heavy shell construction \u2192 stable and permanent." },
            { title: "Bubble Tile", body: "Transparent, clustered bubbles \u2192 temporary platform." },
            { title: "Living Tile", body: "Organic, creature-like surface \u2192 moving platform." },
          ],
        },
        {
          type: "twoColText",
          index: "15 / Danger & Power",
          navLabel: "Danger & Power",
          navTime: "15",
          heading: "A Danger That Reads Without A Word Of Text",
          body: "Green = danger. Organic, curling shapes = unstable movement. Upward pressure = the gas is rising and so are the stakes.\n\nBlue = World  /  Purple = Character  /  Green = Danger & Energy",
        },
        { type: "image", src: "images/last-benthrite/BENTHRITE-10-TOXIC-GAS-ASSET.jpg", placeholder: "Toxic gas asset \u2014 rising hazard, glowing acid green against the deep blue environment." },
        {
          type: "cardGrid",
          cols: 3,
          items: [
            { src: "images/last-benthrite/BENTHRITE-11-POWERUP-GHOST-MODE.jpg", placeholder: "Ghost Mode icon", title: "Ghost Mode", body: "Transparent form, soft glow \u2014 temporary intangibility." },
            { src: "images/last-benthrite/BENTHRITE-12-POWERUP-FEATHER-MODE.jpg", placeholder: "Feather Mode icon", title: "Feather Mode", body: "Lightweight feather symbol \u2014 floating, slower falling." },
            { src: "images/last-benthrite/BENTHRITE-13-POWERUP-SUPER-JUMP.jpg", placeholder: "Super Jump icon", title: "Super Jump", body: "Strong upward forms \u2014 increased vertical movement." },
          ],
        },
        {
          type: "twoColText",
          index: "16 / Game UI",
          navLabel: "Game UI",
          navTime: "16",
          heading: "Why The Button Looks Clickable",
          body: "Early UI exploration used generic glossy mobile-game buttons. They worked \u2014 they also didn't belong to this game. The final system is built from the game's own bioluminescent visual language instead of a default mobile-UI kit.",
        },
        {
          type: "defList",
          items: [
            { label: "Contrast", value: "Strong contrast separates the CTA from the dark environment." },
            { label: "Hierarchy", value: "A large central label establishes immediate hierarchy." },
            { label: "Familiarity", value: "A rounded, horizontal shape follows familiar mobile CTA conventions." },
            { label: "Feedback", value: "A bright active outline communicates interaction; distinct default, pressed, disabled and locked states give clear feedback." },
          ],
        },
        { type: "image", src: "images/last-benthrite/BENTHRITE-14-UI-BUTTON-STATES.jpg", placeholder: "UI button system \u2014 default, pressed, disabled, and locked states." },
        {
          type: "twoColText",
          index: "17 / Animation",
          navLabel: "Animation",
          navTime: "17",
          heading: "What Makes The Character Feel Alive?",
          body: "Not everything needed animating. Only the states that show up constantly, and directly affect how the game feels to play.\n\nIdle \u2192 Jump \u2192 Fall \u2192 Landing",
        },
        {
          type: "noteBox",
          label: "Worth Filling In",
          text: "Which animation states got planned but cut for time \u2014 a death animation, transition frames, a secondary idle variation. Naming what got cut is as useful here as naming what got kept.",
        },
        {
          type: "twoColText",
          index: "18 / Development",
          navLabel: "Development",
          navTime: "18",
          heading: "From Concept To Playable Game",
          body: "Two people, two very different jobs, one build.\n\nConcept \u2192 Prototype \u2192 Systems \u2192 Integration \u2192 Playable Game",
        },
        {
          type: "defList",
          items: [
            { label: "My Contribution", value: "Character sprites, environment layers, platform assets, power-up icons, and UI elements \u2014 sized and organised for the engine." },
            { label: "Aditya's Contribution", value: "The movement system, collision, platform behaviours, level structure, and integrating every art asset into a working build." },
          ],
        },
        {
          type: "noteBox",
          label: "Worth Filling In",
          text: "Any technical constraints that shaped the art directly \u2014 sprite sheet limits, engine, resolution targets \u2014 and one concrete \u201cI designed it one way, the engine needed it another\u201d moment.",
        },
        {
          type: "twoColText",
          index: "19 / Timeline",
          navLabel: "Timeline",
          navTime: "19",
          heading: "Discover. Build. Integrate.",
          body: "Three weeks, roughly one job per week \u2014 though it never stayed that clean in practice.",
        },
        {
          type: "evolution",
          stages: [
            { title: "Week 01 \u2014 Discover + Prototype", body: "Theme interpretation, game concept selection, core mechanic defined, initial sketches, first prototype." },
            { title: "Week 02 \u2014 Build + Explore", body: "Character design finalised, environment art, level design, UI system, asset production." },
            { title: "Week 03 \u2014 Integrate + Polish", body: "Full integration, playtesting, bug fixing, animation and visual polish, final build." },
          ],
        },
        {
          type: "noteBox",
          label: "Worth Filling In",
          text: "The real week-by-week breakdown if it differed from this \u2014 dates, and any milestone that landed early or late.",
        },
        {
          type: "twoColText",
          index: "20 / Playtest",
          navLabel: "Playtest",
          navTime: "20",
          heading: "What We Expected. What Actually Happened.",
          body: "This is the section that turns a design into a tested design \u2014 and it's the one to fill in first.",
        },
        {
          type: "defList",
          items: [
            { label: "We Expected", value: "e.g. \u201cPlayers would immediately understand the toxic gas was a threat to avoid.\u201d" },
            { label: "We Observed", value: "What players actually did instead." },
            { label: "This Revealed \u2192 So We Changed", value: "The real underlying problem, and the resulting design change." },
          ],
        },
        { type: "image", src: "images/last-benthrite/BENTHRITE-15-PLAYTEST-PHOTO.jpg", placeholder: "Playtest photo / screen-recording still." },
        {
          type: "noteBox",
          label: "Worth Filling In",
          text: "Who tested it, how many people, which build, and what task they were given. If testing was informal \u2014 friends, classmates, five minutes on a laptop \u2014 say so plainly. That's a normal, credible part of a jam process, not something to dress up.",
        },
        {
          type: "twoColText",
          index: "21 / Iteration",
          navLabel: "Iteration",
          navTime: "21",
          heading: "Before \u2192 Feedback \u2192 Interpretation \u2192 Change \u2192 After",
          body: "What actually went wrong, and what changed my mind about why.",
        },
        {
          type: "noteBox",
          label: "Worth Filling In",
          text: "e.g. \u201cPlayers repeatedly missed the intended route. I first read this as a level-design problem. Watching a few playthroughs, I realised it was visual hierarchy \u2014 the correct path didn't stand out enough against the background.\u201d One real example like this is worth more than four vague ones.",
        },
        {
          type: "defList",
          items: [
            { label: "Design", value: "[a mechanic that was fun in isolation but didn't fit the whole game]" },
            { label: "Technical", value: "[an implementation that caused an unexpected problem]" },
            { label: "Art", value: "[where good-looking art actually hurt gameplay readability]" },
            { label: "Time", value: "[a feature too expensive for the three-week window]" },
          ],
        },
        {
          type: "twoColText",
          index: "22 / System Overview",
          navLabel: "System Overview",
          navTime: "22",
          heading: "The Whole Game, At A Glance",
          body: "The complete player journey:\n\nLaunch \u2192 Menu \u2192 Start \u2192 Climb \u2192 Challenge \u2192 Fail / Recover \u2192 Collect Fragment \u2192 Progress \u2192 Final Moment \u2192 Completion",
        },
        {
          type: "cardGrid",
          cols: 3,
          items: [
            { title: "Character", body: "Burg + states. Final design, palette, expressions." },
            { title: "Environment", body: "World layers. Visual language and depth system." },
            { title: "Gameplay", body: "Core loop \u2014 Move \u2192 Jump \u2192 Avoid \u2192 Collect \u2192 Climb." },
            { title: "UI", body: "Menus + HUD. Organic button system." },
            { title: "Animation", body: "Key states \u2014 Idle, jump, fall, land." },
            { title: "Technical", body: "[engine / tools / implementation notes]" },
          ],
        },
        {
          type: "twoColText",
          index: "23 / Resolution",
          navLabel: "Resolution",
          navTime: "23",
          heading: "Did We Solve The Problem We Started With?",
          body: "An honest answer here matters more than a clean one. If something stayed unresolved by submission \u2014 balance, a level, a feature \u2014 name it. That's not a weaker ending. It's a more believable one.",
        },
        {
          type: "defList",
          items: [
            { label: "A theme without a game \u2192", value: "A playable interpretation of \u201cTo the Top.\u201d" },
            { label: "Two people who'd never shipped a jam game \u2192", value: "A complete, submitted first draft in three weeks." },
            { label: "A creature with no visual identity \u2192", value: "A readable, expressive character built for mobile scale." },
            { label: "An empty ocean setting \u2192", value: "A layered world where blue, purple, and green each carry meaning." },
          ],
        },
        {
          type: "twoColText",
          index: "24 / Account",
          navLabel: "Honest Account",
          navTime: "24",
          heading: "An Honest Account",
          body: "What worked, and what didn't.",
        },
        {
          type: "cardGrid",
          cols: 3,
          items: [
            { title: "Visual Direction", body: "Established a clear sense of depth and danger." },
            { title: "Character Design", body: "The large-eyes, simple-silhouette character stayed readable at every scale tested." },
            { title: "Platform System", body: "Communicated behaviour without any text, using material alone." },
          ],
        },
        {
          type: "noteBox",
          label: "Worth Filling In",
          text: "What didn't work: another point playtesting confirmed, which mechanic stayed underdeveloped, which level needed more iteration, any visual inconsistency, and what the three-week window prevented.",
        },
        {
          type: "twoColText",
          index: "25 / Beyond",
          navLabel: "Beyond The Jam",
          navTime: "25",
          heading: "Beyond The Jam",
          body: "What I'd explore next, if the three-week clock stopped mattering.",
        },
        {
          type: "defList",
          items: [
            { label: "My Role", value: "Character design, environment art, UI visuals, animation, visual direction." },
            { label: "Aditya's Role", value: "Programming, game systems, implementation." },
            { label: "Shared", value: "Concept, game design, playtesting, iteration." },
          ],
        },
        {
          type: "tagPills",
          tags: ["More levels and progression", "Environmental storytelling", "Audio design", "Difficulty balancing"],
        },
        {
          type: "noteBox",
          label: "Worth Filling In",
          text: "One real example: \u201cI designed X, but implementing it revealed Y, so we changed Z.\u201d A concrete moment of design meeting engineering constraint says more than the role list above it.",
        },
        {
          type: "twoColText",
          index: "26 / Reflection",
          navLabel: "Reflection",
          navTime: "26",
          heading: "What The Project Changed In My Thinking",
          body: "I went into this jam thinking the biggest challenge would be producing enough artwork. It turned out the harder problem was deciding what deserved to exist in the first place.",
        },
        {
          type: "hmw",
          heading: "Lessons",
          items: [
            "Constraints don't limit creativity. They force clarity about what actually matters.",
            "Readability at small scale changes how every design decision gets made \u2014 from silhouette to colour.",
            "A visual system \u2014 blue for world, purple for character, green for danger \u2014 does more communicative work than any single asset.",
          ],
        },
        {
          type: "quote",
          text: "What actually makes a game addictive, and another forgettable, isn't something I've solved — it's something I'm still chasing. I don't think that question ever fully closes. It's just the one I keep building toward an answer to, one project at a time.",
        },
        {
          type: "ctaLink",
          href: "games/burgs-ascent.html",
          label: "Try The Game \u2197",
          sub: "Playable right in the browser \u2014 same as The Masked Murders.",
        },
      ],
    },
  },

  {
    id: "masked-murders",
    title: "The Masked Murders",
    category: "Illustrations",
    badge: "Game Jam",
    eyebrow: "Narrative Deduction Minigame",
    description: "A detective deduction minigame made for Global Game Jam Kolkata 2025 — every demon mask maps to a motive, and the goal is predicting who dies next, not catching the killer.",
    thumbnail: "images/masked-murders/MASKED-MURDERS-01-THUMBNAIL.jpg",
    year: "2025",
    tall: false,
    homeOutcome: { label: "What I Owned", stat: null, text: "Turned a team's mythology into a visual system — four masks, a full relationship web, and every sprite the village needed to run." },
    caseStudy: {
      tag: "Case Study",
      indexLabel: "[06]",
      tagline: "The masks weren't decoration. They were clues.",
      heroImage: "images/masked-murders/MASKED-MURDERS-02-HERO.jpg",
      meta: [
        { label: "Role", val: "Principal Game Artist" },
        { label: "Event", val: "Global Game Jam Kolkata 2025" },
        { label: "Timeline", val: "48-Hour Jam + 3-Day Rebuild" },
        { label: "Team", val: "3 — Multiple Owners" },
        { label: "Engines", val: "Unity 2D → GDevelop 5" },
      ],
      blocks: [
        {
          type: "twoColText",
          index: "01 / Overview",
          navLabel: "Overview",
          navTime: "01",
          heading: "A Detective Game Where The Mask Is The Clue.",
          body: "The Masked Murders is a narrative deduction minigame made for Global Game Jam Kolkata 2025, on the theme Mask. You play a Japanese detective investigating a string of murders — the goal isn't to catch the killer, it's to predict who dies next, before it happens.\n\nIt was a three-person jam team. I wasn't the designer or the developer on this one — I was the Principal Game Artist. This case study covers the project honestly from that seat: the concept as the team defined it, and then the part I actually owned — turning a mythology into a visual system the game could be played with.",
        },
        {
          type: "defList",
          heading: "The Team",
          items: [
            { label: "Designer, Developer & Art Director", value: "Aditya Das" },
            { label: "Co-Developer", value: "Vijay Anand" },
            { label: "Principal Game Artist", value: "Karan Panda" },
            { label: "Format", value: "Digital Minigame — Pixel, Puzzle, Mystery" },
            { label: "Tools", value: "Piskel, Figma" },
          ],
        },
        {
          type: "ctaLink",
          href: "https://gd.games/games/4db53808-49fe-4de8-8bb9-3b60cc055f2a",
          label: "Play The Beta Build ↗",
          sub: "Made in GDevelop — playable in-browser, no download needed.",
        },
        { type: "image", src: "images/masked-murders/MASKED-MURDERS-09-HERO-TITLE-SCREEN-INLINE.jpg", placeholder: "Hero — Torii Gate At Night. The game's title screen: a detective figure standing before a torii gate, pixel-art village behind it." },

        {
          type: "twoColText",
          index: "02 / Notice",
          navLabel: "Notice",
          navTime: "02",
          heading: "The Theme Was Mask.",
          body: "The concept the team built explores Shintoism in Japanese culture — the belief that humans are fundamentally good, and evil actions are caused by evil spirits, with a motive sitting behind every act.\n\nOut of that came the brief: a detective mystery where the goal isn't to catch the killer, but to predict the next victim. You play as a Japanese detective investigating a series of murders, each marked by a symbolic demon mask representing an emotion — fear, envy, deceit. By exploring crime scenes, reading subtle clues, and studying relationships between villagers, you piece together motives and anticipate who gets targeted next. Every correct prediction brings you closer to stopping the killer. Every mistake leads to another death.",
        },
        { type: "bigStatement", text: "A narrative-driven deduction game about patterns, emotions, and the cost of being one step behind." },

        {
          type: "twoColText",
          index: "03 / Research",
          navLabel: "Research",
          navTime: "03",
          heading: "What A Mask Game Needed To Actually Look Like.",
          body: "Before anything got drawn, the reference gathering split into three buckets — the pixel-art language the game would be built in, the specific masks and dress the mystery hangs on, and the domestic Japanese architecture the whole village would sit inside.",
        },
        {
          type: "textBlock",
          body: "Style and elements: top-down RPG-style pixel art as the base language — sprite sheets, tile-based interiors, town-map layouts — plus a set of flat Japanese cultural iconography (torii gates, daruma dolls, fans, lucky cats) to keep the UI and incidental detail consistent with the world instead of generic.",
        },
        { type: "image", src: "images/masked-murders/MASKED-MURDERS-03-MOODBOARD-PIXEL-STYLE-REFERENCES.jpg", placeholder: "Moodboard — Pixel Style References. Top-down RPG sprite sheets and tile-based town layouts used to anchor the art direction." },
        {
          type: "textBlock",
          body: "Characters and masks: the four masks — Oni, Hannya, Kitsune, Tengu — pulled from real Noh and festival mask photography, alongside reference photography of traditional dress (kimono, detective coat silhouettes) to keep the cast readable at a glance.",
        },
        { type: "image", src: "images/masked-murders/MASKED-MURDERS-04-MOODBOARD-MASKS-TRADITIONAL-DRESS.jpg", placeholder: "Moodboard — Masks & Traditional Dress. Oni, Hannya, Kitsune, and Noh mask reference photography, plus kimono and detective-coat references." },
        {
          type: "textBlock",
          body: "Culture and environment: Gassho-zukuri-style thatched-roof houses and tatami-floored interiors, used to keep every exterior and interior tile grounded in an actual regional building style rather than a generic \"Japanese village\" look.",
        },
        { type: "image", src: "images/masked-murders/MASKED-MURDERS-05-MOODBOARD-VILLAGE-ARCHITECTURE-INTERIORS.jpg", placeholder: "Moodboard — Village Architecture & Interiors. Thatched-roof house references and tatami-room interiors used for the exterior and interior tile sets." },

        {
          type: "twoColText",
          index: "04 / The Decision",
          navLabel: "The Decision",
          navTime: "04",
          heading: "A Mask Couldn't Just Be A Costume Piece.",
          body: "The theme was Mask, and it would have been easy to let that stay decorative — masks on walls, masks on villagers, nothing riding on them. That felt like the wrong use of a 48-hour constraint on exactly this theme. If a mask showed up at a crime scene, it needed to tell the player something they could actually act on.\n\nSo each of the four demon masks got mapped to a specific motive category, before a single crime-scene layout was drawn:",
        },
        {
          type: "cardGrid",
          cols: 4,
          items: [
            { title: "Hannya — Jealousy", body: "Hatred for someone, obsession, possessions, luxury, popularity." },
            { title: "Kitsune — Treachery", body: "Cheating, fraud, using someone, leaked secrets." },
            { title: "Oni — Fear", body: "Blackmail, bullying, threats." },
            { title: "Tengu — Pride", body: "Arrogance, insult, ignorance, disregard." },
          ],
        },
        {
          type: "textBlock",
          body: "Underneath that sat a full relationship web — every villager connected to every other by something worth hiding: affairs, debts, old friendships gone sour, secrets sent as gifts. The masks were the surface language. The web was what they were actually pointing at.",
        },
        { type: "image", src: "images/masked-murders/MASKED-MURDERS-06-RELATIONSHIP-MAP-FULL-VILLAGER.jpg", placeholder: "Relationship Map. The full villager relationship web — affairs, debts, friendships, and the secrets connecting them." },
        { type: "image", src: "images/masked-murders/MASKED-MURDERS-07-CHARACTER-PROFILE-CARDS-PER.jpg", placeholder: "Character Profile Cards. Per-character cards — relationships, motive, and murder-suspect profile — for Detective, Akira, Daichi, Dan, Akio, The Priest, Akane, Izumi, and Hideki." },
        { type: "quote", text: "My job on this one wasn't to design the mystery. It was to make sure the mask you found actually told you something, before you'd read a single line of dialogue." },

        {
          type: "twoColText",
          index: "05 / Asset Library",
          navLabel: "Asset Library",
          navTime: "05",
          heading: "Building The Village, One Tile At A Time.",
          body: "Once the mask system and the moodboards were settled, the rest was volume — turning a style direction into every sprite the game actually needed to run.",
        },
        {
          type: "tagPills",
          heading: "Clues",
          tags: ["Tengu Mask", "Hannya Mask", "Kitsune Mask", "Oni Mask", "Scratched Image I", "Scratched Image II", "Letter", "Hair Strands"],
        },
        {
          type: "tagPills",
          heading: "Exteriors",
          tags: ["Road Tile", "Grass Tile", "Village Fence", "Torii Gate", "Large House I", "Large House II", "Small House I", "Small House II"],
        },
        {
          type: "tagPills",
          heading: "Interiors",
          tags: ["Wooden Floor Tile", "Beds", "Daruma Doll", "Sacred Scrolls", "Table And Mats", "Almirahs", "Side Table", "Side Table With Vase", "Vase", "Table With Basin"],
        },
        {
          type: "tagPills",
          heading: "Characters",
          tags: ["Daichi", "Dan", "Akio", "Akira", "Izumi", "Akane", "Hideki", "Detective", "Priest", "Murderer"],
        },
        {
          type: "tagPills",
          heading: "UI Icons",
          tags: ["Interact", "Mask Inventory", "Exit / Quit", "Death Count"],
        },
        { type: "image", src: "images/masked-murders/MASKED-MURDERS-08-FULL-ASSET-SHEET-CLUES.jpg", placeholder: "Full Asset Sheet. Clues, exteriors, interiors, characters, and UI icons laid out as one reference sheet." },
        {
          type: "videoPlaceholder",
          src: "images/masked-murders/MASKED-MURDERS-10-CHARACTER-MOVEMENT-DEVELOPMENT-CAPTURE.mp4",
          aspect: "16/9",
          label: "Character movement, mid-development — the detective sprite's walk cycle being tested against the village tileset before the build was locked.",
        },

        {
          type: "twoColText",
          index: "06 / Rebuild",
          navLabel: "Rebuild",
          navTime: "06",
          heading: "The 48 Hours Didn't End When The Prototype Did.",
          body: "The jam's 48 hours went into a first playable prototype in Unity 2D. That wasn't the end of it — the three days after went into rebuilding the same game in GDevelop 5. Why exactly is a question for Aditya and Vijay, who owned that call; from the art side, it meant re-checking every sprite and tile once a different engine was actually the one rendering them, rather than assuming what worked in Unity would carry over untouched.\n\nRedoing the build wasn't wasted time on a jam clock that had already run out. It was the same rule as everything else here — you don't fully know if something holds until you see it running.",
        },

        {
          type: "twoColText",
          index: "07 / Prove",
          navLabel: "Prove",
          navTime: "07",
          heading: "What's Actually Playable.",
          body: "Two builds exist: an initial prototype made in Unity, and a beta build rebuilt in GDevelop. Both are linked directly from the project page rather than described secondhand.\n\nThis is a 48-hour jam project, published on Behance under multiple owners. I'm not going to inflate what that means — it's a jam entry, not a shipped title, and the honest evidence here is the two playable builds themselves, not a metric.",
        },
        {
          type: "defList",
          items: [
            { label: "Prototype", value: "Initial prototype — built in Unity 2D (link pending)" },
            { label: "Beta", value: "Beta build — built in GDevelop 5, playable now via the link above" },
          ],
        },

        {
          type: "twoColText",
          index: "08 / Move Forward",
          navLabel: "Move Forward",
          navTime: "08",
          heading: "What The Jam Clock Didn't Leave Room For.",
          body: "The team's own future-scope list, as it stands. From where I sit, the asset library is built for exactly this kind of extension — the mask-to-motive system was designed to scale past four suspects, not just hold four for the length of a jam build.",
        },
        {
          type: "hmw",
          items: [
            "Interactive NPCs.",
            "More characters and relationships.",
            "Multiple ending cutscenes.",
            "Polishing assets and UI.",
            "Inventory management, plus more puzzles and difficulty levels.",
          ],
        },

        { type: "quote", text: "A narrative-driven deduction game about patterns, emotions, and the cost of being one step behind." },
        { type: "textBlock", body: "The Masked Murders — Global Game Jam Kolkata 2025. Principal Game Artist: Karan Panda." },
        {
          type: "ctaLink",
          href: "https://gd.games/games/4db53808-49fe-4de8-8bb9-3b60cc055f2a",
          label: "Try The Game ↗",
          sub: "Playable in-browser, made in GDevelop.",
        },
      ],
    },
  },

  {
    id: "student-budget",
    title: "Student Budget",
    category: "Product Design / UX", // controls which filter pill it appears under
    badge: "Case Study",
    comingSoon: true, // disables the link everywhere this card renders (home, work grid, carousel) and shows a "Coming Soon" badge instead — overview text stays visible
    eyebrow: "Financial Wellness App",
    description: "Designed an intuitive budget tracking system improving student financial adherence by 65% through behavioral UX patterns.",
    thumbnail: "images/student-budget/STUDENT-BUDGET-01-THUMBNAIL.jpg",
    year: "2025",
    tall: false,
    // Shown in the homepage featured row only.
    homeOutcome: { label: "Outcome", stat: "92%", text: "of test users felt more in control of their finances after two weeks of use." },
    caseStudy: {
      tag: "Case Study",
      indexLabel: "[01]",
      tagline: "An adaptive budgeting app built around irregular student income, not against it.",
      heroImage: "images/student-budget/STUDENT-BUDGET-02-HERO.jpg",
      meta: [
        { label: "Role", val: "Product Designer" },
        { label: "Tools", val: "Figma, Google Sheets" },
        { label: "Duration", val: "3 Weeks" },
        { label: "Platform", val: "iOS & Android" },
      ],
      blocks: [
        {
          type: "twoColText",
          index: "01 / Context",
          navLabel: "Context",
          navTime: "01",
          heading: "Overview",
          body: "Student Budget (in-app name: Panda) started with a simple observation — every budgeting app I tried assumed a steady paycheck. Students don't have that. Income arrives in bursts: a part-time shift, an allowance transfer, financial aid. Spending has to stretch unevenly across the month.\n\nI set out to design a budgeting experience built around that irregularity instead of fighting it.",
        },
        {
          type: "statGrid",
          heading: "Key Insights",
          stats: [
            { value: "75%", label: "of students had no consistent budgeting method" },
            { value: "25%", label: "said their current app felt built for them" },
            { value: "66%", label: "wanted shared or group expense splitting" },
            { value: "3.6/5", label: "average satisfaction with existing tools" },
          ],
        },
        {
          type: "hmw",
          heading: "Understanding the Problem",
          items: [
            "Adaptive rolling balances — the budget recalculates around irregular income instead of resetting on a fixed date.",
            "Micro-incentive badges — small, non-naggy rewards for staying within a category.",
            "Seamless group bill-splitting — splitting a grocery run or rent with roommates in two taps, not a spreadsheet.",
          ],
        },
        {
          type: "personaGrid",
          heading: "Meet the Users",
          people: [
            { name: "Ananya Rao", role: "Design Student", bio: "Freelances between classes; income lands in unpredictable chunks. Wants to see, at a glance, what's actually safe to spend." },
            { name: "Priya Nair", role: "Part-time Barista & Student", bio: "Paid weekly, spends daily. Wants the app to keep up with her pace instead of asking her to plan a month ahead." },
            { name: "Suresh Patel", role: "Postgraduate, Scholarship-funded", bio: "Budgets around a single lump sum each semester and needs to see it stretched across 16 weeks at a glance." },
          ],
        },
        {
          type: "hmw",
          heading: "How Might We",
          items: [
            "How might we design a budget that adapts to income instead of assuming it?",
            "How might we make saving feel rewarding without being preachy?",
            "How might we make splitting shared costs painless enough that people actually do it?",
          ],
        },
        {
          type: "evolution",
          heading: "Design Evolution",
          stages: [
            { title: "Monochrome Wireframe", body: "Structure first — information hierarchy tested before a single colour was chosen." },
            { title: "Mid-Fidelity Dark UI", body: "Introduced the dark theme and the rolling-balance visualisation, tested with 6 students." },
            { title: "High-Fidelity UI", body: "Refined the type scale and contrast, and added the group bill-split flow." },
            { title: "Editorial Polish", body: "Final pass on spacing, iconography and micro-copy for a calmer, less 'financial app' tone." },
          ],
        },
        {
          type: "statGrid",
          heading: "Measurable Improvement in Financial Habits",
          stats: [
            { value: "+65%", label: "adherence to weekly budget" },
            { value: "14d", label: "average time to build a saving habit" },
            { value: "92%", label: "felt more in control after two weeks" },
            { value: "2.4x", label: "more likely to split a shared bill in-app" },
          ],
        },
        {
          type: "quote",
          text: "The biggest opportunity wasn't adding features — it was removing friction.",
        },
      ],
    },
  },
  ];

  /* ---------------------------------------------------------------------- */
  /* ARCHIVE_POSTS — long-form Archive/blog content (the "Archive" strip    */
  /* on the homepage). Same block system as case studies — see the         */
  /* reference list at the bottom of this file. Add a post: copy a whole    */
  /* { ... } block, give it a unique "id", then point a HOME.archive item   */
  /* at it via `href: "archive-post.html?id=your-id"`.                      */
  /* ---------------------------------------------------------------------- */
  const ARCHIVE_POSTS = [
  {
    id: "patachitra",
    title: "Patachitra: A Story Painted In Cloth",
    tag: "Craft Documentation",
    indexLabel: "[01]",
    tagline: "How an old sari becomes a canvas trusted to stand in for a god.",
    heroImage: "images/patachitra/PATACHITRA-20-HERO.jpg",
    meta: [
      { label: "Role", val: "Writer & Photographer" },
      { label: "Craft", val: "Patachitra, Ananta Gurukul Ashram" },
      { label: "Duration", val: "—" },
      { label: "Location", val: "Puri, Odisha" },
    ],
    blocks: [
      { type: "image", src: "images/patachitra/PATACHITRA-21-HERO-FULL-PAINTING-KRISHNA.jpg", placeholder: "Full painting — blue flute-playing Krishna, red background" },
      {
        type: "textBlock",
        body: "For fifteen days every year, the wooden idols inside the Jagannath temple in Puri disappear from public view, sent into seclusion for their annual repainting. In their place, a painting stands in — not a photograph, not a statue, but a hand-painted length of cloth trusted to carry the same reverence as the deity itself.",
      },

      {
        type: "twoColText",
        index: "01 — Overview",
        navLabel: "Overview",
        navTime: "01",
        heading: "The Brief",
        body: "That painting is called Patachitra. Patta means cloth, chitra means picture — literally, a picture on cloth. The tradition goes back to the founding of the Jagannath temple in the eleventh century, and for most of its history, it wasn't decoration. It was devotion.\n\nI spent time with the Chitrakar community at Ananta Gurukul Ashram, an artisan craft village built around this exact art form, learning how an old, repurposed sari becomes a surface worthy of that trust. Here's how it unfolds: the history first, then the craft, then the people who keep it going — and a few things I made along the way.",
      },

      {
        type: "cardGrid",
        heading: "Five Moments That Shaped It",
        intro: "Patachitra didn't start as a painting. It started as a page.",
        cols: 3,
        items: [
          { src: "images/patachitra/PATACHITRA-01-MANUSCRIPT-STACK-INSCRIBED-CLOSE.jpg", placeholder: "Manuscript stack + inscribed close-up", title: "Palm Leaf, First", body: "The Puranas and Pothi manuscripts were etched onto treated palm leaves with a stylus, preserving myth and memory for generations. Text eventually gave way to illustration — arguably the earliest form this tradition took." },
          { src: "images/patachitra/PATACHITRA-02-PAINTED-DOORWAY-MURAL.jpg", placeholder: "Painted doorway mural", title: "Onto The Palace Walls", body: "As the craft grew, it moved onto the walls of royal palaces, seen only by the court. Kings housed the Chitrakaras and paid them in food, coconuts, rice, and wheat — enough to sustain a family for months." },
          { src: "images/patachitra/PATACHITRA-03-BHAGABATA-PAINTING.jpg", placeholder: "Bhagabata painting", title: "Out In Public", body: "Kings began commissioning Bhagabata Purana scenes — Krishna's birth, Narasimha's incarnation — for public spaces, first on tree bark, later cut and used as canvas. For the first time, ordinary people could see the work." },
          { src: "images/patachitra/PATACHITRA-04-ANASARA-PATI-PAINTING.jpg", placeholder: "Anasara Pati painting", title: "Standing In For The Deity", body: "After Snana Purnima, the annual bathing ritual, the three deities are secluded for fifteen days. During this Anasara period, Chitrakaras painted Vishnu as Jagannath, Ananta Vasudeva as Balabhadra, and Bhubaneswari as Subhadra — and devotees worshipped these paintings in the deities' place." },
          { src: "images/patachitra/PATACHITRA-05-JATRI-PATI-TREE-PAINTING.jpg", placeholder: "Jatri Pati tree painting", title: "Becoming A Livelihood", body: "Commercialisation came through Jatri Pati, paintings made for pilgrims. Many Chitrakars worked as sevaks, temple servants, and sold their work at fairs and melas — still the backbone of how most Chitrakars earn a living today." },
        ],
      },

      {
        type: "twoColText",
        index: "02 — The Workshop",
        navLabel: "The Workshop",
        navTime: "02",
        heading: "Making The Canvas",
        body: "",
      },
      {
        type: "cardGrid",
        cols: 3,
        heading: "From Sari To Surface",
        items: [
          { src: "images/patachitra/PATACHITRA-23-CANVAS-WASHED-GLUED-LAYERS.jpg", title: "Washed & Glued", body: "Old cotton sari, washed and dried, then two layers bound together with Manja Atha — ground tamarind seed gum." },
          { src: "images/patachitra/PATACHITRA-24-CANVAS-SUN-DRIED.jpg", title: "Sun-Dried", body: "Dried flat in direct sun." },
          { src: "images/patachitra/PATACHITRA-25-CANVAS-STONE-POWDER-COATED.jpg", title: "Coated", body: "Stone powder and gum, rubbed on with a cotton puff." },
          { src: "images/patachitra/PATACHITRA-26-CANVAS-SMOOTHED-STEEL-EDGE.jpg", title: "Smoothed", body: "Levelled with a steel edge." },
          { src: "images/patachitra/PATACHITRA-27-CANVAS-BURNISHED-PEBBLE.jpg", title: "Burnished", body: "Polished with pebbles (Pataastra) until glossy and waterproof." },
          { src: "images/patachitra/PATACHITRA-28-CANVAS-CUT-TO-SIZE.jpg", title: "Cut To Size", body: "Set sizes, 6×4 in up to 40×24 in." },
        ],
      },
      { type: "textBlock", body: "In the late nineteenth century, this same canvas was prepared with cow dung and black earth instead of gum. The materials have modernised. The patience it demands hasn't." },
      { type: "noteBox", label: "Every Inch Is Accounted For", text: "Sheets are cut to set, repeatable sizes — from 6×4 in up to 40×24 in — so nothing is wasted once the surface is finally ready." },

      {
        type: "twoColText",
        index: "03 — The Workshop",
        navLabel: "The Workshop",
        navTime: "03",
        heading: "Making The Colour",
        body: "Traditionally, Patachitra used five colours, and none of them came from a shop. White from ground conch shell. Red from Hingula, a mineral stone. Yellow from Haritala, or orpiment. Blue from Ramaraja, a form of indigo. Black — the only one made rather than mined — from soot.",
      },
      {
        type: "swatchGrid",
        swatches: [
          { hex: "#EFEDE6", name: "White", label: "Ground conch shell" },
          { hex: "#B23A2E", name: "Red", label: "Hingula (mineral stone)" },
          { hex: "#D9A62E", name: "Yellow", label: "Haritala (orpiment)" },
          { hex: "#2B4C7E", name: "Blue", label: "Ramaraja (indigo)" },
          { hex: "#1C1B18", name: "Black", label: "Soot — the only made pigment" },
        ],
      },
      { type: "textBlock", body: "Making black is its own small ritual. A cotton wick soaked in ghee burns steadily, collecting soot on a raised steel plate. The soot is gathered, then worked between the fingers with a small tool called a koitha, for an hour or two, until it turns glossy enough to paint with. I made a batch myself under the artisans' supervision — it takes longer than it sounds.\n\nOnce ground, every pigment is shaped into a tablet and stored in a coconut shell. A few drops of water bring it back to life whenever it's time to paint." },
      { type: "imageGrid", cols: 2, images: [{ src: "images/patachitra/PATACHITRA-09-SELF-MADE-BLACK-PIGMENT.jpg", placeholder: "Self-made black pigment, in a coconut-shell bowl", tag: "Made this batch myself" }, { src: "images/patachitra/PATACHITRA-10-RAW-HINGULA-CONCH-SHELL.jpg", placeholder: "Raw Hingula, conch shell, Ramaraja", tag: "Five colours, all from the ground" }] },

      {
        type: "twoColText",
        index: "04",
        navLabel: "Before Cloth, There Was Leaf",
        navTime: "04",
        heading: "Before Cloth, There Was Leaf",
        body: "The palm leaf tradition that started it all is still alive. Leaves are twisted and boiled for days in water infused with turmeric and neem — natural preservatives that also give the leaf its golden tint. Once dried and smoothed, an artist inscribes the drawing with a stylus, not a brush, then rubs pigment into the grooves. Finished sheets are bound into pothis with thread or bamboo — durable enough to resist moisture and fire for centuries.\n\nI processed a set of leaves myself, start to finish, and made a small piece of my own.",
      },
      { type: "image", src: "images/patachitra/PATACHITRA-11-LEAF-PROCESSING-SELF-MADE.jpg", placeholder: "Leaf processing + self-made piece", tag: "Leaf to line, made by hand" },

      {
        type: "twoColText",
        index: "05",
        navLabel: "What The Paintings Show",
        navTime: "05",
        heading: "What The Paintings Show",
        body: "Most Patachitra work circles back to Jagannath and the Vaishnav tradition — his ceremonial Vesas, and scenes from Krishna's life: his birth, his childhood, festivals like Rath Yatra and Dola Yatra. Nature runs through nearly every composition too, all held inside dense floral borders painted with as much care as the figures at the centre.",
      },
      {
        type: "challenges",
        heading: "Recurring Motifs",
        sub: "What nature stands in for",
        items: [
          { label: "Motif", q: "The Lotus", a: "Purity." },
          { label: "Motif", q: "The Peacock", a: "Beauty." },
          { label: "Motif", q: "The Elephant", a: "Strength." },
        ],
      },
      { type: "image", src: "images/patachitra/PATACHITRA-12-FLORAL-BORDER-DETAIL.jpg", placeholder: "Floral border detail" },

      {
        type: "colorBand",
        eyebrow: "06 — The People",
        heading: "The People Behind The Paint",
        image: "images/patachitra/PATACHITRA-22-ARTISAN-PORTRAIT-AT-WORK.jpg",
        imagePlaceholder: "Portrait — artisan at work",
        body: "The Chitrakars I spent time with were Odia-speaking families, aged 26 to 60, for whom painting is still the main source of income. Sitting with them meant hearing not just techniques passed down through generations, but the everyday reality of keeping a craft like this alive. Training still follows Guru-Shishya Parampara — a child learns from a teacher, not a classroom. What's changed is when that starts.",
      },
      {
        type: "evolution",
        heading: "How Training Has Shifted",
        stages: [
          { marker: "Age 5", title: "Chali Catasal", body: "School always begins on Saraswati Puja — Odia language, the Puranas, the Gita." },
          { marker: "Age 12–15", title: "Formal Lessons Begin (Traditionally)", body: "A fish, a swan, a kalasha, a cow — then human forms and faces." },
          { marker: "Today", title: "Often After Class 10", body: "With regular school taking up most of a child's day, formal training now often starts later." },
        ],
      },
      { type: "textBlock", body: "Women in these households paint too, contributing income alongside the men. Most families also work across other crafts — palm leaf engraving, coconut shell and betel nut painting, papier-mâché — through the year." },
      { type: "noteBox", text: "One of the artists at Ananta Gurukul Ashram, Bibhu Maharana, won a national award in 2003 for his Patachitra piece \"Krishna Leela\" — painted, like most traditional work, with brushes made from fine rat fur." },
      { type: "image", src: "images/patachitra/PATACHITRA-13-BIBHU-MAHARANA-PORTRAIT-ASHRAM.jpg", placeholder: "Bibhu Maharana portrait + ashram signage" },

      {
        type: "twoColText",
        index: "07",
        navLabel: "Where It's Headed",
        navTime: "07",
        heading: "Where It's Headed",
        body: "For most of its history, Patachitra worked with five colours and one surface. That's changed. The same artists now paint on textiles, home décor, dining tables, decorative frames — some have taken the craft digital, teaching and painting online. What hasn't changed is the core of it: the same rituals, the same themes, applied to a wider canvas.",
      },
      { type: "image", src: "images/patachitra/PATACHITRA-14-PAINTED-WOODEN-KRISHNA-FIGURINE.jpg", placeholder: "Painted wooden Krishna figurine" },

      {
        type: "cardGrid",
        heading: "What I Made Along The Way",
        intro: "Some of this came from watching. Some came from doing. Under the Chitrakaras' supervision, I:",
        cols: 3,
        items: [
          { src: "images/patachitra/PATACHITRA-15-COMMISSIONED-PIECE-PROGRESS.jpg", placeholder: "Commissioned piece, in progress", title: "Commissioned Piece", body: "Painted figures onto an actual commissioned Patachitra piece." },
          { src: "images/patachitra/PATACHITRA-16-SELF-MADE-BLACK-PIGMENT.jpg", placeholder: "Self-made black pigment", title: "Handmade Black", body: "Made my own batch of black colour." },
          { src: "images/patachitra/PATACHITRA-17-PROCESSED-PALM-LEAF-PIECE.jpg", placeholder: "Processed palm leaf piece", title: "Palm Leaf, Processed", body: "Processed palm leaves from scratch, and made a piece of my own." },
          { src: "images/patachitra/PATACHITRA-18-FULL-COMPOSITION-PREPARED-CANVAS.jpg", placeholder: "Full composition, on prepared canvas", title: "A Full Composition", body: "Painted a full composition on a properly prepared canvas." },
          { src: "images/patachitra/PATACHITRA-19-DIGITAL-REINTERPRETATION-NAVAGUNJARA-NAR.jpg", placeholder: "Tala Patra style — Navagunjara, engraved on palm leaf", title: "Tala Patra, Engraved", body: "Palm-leaf art, drawn with a pointed iron tool — used to engrave the outline into the leaf itself before filling it in with colour." },
        ],
      },
      { type: "textBlock", body: "Not everything made it in. Some techniques and moments the artisans preferred to keep private, and that's been respected throughout." },

      { type: "image", src: "images/patachitra/PATACHITRA-29-ME-PAINTING-ON-PREPARED-CLOTH.jpg", placeholder: "Me, painting on a cloth I prepared myself" },
      {
        type: "cardGrid",
        heading: "A Krishna Painting, Start To Finish",
        cols: 3,
        items: [
          { src: "images/patachitra/PATACHITRA-30-LINE-WORK-SKETCH.jpg", title: "Line Work", body: "Pose sketched first, on a canvas I prepared myself." },
          { src: "images/patachitra/PATACHITRA-31-FILL-COLOUR-IN-PROGRESS.jpg", title: "Fill Colour", body: "Blue and yellow first, block by block. Red comes last." },
          { src: "images/patachitra/PATACHITRA-32-FINAL-PIECE-KRISHNA.jpg", title: "Final Piece", body: "Finished — Krishna, red background, start to end." },
        ],
      },

      {
        type: "twoColText",
        index: "08 — Closing",
        navLabel: "Closing",
        navTime: "08",
        heading: "A Thousand Years, One Surface At A Time",
        body: "Every stage of this process — the canvas, the colour, the leaf — has technically stayed the same for generations. What's changed is what it's made for. Cloth once reserved for temple offerings is now just as likely to be a dupatta, a bed sheet, or a piece on someone's wall.\n\nThat's the real reason Patachitra has lasted a thousand years. It never stopped being useful to the people who made it.",
      },
      { type: "bigStatement", text: "&ldquo;Every stage of this process — the canvas, the colour, the leaf — has technically stayed the same for generations. What's changed is what it's made for.&rdquo;" },
    ],
  },

  {
    id: "building-this-site",
    title: "Building — And Rebuilding — My Portfolio",
    tag: "Case Study Documentation",
    indexLabel: "[02]",
    tagline: "Almost none of it survived the first version.",
    heroImage: "images/building-this-site/BUILDING-SITE-11-HERO.jpg",
    meta: [
      { label: "Role", val: "Design Student — Communication → Product" },
      { label: "Format", val: "Personal Portfolio Website" },
      { label: "Status", val: "v2, Still Moving" },
      { label: "Duration", val: "Ongoing" },
      { label: "Tools", val: "Figma (Layout) · Claude (Build, Ship, Motion)" },
    ],
    // navLabel / navTime on a block turns it into a stop on the left-hand
    // jump rail (see js/archive-post.js) — leave both off any block you
    // don't want listed there.
    blocks: [
      {
        type: "textBlock",
        lede: true,
        body: "Almost none of my portfolio survived its first version — not the layout, not the case-study format, not even the logo. This is the account of how it got here, redo by redo.",
      },

      {
        type: "twoColText",
        navLabel: "Overview",
        navTime: "01",
        index: "01 / Overview",
        navLabel: "Overview",
        navTime: "01",
        heading: "Redo, By Redo.",
        body: "",
      },
      {
        type: "defList",
        items: [
          { label: "Role", value: "Design Student — Communication → Product" },
          { label: "Format", value: "Personal Portfolio Website" },
          { label: "Status", value: "v2, still moving" },
          { label: "Duration", value: "Ongoing" },
          { label: "Tools", value: "Figma (layout) · Claude (build, ship, motion)" },
        ],
      },

      {
        type: "twoColText",
        navLabel: "Notice",
        navTime: "02",
        index: "02 / Notice",
        navLabel: "Notice",
        navTime: "02",
        heading: "Why A Website, Not A PDF.",
        body: "Every brief I've worked on so far starts the same way: notice the actual problem before reaching for a solution. My own portfolio was the one project I hadn't pointed that habit at.\n\nI had a folder of PDFs, a Behance link nobody opened all the way through, and a resume that flattened two years of decisions into bullet points. None of it showed how I actually work — the audits, the wrong turns, the reasons I picked one option over another. A website felt like the only format built to hold that kind of thinking without cutting it short.\n\nI'm still a design student. My portfolio doesn't need to prove ten years of practice — it needs to prove I can think out loud, in public, without editing out the messy part.",
      },
      {
        type: "cardGrid",
        heading: "What I Wanted Out Of It",
        cols: 3,
        items: [
          { title: "One Place", body: "Everything a recruiter needs, without five separate links to keep track of." },
          { title: "My Own Structure", body: "A story I control, not a template someone else already decided for me." },
          { title: "Room For The Redo", body: "Space to show the second attempt, not just the final screen." },
        ],
      },

      {
        type: "twoColText",
        navLabel: "First Attempt",
        navTime: "03",
        index: "03 / First Attempt",
        navLabel: "First Attempt",
        navTime: "03",
        heading: "The First Draft Went Up Over A Weekend.",
        body: "Mostly out of fear that if I planned it too long, I'd never publish anything at all. It had a long homepage, a paragraph explaining my process before a single project was visible, and a colour I'd picked because it looked good on my screen at midnight — not because it meant anything.\n\nIt worked, in the sense that it existed. It didn't work in the sense that almost nobody scrolled past the second section.",
      },
      { type: "image", src: "images/building-this-site/BUILDING-SITE-01-FIRST-HOMEPAGE-DRAFT-FULL.jpg", placeholder: "First Homepage Draft — full-length screenshot of v1, before any of the cuts described below" },
      { type: "quote", text: "I don't need three paragraphs to trust you. Show me one decision you're proud of, and one you'd take back." },
      { type: "noteBox", label: "A Senior I Showed The Site To", text: "That line stuck with me longer than I expected." },

      {
        type: "twoColText",
        navLabel: "Question",
        navTime: "04",
        index: "04 / Question",
        navLabel: "Question",
        navTime: "04",
        heading: "I Read My Own Homepage Like A Stranger Would.",
        body: "I went back and read my own homepage like a stranger would. Once I stopped defending it, the problems were obvious.",
      },
      {
        type: "hmw",
        heading: "Three Things I Had To Undo",
        items: [
          "The homepage talked too much. Three paragraphs before a single project showed up. I rewrote it down to two lines.",
          "Case studies hid the mess. Every one read like it went right on the first try. None of them actually did.",
          "The identity wasn't mine. A safe, borrowed layout with my name typed into it — not a mark that said anything about how I think.",
        ],
      },

      {
        type: "colorBand",
        navLabel: "Undo",
        navTime: "05",
        eyebrow: "05 / Undo — Stage One: The Identity",
        heading: "A Mark Where Going Back Is Part Of The Idea.",
        image: "images/building-this-site/BUILDING-SITE-12-EARLY-MONOGRAM-SKETCHES.jpg",
        imagePlaceholder: "Early K + P Monogram Sketches — the first-round explorations, before the arrow moved into the negative space",
        body: "The third point took the longest to fix, because it meant starting from a blank page instead of editing an existing one. I didn't want a monogram that just spelled out my initials — plenty of those already exist. I wanted a mark that said something about how I actually design: that I go back on purpose, not by accident.\n\nSo the brief I gave myself was narrower than \"make a logo.\" It was: build a mark where going backward is visibly part of the idea, not something bolted on after.",
      },
      {
        type: "imageGrid",
        cols: 2,
        aspect: "1/1",
        images: [
          { src: "images/building-this-site/BUILDING-SITE-02-NEGATIVE-SPACE-EXPLORATION-ARROW.jpg", placeholder: "Negative-Space Exploration — the arrow between K and P, worked as negative space rather than an added glyph" },
          { src: "images/building-this-site/BUILDING-SITE-03-FINAL-MARK-RETHINK-REDO.jpg", placeholder: "Final Mark — Rethink. Redo. Realize. — the direction that shipped" },
        ],
      },
      {
        type: "textBlock",
        body: "Most directions failed for the same reason — the arrow felt added on, sitting beside the letters instead of inside them. The one that worked treated the gap between K and P as the arrow itself. First glance, it's a monogram. Look again, and it's pointing back.",
      },
      { type: "quote", text: "Going back isn't going backward. Sometimes it's how the work moves forward." },
      { type: "noteBox", text: "The line I kept coming back to." },

      {
        type: "calloutMedia",
        eyebrow: "The Selected Direction",
        heading: "The Mark I Chose, And Why",
        media: "images/building-this-site/BUILDING-SITE-10-SELECTED-MARK-CLOSEUP.jpg",
        left: [
          { n: "01. The Letters", b: "K and P — my initials, built as one continuous form instead of two letters placed side by side." },
          { n: "02. The Negative Space", b: "The empty space inside doesn't read as a hole. It reads as a path — forward, stop, turn back, reconsider. That turn is the Rethink, created entirely by how K, P, and the gap between them sit together." },
        ],
        right: [
          { n: "03. Not A Software Icon", b: "A generic ↩ says \u201cundo.\u201d This mark says \u201ci rethink what i make\u201d — a design philosophy, not an action. The letters give it personal ownership; the turn gives it meaning." },
          { n: "04. What It Stands For", b: "K → Karan. P → Panda. The return path → Rethink. The loop → Redo. The forward motion → Realize." },
        ],
      },
      { type: "quote", text: "I go back, not because I failed, but because I found something worth improving." },
      {
        type: "tagPills",
        heading: "The Personality It Had To Have",
        tags: ["Structured, not rigid", "Minimal, not empty", "Formal, with an idea hidden inside", "Confident, not loud", "Progressive"],
      },

      {
        type: "twoColText",
        navLabel: "Rebuild",
        navTime: "06",
        index: "06 / Rebuild",
        navLabel: "Rebuild",
        navTime: "06",
        heading: "\"Research → Design → Prototype\" Flattered A Line I Never Walked.",
        body: "Fixing the identity was the visible half. The other half was fixing how I wrote about my work — a sharper logo sitting on top of the same old reports wouldn't have changed anything.\n\nI stopped writing case studies as Research → Design → Prototype, mostly because that order flatters a straight line I never actually walked. What I do more consistently is question my first answer before I trust it. So that became the shape of every case study now — Stage Two: The Case-Study Framework.",
      },
      {
        type: "evolution",
        heading: "How Every Case Study Is Structured Now",
        stages: [
          { title: "Notice", body: "What did I actually observe — not what I assumed going in?" },
          { title: "Question", body: "What assumption was the design resting on, and was it even true?" },
          { title: "Undo", body: "What did I get wrong in the first pass?" },
          { title: "Rebuild", body: "What changed, and why that version specifically?" },
          { title: "Prove", body: "What happened once it was tested against real use?" },
          { title: "Move Forward", body: "What's still open, and what would I change next?" },
        ],
      },
      { type: "noteBox", label: "Where This Actually Came From", text: "The same audit I ran on my PANDA case study — going back through the original research before trusting any of my earlier decisions. Once I noticed I already worked that way, I just stopped hiding it on this site." },

      {
        type: "twoColText",
        navLabel: "Ship",
        navTime: "07",
        index: "07 / Ship",
        navLabel: "Ship",
        navTime: "07",
        heading: "The Layout Was The Easy Half.",
        body: "Figma handled the layout — every screen, spacing decision, and type pairing happened there first. Getting it into something that actually ran in a browser was a different problem, and Stage Three: Figma To A Live Site. I used Claude for that half: turning static screens into working code, chasing down the glitches that only show up once a site is actually live, and building in the motion — the loader, the section reveals, the small transitions between states — that a static file never shows you.\n\nDesign decided what the site should feel like. Getting it to actually behave that way, consistently, across every page, was its own separate job — and one I couldn't fully see the shape of until it was running.",
      },
      {
        type: "cardGrid",
        heading: "What Actually Shipped",
        cols: 2,
        items: [
          { title: "A Loader That's Part Of The Mark", body: "The site opens on the K+P mark drawing itself in on a loop, rather than a blank screen or a spinner — the \"redo\" idea showing up before a single word of copy does." },
          { title: "A Homepage You Can Actually Use", body: "Instead of describing PANDA, the homepage embeds a live, tappable demo of it — Upload, Printing, Ready — so a recruiter can move through an actual product flow instead of reading about one." },
          { title: "A Work Page Built To Be Skimmed And Filtered", body: "A horizontal project carousel up top, then a filterable grid below it — built for someone deciding in ten seconds whether to keep reading, not for someone committed to scrolling everything." },
          { title: "Case Studies As Modular Blocks, Not One Fixed Template", body: "Every case study is assembled from reusable content blocks instead of a single rigid page — so a research-heavy project and a visually-heavy one don't have to force themselves into the same shape." },
          { title: "An About Page Built Around An Actual Person", body: "Games, art, honours — sections that exist because they're true, not because a template expected an \"About\" page to have a paragraph and a headshot." },
        ],
      },
      {
        type: "imageGrid",
        cols: 2,
        images: [
          { src: "images/building-this-site/BUILDING-SITE-04-SITE-LOADER-K-P.jpg", placeholder: "Site Loader — the K+P mark animating into place on load" },
          { src: "images/building-this-site/BUILDING-SITE-05-HOMEPAGE-HERO-TAPPABLE-PHONE.jpg", placeholder: "Homepage Hero — the tappable phone mockup cycling Upload / Printing / Ready" },
          { src: "images/building-this-site/BUILDING-SITE-06-WORK-PAGE-SCROLLABLE-PROJECT.jpg", placeholder: "Work Page — the scrollable project carousel above the filter pills and grid" },
          { src: "images/building-this-site/BUILDING-SITE-07-ABOUT-PAGE-GAMES-ART.jpg", placeholder: "About Page — games, art, and honours, laid out beneath the portrait" },
        ],
      },
      {
        type: "textBlock",
        body: "Type stayed simple, on purpose. One display face for anything loud, one plain sans for everything you actually read, one mono face for anything structural — labels, indexes, metadata. Bricolage Grotesque for headlines, Manrope for body copy, JetBrains Mono for the small functional text. Three faces, used consistently, rather than a different one every time something needed to feel important.",
      },

      {
        type: "twoColText",
        navLabel: "Prove",
        navTime: "08",
        index: "08 / Prove",
        navLabel: "Prove",
        navTime: "08",
        heading: "I Don't Have A Dashboard For This Yet.",
        body: "The clearest signal I got wasn't a metric. It was one line from a senior I trust, and how fast it stuck once I stopped defending the homepage instead of reading it honestly.\n\nI don't have analytics or a recruiter funnel to point to the way a shipped product might. What I have is smaller and more honest: a handful of people I showed this to, and enough agreement between them to know which three things actually had to go. That's thinner evidence than I'd like. I'm not going to dress it up as more than it is.",
      },
      { type: "image", src: "images/building-this-site/BUILDING-SITE-08-EARLY-FEEDBACK-CONVERSATION-THAT.jpg", placeholder: "Early Feedback — the conversation that started the rebuild" },

      {
        type: "noteBox",
        label: "One More Pass — Toning It Down",
        text: "A later round of feedback was simpler: the type scale, buttons, and section spacing were louder than they needed to be — everything competing for attention at once. I brought the whole system down by about 20%, resized CTAs and frames to match, and left more breathing room between sections instead of packing them edge to edge.",
      },

      {
        type: "twoColText",
        navLabel: "Move Forward",
        navTime: "09",
        index: "09 / Move Forward",
        navLabel: "Move Forward",
        navTime: "09",
        heading: "It Probably Shouldn't Ever Call Itself Finished.",
        body: "This version still isn't final — a portfolio that's meant to show how I redo things probably shouldn't ever call itself finished. A couple of sections are lighter than I'd like, and the identity system has more to define than a mark and a colour.\n\nBut the difference between this version and the first one isn't polish. It's that this one is honest about being a work in progress — which, for a designer who's still early in this, might be the more accurate thing to show anyway.",
      },
      {
        type: "cardGrid",
        heading: "V1, Next To Where It Stands Now",
        cols: 2,
        items: [
          { title: "V1", body: "Three paragraphs before a single project. Case studies with no visible mess. A borrowed layout with my name on it. A midnight colour choice, no meaning behind it." },
          { title: "V2", body: "Two lines, then straight into the work. Every case study built on Notice → Question → Undo → Rebuild → Prove → Move Forward. A mark where the redo is the idea, not decoration. A live PANDA demo, a filterable work grid, a real About page." },
        ],
      },
      { type: "image", src: "images/building-this-site/BUILDING-SITE-09-SITE-AS-IT-STANDS.jpg", placeholder: "The Site As It Stands — current homepage, work page, and a case-study page, side by side" },

      { type: "bigStatement", text: "I don't need the portfolio to look finished. I need it to look like I know how to finish things properly." },
      { type: "noteBox", label: "Where I've Landed, For Now", text: "There's a Mail Me button in the nav for exactly this. I read all of it, even the blunt ones." },
    ],
  },

  {
    id: "vitto-loan-app",
    title: "The Loan App That Has To Work Standing Up",
    tag: "Design Assessment",
    indexLabel: "[03]",
    isNew: true,
    tagline: "A design assessment for a UI/UX Design Intern role — reasoning made visible, not just polished screens.",
    heroImage: "images/vitto/VITTO-00-COVER.jpg",
    meta: [
      { label: "Role", val: "UI/UX Design Intern — Assessment" },
      { label: "Company", val: "Vitto — Lending Infrastructure" },
      { label: "Platform", val: "Field Agent App, Android" },
      { label: "Status", val: "Submitted — Awaiting Outcome" },
    ],
    blocks: [
      {
        type: "noteBox",
        label: "Why This Is Here",
        text: "This isn't a personal project — it's the actual design assessment I submitted for a UI/UX Design Intern role at Vitto. I'm publishing the full reasoning behind it, including a decision I made and then reversed, because the reasoning is usually the part a case study hides.",
      },

      {
        type: "textBlock",
        lede: true,
        body: "Vitto builds the software banks, NBFCs and microfinance lenders use to run lending end-to-end — they don't lend money themselves. Their field agents, called Sathis, walk into small shops and sign up interested owners for loans right there, on the spot: a grocer, a tailor, a mobile-repair counter. The assignment's own example was Ramesh, a grocery owner interested in a ₹2 lakh loan, interrupted four times by customers over a twenty-minute visit, with the signal dropping entirely at points. The brief was blunt about the current state of things: Sathis do this on a form that was designed for a desk. Design the app they should actually be using.\n\nThis is the story of how that design came together — including the parts I got wrong on the first try.",
      },

      {
        type: "twoColText",
        index: "01 — Framing",
        navLabel: "Framing",
        navTime: "01",
        heading: "Before Any Screen Existed",
        body: "Two users, not one. The Sathi is the primary user — she operates the phone, and her job isn't \"fill a form,\" it's leave this shop with a complete, trustworthy application, however the next twenty minutes go. She's paid partly per completed application, so speed is a business metric here, not a UX nicety. Ramesh is the secondary user — he interrupts, walks away, and at one point takes the phone to check it himself. He's an active second user of the same screens, not a passive subject.",
      },
      {
        type: "noteBox",
        label: "A Signal I Almost Missed On The First Read",
        text: "The brief mentions, almost in passing, that Ramesh walks to the back of the shop twice during the visit. That single detail ended up shaping when document capture happens in the flow — documents are the thing most likely to be kept somewhere else in the shop, so the design leans into that instead of fighting it.",
      },
      {
        type: "textBlock",
        body: "Since there was no access to an actual Sathi to interview, the research here looked different from a typical discovery phase — closer reading than interviewing. I pulled patterns from comparable products instead: how field-KYC apps handle offline capture and case status, how fintech onboarding flows use document scanning to speed up form-filling, and how delivery and proof-of-work apps handle geotagged photo evidence. None of it was Vitto-specific, but it kept me from reinventing already-solved problems.",
      },
      {
        type: "defList",
        heading: "Constraints That Shaped Everything Downstream",
        items: [
          { label: "Device", value: "Budget Android, cracked screen protector, ~40% battery by afternoon, may run hot" },
          { label: "Environment", value: "Bright direct sunlight half the visits, signal drops entirely inside the market, loud and crowded" },
          { label: "Human", value: "4 interruptions in 20 min, doesn't know his GST number, guesses last month's purchases, reads English slowly" },
          { label: "Physical", value: "Her hands may be full — real one-handed operability, no precision gestures" },
          { label: "Process", value: "8–12 visits a day; a visit can end unfinished, or get cancelled outright" },
          { label: "Brand", value: "Red = primary action only, green = positive states, grey = neutral. WCAG 2.1 AA throughout" },
        ],
      },
      {
        type: "tagPills",
        heading: "Six Principles That Governed Every Later Decision",
        tags: ["Never Lose Work", "One Thing At A Time, One Thumb Away", "Evidence Now, Details Whenever", "Built To Be Taken Over", "Perceivable Under Duress", "Resilient To A Broken Plan"],
      },

      {
        type: "twoColText",
        index: "02 — Whiteboarding",
        navLabel: "Whiteboarding",
        navTime: "02",
        heading: "The Shape Of A Visit",
        body: "Before locking any order, I ran a genuine ideation pass rather than accepting the first clean answer — order, pause behavior, no-signal handling, and a wider sweep of edge cases. The most useful thing it surfaced wasn't a refinement, it was a gap: there was no screen for how a visit even starts. Every flow decision up to that point assumed Ramesh's identity already existed in the system. It doesn't, for a cold walk-in — which the brief itself describes as the normal case.\n\nThat became a small, deliberately minimal screen: shop name, owner's name, phone number, a \"walk-in\" tag, and one line — location tagged automatically when you save — so nothing about the visit's origin gets lost either.",
      },
      { type: "image", src: "images/vitto/VITTO-01-WHITEBOARD-ROUND-ONE.jpg", placeholder: "Whiteboard — first ideation round" },

      {
        type: "hmw",
        heading: "Translating The Reasoning Into User Stories",
        items: [
          "As a Sathi, I want to capture the shopfront photo the moment I arrive, so that the fraud-critical evidence isn't lost if the visit ends early.",
          "As a Sathi, I want every field to save the instant it's entered, so an interruption never costs me redone work.",
          "As a Sathi, I want to keep working with no signal, so a dead zone in the market doesn't stop my day.",
          "As a Sathi, I want to see exactly what's done and what's missing at a glance, so I don't have to remember it myself.",
          "As Ramesh, I want to see everything that's been entered about me before it's submitted, in a language I actually read comfortably.",
          "As Ramesh, I want to skip a question I genuinely can't answer, without the app treating that as an error.",
        ],
      },

      {
        type: "twoColText",
        index: "03 — Reversal",
        navLabel: "The Reversal",
        navTime: "03",
        heading: "The Decision I Reversed",
        body: "This is the part of the process worth reading closely if you only read one section — it's the clearest evidence of how I actually work, not just what I shipped.",
      },
      {
        type: "noteBox",
        label: "First Version",
        text: "Ramesh captures his own photo at the very end of the visit, while he's reviewing his data on the phone himself. It felt right on paper — it tied photo-taking to the trust-building moment of handing him the phone.",
      },
      {
        type: "challenges",
        heading: "Why It Broke, Once I Stress-Tested It Against Real Failure Modes",
        items: [
          { label: "Timing", q: "Where does it put the hardest-to-redo evidence?", a: "At the point in the visit most likely to never happen — a visit can end early, and the brief says so directly." },
          { label: "Trust", q: "What's the actual point of a live photo?", a: "That someone else confirms it, in the moment. A self-captured, unwitnessed photo undercuts the entire reason a live photo is required in the first place." },
          { label: "Confidence", q: "What's the worst moment to hand over unsupervised camera control?", a: "For the first time, right at the last step — the worst possible moment for someone not confident with the phone to fumble it." },
          { label: "Focus", q: "What does it stack onto one screen?", a: "Verify data, take a photo, read documents — three separate jobs, directly against my own \"one thing at a time\" principle." },
        ],
      },
      {
        type: "textBlock",
        body: "What I landed on instead: capture and review, split apart. Both photos are captured early, by the Sathi — the shopfront the moment she arrives, before any conversation; Ramesh's own photo right after one bundled consent ask, while he's still fully engaged. The end-of-visit, phone-in-his-hands moment became pure review: nothing new generated, only checked.\n\nThe reversal happened at the reasoning stage — a few minutes of stress-testing — instead of after a week of finished pixels. That's the actual point of doing it this way.",
      },
      { type: "imageGrid", cols: 2, images: [{ src: "images/vitto/VITTO-02-CAMERA-CAPTURE-LIVE.jpg", placeholder: "The camera capture screen, with alignment guide", aspect: "393/852", maxWidth: 300 }, { src: "images/vitto/VITTO-03-CAMERA-CAPTURE-FAILED.jpg", placeholder: "The failed-capture state", aspect: "393/852", maxWidth: 300 }] },

      {
        type: "twoColText",
        index: "04 — Screens",
        navLabel: "Building The Screens",
        navTime: "04",
        heading: "Building The Screens",
        body: "",
      },
      {
        type: "cardGrid",
        heading: "Key Decisions That Shaped The Final Set",
        cols: 2,
        items: [
          { title: "A Resumable Checklist, Not A Fixed Sequence", body: "The visit suggests a default order but never locks it, because a fixed sequence breaks the first time reality doesn't cooperate — which the brief's own scenario guarantees will happen." },
          { title: "Three Screens Became One", body: "Business details, financials, photo capture, and documents were originally separate; they got merged into a single scrollable flow with a progress bar and per-section status chips, so the checklist model is something she can actually see, not just something implied by a diagram." },
          { title: "Red Stays Reserved, Without Exception", body: "Even where it was tempting to use red for a \"something's missing\" flag, a small marker dot does that job instead, so red never competes with itself for meaning on one screen." },
          { title: "Skipped Is Different From Missing, Visually", body: "A skipped GST number reads as done-with-a-flag; a bank statement that was never captured reads as open. Treating those the same would have been a real accuracy loss." },
        ],
      },
      { type: "image", src: "images/vitto/VITTO-04-UNIFIED-VISIT-FLOW.jpg", placeholder: "The unified visit flow — business, financials, photos, documents in one scrollable screen", aspect: "393/852", maxWidth: 340 },
      { type: "imageGrid", cols: 2, images: [{ src: "images/vitto/VITTO-05-DAY-START.jpg", placeholder: "Day start — her entry point", aspect: "393/852", maxWidth: 300 }, { src: "images/vitto/VITTO-06-NEW-VISIT.jpg", placeholder: "New visit — the gap the whiteboard found", aspect: "393/852", maxWidth: 300 }] },

      {
        type: "textBlock",
        body: "Other decisions, smaller but deliberate: the submitted screen shows an application reference number, a short recap of what was submitted, and an honest incomplete-item status rather than a generic \"done\" message — and ends on a \"start next visit\" action, because the Sathi's day doesn't stop at one submission.\n\nRamesh's review screen shows the full borrower-facing field set, not a cherry-picked minimal version — an earlier draft showed only three fields to feel \"safer,\" but that made genuine cross-checking impossible. It also runs Hindi alongside every English label, since he reads English slowly.",
      },
      { type: "imageGrid", cols: 2, images: [{ src: "images/vitto/VITTO-07-RAMESH-REVIEW.jpg", placeholder: "Ramesh's review screen — bilingual, full field set", aspect: "393/852", maxWidth: 300 }, { src: "images/vitto/VITTO-08-SUBMITTED.jpg", placeholder: "Submitted, with an honest incomplete-item status", aspect: "393/852", maxWidth: 300 }] },

      {
        type: "twoColText",
        index: "05 — Round Two",
        navLabel: "The Four Hard Situations",
        navTime: "05",
        heading: "Whiteboarding, Round Two",
        body: "The brief names four situations as harder than the rest: an interrupted Sathi losing her place, eleven minutes with no signal, a field Ramesh genuinely can't answer, and Ramesh taking the phone himself. Rather than answer these once and move on, I ran a second ideation pass specifically on them — deeper than the brief strictly required.",
      },
      { type: "image", src: "images/vitto/VITTO-09-WHITEBOARD-ROUND-TWO.jpg", placeholder: "Whiteboard — deepening the four required awkward situations" },
      {
        type: "challenges",
        heading: "Four Hard Situations, Answered",
        items: [
          { label: "Interruption", q: "What happens when Ramesh gets pulled away?", a: "No extra recovery screen needed — every field saves the instant it's entered, and the progress bar and status chips are the \"you were here\" marker when she comes back." },
          { label: "No Signal", q: "What happens eleven minutes into a dead zone?", a: "Broadened, in review, into a general answer for device duress — battery, overheating, a crash — because the underlying response is identical for all of them: save locally, never block her." },
          { label: "Unknowable Field", q: "What if Ramesh genuinely doesn't know the answer?", a: "GST is explicitly skippable, worded to cover both \"not registered\" and \"don't know it offhand,\" and purchases is marked Estimated rather than presented as a number it isn't." },
          { label: "Ramesh Takes The Phone", q: "What does he actually have to check?", a: "The expanded, bilingual review screen — built specifically so there's something real for him to verify, not a token summary." },
        ],
      },
      { type: "imageGrid", cols: 2, images: [{ src: "images/vitto/VITTO-10-INTERRUPTION-RECOVERY.jpg", placeholder: "When Ramesh gets pulled away", aspect: "393/852", maxWidth: 300 }, { src: "images/vitto/VITTO-11-NO-SIGNAL-STATE.jpg", placeholder: "When signal drops mid-visit", aspect: "393/852", maxWidth: 300 }] },

      {
        type: "twoColText",
        index: "06 — Audit",
        navLabel: "Auditing, Instead Of Testing",
        navTime: "06",
        heading: "Auditing, Instead Of Testing",
        body: "I didn't have access to real Sathis to usability-test this with, so instead of user testing, I ran something I could actually do rigorously: a real WCAG 2.1 AA accessibility audit, computing contrast ratios rather than eyeballing them.",
      },
      {
        type: "defList",
        heading: "What It Found",
        items: [
          { label: "Primary text contrast", value: "17.7:1 — Pass" },
          { label: "Secondary text contrast", value: "7.6:1 — Pass, exceeds AAA" },
          { label: "Button text on red", value: "6.5:1 — Pass" },
          { label: "GST placeholder text", value: "2.7:1 — Failed, then fixed" },
          { label: "Back-arrow icons, text links", value: "Under 20×22px — Failed the 48dp minimum, fixed twice" },
          { label: "Color-only meaning anywhere", value: "None found — every status pairs color with text" },
        ],
      },
      {
        type: "textBlock",
        body: "Reviewing my own work a second time also surfaced real gaps I'd missed the first pass through: a screen for how a visit even starts (above), an actual example of the brief's own \"photograph that failed\" case — the PAN card capture now shows a genuine failure state with a retry action — and a geotag regression, where merging three screens into one accidentally dropped the location coordinates from the photo rows, leaving only the timestamp. Caught on review, restored before it shipped.",
      },

      {
        type: "twoColText",
        index: "07 — Closing",
        navLabel: "What I'd Do Next",
        navTime: "07",
        heading: "What I'd Do With Another Week",
        body: "A real icon set and camera art instead of text-only status and flat placeholders. Usability testing with an actual Sathi rather than assumptions. A proper receipt artifact to leave with Ramesh. A dedicated correction flow for when Ramesh flags something as wrong, rather than just handing control back to the Sathi. A decision on whether \"purchases\" should be a range input rather than a single exact figure, given it's an estimate by definition. And a real answer for what happens when a visit gets declined outright, rather than just paused — a case I identified and deliberately parked rather than half-build under the deadline.",
      },
      {
        type: "noteBox",
        label: "Assignment Outcome",
        text: "Submitted, with the interview process underway as of writing this. I'll update this note once I hear back — an honest incomplete-item status felt like the right way to end this one, too.",
      },
      { type: "bigStatement", text: "The reversal happened at the reasoning stage — a few minutes of stress-testing — instead of after a week of finished pixels. That's the actual point of doing it this way." },
      { type: "noteBox", label: "Say Hello", text: "Available for internships, freelance work, and conversations about design. There's a Mail Me button in the nav for exactly that — I read every message." },
    ],
  },
];
/* ---------------------------------------------------------------------- */
/* BLOCK REFERENCE — used by both case studies (PROJECTS) and Archive     */
/* posts (ARCHIVE_POSTS). Copy/paste into any blocks[] array and edit.    */
/* Every block that takes an image also accepts a "placeholder" string    */
/* instead of "src" — that shows a labelled dashed box so you can lay out */
/* a whole page before you have the real image. Swap "placeholder" for    */
/* "src" (or just add "src") once you upload the file to images/.         */
/* ---------------------------------------------------------------------- */
// { type: "twoColText", index: "01 / Context", heading: "Overview", body: "Paragraph one.\n\nParagraph two." }
// { type: "textBlock", body: "A connective paragraph with no new heading — continues the section above it." }
// { type: "image", src: "images/x.jpg", placeholder: "What this image will be", caption: "Optional caption", tag: "Optional corner-pill label instead of a caption" }
// { type: "imageGrid", cols: 2, gap: 20, images: [{ src: "images/a.jpg" }, { src: "images/b.jpg", placeholder: "Second image" }] }
// { type: "quote", text: "A short pull-quote." }
// { type: "bigStatement", eyebrow: "Optional label", text: "A big, bold, centred accent-coloured statement.", cite: "Optional — Citation" }
// { type: "noteBox", label: "Optional label", text: "One highlighted, noteworthy fact." }
// { type: "statGrid", heading: "Optional heading", stats: [{ value: "65%", label: "Improvement" }] }
// { type: "defList", heading: "Optional heading", items: [{ label: "Height", value: "3.5 cm" }] }
// { type: "swatchGrid", heading: "Optional heading", swatches: [{ hex: "#00E5FF", name: "Accent", label: "Optional note" }] }
// { type: "tagPills", heading: "Optional label", tags: ["Word", "Word"] }
// { type: "sliderRow", heading: "Optional heading", sliders: [{ left: "Casual", right: "Corporate", value: 30 }] } // value 0-100
// { type: "cardGrid", heading: "Optional heading", intro: "Optional intro line", cols: 3, items: [{ src: "images/x.jpg", placeholder: "...", title: "Card title", body: "Card body", note: "Optional small accent label", noteBody: "Optional note detail" }] }
// { type: "personaGrid", heading: "Meet our users", people: [{ name: "Ananya Rao", role: "Design Student", bio: "..." }] }
// { type: "hmw", heading: "HMW", items: ["How might we...", "How might we..."] }
// { type: "evolution", heading: "Design Evolution", stages: [{ marker: "Optional — defaults to 01, 02...", title: "Wireframe", body: "..." }] }
// { type: "challenges", heading: "Visual Challenges", sub: "optional sub", items: [{ label: "Optional — defaults to Challenge 01", q: "Question?", a: "Answer." }] }
// { type: "calloutMedia", eyebrow: "", heading: "", media: "images/x.jpg", mediaPlaceholder: "...", left: [{n,b}], right: [{n,b}] }
// { type: "colorBand", eyebrow: "", heading: "", body: "...", image: "images/x.jpg", imagePlaceholder: "...", reverse: false, note: "optional small callout below the text", noteLabel: "optional" }
// { type: "placeholder", label: "A standalone pending image, not tied to any other block" }
