/* Case Study Module: Traum */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ss = (t) => t * t * (3 - 2 * t);
  const range = (v, a, b) => clamp((v - a) / (b - a));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const csEl = document.getElementById("cs") || $("#cs");
  const lb = document.getElementById("lb") || $("#lb");
  window.JC_CASE_STUDIES = window.JC_CASE_STUDIES || {};

  // ---------- Traum: the visibility score (B2B host dashboard) ----------
  const ti = (k) => `v2/tf/${k}.webp`;
  const TF = {
    ic: {
      check: '<path d="m5 12.5 4.2 4L19 7"/>',
      x: '<path d="M6 6l12 12M18 6 6 18"/>',
      chart: '<path d="M5 19V9M12 19V5M19 19v-7"/>',
      ticket:
        '<path d="M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z"/><path d="M14 7v10" stroke-dasharray="2 2"/>',
      people:
        '<circle cx="9" cy="9" r="3"/><circle cx="17" cy="10" r="2.4"/><path d="M3.5 19c.6-3 2.8-4.6 5.5-4.6s4.9 1.6 5.5 4.6M15 15.2c2.6-.4 4.6.9 5.5 3.8"/>',
      search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
      play: '<circle cx="12" cy="12" r="8.5"/><path d="M10 8.8v6.4l5-3.2z"/>',
      tag: '<path d="M4 4h7l9 9-7 7-9-9z"/><circle cx="8.5" cy="8.5" r="1.4"/>',
      cam: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
      cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
      star: '<path d="m12 4 2.4 5 5.4.6-4 3.7 1.1 5.4L12 16l-4.9 2.7 1.1-5.4-4-3.7 5.4-.6z"/>',
      mail: '<rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="m4 7 8 6 8-6"/>',
      bar: '<path d="M7 19v-6M12 19V7M17 19v-9"/>',
      clock:
        '<circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.5 2M9.5 3h5"/>',
      pen: '<path d="M5 19l1-4L16 5l3 3L9 18z"/>',
      sys: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="3.5"/><rect x="4" y="13" width="7" height="7" rx="3.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
      spark:
        '<path d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7z"/>',
      figma:
        '<path d="M9 3h3v6H9a3 3 0 0 1 0-6zM12 3h3a3 3 0 0 1 0 6h-3zM9 9h3v6H9a3 3 0 0 1 0-6zM15 12a3 3 0 1 1-3-3 3 3 0 0 1 3 3zM9 15h3v3a3 3 0 1 1-3-3z"/>',
      arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
      warn: '<path d="M12 4 2.8 19.5h18.4z"/><path d="M12 10v4.5M12 17v.2"/>',
    },
    owners: [
      [
        "Haus Seeblick",
        "1 home, 6 phone photos",
        "ph",
        45,
        "Few photos and empty-looking rooms, so visuals come first.",
        [
          ["ph", 20],
          ["vs", 15],
          ["vt", 10],
          ["nl", 10],
        ],
      ],
      [
        "Chalet Bergblick",
        "1 home, great photos",
        "ph3",
        55,
        "The photos are great, so the next points come from reach.",
        [
          ["vt", 25],
          ["tg", 10],
          ["nl", 10],
        ],
      ],
      [
        "Küstenblick Agency",
        "14 listings",
        "ph2",
        72,
        "An agency with many homes gets bigger, portfolio-wide upgrades.",
        [
          ["r3", 12],
          ["id", 8],
          ["vs", 5],
          ["ph", 3],
        ],
      ],
    ],
    recs: {
      ph: [
        "Photography Showcase",
        "Transform your property with captivating photos.",
        "rk1",
      ],
      vs: [
        "Virtual Staging",
        "Bring your listings to life with virtual enhancements.",
        "rk0",
      ],
      id: [
        "Interior Design Gallery",
        "Elevate your space with stunning designs.",
        "rk2",
      ],
      r3: [
        "3D Renderings",
        "Visualise your property with high-quality 3D images.",
        "rk3",
      ],
      vt: [
        "Virtual tour",
        "Turn your photos into a beautiful video automatically.",
        "rc-3",
      ],
      tg: [
        "Traum tags",
        "Highlight your property in search and attract more guests.",
        "rc-4",
      ],
      nl: [
        "Newsletter",
        "Reach 50,000+ travellers in the next mailing.",
        "rc-2",
      ],
    },
    hero: [
      ["cam", "Photography", 15],
      ["play", "Virtual tour", 10],
      ["star", "Top listing", 20],
      ["mail", "Newsletter", 10],
    ],
    pins: [
      [
        "Owners couldn’t tell how good their listing was.",
        "Ticks and crosses on every card, but no total and no sense of “good”.",
        "One score per property",
        "#FFF1B8",
      ],
      [
        "Listings sat unpublished with no next step.",
        "288 listings offline, each with the same Publish button.",
        "The next action, per listing",
        "#DDEFFC",
      ],
      [
        "Paid services felt like ads, not help.",
        "The same pitch for every owner and every property.",
        "Offers tied to a property’s gap",
        "#FCE3EA",
      ],
      [
        "Renewals came too late.",
        "Renew only got loud after a listing had already expired.",
        "Renewal before the deadline",
        "#DFF3E8",
      ],
    ],
    ctr: [
      [
        "Listing",
        34.65,
        "opened a listing",
        "#E8A912",
        [7, 27, 57, 50],
        "Owners came to look at their properties.",
      ],
      [
        "Statistics",
        6.63,
        "checked statistics",
        "#2F86C4",
        [43.5, 2.2, 11, 4.4],
        "Some wanted numbers, but numbers alone don’t say what to do.",
      ],
      [
        "Renew",
        1.4,
        "renewed",
        "#E06A3F",
        [52, 33, 11.5, 5.5],
        "Renewing was rare, and only loud once a listing had already expired.",
      ],
      [
        "Publish",
        0.45,
        "published a listing",
        "#D9476B",
        [55.5, 71, 7.8, 5.5],
        "Almost nobody published. 288 listings sat offline.",
      ],
    ],
    // regions on the old page (pixels on the 1600×1740 capture)
    old: [
      [
        "Owners couldn’t easily understand their listing quality or potential visibility.",
        "Every card shows ticks, crosses and a yellow dash for pictures, prices and occupancy. There’s no total, no sense of “good”, and nothing that says what a better listing would earn.",
        [118, 282, 900, 116],
      ],
      [
        "Listings could stay unpublished or need attention without a clear next step.",
        "2 listings online, 288 offline. Each offline one gets the same Publish button, in the same place, with nothing to say which is nearly ready.",
        [118, 668, 900, 330],
      ],
      [
        "Paid services existed, but their relevance to a property wasn’t obvious.",
        "The newsletter offer is a line of text above the list, and Top listing hides behind a “sale” badge in the header. The same pitch for every owner, for every property.",
        [118, 186, 900, 82],
      ],
      [
        "Renewals were a concern, and owners weren’t adding more properties.",
        "Renewal only becomes loud once a listing has already expired. The performance panel shows numbers, but not what to do with them.",
        [836, 186, 650, 470],
      ],
    ],
    first: {
      a: [
        "Haus Seeblick",
        "ph",
        "Great photos, but the availability calendar hasn’t been touched in months.",
        [
          "cal",
          "Update your calendar",
          "Guests skip listings with stale dates",
          "Free",
        ],
      ],
      b: [
        "Chalet Bergblick",
        "ph3",
        "The calendar is spotless, but it’s still running on six phone photos.",
        [
          "cam",
          "Photography Showcase",
          "Pro photos for a property that needs them",
          "+25 pts",
        ],
      ],
      cat: [
        ["cam", "Photography"],
        ["play", "Virtual tour"],
        ["star", "Top listing"],
        ["mail", "Newsletter"],
      ],
    },
    bands: [
      [
        0,
        49,
        "Needs attention",
        "r",
        "Start with the free basics: photos, prices and an up-to-date calendar.",
      ],
      [
        50,
        79,
        "Good",
        "a",
        "Great! Keep optimising to increase score to 80+ points.",
      ],
      [
        80,
        99,
        "Great",
        "g",
        "You’re near the top. One or two improvements left.",
      ],
      [
        100,
        100,
        "Max score",
        "p",
        "Maximum visibility. Every recommended action is done.",
      ],
    ],
    gev: [
      [
        "Overall visibility score",
        "Version 1",
        "A score out of 100",
        "A familiar gauge and a clear number.",
        "The “/100” and the break in the arc read like an exam grade. Nothing said how to improve.",
      ],
      [
        "Overall visibility score",
        "Version 2",
        "Progress over time",
        "“+12 points this week” made improvement visible.",
        "The boxed message competed with the score, and the arc still had no clear end point.",
      ],
      [
        "Overall visibility score",
        "Version 3",
        "One marker, calmer copy",
        "A knob marks exactly where you are. The message sits free under the score.",
        "A rainbow gradient on every score felt noisy, and “visibility score” sounded like a grade.",
      ],
      [
        "Growth meter",
        "Final",
        "A growth meter",
        "Renamed to “Growth meter”, with an info icon that explains the score. The arc is one colour that shifts with the score: red, then yellow, then green.",
        "",
      ],
    ],
    meter: [
      [
        "g1",
        "Exploration",
        "Score plus a row of stats",
        "A speedometer with views, leads and rating beside it. Four numbers competed with the one that mattered.",
      ],
      [
        "it-gauge",
        "Iteration",
        "A traffic-light arc",
        "Red to green, inside the page layout. Readable at a glance, but the colour did all the talking, and red read like a failing grade.",
      ],
      [
        "x-meter",
        "Final",
        "One calm green, and words",
        "A single green arc, a “Good” label, and a sentence about the next milestone. Meaning never depends on colour alone.",
      ],
      [
        "s-meter-bf",
        "Seasonal",
        "Dressed for Black Friday",
        "The same component takes a seasonal skin, so campaigns don’t need a new layout.",
      ],
    ],
    states: [
      [
        "active",
        "Active",
        "s-active",
        "",
        "Property information, its score, key attributes and shortcuts to common actions. Nothing shouts when nothing needs to.",
      ],
      [
        "improve",
        "Needs improvement",
        "x-improve",
        "s-m-recs",
        "The card expands to show recommendations for this property, with the points each one adds.",
      ],
      [
        "publish",
        "Unpublished",
        "x-publish",
        "s-m-publish",
        "Publishing becomes the primary action, instead of treating the property like a live listing.",
      ],
      [
        "renew",
        "Renewal approaching",
        "s-renew",
        "s-m-renew",
        "The deadline surfaces on the card, and Renew moves to where the eye lands first.",
      ],
      [
        "expired",
        "Expired",
        "s-expired",
        "s-m-expired",
        "Renewal takes clear priority, with a plain explanation of the subscription status.",
      ],
      [
        "stellar",
        "Stellar",
        "s-stellar",
        "",
        "A quiet green confirmation and no upsell. A good listing deserves to hear it.",
      ],
      [
        "stay",
        "Stay support",
        "s-stay",
        "",
        "Once the basics are covered, the single nudge slot can offer damage cover instead.",
      ],
    ],
    beyond: [
      [
        "x-remind",
        "Reminders",
        "Relevant booking and billing updates, right on the dashboard.",
        [67, 41.6, 28.3, 17.8],
      ],
      [
        "x-renew",
        "Auto-renewal",
        "Easier to discover when it’s turned off, before a listing lapses.",
        [67, 9, 28.3, 5.6],
      ],
      [
        "x-perf",
        "Property performance",
        "Summary numbers stay close, without stealing focus from listings.",
        [67, 31.1, 28.3, 10],
      ],
      [
        "x-filter",
        "Search and filters",
        "Agencies narrow long lists by status, renewals or visibility score.",
        [4.8, 30, 59.6, 3.8],
      ],
    ],
    evo: [
      [
        "ev-r1",
        "Round 1",
        "A score, with fixes on the listing.",
        "It read like an exam grade, and every owner saw the same list.",
      ],
      [
        "ev-r2",
        "Round 2",
        "The meter moves to the side rail.",
        "Owners picked this layout in the A/B test: next steps first.",
      ],
      [
        "ev-r3",
        "Round 3",
        "Renew early, with a countdown.",
        "Straight from the review notes: 20% off, and a timer.",
      ],
      [
        "ev-r4",
        "Round 4",
        "Every card gets a state.",
        "Publish, improve, renew or reactivate. One action per listing.",
      ],
      [
        "ev-final",
        "Final",
        "Calm and consistent.",
        "Actions lead, the meter sits in the side rail.",
      ],
    ],
    pins: [
      [
        "pin-1",
        "A hair-care progress tracker",
        "One score with a plain word next to it (“You are consistent”), and a small ring for each product.",
        "kc-perfecto",
        "The Growth meter always says Good or Needs attention, and every listing card carries its own small meter.",
        "An owner with several flats needs both: how am I doing overall, and which flat needs help.",
      ],
      [
        "pin-2",
        "A “Complete your profile” dialog",
        "It sets a target and gives the reason: be at least 70% complete to get good views.",
        "rf-meter",
        "“Keep optimising to increase your score to 80+ points.” The meter always names the next milestone.",
        "A number on its own doesn’t move anyone. A target with a reason makes the next step obvious.",
      ],
      [
        "pin-3",
        "A student progress gauge",
        "A half-circle gauge with the number inside and the label underneath.",
        "rf-gauges",
        "The half-circle Growth meter, with the score inside and its word underneath.",
        "It’s a speedometer. Owners of any age read it instantly, with no legend needed.",
      ],
      [
        "pin-4",
        "A live-class dashboard",
        "Small gauges that turn green, yellow or red depending on the value.",
        "kc-lowScore",
        "The meter’s colour shifts with the score, and a low score always comes with an Improve button.",
        "Colour helps owners scan many listings quickly. The word and the button keep it readable without colour.",
      ],
    ],
    refs: [
      [
        "airbnb",
        "Airbnb",
        "Next steps as cards",
        "A row of small, friendly cards, one action each.",
        "rf-tray",
        "The Recommended actions tray, with the points each step adds.",
        "https://mobbin.com/screens/fc6b314f-c9b0-4ce8-bdc2-a68c51017c08",
      ],
      [
        "turo",
        "Turo",
        "Tips beside the status",
        "The host’s status sits right next to the tips that improve it.",
        "kp-vas",
        "Recommendations open next to the score, never on a separate page.",
        "https://mobbin.com/screens/875261ee-14a9-4752-a69e-f9a8550d7254",
      ],
      [
        "airtasker",
        "Airtasker",
        "Words, not just colour",
        "A ranking bar labelled Poor, Okay and Good.",
        "rf-gauges",
        "The meter always says Poor, Average or Good next to the colour.",
        "https://mobbin.com/screens/076d7a53-3f06-45c9-8c12-6714b46eea32",
      ],
      [
        "fiverr",
        "Fiverr",
        "A goal, not a grade",
        "A success score that shows the next level to reach.",
        "rf-meter",
        "“Keep optimising to reach 80+ points”: always a next milestone.",
        "https://mobbin.com/screens/09aa39af-01cf-4605-b12f-c9a0868770b2",
      ],
      [
        "worldapp",
        "World App",
        "One ring, steps below",
        "A single progress ring, with the steps that fill it right under it.",
        "kc-lowScore",
        "A meter on every listing card, with Improve right under it.",
        "https://mobbin.com/screens/c35cc00f-2558-4e15-8bf9-0f365c89b7f3",
      ],
    ],
    seasons: [
      ["easter", "Easter", "#F4A7BE"],
      ["summer", "Summer", "#F2B705"],
      ["oktober", "Oktoberfest", "#2F86C4"],
      ["autumn", "Autumn", "#D9692B"],
      ["halloween", "Halloween", "#E8761F"],
      ["bfriday", "Black Friday", "#24272C"],
      ["xmas", "Christmas", "#C8372D"],
      ["newyear", "New Year", "#C9A227"],
      ["eos", "End of season", "#A8740A"],
    ],
    notes: [
      [
        "Early renewal discount to be 20%",
        "The card says it: renew early, get 20% off instantly.",
        ["kc-earlyRenew"],
      ],
      [
        "Timer on listings to be renewed",
        "A live countdown, and a warning on the last day.",
        ["kp-renewbar"],
      ],
      [
        "Expired listings below “Renew now”",
        "This month’s renewals first. Expired comes after, greyed out.",
        ["kc-highIntentRenew", "kc-expired"],
      ],
      [
        "Pop-up CTAs to be green",
        "Offer buttons went green, the same green as the meter.",
        ["kp-renewbar"],
      ],
      [
        "Position of the growth meter to be checked",
        "Checked again. It stayed in the side rail, beside the next steps.",
        ["kg-high"],
      ],
      [
        "Colour of the “to be renewed” CTA to be checked",
        "Amber while it’s due, red only once it has expired.",
        ["kc-highIntentRenew", "kc-expired"],
      ],
      [
        "Recommendations based on each property’s score",
        "A low score gets an Improve button with fixes for that listing.",
        ["kc-lowScore", "kc-midScore"],
      ],
    ],
    sim: {
      unpublished:
        "Not live yet, so Publish now leads, with what’s missing right under the name.",
      expired: "Expired. Greyed out, with one action: Reactivate now.",
      highIntentRenew:
        "Days to go. The date turns amber and Renew now becomes the main button.",
      topListing:
        "The Top listing add-on ends in 3 days. A quiet note, with Renew now beside it.",
      renew: "A month out. A calm note on the card, with a link to renew.",
      earlyRenew: "Two months out. Renew early and get 20% off, said in green.",
      lowScore:
        "Low score. Improve opens fixes for this listing, each with its points.",
      midScore: "Average score. The same Improve button, a calmer colour.",
      perfecto: "A great listing, nothing due. No upsell, just the score.",
    },
    ai: [
      [
        "sys",
        "Give AI the right constraints",
        "I installed the project’s design system in Claude and explored growth-meter iterations inside an established visual language, instead of building every variation by hand.",
      ],
      [
        "spark",
        "Use desktop as the foundation",
        "Once desktop was final, the core layout, components and interaction patterns already existed. Mobile didn’t need to start from scratch.",
      ],
      [
        "figma",
        "Accelerate mobile execution",
        "Working with Claude directly on my Figma file, I got the mobile UI to roughly 90% of the intended direction in under two hours, then reviewed and refined it.",
      ],
    ],
    measure: [
      "Engagement and CTA click-through rates",
      "Recommendation interactions",
      "Listing publication",
      "Renewal behaviour",
      "Auto-renewal discovery",
    ],
  };
  const tfIc = (k, cls = "") =>
    `<svg class="tf-i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${TF.ic[k]}</svg>`;
  const tfArc = "M29.8 152.8A96 96 0 1 1 210.2 152.8";
  const tfCol = (v) => (v < 50 ? "#E0533D" : v < 70 ? "#E8A912" : "#16825A");
  const tfCls = (v) => (v >= 100 ? "p" : v < 50 ? "r" : v < 70 ? "a" : "g");
  const tfGauge = (id) =>
    `<svg class="tf-gauge" id="${id}" viewBox="0 0 240 170" aria-hidden="true"><defs><linearGradient id="${id}G" x1="0" x2="1"><stop offset="0" stop-color="#E0533D"/><stop offset=".45" stop-color="#F2B705"/><stop offset="1" stop-color="#16825A"/></linearGradient></defs><path class="tk" d="${tfArc}" pathLength="100"/><path class="fl" d="${tfArc}" pathLength="100" stroke="#E0533D"/><circle class="kn" r="11" cx="29.8" cy="152.8"/></svg>`;
  const tfRing = (v, cls = "") =>
    `<span class="tf-ring ${cls}" style="--v:${v};--rc:${tfCol(v)}"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15"/><circle class="f" cx="18" cy="18" r="15" pathLength="100"/></svg><b>${v}</b></span>`;
  const tfBrw = (
    img,
    alt,
    url = "traum-ferienwohnungen.de/vermieterbereich/inserate",
    cls = "",
  ) =>
    `<div class="tf-brw ${cls}"><div class="tbar"><i></i><i></i><i></i><span>${url}</span></div><div class="vp"><img src="${ti(img)}" alt="${alt}" loading="lazy"></div></div>`;
  const tfPhone = (inner, cls = "") =>
    `<div class="tf-phone ${cls}"><span class="isl"></span><div class="scr">${inner}</div></div>`;
  function tfHTML(w) {
    const plq = (n, t) =>
      `<p class="tf-pl" data-rv><span>${String(n).padStart(2, "0")}</span>${t}</p>`;
    const head = (a, b) =>
      `<h3 class="tf-h" data-rv>${a}${b ? ` <span class="u">${b}</span>` : ""}</h3>`;
    const p = (t, cls = "") => `<p class="tf-p ${cls}" data-rv>${t}</p>`;
    const F = TF.first;
    const fcard = (
      k,
      [n, im, d, [ic, t, why, pt]],
    ) => `<div class="tf-fc"><div class="top"><img src="${ti(im)}" alt=""><div><b>${n}</b><small>${d}</small></div></div>
      <div class="gen">${F.cat.map(([i, c]) => `<span>${tfIc(i)}${c}</span>`).join("")}</div>
      <div class="ctx"><span class="ic">${tfIc(ic)}</span><span class="tx"><b>${t}</b><small>${why}</small></span><em>${pt}</em></div></div>`;
    return `<div class="cs-bar tf-bar"><button class="cs-close" id="csClose" type="button"><span class="ar" aria-hidden="true">←</span>Back to the box</button><span class="tf-bk"><img src="v2/s/logo-traum.webp" alt=""> Traum · Host dashboard</span></div>
    <div class="tf tf-pg">
      <section class="tf-story" id="tfStory" aria-roledescription="carousel" aria-label="The Traum story in 12 cards">
        <p class="st-top">The whole story in 12 cards. Swipe or tap<span class="st-keys">, or use the arrow keys</span>.</p>
        <div class="st-wrap">
        <div class="st-deck">
          <div class="st-bars" aria-hidden="true">${Array.from({ length: 12 }, () => "<i><b></b></i>").join("")}</div>
          <div class="st-track">
            <article class="st-s"><div class="st-vis"><img class="il" src="${ti("th-p1")}" alt="Thomas at his kitchen table by the Baltic Sea, checking his listings on a laptop"></div><div class="st-tx"><p class="st-k">1 · Traum, an OYO company</p><h3 class="st-h">Meet Thomas.</h3><p class="st-p">He rents out two holiday flats on the Baltic coast. Every Monday he checks on them.</p></div></article>
            <article class="st-s"><div class="st-vis"><img class="il" src="${ti("th-p2")}" alt="Thomas confused in front of the old page full of ticks and crosses"></div><div class="st-tx"><p class="st-k">2 · The problem</p><h3 class="st-h">Is my listing any good?</h3><p class="st-p">The old page showed ticks, crosses and buttons. It never said how he was doing, or what to do next.</p></div></article>
            <article class="st-s"><div class="st-vis"><div class="st-num">${[
              ["347", "opened a listing", "#24272C", 100],
              ["14", "renewed it", "#A8740A", 4],
              ["4.5", "published a new one", "#B9451A", 1.3],
            ]
              .map(
                ([n, t, c, w], i) =>
                  `<div style="--i:${i};--c:${c}"><b>${n}</b><span>${t}</span><i style="--w:${w}%"></i></div>`,
              )
              .join(
                "",
              )}<p>out of every 1,000 visits</p></div></div><div class="st-tx"><p class="st-k">3 · The numbers</p><h3 class="st-h">Most owners looked, and left.</h3><p class="st-p">Renewals and new listings are how Traum earns. Almost nobody got that far.</p></div></article>
            <article class="st-s"><div class="st-vis"><img class="il wide" src="${ti("th-owners")}" alt="Seven holiday-home owners of different ages and backgrounds"></div><div class="st-tx"><p class="st-k">4 · Who it’s for</p><h3 class="st-h">Owners like him, all over Germany.</h3><p class="st-p">Young and old, from every background, often with one or two homes next to a full-time job. The page had to make sense to all of them.</p></div></article>
            <article class="st-s st-q"><div class="st-tx"><p class="st-k">5 · The idea</p><p class="st-big">What if the page told every owner <u>what to do next?</u></p></div></article>
            <article class="st-s"><div class="st-vis"><img class="il" src="${ti("th-p3")}" alt="Thomas smiling and pointing at a score of 72 on his laptop"></div><div class="st-tx"><p class="st-k">6 · Step one</p><h3 class="st-h">First, a score.</h3><p class="st-p">One number from 0 to 100 shows how easily guests find a flat. A word sits next to the colour, so anyone can read it.</p></div></article>
            <article class="st-s" data-g="45"><div class="st-vis"><div class="st-try"><div class="st-gm"><p>Growth meter</p><svg viewBox="0 0 240 170" aria-hidden="true"><path class="tk" d="${tfArc}" pathLength="100"/><path class="fl" d="${tfArc}" pathLength="100"/></svg><b class="v">45</b><span class="w">Needs attention</span></div>
              <div class="st-rec"><img src="${ti("rk1")}" alt=""><div><em>+25 points</em><b>Professional photos</b><small>Only 6 phone photos so far</small></div><button type="button" class="st-add">Add</button></div></div></div><div class="st-tx"><p class="st-k">7 · Step two · try it</p><h3 class="st-h">Then, one next step.</h3><p class="st-p">Each flat gets the step that helps it most. Tap <b>Add</b> and watch the score move.</p></div></article>
            <article class="st-s"><div class="st-vis"><div class="st-stk"><img src="${ti("kc-earlyRenew")}" alt="Renew early and get 20% off"><img src="${ti("kc-highIntentRenew")}" alt="Renew now, when the date is close"></div></div><div class="st-tx"><p class="st-k">8 · Step three</p><h3 class="st-h">Renewals, before it’s too late.</h3><p class="st-p">A calm note a month out, 20% off for renewing early, and a clear button when it’s due. Never a red alert after it expired.</p></div></article>
            <article class="st-s" data-flip><div class="st-vis"><div class="st-win st-fl"><div class="tb"><i></i><i></i><i></i><span class="lb">Round 1</span></div><div class="fs">${["ev-r1", "ev-r2", "ev-r3", "ev-r4", "ev-final"].map((k, i) => `<img src="${ti(k)}" alt=""${i ? "" : ' class="on"'} data-l="${i < 4 ? "Round " + (i + 1) : "Final"}">`).join("")}</div></div></div><div class="st-tx"><p class="st-k">9 · How it was made</p><h3 class="st-h">Four rounds to get it right.</h3><p class="st-p">After each round, the team and real owners told me what was confusing, and I fixed it. Owners even picked the final layout.</p></div></article>
            <article class="st-s" data-flip><div class="st-vis"><div class="st-sz fs">${["xmas", "easter", "halloween", "summer", "bfriday"].map((k, i) => `<img src="${ti("sz-" + k + "-m")}" alt=""${i ? "" : ' class="on"'}>`).join("")}</div></div><div class="st-tx"><p class="st-k">10 · A bonus</p><h3 class="st-h">It dresses up for holidays.</h3><p class="st-p">Christmas, Easter or Black Friday campaigns reuse the same design with a seasonal look. No new page needed.</p></div></article>
            <article class="st-s"><div class="st-vis"><img class="il" src="${ti("th-p4")}" alt="Thomas relaxing in a beach chair, his listing renewed, guests arriving at his cottage"></div><div class="st-tx"><p class="st-k">11 · After launch, May to July 2026</p><h3 class="st-h">And it worked.</h3><ul class="st-r">${[
              ["0 → 33.6", "renewal clicks"],
              ["+14%", "Publish clicks"],
              ["2×", "dashboard visits"],
            ]
              .map(([n, t], i) => `<li style="--i:${i}"><b>${n}</b>${t}</li>`)
              .join("")}</ul></div></article>
            <article class="st-s st-end"><div class="st-tx"><p class="st-k">12 · The end</p><h3 class="st-h">Thomas knows what to do next.</h3><p class="st-p">That was the whole job. Want to see how every decision was made?</p><div class="st-cta"><button type="button" class="st-more">Read the full case study ↓</button><button type="button" class="st-again">Watch again</button></div></div></article>
          </div>
        </div>
        <button type="button" class="st-nav pv" aria-label="Previous card"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" class="st-nav nx" aria-label="Next card"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
        </div>
        <p class="st-down">Or scroll down for the full case study</p>
      </section>
      <header class="tf-hero" id="tfHero">
        <p class="tf-k"><img src="v2/s/logo-traum.webp" alt=""><span>Traum-Ferienwohnungen, an <b>OYO</b> company</span></p>
        <h2 class="tf-t"><span class="ln"><span>A score worth</span></span><span class="ln"><span class="u">chasing.</span></span></h2>
        <p class="tf-lead">Turning a property dashboard into a system that tells owners what to do next.</p>
        <p class="tf-meta"><span class="tf-b2b">B2B host dashboard</span> Product design <i></i> Desktop &amp; mobile web <i></i> 1 month</p>
        <div class="tf-hcard" id="tfHc">
          <div class="hd"><b>Growth meter</b><small>Your property’s visibility at a glance.</small></div>
          <div class="tf-gw">${tfGauge("tfHg")}<div class="tf-gv"><b id="tfHv">45</b><span class="tf-chip r" id="tfHch">Needs attention</span></div></div>
          <p class="msg" id="tfHm"></p>
          <ul class="acts">${TF.hero.map(([ic, t, pt], i) => `<li><button type="button" data-h="${i}"><span class="ic">${tfIc(ic)}</span><span class="t">${t}</span><em>+${pt}</em><span class="go">Add</span></button></li>`).join("")}</ul>
        </div>
        <p class="tf-try">Tap an action and watch the score move.</p>
      </header>

      <section class="tf-sec tf-open" id="tfOpen">
        ${head("Owners could manage listings.", "Not grow them.")}
        ${p("The old dashboard let them edit, check and renew. It never answered the one question they actually had.")}
        <div class="tf-cmp2" data-rv id="tfCmp2" style="--x:50%">
          <div class="tf-brw"><div class="tbar"><i></i><i></i><i></i><span>traum-ferienwohnungen.de/vermieterbereich/inserate</span></div>
            <div class="cm-cv"><img src="${ti("cmp-after")}" alt="After: the redesigned Advertisements page" draggable="false"><div class="cm-bf"><img src="${ti("cmp-before")}" alt="Before: the old Advertisements page" draggable="false"></div>
              <span class="cm-tg l">Before</span><span class="cm-tg r">After</span><span class="cm-hd"><i>‹ ›</i></span>
              <input type="range" min="0" max="100" value="50" step=".1" aria-label="Drag to compare before and after"></div></div>
        </div>
      </section>

      <section class="tf-sec" id="tfWho">
        ${plq(1, "Who it’s for")}
        ${head("Designed for", "German owners, 30 to 50.")}
        ${p("Our ideal customer: a property owner in Germany, in their 30s or 40s, trying to get a holiday home listed and booked, often alongside a full-time job.")}
        <figure class="tf-owners" data-rv><img src="${ti("th-owners")}" alt="Seven holiday-home owners of different ages and backgrounds" loading="lazy"><figcaption>Owners of every age and background list with Traum. The core: Germany, 30 to 50.</figcaption></figure>
        <div class="tf-icp2" data-rv id="tfIcp">
          <figure class="icp-map"><svg viewBox="0 0 520 560" aria-label="Map of Germany with our hosts marked on the Baltic coast"><path class="nb" d="M396,-1968L407,-2025L450,-2030L486,-1973L535,-1914L581,-1856L508,-1798L492,-1694L467,-1668L453,-1560L418,-1555L356,-1634L382,-1682L339,-1721L283,-1843L260,-1965L339,-2024L355,-1966ZM858,-823L808,-790L785,-783L797,-841L760,-874L715,-846L701,-785L674,-750L642,-769L605,-765L573,-808L555,-786L537,-783L533,-730L479,-743L471,-700L443,-700L424,-646L395,-564L350,-466L361,-443L351,-417L322,-418L303,-357L305,-274L323,-243L314,-174L290,-134L277,-102L258,-136L201,-72L162,-59L122,-87L112,-147L102,-284L129,-324L205,-378L263,-446L316,-542L349,-612L385,-684L433,-743L472,-794L513,-845L576,-882L624,-878L668,-950L721,-946L773,-964L819,-932L863,-899L826,-876ZM751,-2031L708,-1944L624,-1925L539,-1951L534,-1996L492,-1999L460,-2076L550,-2125L592,-2083L621,-2135L694,-2091ZM673,-1698L609,-1642L558,-1673L578,-1709L560,-1754L620,-1782L631,-1729ZM-1536,1896L-1553,1922L-1562,1943L-1573,1954L-1587,1957L-1591,1948L-1598,1947L-1607,1955L-1619,1949L-1612,1937L-1609,1924L-1604,1911L-1616,1894L-1618,1874L-1603,1849L-1593,1852L-1572,1859L-1541,1884ZM137,365L151,376L192,385L178,415L174,445L166,453L153,449L154,460L133,483L132,502L146,496L156,514L155,526L163,542L153,554L161,585L176,591L173,608L147,631L90,620L48,633L44,656L11,661L-22,644L-32,652L-85,634L-97,619L-82,595L-76,513L-106,469L-128,448L-172,431L-175,399L-137,390L-89,401L-98,351L-71,370L-3,335L5,298L31,289L35,305L48,305L62,324L82,345L97,342L122,362L129,366ZM211,650L230,635L235,669L225,699L212,691L205,665ZM277,-102L290,-134L314,-174L323,-243L305,-274L303,-357L322,-418L351,-417L361,-443L350,-466L395,-564L424,-646L443,-700L471,-700L479,-743L533,-730L537,-783L555,-786L594,-747L639,-694L640,-579L649,-551L600,-531L572,-483L576,-441L530,-388L474,-333L453,-246L474,-204L501,-171L475,-107L445,-94L434,-3L417,46L382,41L366,82L332,85L323,36L299,-24ZM637,157L639,179L647,197L646,216L629,226L638,248L639,269L653,309L650,322L636,327L609,364L617,384L611,382L583,365L562,371L549,366L531,376L517,360L505,366L503,363L490,341L469,339L466,324L446,319L442,331L426,322L428,309L406,305L392,290L381,261L383,245L376,219L365,202L373,189L367,165L386,150L431,127L468,110L497,119L499,131L527,132L562,137L616,137L630,142ZM449,424L447,441L431,441L436,451L427,478L421,485L396,486L381,496L357,493L316,482L310,467L281,474L278,482L260,476L245,475L232,467L237,457L236,450L244,447L259,459L263,448L289,450L309,442L323,443L332,452L335,445L331,417L341,411L351,391L373,405L389,387L399,384L422,397L435,395L449,403L446,409ZM597,411L613,423L615,434L597,443L584,472L566,501L543,509L525,507L503,518L492,524L468,516L446,498L437,493L432,479L427,478L436,451L431,441L447,441L449,424L464,435L475,439L499,434L501,426L513,424L527,417L530,420L543,415L550,405L560,402L591,415ZM724,72L727,94L703,111L697,139L665,157L637,157L630,142L616,137L613,124L616,110L604,102L573,93L567,50L600,34L649,38L677,32L681,43L697,47ZM437,493L446,498L468,516L492,524L503,518L510,534L519,545L508,561L495,552L475,552L450,546L436,546L430,555L420,546L414,563L428,582L434,594L447,609L458,618L469,634L495,649L492,656L465,642L448,627L421,615L397,586L403,583L390,566L389,552L370,546L362,563L353,550L354,535L355,535L375,536L380,529L390,536L401,537L401,525L411,521L414,504ZM236,450L237,457L232,467L245,475L260,476L258,494L245,501L224,495L217,512L204,514L199,507L182,521L168,523L156,514L146,496L132,502L133,483L154,460L153,449L166,453L174,445L199,446L205,436ZM133,335L139,345L137,365L129,366L122,362L125,337ZM136,304L133,335L125,337L122,362L97,342L82,345L62,324L48,305L35,305L31,289L54,279L75,283L102,273L120,294ZM158,178L163,194L156,238L149,256L131,256L136,304L120,294L102,273L75,283L54,279L69,267L94,197L134,177ZM260,476L278,482L281,474L310,467L316,482L357,493L354,513L361,531L338,525L315,540L316,560L313,571L322,592L349,612L364,645L396,677L419,676L426,685L418,693L444,707L465,718L490,738L493,745L487,759L471,741L446,735L434,759L455,773L451,793L439,795L424,826L412,829L412,818L418,798L424,790L413,769L404,750L392,745L383,729L365,722L352,706L331,704L308,686L282,661L262,638L253,599L239,594L215,581L202,586L185,605L173,608L176,591L161,585L153,554L163,542L155,526L156,514L168,523L182,521L199,507L204,514L217,512L224,495L245,501L258,494ZM385,821L407,817L397,846L401,858L395,876L373,863L358,859L318,840L322,821L355,825ZM210,717L224,705L242,733L238,782L225,780L213,792L202,783L201,737L194,715ZM245,104L227,111L205,105L193,77L192,24L197,10L205,-6L231,-10L241,-24L264,-40L263,-12L255,5L258,20L274,28L267,48L258,42L237,79ZM316,46L325,72L308,113L277,84L273,63ZM-221,159L-243,149L-261,150L-255,123L-261,96L-237,94L-206,125ZM-131,182L-131,182L-127,153L-147,123L-147,122L-182,113L-189,100L-178,77L-188,63L-204,87L-205,38L-220,11L-209,-45L-187,-89L-164,-85L-129,-89L-160,-30L-130,-38L-99,-37L-106,6L-132,53L-102,57L-100,62L-74,122L-54,130L-37,186L-28,205L7,214L3,244L-12,258L0,282L-26,306L-65,306L-114,318L-127,309L-147,331L-173,325L-194,343L-209,334L-167,286L-141,276L-141,276L-186,268L-194,249L-164,235L-180,209L-174,177ZM357,493L381,496L396,486L421,485L427,478L432,479L437,493L414,504L411,521L401,525L401,537L390,536L380,529L375,536L355,535L361,531L354,513ZM611,382L603,393L597,411L591,415L560,402L550,405L543,415L530,420L527,417L513,424L501,426L499,434L475,439L464,435L449,424L446,409L449,403L453,393L466,394L475,390L476,386L482,383L484,373L490,371L495,363L503,363L505,366L517,360L531,376L549,366L562,371L583,365ZM392,290L406,305L428,309L426,322L442,331L446,319L466,324L469,339L490,341L503,363L495,363L490,371L484,373L482,383L476,386L475,390L466,394L453,393L449,403L435,395L422,397L399,384L389,387L373,405L351,391L335,372L320,361L317,342L312,329L333,319L344,308L365,299L372,290L380,295Z"/><path class="de" d="M234,450L229,446L224,443L222,443L215,444L215,444L214,442L212,441L212,442L211,442L211,442L207,439L206,439L204,439L202,441L201,442L201,444L203,444L205,444L206,444L206,445L206,445L203,446L203,446L202,447L201,447L199,446L195,446L192,447L187,448L181,448L178,447L177,446L176,443L176,439L178,433L178,429L177,426L178,422L181,417L183,411L184,405L185,401L187,399L193,391L194,390L193,387L192,386L189,385L184,384L178,383L176,382L174,379L172,379L170,380L166,380L164,380L162,380L162,380L161,380L161,377L159,377L157,376L156,376L155,378L154,379L153,378L149,373L148,371L148,370L147,368L145,366L143,365L142,365L142,363L143,359L143,357L145,355L146,354L146,352L146,350L144,350L141,348L139,347L138,345L136,342L135,339L135,337L135,335L135,335L137,330L142,327L142,323L141,320L140,319L138,318L137,317L136,316L138,314L136,312L135,310L132,308L131,307L133,300L132,298L130,297L129,296L128,295L128,294L128,293L130,293L130,293L135,289L136,288L135,287L134,287L134,286L134,285L136,279L137,276L137,275L137,273L136,270L134,268L134,266L133,265L130,260L130,258L132,257L134,256L135,255L136,254L140,256L142,257L142,257L144,256L147,256L153,253L154,252L155,250L155,250L152,247L152,246L153,245L153,244L155,244L156,242L160,239L161,236L161,233L162,231L161,229L160,228L158,228L156,228L153,227L152,225L152,224L152,223L152,222L152,221L152,220L153,219L161,219L161,218L162,214L164,207L166,203L166,201L166,192L166,188L165,186L162,183L163,178L164,174L166,170L169,168L179,168L190,168L194,175L193,179L195,180L197,180L198,177L198,173L199,172L203,175L204,176L204,182L205,174L204,169L205,164L206,161L207,159L215,161L224,160L228,162L235,172L238,174L241,175L237,172L227,160L225,158L220,158L218,156L216,154L216,153L216,140L214,138L212,137L211,138L208,138L208,135L208,133L214,132L217,130L217,126L215,123L212,118L209,113L209,108L214,108L216,108L224,111L226,113L228,113L233,111L236,110L238,111L239,112L240,112L240,113L244,114L246,116L248,119L248,124L246,127L244,129L251,129L252,130L253,133L258,131L268,137L275,134L277,134L278,139L276,144L271,149L272,152L274,153L279,152L288,155L290,154L297,147L299,146L308,144L310,142L314,139L316,136L322,130L328,131L331,132L335,132L338,139L347,146L355,145L358,152L359,160L362,163L364,164L370,166L370,166L371,167L371,171L372,174L375,188L375,191L375,192L374,196L372,200L369,202L367,205L367,207L370,212L378,218L381,224L380,229L379,232L380,234L381,236L383,237L383,239L383,242L383,244L385,245L385,246L384,247L383,251L383,253L380,257L381,260L383,263L384,265L384,266L384,270L384,271L389,274L390,275L391,278L392,284L391,291L390,295L387,301L386,302L386,303L385,304L384,304L382,303L381,302L381,299L380,299L379,297L379,296L378,295L374,294L372,294L371,294L370,295L371,296L372,298L374,299L374,300L369,302L366,304L363,304L360,306L354,308L350,309L349,309L348,313L347,314L346,313L345,313L344,313L343,314L342,315L341,315L339,318L335,319L334,320L333,322L332,322L330,322L327,321L326,322L324,323L321,323L318,325L316,328L314,332L313,333L312,330L310,328L309,327L308,327L308,327L308,329L309,331L310,333L310,334L311,336L313,339L316,341L318,343L320,346L320,346L320,347L319,348L318,350L316,353L317,354L318,355L320,357L321,360L323,365L325,367L327,369L329,371L332,371L335,374L338,378L341,380L342,381L344,383L345,385L346,386L347,387L350,387L354,391L356,394L358,396L357,396L357,399L357,402L357,403L355,405L354,406L354,406L348,404L348,404L347,404L346,412L345,413L343,415L340,416L338,417L336,417L331,420L329,422L327,424L327,426L330,430L333,434L333,437L331,440L331,441L332,441L334,442L335,442L336,444L335,447L335,450L335,451L333,452L331,450L329,449L328,448L328,447L328,446L327,445L325,443L322,444L320,445L319,445L318,443L316,442L313,442L311,441L311,442L311,444L311,445L297,447L293,448L290,450L288,451L287,452L285,454L282,454L282,454L280,454L277,455L276,455L275,454L273,452L272,451L273,450L269,450L266,448L261,449L260,448L260,449L259,454L258,456L256,459L254,460L253,460L253,458L253,456L252,456L250,456L249,455L249,454L249,453L248,452L246,450L243,448L240,447L239,448L237,449L234,449ZM355,134L355,137L355,139L351,136L348,136L346,140L345,141L340,137L339,135L339,133L339,128L339,126L341,124L341,121L344,118L346,118L347,120L348,122L352,124L353,125L354,126L352,129L351,130L352,132ZM369,155L369,157L369,159L368,159L364,159L361,159L360,156L361,153L359,151L358,150L358,148L358,146L364,151ZM284,132L280,132L278,130L277,130L277,127L279,126L283,128L284,131ZM198,114L198,115L198,108L201,100L203,100L201,102L201,104L200,106L200,108L208,108L207,110L199,111ZM206,117L205,119L203,118L201,117L202,116L203,115L204,115L206,116Z"/><text class="lbl" x="256" y="295.4" text-anchor="middle">GERMANY</text><circle class="pls" cx="274.8" cy="142.9" r="9"/><circle class="dot" cx="274.8" cy="142.9" r="7"/></svg>
            <span class="icp-tag" style="left:52.8%;top:25.5%">Baltic coast</span><figcaption>Core market: Germany</figcaption></figure>
          <div class="icp-id">
            <div class="id-top"><span>Host profile</span><img src="v2/s/logo-traum.webp" alt=""></div>
            <div class="id-tabs" role="tablist">${["Profile", "Goals", "Frustrations"].map((t, i) => `<button type="button" role="tab" aria-selected="${!i}"${i ? "" : ' class="on"'}>${t}</button>`).join("")}</div>
            <div class="id-panes"><div class="id-pane on">
            <div class="id-body"><svg viewBox="0 0 120 140" class="av" aria-hidden="true"><rect width="120" height="140" fill="#DCE9F3"/><path d="M12 140c4-30 22-44 48-44s44 14 48 44z" fill="#3F6E8C"/><path d="M42 102l18 14 18-14" fill="none" stroke="#fff" stroke-width="4"/><path d="M50 84h20v16c0 6-20 6-20 0z" fill="#E2AE88"/><ellipse cx="60" cy="58" rx="24" ry="28" fill="#EDBE98"/><path d="M36 60c0-24 10-34 24-34s24 10 24 34c-3-8-6-14-10-16-8 3-20 3-30 0-4 3-6 9-8 16z" fill="#B9B4AE"/><path d="M38 66c2 16 10 24 22 24s20-8 22-24c-4 6-10 9-22 9s-18-3-22-9z" fill="#A8A29C"/><path d="M52 76c4 2 12 2 16 0" stroke="#8A5A46" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="51" cy="59" r="7" fill="none" stroke="#2A2420" stroke-width="2"/><circle cx="69" cy="59" r="7" fill="none" stroke="#2A2420" stroke-width="2"/><path d="M58 59h4M44 58h-6M76 58h6" stroke="#2A2420" stroke-width="2"/><circle cx="51" cy="59" r="1.8" fill="#2A2420"/><circle cx="69" cy="59" r="1.8" fill="#2A2420"/><path d="M45 49c3-2 8-2 11 0M64 49c3-2 8-2 11 0" stroke="#8C8680" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg><dl>${[
              ["Name", "Thomas B."],
              ["Age", "46"],
              ["Region", "Baltic coast, Schleswig-Holstein"],
              ["Owns", "2 holiday flats"],
              ["Uses", "Desktop at home, phone on the go"],
              ["Wants", "More bookings, less admin"],
            ]
              .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
              .join("")}</dl></div>
            </div>
              ${[
                [
                  "More bookings, with less admin.",
                  "Know at a glance if a listing is doing well.",
                  "Renew on time, without surprises.",
                ],
                [
                  "Couldn’t tell if a listing was any good.",
                  "No next step on offline listings.",
                  "Offers felt like ads, not help.",
                  "Renewal reminders came too late.",
                ],
              ]
                .map(
                  (l, i) =>
                    `<ul class="id-pane id-l ${i ? "fr" : "go"}">${l.map((t, j) => `<li style="--j:${j}">${t}</li>`).join("")}</ul>`,
                )
                .join("")}</div>
            <div class="id-age"><span>Typical age</span><div class="ax"><i class="band"></i><i class="me" style="left:52%"></i></div><div class="lb"><span>20</span><b>30–50</b><span>70</span></div></div>
            <p class="id-ft">Illustrative profile of our ideal customer</p>
          </div>
        </div>
        <div class="icp-jobs2" data-rv><p class="k">What they come to the page to do</p><div>${[
          ["Add a property", "Get a new home listed and live.", "pen"],
          [
            "Keep it visible",
            "Know if a listing is doing well, and how to help it.",
            "chart",
          ],
          ["Stay live", "Renew on time, without surprises.", "clock"],
        ]
          .map(
            ([t, d, ic], i) =>
              `<div style="--i:${i}"><span class="ic">${tfIc(ic)}</span><b>${t}</b><small>${d}</small></div>`,
          )
          .join("")}</div></div>
      </section>

      <section class="tf-sec" id="tfNum">
        ${plq(2, "The numbers")}
        ${head("The numbers told me", "where to look.")}
        ${p("I went through page analytics, support tickets, stakeholder sessions and competitor products. One pattern stood out.")}
        <div class="tf-mk" id="tfMk">
          <div class="mk-pin">
            <div class="mk-steps" role="tablist">${TF.ctr.map(([t, , , c], i) => `<button type="button" role="tab" data-k="${i}" style="--c:${c}">${t}</button>`).join("")}</div>
            <div class="mk-card" data-s="0">
              <div class="mk-body"><img src="${ti("ph")}" alt=""><div class="mk-tx"><small>No. 343300</small><b>Holiday apartment Strandhuus</b><p><span>${tfIc("check")}Pictures</span><span>${tfIc("check")}Prices</span><span class="dash">${tfIc("x")}Occupancy plan</span></p></div></div>
              <div class="mk-act"><span class="mk-ic">${tfIc("mail")}</span><span class="mk-ic mk-stat">${tfIc("chart")}<em>Statistics</em></span><span class="mk-sp"></span><span class="mk-ren">Renew<span class="lg"> subscription</span></span><span class="mk-pub">Publish</span></div>
            </div>
            <div class="mk-read" aria-live="polite">
              <div class="mk-num"><b id="tfMkV">34.65%</b><span id="tfMkL">of visits opened a listing</span></div>
              <div class="mk-ppl" id="tfMkP">${'<i><svg viewBox="0 0 24 24"><circle cx="12" cy="7.5" r="4"/><path d="M4 21c.8-4.6 4-7 8-7s7.2 2.4 8 7z"/></svg><span></span></i>'.repeat(10)}</div>
              <p class="mk-one" id="tfMkO"></p>
            </div>
          </div>
        </div>
      </section>

      <section class="tf-sec tf-find" id="tfFind">
        ${plq(3, "What we found")}
        <p class="tf-rv2" id="tfRv">${[
          "Owners came to",
          "<k>look</k>,",
          "not to",
          "<k>act.</k>",
        ]
          .join(" ")
          .split(" ")
          .map((w) =>
            w.startsWith("<k>")
              ? `<i class="k">${w.replace(/<\/?k>/g, "")}</i>`
              : `<i>${w}</i>`,
          )
          .join(" ")}</p>
        <div class="tf-fs" data-rv id="tfBub">
          <p class="fs-k"><span>Per 1,000 visits</span><span>So the design</span></p>
          ${[
            [
              "347",
              "opened a listing",
              "#E8A912",
              "Puts the help on the listing itself",
            ],
            [
              "14",
              "renewed",
              "#E06A3F",
              "Surfaces renewal before the deadline",
            ],
            [
              "4.5",
              "published",
              "#D9476B",
              "Makes Publish the first action on offline listings",
            ],
          ]
            .map(
              ([n, t, c, f], i) =>
                `<div class="fs-r" style="--c:${c};--i:${i}"><span class="fs-n"><b>${n}</b>${t}</span><span class="fs-ar">${tfIc("arrow")}</span><span class="fs-f">${f}</span></div>`,
            )
            .join("")}
        </div>
        <div class="tf-eq" data-rv id="tfEq">
          <p class="eq-k">So the brief wrote itself</p>
          <div class="eq-row"><span class="t g"><small>Where they look</small>The listing</span><i>+</i><span class="t b"><small>What it lacked</small>The next step</span><i>−</i><span class="t r"><small>What they ignore</small><s>A sales pitch</s></span></div>
          <p class="eq-q"><span class="lab">How might we</span> make the listing tell owners <span class="u">what to do next</span>, without selling at them?</p>
        </div>
      </section>

      <section class="tf-sec tf-pins" id="tfPins">
        ${plq(4, "The problems")}
        ${head("Four problems,", "pinned to the wall.")}
        ${p("Each one came up in the data, the tickets and the stakeholder sessions. Tap a note to see what it meant for the design.")}
        <div class="tf-board" data-rv id="tfBoard">${TF.pins.map(([f, b, n, c], i) => `<button type="button" class="tf-pin" style="--r:${[-3, 2.5, -1.5, 3][i]}deg;--c:${c};--i:${i}" aria-pressed="false"><span class="tack"></span><span class="in"><span class="fr"><em>Problem ${i + 1}</em><b>${f}</b><small>Tap to flip</small></span><span class="bk"><em>What it meant</em><span class="ev">${b}</span><b>→ ${n}</b></span></span></button>`).join("")}</div>
      </section>

      <section class="tf-sec" id="tfRefs">
        <h4 class="tf-h4" data-rv>Where the meter came from.</h4>
        ${p("These are the four screens I pinned in Figma while designing it, and the decision each one led to. Pick one.")}
        <div class="tf-refs" id="tfRf" data-rv>
          <div class="rf-list" role="tablist">${TF.pins.map(([k, t], i) => `<button type="button" role="tab" aria-selected="${!i}"${i ? "" : ' class="on"'}><img src="${ti(k)}" alt="" loading="lazy"><span><b>${t}</b><small>Reference ${i + 1} of 4</small></span></button>`).join("")}</div>
          <div class="rf-stage">${TF.pins
            .map(
              (
                [k, t, saw, mine, did, why],
                i,
              ) => `<div class="rf-p${i ? "" : " on"}">
            <figure class="rf-them"><figcaption>What I saw</figcaption><img src="${ti(k)}" alt="${t}" loading="lazy"><p>${saw}</p></figure>
            <span class="rf-ar" aria-hidden="true"><svg viewBox="0 0 40 24"><path d="M2 12h34M28 4l8 8-8 8"/></svg></span>
            <figure class="rf-me"><figcaption>What I did in Traum</figcaption><img src="${ti(mine)}" alt="" loading="lazy"><p>${did}</p><p class="why"><b>Why:</b> ${why}</p></figure></div>`,
            )
            .join("")}</div>
        </div>
        <div class="rf-mkt" data-rv>
          <p class="rf-mk">The same pattern shows up in products owners already use</p>
          <div class="rf-row">${TF.refs.map(([k, app, t, , , , url]) => `<a href="${url}" target="_blank" rel="noopener"><img src="${ti("mb-" + k)}" alt="${app}: ${t}" loading="lazy"><b>${app}</b><small>${t}</small></a>`).join("")}</div>
          <p class="rf-src">Screens via Mobbin. Tap one to open it.</p>
        </div>
      </section>
      <section class="tf-sec" id="tfFirst">
        <div class="tf-sh" id="tfSh">
          <div class="sh-pin">
            <div class="sh-hd">
        ${plq(5, "A wrong turn")}
        ${head("My first idea", "wasn’t the best one.")}
        ${p("I started with a separate catalogue of add-ons. Then I watched one property need just one of them.")}
            </div>
            <ol class="sh-steps">${["A catalogue for everyone", "This property needs one thing", "The offer moves in", "Added"].map((t, i) => `<li data-k="${i}"><button type="button" data-k="${i}"><i>${i + 1}</i><span>${t}</span></button></li>`).join("")}</ol>
            <div class="sh-stage" data-s="0">
              <div class="sh-card">
                <div class="sh-top"><img src="${ti("ph3")}" alt=""><div><small>No. 343303</small><b>Chalet Bergblick</b><p><span class="no sh-ph">${tfIc("x")}Only 6 phone photos</span><span>${tfIc("check")}Prices</span><span>${tfIc("check")}Calendar</span></p></div><span class="sh-sc">${tfRing(48)}</span></div>
                <div class="sh-rec"><img src="${ti("rc-1")}" alt=""><span><em>+25 points</em><b>Photography Showcase</b><small>Pro photos, because this listing has only six.</small></span><button type="button" class="sh-add">Add</button></div>
              </div>
              <div class="sh-cat"><p>Add-ons</p><div>${[
                ["cam", "Photography"],
                ["play", "Virtual tour"],
                ["star", "Top listing"],
                ["mail", "Newsletter"],
              ]
                .map(
                  ([ic, t], i) =>
                    `<span class="${i ? "" : "fit"}">${tfIc(ic)}${t}</span>`,
                )
                .join("")}</div></div>
              <div class="sh-note"><span class="tack"></span><em>The principle</em><b>Show the right opportunity where the need becomes clear.</b></div>
            </div>
          </div>
        </div>
      </section>

      <section class="tf-sec" id="tfMeter">
        ${plq(6, "The visibility meter")}
        ${head("Enter the", "visibility meter.")}
        ${p("One number from 0 to 100 that tells owners how visible a property is. Drag it.")}
        <div class="tf-m3" data-rv id="tfGm">
          <div class="m3-card">
            <div class="hd"><b>Growth meter <span class="i">i</span></b><small>Your property’s visibility at a glance.</small></div>
            <div class="m3-g"><svg class="tf-gauge g3" id="tfG" viewBox="-16 -14 272 186" aria-label="Growth meter. Drag the knob to change the score."><path id="tfLp0" d="M9.1 160.4A118 118 0 0 1 115.5 2.1" fill="none"/><text class="bl" data-s="0"><textPath href="#tfLp0" startOffset="50%" text-anchor="middle">Needs attention</textPath></text><path id="tfLp1" d="M120.0 2.0A118 118 0 0 1 225.9 67.9" fill="none"/><text class="bl" data-s="1"><textPath href="#tfLp1" startOffset="50%" text-anchor="middle">Good</textPath></text><path id="tfLp2" d="M227.8 72.0A118 118 0 0 1 232.4 156.1" fill="none"/><text class="bl" data-s="2"><textPath href="#tfLp2" startOffset="50%" text-anchor="middle">Great</textPath></text><text class="bl" data-s="3" x="234.9" y="176.4" text-anchor="start">Max</text><path class="sg" data-s="0" d="M29.8 152.8A96 96 0 0 1 117.8 24.0" stroke="#E0533D"/><path class="sg" data-s="1" d="M122.2 24.0A96 96 0 0 1 206.8 78.9" stroke="#E8A912"/><path class="sg" data-s="2" d="M208.6 83.0A96 96 0 0 1 211.2 150.0" stroke="#16825A"/><path class="sg" data-s="3" d="M210.6 151.8A96 96 0 0 1 210.2 152.8" stroke="#16825A"/><text class="tk2" x="46.7" y="149.7" text-anchor="middle">0</text><text class="tk2" x="120.0" y="45.0" text-anchor="middle">50</text><text class="tk2" x="191.3" y="91.3" text-anchor="middle">80</text><text class="tk2" x="193.3" y="149.7" text-anchor="middle">100</text><path class="fl" d="M29.8 152.8A96 96 0 1 1 210.2 152.8" pathLength="100" stroke="#E0533D"/><circle class="halo" r="22" cx="29.8" cy="152.8"/><circle class="kn" r="12" cx="29.8" cy="152.8"/></svg><div class="tf-gv"><b id="tfGv">72</b><span class="tf-chip g" id="tfGc">Good</span></div><span class="m3-hint" id="tfGh">Drag me</span></div>
            <p class="msg" id="tfGmsg"></p>
          </div>
          <p class="m3-k">The same score, on every listing card</p>
          <div class="m3-li"><img src="${ti("ph")}" alt=""><span><small>NO. 343300</small><b>Strandhuus, Wohnung 307</b><em id="tfGl">Good</em></span><span id="tfGring">${tfRing(72)}</span></div>
        </div>
        <h4 class="tf-h4" data-rv>Three rules it had to follow.</h4>
        <div class="tf-pr" data-rv>${[
          [
            "sys",
            "Made of real factors",
            "Listing status, photos, location, calendar and add-ons.",
          ],
          [
            "people",
            "Readable at any age",
            "A familiar gauge, clear type, and words over colour.",
          ],
          [
            "warn",
            "A proxy, not a promise",
            "It reflects quality and potential reach, not a ranking guarantee.",
          ],
        ]
          .map(
            ([ic, t, d]) =>
              `<div><span class="ic">${tfIc(ic)}</span><b>${t}</b><p>${d}</p></div>`,
          )
          .join("")}</div>
        <h4 class="tf-h4" data-rv>How the meter grew up.</h4>
        <div class="tf-ev" data-rv id="tfEv">
          <div class="ev-stage">
            <span class="ev-cone" aria-hidden="true"></span><span class="ev-floor" aria-hidden="true"></span>
            ${TF.gev.map(([, k], i) => `<button type="button" class="ev-c" data-k="${i}" aria-label="${k}"><img src="${ti("gm" + (i + 1))}" alt="Growth meter, ${k}"><span class="ev-tag">${k}</span></button>`).join("")}
          </div>
          <div class="ev-tx"><p class="ev-k" id="tfEvK"></p><b id="tfEvT"></b><div class="ev-gb"><p class="ev-good" id="tfEvG"></p><p class="ev-bad" id="tfEvB"></p></div></div>
          <div class="ev-nav"><button type="button" class="pv" aria-label="Previous version">←</button><span class="ev-dots">${TF.gev.map((_, i) => `<i data-k="${i}"></i>`).join("")}</span><button type="button" class="nx" aria-label="Next version">→</button></div>
        </div>
        <h4 class="tf-h4" data-rv>Dressed for every season.</h4>
        <div class="tf-sz" id="tfSz" data-rv style="--sc:#F4A7BE" data-s="easter">
          <div class="sz-dial" role="tablist">${TF.seasons.map(([k, t, c], i) => `<button type="button" role="tab" data-k="${k}" style="--c:${c}" aria-selected="${!i}"${i ? "" : ' class="on"'}><i></i>${t}</button>`).join("")}</div>
          <div class="sz-stage">
            <div class="sz-fx" aria-hidden="true">${Array.from({ length: 22 }, (_, i) => `<i style="--x:${(i * 47) % 100}%;--d:${-((i * 0.73) % 7).toFixed(2)}s;--t:${(6 + (i % 5)).toFixed(1)}s;--dx:${(i % 2 ? 1 : -1) * (20 + ((i * 7) % 50))}px;--z:${(0.6 + ((i * 13) % 10) / 12).toFixed(2)}"></i>`).join("")}</div>
            <div class="sz-sw">${TF.seasons.map(([k, t], i) => `<div class="sz-p${i ? "" : " on"}"><img src="${ti("sz-" + k + "-r")}" alt="Recommended actions, ${t} skin" loading="lazy"><img src="${ti("sz-" + k + "-m")}" alt="Growth meter, ${t} skin" loading="lazy"></div>`).join("")}</div>
          </div>
          <p class="sz-cap">Same components, a new skin for each campaign. Marketing gets a moment, owners keep their layout.</p>
        </div>
        <p class="tf-rv2 sm">${"The real innovation wasn’t the gauge. It was what happened <k>after someone saw their score.</k>"
          .replace(/<k>(.*?)<\/k>/, (m, x) =>
            x
              .split(" ")
              .map((w) => "\u0001" + w)
              .join(" "),
          )
          .split(" ")
          .map((w) =>
            w.startsWith("\u0001")
              ? `<i class="k">${w.slice(1)}</i>`
              : `<i>${w}</i>`,
          )
          .join(" ")}</p>
      </section>

      <section class="tf-sec" id="tfNext">
        ${plq(7, "The next step")}
        ${head("A score is useless", "without a next step.")}
        ${p("So the top of the page became a tray of next steps, picked for each owner’s properties and sorted by how much they’d move the score. Same tray, different owners:")}
        <div class="tf-rt" data-rv id="tfRt">
          <div class="rt-who" role="tablist">${TF.owners.map(([n, d, im, v], i) => `<button type="button" role="tab" data-o="${i}"${i ? "" : ' class="on" aria-selected="true"'}><img src="${ti(im)}" alt=""><span><b>${n}</b><small>${d}</small></span></button>`).join("")}</div>
          <div class="rt-tray">
            <div class="rt-hd"><div><b>Recommended actions for you <span class="i">i</span> <em>New</em></b><small>Complete recommended actions to improve your score</small></div><div class="rt-sc"><span id="tfRtR"></span><span><b id="tfRtV">0</b><small>/100</small></span></div></div>
            <div class="rt-row" id="tfRtRow"></div>
            <p class="rt-why" id="tfRtW"></p>
          </div>
        </div>
      </section>

      <section class="tf-sec" id="tfAB">
        ${plq(8, "Two contenders")}
        ${head("Stuck between", "two good layouts.")}
        ${p("Both versions worked on paper. So instead of picking one in a meeting, we called owners and ran an A/B test.")}
        <div class="tf-ab" data-rv id="tfAb" data-s="0">
          <ol class="ab-steps">${["Two versions", "Calls with owners", "A/B test", "The go-ahead"].map((t, i) => `<li><button type="button" data-k="${i}"><i>${i + 1}</i>${t}</button></li>`).join("")}</ol>
          <div class="ab-pair">${[
            ["A", "Meter and actions on the left", "a"],
            ["B", "Actions left, meter on the right", "b"],
          ]
            .map(
              ([
                k,
                t,
                c,
              ]) => `<figure class="ab-v ${c}"><figcaption><b>${k}</b><span>${t}</span></figcaption>
            <div class="ab-wf"><div class="w-l">${c === "a" ? '<span class="w-m"><i></i></span><span class="w-r"><i></i><i></i><i></i></span>' : '<span class="w-r"><i></i><i></i><i></i></span>'}<span class="w-li"></span><span class="w-li"></span><span class="w-li"></span></div><div class="w-s">${c === "b" ? '<span class="w-m"><i></i></span>' : ""}<span class="w-p"></span><span class="w-p"></span></div></div>
            <div class="ab-call"><span class="ph">${tfIc("people")}</span><span class="q">${c === "a" ? "“Where do I start? The score and the offers fight for my eye.”" : "“I see what to do first, and the score sits there when I want it.”"}</span></div>
            <span class="ab-win">Selected ✓</span></figure>`,
            )
            .join("")}</div>
          <p class="ab-cap" id="tfAbC"></p>
        </div>
      </section>

      <section class="tf-sec" id="tfBal">
        ${plq(9, "Trade-offs")}
        ${head("The hardest part was", "balancing priorities.")}
        ${p("A prominent growth meter mattered. But on mobile web, a bigger meter pushes the listings, the thing owners actually came for, further down. Try it.")}
        <div class="tf-fold" data-rv id="tfFold">
          ${tfPhone(`<div class="tf-fk"><div class="fnav"><b>traum</b><i></i></div><div class="gm"><b>Growth meter</b><span class="arc"></span><span class="n">72</span></div>${[1, 2, 3, 4].map((i) => `<div class="li"><span class="ph"></span><span class="l"><i></i><i></i><i></i></span></div>`).join("")}</div><span class="line"><span>Fold</span></span>`, "fold")}
          <div class="tf-foldc"><p class="k">Growth meter size on mobile</p><div class="tf-sw2" role="tablist">${[
            ["s", "Compact"],
            ["m", "Medium"],
            ["l", "Hero"],
          ]
            .map(
              ([k, t], i) =>
                `<button type="button" data-z="${k}"${i ? "" : ' class="on" aria-selected="true"'}>${t}</button>`,
            )
            .join("")}</div>
            <p class="out"><b id="tfFn">2</b> listings visible before scrolling</p><p class="d" id="tfFd"></p></div>
        </div>
        <div class="tf-tri" data-rv>${[
          [
            "For owners",
            "Keep the hierarchy clear, the language understandable, and the colours purposeful.",
            "sky",
          ],
          [
            "For the business",
            "Improve discovery of relevant offers, without showing every promotion at once.",
            "sun",
          ],
          [
            "For engineering",
            "Reuse existing components wherever possible and avoid unnecessary complexity.",
            "mint",
          ],
        ]
          .map(([t, d, c]) => `<div class="${c}"><b>${t}</b><p>${d}</p></div>`)
          .join("")}</div>
        <div class="tf-it" id="tfEvo">
          <div class="it-pin">
            <h4 class="tf-h4">Four review rounds, one page.</h4>
            <div class="tf-brw"><div class="tbar"><i></i><i></i><i></i><span>traum-ferienwohnungen.de/vermieterbereich/inserate</span></div><div class="it-vp">${TF.evo.map(([im, k, t], i) => `<img src="${ti(im)}" alt="${k}: ${t}" data-i="${i}" loading="lazy"${i ? "" : ' class="on"'}>`).join("")}</div></div>
            <div class="it-dots">${TF.evo.map(([, k], i) => `<button type="button" data-i="${i}"><i></i><span>${k}</span></button>`).join("")}</div>
            <p class="it-cap"><b id="tfItT"></b> <span id="tfItD"></span></p>
          </div>
        </div>
        <h4 class="tf-h4" data-rv>The review notes, ticked off.</h4>
        <div class="tf-rn" id="tfRn" data-rv>
          <div class="rn-pad"><span class="rn-tape" aria-hidden="true"></span><p class="rn-h">Feedback, round 2</p><ul>${TF.notes.map(([t], i) => `<li><button type="button" data-i="${i}"${i ? "" : ' class="on done"'}><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M7 12.5l3.2 3.2L17 8.6" pathLength="1"/></svg><span>${t}</span></button></li>`).join("")}</ul><p class="rn-ft"><b id="tfRnN">1</b>/${TF.notes.length} landed. Tap a note.</p></div>
          <div class="rn-out">${TF.notes.map(([, d, ims], i) => `<div class="rn-pn${i ? "" : " on"}"><p class="rn-k">Shipped in rounds 3 and 4</p><p class="rn-d">${d}</p><div class="rn-ims${ims.length > 1 ? " two" : ""}">${ims.map((k) => `<img src="${ti(k)}" alt="" loading="lazy">`).join("")}</div></div>`).join("")}</div>
        </div>
        <h4 class="tf-h4" data-rv>One card, every state.</h4>
        ${p("Nine states, one rule: show the single action that matters right now. Play with the listing and watch the card react.")}
        <div class="tf-sim" id="tfSim" data-rv>
          <div class="sim-ctl">
            <div class="sim-row"><span class="lb">Listing</span><div class="sim-seg" data-k="pub"><button type="button" data-v="live" class="on">Live</button><button type="button" data-v="draft">Draft</button></div></div>
            <div class="sim-row"><span class="lb">Growth score</span><div class="sim-seg" data-k="sc"><button type="button" data-v="low">Low</button><button type="button" data-v="mid">Average</button><button type="button" data-v="high" class="on">High</button></div></div>
            <div class="sim-row"><span class="lb">Days until renewal <b id="tfSimD">120</b></span><input type="range" min="-10" max="120" step="1" value="120" id="tfSimR" aria-label="Days until renewal"><div class="sim-tk"><span>Expired</span><span>2 weeks</span><span>1 month</span><span>2 months</span><span>4 months</span></div></div>
            <label class="sim-sw"><input type="checkbox" id="tfSimT"><i></i><span>Top listing add-on ends soon</span></label>
          </div>
          <div class="sim-out">
            <div class="sim-card">${["perfecto", "midScore", "lowScore", "unpublished", "expired", "topListing", "renew", "highIntentRenew", "earlyRenew"].map((k) => `<img src="${ti("kc-" + k)}" alt="" data-k="${k}" loading="lazy"${k === "perfecto" ? ' class="on"' : ""}>`).join("")}</div>
            <p class="sim-why" id="tfSimW" aria-live="polite"></p>
          </div>
        </div>
        <div class="tf-team" data-rv>
          <div class="who"><p class="k">Approximately one month, together with</p><ul>${[
            ["AP", "Associate product manager"],
            ["DV", "Developer"],
            ["DM", "Design manager"],
          ]
            .map(([a, t]) => `<li><i>${a}</i>${t}</li>`)
            .join(
              "",
            )}</ul><p class="me">I owned the end-to-end design across desktop and mobile web.</p></div>
          <div class="drop"><span class="stamp">Dropped</span><b>24-hour booking opt-in</b><p>Explored, then cut because of technical and business constraints. Knowing when to simplify scope is part of designing for a real product.</p></div>
        </div>
      </section>

      <section class="tf-sec" id="tfAi">
        ${plq(10, "Working with AI")}
        ${head("AI helped me spend less time", "pushing pixels.")}
        ${p("Not more screens. Less repetitive work, so I had more time for the problem itself.")}
        <div class="ai2" data-rv>
          <div class="st" style="--i:0"><div class="vis"><div class="ai-sys"><span class="sw"><i></i><i></i><i></i><i></i></span><span class="bt">Add</span><span class="ch">↗ Good</span><svg viewBox="0 0 64 40"><path d="M6 36A26 26 0 0 1 58 36" class="tr"/><path d="M6 36A26 26 0 0 1 58 36" class="vl" pathLength="100" stroke="#16825A" style="stroke-dasharray:72 100"/></svg><span class="ln"><i></i><i></i></span></div></div><b>The design system</b><small>Real components, so every idea stays on-brand.</small></div>
          <span class="cn" aria-hidden="true"></span>
          <div class="st" style="--i:1"><div class="vis"><div class="ai-fan"><span class="ai-mc"><svg viewBox="0 0 64 40"><path d="M6 36A26 26 0 0 1 58 36" class="tr"/><path d="M6 36A26 26 0 0 1 58 36" class="vl" pathLength="100" stroke="#E0533D" style="stroke-dasharray:12 100"/></svg><b>12</b></span><span class="ai-mc"><svg viewBox="0 0 64 40"><path d="M6 36A26 26 0 0 1 58 36" class="tr"/><path d="M6 36A26 26 0 0 1 58 36" class="vl" pathLength="100" stroke="#E8A912" style="stroke-dasharray:53 100"/></svg><b>53</b></span><span class="ai-mc"><svg viewBox="0 0 64 40"><path d="M6 36A26 26 0 0 1 58 36" class="tr"/><path d="M6 36A26 26 0 0 1 58 36" class="vl" pathLength="100" stroke="#16825A" style="stroke-dasharray:72 100"/></svg><b>72</b></span><em>${tfIc("spark")} Claude</em></div></div><b>Claude explores</b><small>Many meter variations, without drawing each by hand.</small></div>
          <span class="cn" aria-hidden="true"></span>
          <div class="st" style="--i:2"><div class="vis"><div class="ai-dm"><span class="dk"><i></i><i></i><i></i><i></i></span><span class="ar">→</span><span class="ph"><i></i><i></i><i></i><i></i><i class="todo"></i></span></div></div><b>Desktop becomes mobile</b><small>The patterns already existed. AI did the re-layout.</small></div>
        </div>
        <p class="ai2-st" data-rv><b>Under 2 hours</b><span>to get the mobile UI about 90% there. The last 10% I reviewed and refined by hand.</span></p>
        <p class="tf-mid" data-rv>Let AI handle the repetition. Spend the time on harder problems.</p>
      </section>

      <section class="tf-sec" id="tfFin">
        ${plq(11, "The final UI")}
        ${head("Here’s where", "it landed.")}
        ${p("Desktop and mobile web, side by side. Scroll inside each screen to see the whole page.")}
        <div class="tf-fin" data-rv>
          <figure class="fn-d"><figcaption><i></i>Desktop web<small>↕ Scroll</small></figcaption><div class="tf-brw"><div class="tbar"><i></i><i></i><i></i><span>traum-ferienwohnungen.de/vermieterbereich/inserate</span></div><div class="vp"><img src="${ti("fin-d")}" alt="The final desktop dashboard, full page" loading="lazy"></div></div></figure>
          <figure class="fn-m"><figcaption><i></i>Mobile web<small>↕ Scroll</small></figcaption>${tfPhone(`<img src="${ti("fin-m")}" alt="The final mobile dashboard, full page" loading="lazy">`, "fn-ph")}</figure>
        </div>
      </section>

      <section class="tf-sec" id="tfNx">
        ${plq(12, "After launch")}
        ${head("Live, and", "it’s working.")}
        ${p("From the page analytics: May, June, and the first 12 days of July 2026.")}
        <div class="nx-track" data-rv><ol>${[
          ["Research", "d"],
          ["Design", "d"],
          ["Approved", "d"],
          ["Built", "d"],
          ["Launch & measure", "now"],
        ]
          .map(
            ([t, c], i) =>
              `<li class="${c}" style="--i:${i}"><span class="dot">${c === "d" ? tfIc("check") : ""}</span><b>${t}</b>${c === "now" ? "<em>We are here</em>" : ""}</li>`,
          )
          .join("")}</ol></div>
        <h4 class="tf-h4 nx-h" data-rv>What actually happened.</h4>
        <div class="nx-tg nx-real" data-rv><div class="nx-c"><div class="t"><b>0 → 33.6</b><span><strong>Renewal CTA clicks</strong><small>The target was +3–4% renewals</small></span></div><svg viewBox="-4 -10 328 132" aria-hidden="true"><line class="ax" x1="0" y1="96" x2="316" y2="96"/><text class="tx" x="24" y="114" text-anchor="middle">May</text><text class="tx" x="160" y="114" text-anchor="middle">June</text><text class="tx" x="296" y="114" text-anchor="middle">July</text><path class="ar" d="M24 88.0 L160 66.8 L296 22.0 L296 96 L24 96Z"/><path class="ln" d="M24 88.0 L160 66.8 L296 22.0" pathLength="1"/><circle class="pt" cx="24" cy="88.0" r="4" style="--i:0"/><text class="vl" x="24" y="76.0" text-anchor="middle" style="--i:0">0</text><circle class="pt" cx="160" cy="66.8" r="4" style="--i:1"/><text class="vl" x="160" y="54.8" text-anchor="middle" style="--i:1">10.8</text><circle class="pt" cx="296" cy="22.0" r="5.5" style="--i:2"/><text class="vl" x="296" y="10.0" text-anchor="middle" style="--i:2">33.6</text></svg></div><div class="nx-c"><div class="t"><b>0 → 14.5</b><span><strong>View full dashboard</strong><small>The target was +5% engagement</small></span></div><svg viewBox="-4 -10 328 132" aria-hidden="true"><line class="ax" x1="0" y1="96" x2="316" y2="96"/><text class="tx" x="24" y="114" text-anchor="middle">May</text><text class="tx" x="160" y="114" text-anchor="middle">June</text><text class="tx" x="296" y="114" text-anchor="middle">July</text><path class="ar" d="M24 88.0 L160 56.6 L296 22.0 L296 96 L24 96Z"/><path class="ln" d="M24 88.0 L160 56.6 L296 22.0" pathLength="1"/><circle class="pt" cx="24" cy="88.0" r="4" style="--i:0"/><text class="vl" x="24" y="76.0" text-anchor="middle" style="--i:0">0</text><circle class="pt" cx="160" cy="56.6" r="4" style="--i:1"/><text class="vl" x="160" y="44.6" text-anchor="middle" style="--i:1">6.9</text><circle class="pt" cx="296" cy="22.0" r="5.5" style="--i:2"/><text class="vl" x="296" y="10.0" text-anchor="middle" style="--i:2">14.5</text></svg></div></div>
        <div class="nx-chips" data-rv>${[
          ["up", "+14%", "Publish CTA"],
          ["up", "+12%", "Edit listing"],
          ["", "−2%", "Page visits, steady"],
          ["dn", "−65%", "Virtual tour tag, next to fix"],
        ]
          .map(
            ([c, n, t], i) =>
              `<span class="${c}" style="--i:${i}"><b>${n}</b>${t}</span>`,
          )
          .join("")}</div>
        <p class="nx-cap" data-rv>May is the baseline. July covers 1 to 12 July.</p>
      </section>

      <section class="tf-end" id="tfEnd">
        <div class="tk-note" data-rv>
          <span class="tk-tape" aria-hidden="true"></span>
          <p class="tk-k">The takeaway</p>
          <p class="tk-in">I started with a dashboard that showed owners what they had. I wanted one that showed them <b>what to do next.</b></p>
          <ul class="tk-l">${[
            ["The meter", "made progress tangible."],
            ["Recommendations", "connected progress to action."],
            ["Listing states", "made everyday management clearer."],
            ["AI", "bought me time for the decisions."],
          ]
            .map(
              ([a, b], i) =>
                `<li style="--i:${i}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13l5 5L20 6" pathLength="1"/></svg><span><b>${a}</b> ${b}</span></li>`,
            )
            .join("")}</ul>
          <p class="tf-last">Good product design doesn’t just expose opportunities. It helps people recognise <span class="u">which one matters to them, and why.</span></p>
          <p class="tk-sig">James</p>
        </div>
      </section>

      <footer class="c3-foot tf-foot">
        <div class="c3-w c3-fin"><p class="kicker c3-k" data-rv>${STAR}That’s a wrap</p>
          ${edHead("Thanks for", "reading this far!", "", "b-sun")}
          <p class="c3-p" data-rv>Designed with care by James Chugh.</p>
          <div class="c3-links" data-rv><a class="soc li" href="https://www.linkedin.com/in/jameschughh/" target="_blank" rel="noopener" aria-label="LinkedIn"><svg class="soc-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg><span class="soc-t">LinkedIn ↗</span></a><a class="soc ig" href="https://www.instagram.com/jamesknowswhy" target="_blank" rel="noopener" aria-label="Instagram"><svg class="soc-i" viewBox="0 0 24 24" aria-hidden="true"><path  d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg><span class="soc-t">Instagram ↗</span></a><a class="soc gm" href="mailto:hello@jameschugh.com" aria-label="Email me"><svg class="soc-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/></svg><span class="soc-t">Email me</span></a><a href="https://calendly.com/jameschughh/30min" target="_blank" rel="noopener" data-book>Book a free call ↗</a><button type="button" data-close>Back to the box</button></div>
          ${fbHTML("Traum visibility score", ["Host profile", "The numbers", "First idea", "The meter", "Seasons", "Review notes", "Card states", "Results"])}
          <p class="c3-morek" data-rv>Got a minute for another story?</p>
          <div class="c3-more" data-rv>${WORK.filter(
            (x) => x.id !== "traum" && !CS_SOON.includes(x.id),
          )
            .map(
              (x) =>
                `<button type="button" class="c3-wc" data-switch="${x.id}" style="--bg:${x.bg};--g:${x.glow}"><span class="wc-top">${x.logo ? `<img src="v2/s/${x.logo}.webp" alt="">` : `<i class="wc-ic"><svg viewBox="0 0 24 24">${ICONS[x.icon]}</svg></i>`}<em>${x.status}</em></span><span class="wc-face ${x.face[0]}"><b>${x.face[1]}</b><small>${x.face[2]}</small></span><span class="wc-name"><b>${x.name}</b><small>${x.co}</small></span><span class="wc-go">Read the case study →</span></button>`,
            )
            .join("")}</div></div>
        <div class="tf-sky c3-scene" aria-hidden="true">${[92, 45, 80, 100, 64, 97, 72].map((v, i) => `<span class="fl" style="--i:${i}">${tfRing(v, v < 50 ? "a" : "")}</span>`).join("")}</div>
      </footer>
      <div class="tf-lb" id="tfLb" aria-hidden="true"><button type="button" class="x" aria-label="Close">×</button><img alt=""></div>
    </div>`;
  }
  function tfCleanup() {
    if (initTF.sc5) {
      csEl.removeEventListener("scroll", initTF.sc5);
      initTF.sc5 = null;
    }
    if (initTF.sc3) {
      csEl.removeEventListener("scroll", initTF.sc3);
      initTF.sc3 = null;
    }
    if (initTF.sc2) {
      csEl.removeEventListener("scroll", initTF.sc2);
      initTF.sc2 = null;
    }
    if (initTF.sc) {
      csEl.removeEventListener("scroll", initTF.sc);
      initTF.sc = null;
    }
    if (initTF.tip) {
      initTF.tip.remove();
      initTF.tip = null;
    }
    (initTF.tt || []).forEach(clearTimeout);
    (initTF.ti || []).forEach(clearInterval);
    (initTF.raf || []).forEach(cancelAnimationFrame);
    (initTF.io || []).forEach((o) => o.disconnect());
    initTF.tt = [];
    initTF.ti = [];
    initTF.raf = [];
    initTF.io = [];
    if (initTF.kd) removeEventListener("keydown", initTF.kd, true);
    initTF.kd = null;
    if (initTF.stk) removeEventListener("keydown", initTF.stk);
    initTF.stk = null;
  }
  function initTF() {
    tfCleanup();
    const root = csEl,
      later = (f, ms) => initTF.tt.push(setTimeout(f, ms)),
      every = (f, ms) => {
        const t = setInterval(f, ms);
        initTF.ti.push(t);
        return t;
      };
    const obs = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          obs.unobserve(e.target);
          if (e.target._on) e.target._on();
        }),
      { root, threshold: 0.18 },
    );
    initTF.io.push(obs);
    later(() => $("#tfHero", root).classList.add("in"), 80);
    const count = (el, to, ms = 700, dec = 0, suf = "") => {
      const from = parseFloat(el.textContent) || 0,
        t0 = performance.now();
      const step = (t) => {
        const q = Math.min(1, (t - t0) / ms),
          e = 1 - Math.pow(1 - q, 3);
        el.textContent = (from + (to - from) * e).toFixed(dec) + suf;
        if (q < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    // real screens that scroll themselves until you take over
    const drift = (vp, speed = 26) => {
      if (reduce || !vp) return;
      let dir = 1,
        hold = 0,
        on = false,
        last = 0,
        pos = 0;
      const io = new IntersectionObserver(
        (es) => es.forEach((e) => (on = e.isIntersecting)),
        { root },
      );
      io.observe(vp);
      initTF.io.push(io);
      const stop = () => (hold = performance.now() + 3500);
      ["pointerdown", "wheel", "touchstart", "pointerenter"].forEach((ev) =>
        vp.addEventListener(ev, stop, { passive: true }),
      );
      const tick = (t) => {
        const dt = Math.min(0.05, (t - last) / 1000);
        last = t;
        if (on && t > hold) {
          const max = vp.scrollHeight - vp.clientHeight;
          if (max > 4) {
            if (Math.abs(vp.scrollTop - pos) > 3) pos = vp.scrollTop;
            pos += dir * speed * dt;
            if (pos >= max) {
              pos = max;
              dir = -1;
              hold = t + 1600;
            } else if (pos <= 0) {
              pos = 0;
              dir = 1;
              hold = t + 1600;
            }
            vp.scrollTop = pos;
          }
        } else pos = vp.scrollTop;
        initTF.raf.push(requestAnimationFrame(tick));
      };
      initTF.raf.push(requestAnimationFrame(tick));
    };
    $$(".tf-brw.auto .vp, .tf-phone.auto .scr", root).forEach((vp, i) =>
      drift(vp, i ? 40 : 30),
    );
    // metrics: one listing card, each part pops with its share of clicks (scroll or tap)
    {
      const mk = $("#tfMk", root),
        card = $(".mk-card", mk),
        ppl = $$("#tfMkP i", root),
        V = $("#tfMkV", root);
      let cur = -1,
        manual = 0;
      const ONE = [
        "About 1 in 3 visits",
        "About 1 in 15 visits",
        "About 1 in 71 visits",
        "About 1 in 222 visits",
      ];
      const show = (i) => {
        if (i === cur) return;
        cur = i;
        const [t, v, verb, c] = TF.ctr[i];
        mk.style.setProperty("--c", c);
        card.dataset.s = i;
        $$(".mk-steps button", mk).forEach((b) => {
          const o = +b.dataset.k === i;
          b.classList.toggle("on", o);
          b.setAttribute("aria-selected", o);
        });
        count(V, v, 700, 2, "%");
        $("#tfMkL", root).textContent = "of visits " + verb;
        $("#tfMkO", root).innerHTML = `<b>${ONE[i]}.</b> ${TF.ctr[i][5]}`;
        const f = v / 10;
        ppl.forEach((p, k) => {
          const x = Math.max(0, Math.min(1, f - k)),
            tiny = k === 0 && f < 0.9;
          p.style.setProperty("--f", (tiny ? Math.max(x, 0.22) : x).toFixed(3));
          p.classList.toggle("tiny", tiny);
          p.dataset.t = tiny ? `${v}%` : "";
        });
      };
      mk.addEventListener("click", (e) => {
        const b = e.target.closest("[data-k]");
        if (b) {
          manual = performance.now();
          show(+b.dataset.k);
        }
      });
      const onScroll = () => {
        if (performance.now() - manual < 900) return;
        const r = mk.getBoundingClientRect(),
          span = r.height - innerHeight;
        if (span <= 0) return;
        const q = clamp(-r.top / span);
        show(Math.min(3, Math.floor(q * 4)));
      };
      csEl.addEventListener("scroll", (initTF.sc = onScroll), {
        passive: true,
      });
      show(0);
    }
    // what we found: one line lights up as you scroll
    {
      const rvs = $$(".tf-rv2", root);
      const lit = () =>
        rvs.forEach((rv) => {
          const ws = $$("i", rv),
            r = rv.getBoundingClientRect(),
            q = clamp((innerHeight * 0.85 - r.top) / (innerHeight * 0.45));
          const n = Math.round(q * ws.length);
          ws.forEach((w, k) => w.classList.toggle("on", k < n));
        });
      csEl.addEventListener("scroll", (initTF.sc2 = lit), { passive: true });
      lit();
    }
    // pinned problems: tap to lift and flip
    $("#tfBoard", root).addEventListener("click", (e) => {
      const b = e.target.closest(".tf-pin");
      if (!b) return;
      const on = b.getAttribute("aria-pressed") !== "true";
      b.setAttribute("aria-pressed", on);
    });
    // the wrong turn: one card, driven by scroll, or by tapping
    {
      const sh = $("#tfSh", root),
        st = $(".sh-stage", sh),
        steps = $$(".sh-steps li", sh),
        add = $(".sh-add", sh);
      let manual = 0;
      const set = (k) => {
        if (st.dataset.s == k) return;
        st.dataset.s = k;
        steps.forEach((l, i) => {
          l.classList.toggle("on", i <= k);
          l.classList.toggle("cur", i === k);
        });
        const ring = $(".sh-sc .tf-ring", st),
          v = k >= 3 ? 73 : 48;
        ring.style.setProperty("--v", v);
        ring.style.setProperty("--rc", tfCol(v));
        count($("b", ring), v, 600);
        add.textContent = k >= 3 ? "Added ✓" : "Add";
      };
      const go = () => {
        if (performance.now() - manual < 1200) return;
        const r = sh.getBoundingClientRect(),
          span = r.height - innerHeight;
        const q = clamp(-r.top / Math.max(1, span));
        set(Math.min(3, Math.floor(q * 4)));
      };
      sh.addEventListener("click", (e) => {
        const b = e.target.closest(".sh-steps button");
        if (b) {
          manual = performance.now();
          set(+b.dataset.k);
        }
        if (e.target.closest(".sh-add")) {
          manual = performance.now();
          set(st.dataset.s == 3 ? 2 : 3);
        }
      });
      csEl.addEventListener("scroll", (initTF.sc3 = go), { passive: true });
      st.dataset.s = -1;
      set(0);
    }
    // the growth meter
    const G = $("#tfG", root);
    const putG = (svg, v) => {
      const a = ((200 - (220 * v) / 100) * Math.PI) / 180,
        k = $(".kn", svg);
      $(".fl", svg).style.strokeDasharray =
        `${Math.max(0.01, v).toFixed(2)} 100`;
      k.setAttribute("cx", (120 + 96 * Math.cos(a)).toFixed(1));
      k.setAttribute("cy", (120 - 96 * Math.sin(a)).toFixed(1));
      k.style.fill = tfCol(v);
      $(".fl", svg).style.stroke = tfCol(v);
      const h = $(".halo", svg);
      if (h) {
        h.setAttribute("cx", k.getAttribute("cx"));
        h.setAttribute("cy", k.getAttribute("cy"));
        h.style.fill = tfCol(v);
      }
    };
    const tween = (svg, v) => {
      const from = svg._v || 0,
        t0 = performance.now(),
        ms = reduce ? 1 : 900;
      svg._v = v;
      cancelAnimationFrame(svg._raf);
      const step = (t) => {
        const q = Math.min(1, (t - t0) / ms),
          e = 1 - Math.pow(1 - q, 3);
        putG(svg, from + (v - from) * e);
        if (q < 1) svg._raf = requestAnimationFrame(step);
      };
      svg._raf = requestAnimationFrame(step);
    };
    const band = (v) => TF.bands.find(([a, b]) => v >= a && v <= b);
    // hero: a growth meter you can grow
    {
      const hg = $("#tfHg", root),
        hc = $("#tfHc", root);
      let hv = 45;
      const on = new Set();
      const draw = (anim) => {
        const [, , t, c, m] = band(hv);
        tween(hg, hv);
        count($("#tfHv", root), hv, 700);
        const ch = $("#tfHch", root);
        ch.textContent = t;
        ch.className = "tf-chip " + tfCls(hv);
        $("#tfHm", root).textContent = m;
        hc.classList.toggle("max", hv >= 100);
      };
      const add = (i) => {
        if (on.has(i)) {
          on.delete(i);
          hv -= TF.hero[i][2];
        } else {
          on.add(i);
          hv += TF.hero[i][2];
        }
        const b = $(`[data-h="${i}"]`, hc);
        b.classList.toggle("on", on.has(i));
        $(".go", b).textContent = on.has(i) ? "Added" : "Add";
        draw();
      };
      hc.addEventListener("click", (e) => {
        const b = e.target.closest("[data-h]");
        if (b) add(+b.dataset.h);
      });
      later(() => draw(), 500);
      later(() => {
        if (!on.size) add(0);
      }, 1900);
    }
    // before and after, side by side
    {
      const c = $("#tfCmp2", root),
        r = $("input", c);
      let sw = 0;
      const set = (v) => {
        c.style.setProperty("--x", v + "%");
        r.value = v;
        c.classList.toggle("lo", v < 18);
        c.classList.toggle("hi", v > 82);
      };
      r.addEventListener("input", () => {
        cancelAnimationFrame(sw);
        set(+r.value);
      });
      c._on = () => {
        if (reduce) return;
        const keys = [
            [0, 50],
            [900, 16],
            [2100, 84],
            [3100, 50],
          ],
          t0 = performance.now() + 500;
        const tick = (t) => {
          const e = t - t0;
          if (e < 0) {
            sw = requestAnimationFrame(tick);
            return;
          }
          let k = keys.findIndex(([ms]) => ms > e);
          if (k < 0) {
            set(50);
            return;
          }
          const [a0, v0] = keys[k - 1],
            [a1, v1] = keys[k],
            q = (e - a0) / (a1 - a0),
            ez = q < 0.5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2;
          set(v0 + (v1 - v0) * ez);
          sw = requestAnimationFrame(tick);
          initTF.raf.push(sw);
        };
        sw = requestAnimationFrame(tick);
        initTF.raf.push(sw);
      };
      set(50);
    }
    const drawG = (v, anim) => {
      v = Math.round(v);
      const [, , t, , m] = band(v);
      anim ? tween(G, v) : ((G._v = v), putG(G, v));
      anim
        ? count($("#tfGv", root), v, 600)
        : ($("#tfGv", root).textContent = v);
      const ch = $("#tfGc", root);
      ch.textContent = t;
      ch.className = "tf-chip " + tfCls(v);
      $("#tfGmsg", root).textContent = m;
      $("#tfGl", root).textContent = t;
      $("#tfGl", root).className = tfCls(v);
      const r = $("#tfGring .tf-ring", root);
      r.style.setProperty("--v", v);
      r.style.setProperty("--rc", tfCol(v));
      $("b", r).textContent = v;
      const bi = TF.bands.indexOf(band(v));
      $$(".sg, .bl", G).forEach((e) =>
        e.classList.toggle("on", +e.dataset.s === bi),
      );
      const k = $(".kn", G);
      const h = $(".halo", G);
      h.setAttribute("cx", k.getAttribute("cx"));
      h.setAttribute("cy", k.getAttribute("cy"));
      h.style.fill = tfCol(v);
    };
    {
      const gm = $("#tfGm", root);
      let drag = false;
      const val = (e) => {
        const r = G.getBoundingClientRect(),
          sx = 272 / r.width,
          x = (e.clientX - r.left) * sx - 16,
          y = (e.clientY - r.top) * sx - 14;
        let a = (Math.atan2(120 - y, x - 120) * 180) / Math.PI;
        if (a < -90) a += 360;
        return clamp((200 - a) / 2.2, 0, 100);
      };
      G.addEventListener("pointerdown", (e) => {
        drag = true;
        G.setPointerCapture(e.pointerId);
        gm.classList.add("dragging");
        $("#tfGh", root).classList.add("gone");
        drawG(val(e));
      });
      G.addEventListener("pointermove", (e) => {
        if (drag) drawG(val(e));
      });
      ["pointerup", "pointercancel"].forEach((ev) =>
        G.addEventListener(ev, () => {
          drag = false;
          gm.classList.remove("dragging");
        }),
      );
      gm._on = () => {
        G._v = 0;
        drawG(34, true);
        later(() => drawG(72, true), 1100);
      };
    }
    // how the meter grew up: a spotlight carousel
    {
      const ev = $("#tfEv", root),
        cs = $$(".ev-c", ev),
        N = cs.length;
      let cur = 0,
        auto = 0;
      const show = (i) => {
        cur = (i + N) % N;
        const [, k, t, g, b] = TF.gev[cur];
        cs.forEach((c, j) => {
          let o = j - cur;
          if (o > N / 2) o -= N;
          if (o < -N / 2) o += N;
          c.style.setProperty("--o", o);
          c.classList.toggle("on", o === 0);
          c.classList.toggle("far", Math.abs(o) > 1);
          c.tabIndex = o === 0 ? 0 : -1;
        });
        $$(".ev-dots i", ev).forEach((d, j) =>
          d.classList.toggle("on", j === cur),
        );
        $("#tfEvK", root).textContent = k;
        $("#tfEvT", root).textContent = t;
        $("#tfEvG", root).innerHTML = `${tfIc("check")}<span>${g}</span>`;
        const bd = $("#tfEvB", root);
        bd.innerHTML = b ? `${tfIc("x")}<span>${b}</span>` : "";
        bd.hidden = !b;
        const tx = $(".ev-tx", ev);
        tx.classList.remove("in");
        void tx.offsetWidth;
        tx.classList.add("in");
      };
      const stop = () => clearInterval(auto);
      ev.addEventListener("click", (e) => {
        const c = e.target.closest(".ev-c, .ev-dots i");
        if (c) {
          stop();
          show(+c.dataset.k);
        }
        if (e.target.closest(".pv")) {
          stop();
          show(cur - 1);
        }
        if (e.target.closest(".nx")) {
          stop();
          show(cur + 1);
        }
      });
      ev._on = () => {
        auto = every(() => {
          show(cur + 1);
          if (cur === N - 1) stop();
        }, 3600);
      };
      show(0);
    }
    // the recommended tray: personal to each owner, sorted by points, and it really adds
    {
      const rt = $("#tfRt", root),
        row = $("#tfRtRow", root);
      let o = 0,
        v = 0,
        left = [];
      const ring = () => {
        $("#tfRtR", root).innerHTML = tfRing(v);
        count($("#tfRtV", root), v, 600);
      };
      const card = ([k, pt], i) => {
        const [t, d, im] = TF.recs[k];
        return `<div class="rt-c" style="--i:${i}" data-k="${k}"><div class="im"><img src="${ti(im)}" alt=""><em>+ ${pt} Points</em></div><b>${t}</b><small>${d}</small><button type="button" data-add="${pt}">Add</button></div>`;
      };
      const draw = () => {
        row.innerHTML = left.length
          ? left.map(card).join("")
          : `<div class="rt-done">${tfIc("check")}<b>All actions completed</b><small>You’ve completed every recommended action. Keep up the great work!</small></div>`;
      };
      const pick = (i) => {
        o = i;
        const [, , , sc, why, list] = TF.owners[i];
        v = sc;
        left = list.slice().sort((a, b) => b[1] - a[1]);
        ring();
        $("#tfRtW", root).textContent = why;
        $$(".rt-who button", rt).forEach((b) => {
          const on = +b.dataset.o === i;
          b.classList.toggle("on", on);
          b.setAttribute("aria-selected", on);
        });
        row.classList.remove("in");
        draw();
        void row.offsetWidth;
        row.classList.add("in");
      };
      rt.addEventListener("click", (e) => {
        const w = e.target.closest("[data-o]");
        if (w) pick(+w.dataset.o);
        const a = e.target.closest("[data-add]");
        if (a && !a.disabled) {
          a.disabled = true;
          a.textContent = "Added ✓";
          const c = a.closest(".rt-c");
          c.classList.add("done");
          v = Math.min(100, v + +a.dataset.add);
          ring();
          later(() => {
            c.classList.add("out");
            later(() => {
              left = left.filter(([k]) => k !== c.dataset.k);
              draw();
              row.classList.add("in");
            }, 450);
          }, 700);
        }
      });
      pick(0);
    }
    // A/B: four beats, tap or watch
    {
      const ab = $("#tfAb", root);
      const CAP = [
        "Two layouts, both reasonable, both defended in reviews.",
        "We called owners and walked them through both. Their words pointed one way.",
        "Then an A/B test on the dashboard, to see it in real behaviour, not just opinions.",
        "B got the go-ahead: actions lead on the left, the meter sits on the right where it’s glanced at, not fought over.",
      ];
      let auto = 0;
      const set = (k) => {
        ab.dataset.s = k;
        $$(".ab-steps button", ab).forEach((b) =>
          b.classList.toggle("on", +b.dataset.k <= k),
        );
        $("#tfAbC", root).textContent = CAP[k];
      };
      ab.addEventListener("click", (e) => {
        const b = e.target.closest("[data-k]");
        if (b) {
          clearInterval(auto);
          set(+b.dataset.k);
        }
      });
      ab._on = () => {
        let k = 0;
        auto = every(() => {
          k++;
          set(k);
          if (k >= 3) clearInterval(auto);
        }, 2600);
      };
      set(0);
    }
    // the fold
    const fold = $("#tfFold", root);
    const FD = {
      s: [
        2,
        "A compact meter keeps two listings in view. The score is still the first thing you see.",
      ],
      m: [
        1,
        "One listing left above the fold. The meter starts to cost more than it gives.",
      ],
      l: [
        0,
        "A hero meter, and no listings at all until you scroll. Beautiful, and in the way.",
      ],
    };
    const setFold = (z) => {
      fold.dataset.z = z;
      $$("[data-z]", fold).forEach((b) => {
        const on = b.dataset.z === z;
        b.classList.toggle("on", on);
        b.setAttribute("aria-selected", on);
      });
      count($("#tfFn", root), FD[z][0], 400);
      $("#tfFd", root).textContent = FD[z][1];
    };
    fold.addEventListener("click", (e) => {
      const b = e.target.closest("[data-z]");
      if (b) setFold(b.dataset.z);
    });
    setFold("s");
    // how the page evolved: one frame, scroll to step through
    // the story deck: swipe, tap the sides, or use the arrow keys
    {
      const st = $("#tfStory", root);
      if (st) {
        const deck = $(".st-deck", st),
          track = $(".st-track", st),
          sl = $$(".st-s", st),
          bars = $$(".st-bars i", st),
          pv = $(".st-nav.pv", st),
          nx = $(".st-nav.nx", st);
        let cur = -1,
          flip = null;
        const gauge = (g, v) => {
          const c = v < 50 ? "#E0533D" : v < 70 ? "#E8A912" : "#16825A";
          g.style.setProperty("--gv", v);
          g.style.setProperty("--gc", c);
          $(".w", g).textContent =
            v < 50 ? "Needs attention" : v < 80 ? "Good" : "Great";
          const el = $(".v", g),
            from = +el.textContent || 0,
            t0 = performance.now();
          const step = (t) => {
            const q = Math.min(1, (t - t0) / 1100),
              e = 1 - Math.pow(1 - q, 3);
            el.textContent = Math.round(from + (v - from) * e);
            if (q < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        };
        const go = (i) => {
          i = Math.max(0, Math.min(sl.length - 1, i));
          if (i === cur) return;
          cur = i;
          track.style.transform = `translateX(${-i * 100}%)`;
          sl.forEach((s, j) => s.classList.toggle("on", j === i));
          bars.forEach((b, j) => b.classList.toggle("d", j <= i));
          pv.disabled = !i;
          nx.disabled = i === sl.length - 1;
          deck.classList.toggle(
            "dark",
            sl[i].classList.contains("st-q") ||
              sl[i].classList.contains("st-res"),
          );
          if (i) deck.classList.add("moved");
          const s = sl[i],
            g = $(".st-gm", s);
          if (g && !$(".st-add.done", s)) {
            $(".v", g).textContent = $(".st-rec", s) ? "45" : "0";
            gauge(g, 45);
          }
          if (flip) {
            clearInterval(flip);
            flip = null;
          }
          if (s.hasAttribute("data-flip") && !reduce) {
            const ims = $$(".fs > img", s),
              lb = $(".lb", s);
            let k = 0;
            flip = setInterval(() => {
              k = (k + 1) % ims.length;
              ims.forEach((m, j) => m.classList.toggle("on", j === k));
              if (lb) lb.textContent = ims[k].dataset.l;
            }, 1500);
            initTF.ti.push(flip);
          }
        };
        pv.addEventListener("click", () => go(cur - 1));
        nx.addEventListener("click", () => go(cur + 1));
        $(".st-again", st).addEventListener("click", () => {
          $$(".st-add", st).forEach((b) => {
            b.classList.remove("done");
            b.textContent = "Add";
          });
          go(0);
        });
        $(".st-more", st).addEventListener("click", () => {
          const h = $("#tfHero", root);
          if (h)
            root.scrollTo({
              top: root.scrollTop + h.getBoundingClientRect().top - 20,
              behavior: reduce ? "auto" : "smooth",
            });
        });
        $$(".st-add", st).forEach((b) =>
          b.addEventListener("click", (e) => {
            e.stopPropagation();
            if (b.classList.contains("done")) return;
            b.classList.add("done");
            b.textContent = "Added ✓";
            gauge($(".st-gm", b.closest(".st-s")), 72);
          }),
        );
        // drag / swipe, and tap the left or right edge
        let x0 = null,
          y0 = 0,
          dx = 0,
          moved = false;
        deck.addEventListener("pointerdown", (e) => {
          if (e.target.closest("button, a, input")) return;
          x0 = e.clientX;
          y0 = e.clientY;
          dx = 0;
          moved = false;
        });
        deck.addEventListener("pointermove", (e) => {
          if (x0 === null) return;
          dx = e.clientX - x0;
          if (
            !moved &&
            Math.abs(dx) > 8 &&
            Math.abs(dx) > Math.abs(e.clientY - y0)
          ) {
            moved = true;
            track.classList.add("drag");
          }
          if (moved)
            track.style.transform = `translateX(calc(${-cur * 100}% + ${dx}px))`;
        });
        const end = (e) => {
          if (x0 === null) return;
          track.classList.remove("drag");
          const w = deck.clientWidth;
          if (moved) {
            if (dx < -w * 0.12) go(cur + 1);
            else if (dx > w * 0.12) go(cur - 1);
            else track.style.transform = `translateX(${-cur * 100}%)`;
          } else if (
            e.type === "pointerup" &&
            !e.target.closest("button, a, input")
          ) {
            const r = deck.getBoundingClientRect();
            e.clientX - r.left < r.width * 0.3 ? go(cur - 1) : go(cur + 1);
          }
          x0 = null;
        };
        deck.addEventListener("pointerup", end);
        deck.addEventListener("pointercancel", end);
        deck.addEventListener("pointerleave", (e) => {
          if (moved) end(e);
        });
        addEventListener(
          "keydown",
          (initTF.stk = (e) => {
            if (!root.classList.contains("open")) return;
            const r = deck.getBoundingClientRect();
            if (r.bottom < 100 || r.top > innerHeight - 100) return;
            if (e.key === "ArrowRight") {
              go(cur + 1);
              e.preventDefault();
            }
            if (e.key === "ArrowLeft") {
              go(cur - 1);
              e.preventDefault();
            }
          }),
        );
        go(0);
      }
    }
    // references: pick one, see what made it into Traum
    {
      const rf = $("#tfRf", root);
      if (rf) {
        const bs = $$(".rf-list button", rf),
          ps = $$(".rf-p", rf);
        bs.forEach((b, i) =>
          b.addEventListener("click", () => {
            bs.forEach((x, j) => {
              x.classList.toggle("on", j === i);
              x.setAttribute("aria-selected", j === i);
            });
            ps.forEach((p, j) => p.classList.toggle("on", j === i));
          }),
        );
      }
    }
    // host profile tabs
    {
      const id = $("#tfIcp .icp-id", root);
      if (id) {
        const tb = $$(".id-tabs button", id),
          pn = $$(".id-panes > *", id);
        tb.forEach((b, i) =>
          b.addEventListener("click", () => {
            tb.forEach((x, j) => {
              x.classList.toggle("on", j === i);
              x.setAttribute("aria-selected", j === i);
            });
            pn.forEach((x, j) => x.classList.toggle("on", j === i));
          }),
        );
      }
    }
    // seasons: the dial changes the skin and the weather, and turns on its own until touched
    {
      const sz = $("#tfSz", root);
      if (sz) {
        const bs = $$(".sz-dial button", sz),
          ps = $$(".sz-p", sz);
        let cur = 0,
          t = null,
          user = false;
        const set = (i) => {
          cur = i;
          const [k, , c] = TF.seasons[i];
          sz.dataset.s = k;
          sz.style.setProperty("--sc", c);
          bs.forEach((b, j) => {
            b.classList.toggle("on", j === i);
            b.setAttribute("aria-selected", j === i);
          });
          ps.forEach((p, j) => p.classList.toggle("on", j === i));
        };
        bs.forEach((b, i) =>
          b.addEventListener("click", () => {
            user = true;
            if (t) {
              clearInterval(t);
              t = null;
            }
            set(i);
          }),
        );
        if (!reduce) {
          const o = new IntersectionObserver(
            (es) =>
              es.forEach((e) => {
                if (e.isIntersecting && !user && !t) {
                  t = setInterval(() => set((cur + 1) % bs.length), 3400);
                  initTF.ti.push(t);
                } else if (!e.isIntersecting && t) {
                  clearInterval(t);
                  t = null;
                }
              }),
            { root, threshold: 0.35 },
          );
          o.observe(sz);
          initTF.io.push(o);
        }
      }
    }
    // review notes: tick a line, see where it landed
    {
      const rn = $("#tfRn", root);
      if (rn) {
        const bs = $$(".rn-pad button", rn),
          ps = $$(".rn-pn", rn),
          n = $("#tfRnN", rn);
        bs.forEach((b, i) =>
          b.addEventListener("click", () => {
            b.classList.add("done");
            bs.forEach((x, j) => x.classList.toggle("on", j === i));
            ps.forEach((p, j) => p.classList.toggle("on", j === i));
            n.textContent = bs.filter((x) =>
              x.classList.contains("done"),
            ).length;
          }),
        );
      }
    }
    // one card, every state
    {
      const sm = $("#tfSim", root);
      if (sm) {
        const st = { pub: "live", sc: "high" },
          r = $("#tfSimR", sm),
          d = $("#tfSimD", sm),
          tp = $("#tfSimT", sm),
          w = $("#tfSimW", sm),
          ims = $$(".sim-card img", sm);
        let last = "";
        const pickK = () => {
          const dy = +r.value;
          if (st.pub === "draft") return "unpublished";
          if (dy < 0) return "expired";
          if (dy <= 14) return "highIntentRenew";
          if (tp.checked) return "topListing";
          if (dy <= 40) return "renew";
          if (dy <= 75) return "earlyRenew";
          return st.sc === "low"
            ? "lowScore"
            : st.sc === "mid"
              ? "midScore"
              : "perfecto";
        };
        const draw = () => {
          const dy = +r.value;
          d.textContent = dy < 0 ? "Expired" : dy;
          const k = pickK();
          if (k === last) return;
          last = k;
          ims.forEach((im) => im.classList.toggle("on", im.dataset.k === k));
          w.textContent = TF.sim[k];
        };
        $$(".sim-seg", sm).forEach((g) => {
          const bb = $$("button", g);
          bb.forEach((b) =>
            b.addEventListener("click", () => {
              bb.forEach((x) => x.classList.toggle("on", x === b));
              st[g.dataset.k] = b.dataset.v;
              draw();
            }),
          );
        });
        r.addEventListener("input", draw);
        tp.addEventListener("change", draw);
        draw();
      }
    }
    {
      const it = $("#tfEvo", root);
      let cur = -1,
        manual = 0;
      const show = (i) => {
        if (i === cur) return;
        cur = i;
        const [, k, t, d] = TF.evo[i];
        $$(".it-vp img", it).forEach((im) =>
          im.classList.toggle("on", +im.dataset.i === i),
        );
        $$(".it-dots button", it).forEach((b) => {
          const n = +b.dataset.i;
          b.classList.toggle("on", n === i);
          b.classList.toggle("past", n < i);
        });
        $("#tfItT", root).textContent = t;
        $("#tfItD", root).textContent = d;
        const c = $(".it-cap", it);
        c.classList.remove("in");
        void c.offsetWidth;
        c.classList.add("in");
      };
      it.addEventListener("click", (e) => {
        const b = e.target.closest(".it-dots button");
        if (b) {
          manual = performance.now();
          show(+b.dataset.i);
        }
      });
      const go = () => {
        if (performance.now() - manual < 1000) return;
        const r = it.getBoundingClientRect(),
          span = r.height - innerHeight;
        show(
          Math.min(
            TF.evo.length - 1,
            Math.floor(clamp(-r.top / Math.max(1, span)) * TF.evo.length),
          ),
        );
      };
      csEl.addEventListener("scroll", (initTF.sc5 = go), { passive: true });
      show(0);
    }
    // the AI workflow, with a clock that runs
    $$(".tf-phone.auto2 .scr", root).forEach((vp) => drift(vp, 60));
    // look closer at any real screen
    const lb = $("#tfLb", root);
    const closeLb = () => {
      lb.classList.remove("open");
      lb.setAttribute("aria-hidden", "true");
    };
    $(".tf-pg", root).addEventListener("click", (e) => {
      if (e.target.closest("#tfLb")) {
        closeLb();
        return;
      }
      const im = e.target.closest(
        ".tf-sti .d img, .tf-sea img, .tf-mvf img, .tf-by .list img",
      );
      if (!im) return;
      $("img", lb).src = im.src;
      $("img", lb).alt = im.alt;
      lb.classList.toggle("tall", im.naturalHeight > im.naturalWidth * 1.2);
      lb.classList.add("open");
      lb.setAttribute("aria-hidden", "false");
    });
    addEventListener(
      "keydown",
      (initTF.kd = (e) => {
        if (e.key === "Escape" && lb.classList.contains("open")) {
          closeLb();
          e.stopImmediatePropagation();
        }
      }),
      true,
    );
    // coach marks: a quiet tooltip, only after a few seconds of doing nothing
    {
      const TIPS = [
        ["#tfHc .acts button", "Tap an action to grow the score"],
        ["#tfCmp2 .cm-hd", "Drag to compare before and after"],
        ["#tfMk .mk-steps", "Scroll, or tap each part of the card"],
        ["#tfBoard", "Tap a note to flip it"],
        ["#tfSh .sh-add", "Tap Add, or keep scrolling"],
        ["#tfGm .m3-g", "Drag the knob around the arc"],
        ["#tfEv .ev-nav", "Tap a version or use the arrows"],
        ["#tfRt .rt-who", "Switch owner, or tap Add"],
        ["#tfAb .ab-steps", "Tap a step to replay the test"],
        ["#tfFold .tf-sw2", "Try a bigger meter"],
        ["#tfEvo .it-dots", "Keep scrolling, or tap a version"],
      ];
      const done = new Set(),
        tip = document.createElement("div");
      tip.className = "tf-tip";
      tip.setAttribute("role", "status");
      document.body.appendChild(tip);
      initTF.tip = tip;
      let last = performance.now(),
        cur = null;
      const poke = () => {
        last = performance.now();
        if (cur) {
          done.add(cur);
          cur = null;
          tip.classList.remove("on");
        }
      };
      ["scroll", "pointerdown", "keydown", "wheel", "touchstart"].forEach(
        (ev) => root.addEventListener(ev, poke, { passive: true }),
      );
      every(() => {
        if (
          cur ||
          performance.now() - last < 8000 ||
          !root.classList.contains("open")
        )
          return;
        for (const [sel, t] of TIPS) {
          if (done.has(sel)) continue;
          const el = $(sel, root);
          if (!el) continue;
          const r = el.getBoundingClientRect();
          if (
            r.top < innerHeight * 0.18 ||
            r.bottom > innerHeight * 0.9 ||
            !r.width
          )
            continue;
          cur = sel;
          tip.textContent = t;
          tip.style.left =
            Math.min(innerWidth - 16, Math.max(16, r.left + r.width / 2)) +
            "px";
          tip.style.top = r.top + "px";
          tip.classList.add("on");
          break;
        }
      }, 500);
    }
    $$("[data-rv]", root).forEach((el) => obs.observe(el));
  }

  // Register exports
  window.JC_CASE_STUDIES["tfHTML"] = tfHTML;
  window.JC_CASE_STUDIES["initTF"] = initTF;
  window.JC_CASE_STUDIES["tfCleanup"] = tfCleanup;
})();
