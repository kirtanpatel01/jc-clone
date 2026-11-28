/* Case Study Module: MakeMyTrip */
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

  // ---------- MakeMyTrip: Special Requests, told as a stay at a hotel ----------
  const mi = (n) => `v2/mm/${n}.webp`;
  const MM = {
    svc: [
      [
        "🌙",
        "Late check-in",
        "Noted! Your room will be ready whenever you arrive.",
      ],
      ["🌅", "Early check-in", "Done. We’ll have your room ready early."],
      ["🛏️", "Extra bed", "An extra bed will be set up before you arrive."],
      ["🚕", "Airport pickup", "Your driver will be waiting at arrivals."],
      [
        "🎂",
        "Birthday surprise",
        "Leave it to us. A little surprise is planned.",
      ],
      ["🏙️", "Higher floor", "We’ve set aside a room with a view for you."],
    ],
    probs: [
      [
        "🛎️",
        "Guests had special needs",
        "Many travellers wanted to ask for late check-ins, extra beds, or even small surprises like birthday arrangements.",
      ],
      [
        "🫣",
        "The request flow was hidden",
        "The option to add special requests was buried deep in the booking journey, so very few people even discovered it.",
      ],
      [
        "⛔",
        "No confirmation from hotels",
        "Even when requests were made, guests didn’t receive any acknowledgment, so they never knew if the hotel had received or acted on them.",
      ],
      [
        "📋",
        "One long list of requests",
        "All types of requests were shown together in a single list, which made it harder for guests to quickly pick what they actually needed.",
      ],
    ],
    mmt: [
      "Seamless in-app requests, no calls needed",
      "Quick acknowledgment builds guest trust",
      "A personal touch drives loyalty",
      "A smooth flow boosts booking conversions",
    ],
    htl: [
      "Manage requests through the MMT CMS",
      "Turn requests on or off",
      "Every chat in one place, inside Myra",
      "Better visibility, more efficient staff",
    ],
    issues: [
      [
        "No clear entry point",
        "There was no dedicated CTA, which reduced visibility and led to low adoption.",
      ],
      [
        "Choice overload",
        "Once inside the flow, every request was shown together, creating decision fatigue.",
      ],
      [
        "No home for one-off needs",
        "There was no separate space for occasional or one-off requests.",
      ],
      [
        "No tracking, no transparency",
        "Guests couldn’t see their request’s progress.",
      ],
    ],
    stats: [
      [
        16,
        "found Special Requests",
        "Awareness gap",
        "Only 16% of guests (30% of premium guests) ever accessed Special Requests. It was free, but nobody could find it.",
        "#F5B83D",
      ],
      [
        84,
        "dropped off mid-flow",
        "High drop-offs",
        "84% left halfway through, from confusion, effort, or not knowing where to place a request. So they called the hotel instead.",
        "#E4262C",
      ],
      [
        80,
        "placed just one request",
        "Lost potential",
        "With 80% using just one request, chances for personalisation, upsell and deeper engagement were missed.",
        "#3D8BF2",
      ],
      [
        16,
        "heard back from the hotel",
        "No communication",
        "Only 16% of guests ever got an update on their request, and hotels struggled to manage and respond to them.",
        "#2FA36B",
      ],
    ],
    comps: [
      [
        "cleartrip",
        "Cleartrip",
        "Categorises the different types of requests.",
      ],
      [
        "ixigo",
        "Ixigo",
        "A dedicated CTA to enter the special requests funnel.",
      ],
      [
        "swiggy",
        "Swiggy",
        "Solves issues upfront with chips, so there are fewer clicks.",
      ],
      [
        "zomato",
        "Zomato",
        "A checklist, similar to MMT’s, to list the options for a product.",
      ],
    ],
    its: [
      [
        "Top requests, upfront",
        "Show the three most-used requests right on the review page.",
        ["Quick access to the top three"],
        ["The card got taller and pushed down important review-page content"],
        ["it1"],
      ],
      [
        "A separate “custom request” button",
        "Typing straight into the card caused keyboard overlap and a bloated card, so custom requests got their own CTA.",
        [
          "No more keyboard overlap",
          "Standard and custom requests, kept apart",
        ],
        [
          "Two ways in confused guests: some typed common requests into the custom box",
          "Custom requests sat an extra tap away, so fewer guests found them",
        ],
        ["it3"],
      ],
      [
        "Every request in one scrolling row",
        "Put all requests in a horizontal row, so guests could browse them.",
        [],
        ["Guests didn’t scroll, so most options stayed hidden"],
        ["it2"],
      ],
      [
        "A checklist",
        "A list with checkboxes, inspired by Zomato.",
        ["Standard requests were easy to see"],
        [
          "The card got taller again",
          "It couldn’t handle second-level choices, like picking a time",
        ],
        ["it4"],
      ],
      [
        "Tabs for second-level choices",
        "Tabs and icons for choices like a check-in time.",
        [],
        [
          "Too many tabs and icons to process",
          "Big tabs meant sideways scrolling",
          "New requests would need new icons",
        ],
        ["l2-1", "l2-2", "l2-3"],
      ],
      [
        "Shipped",
        "Each try sharpened the card: easy to find, reliable, and lean enough to scan in a glance.",
        ["🎯 A precise list", "⏱️ Quicker decisions", "💡 Less time spent"],
        [],
        ["ui01"],
      ],
    ],
    floors: [
      [
        "Entry points",
        "Guests can discover and start adding requests from every relevant touchpoint.",
        ["ui01", "ui02", "ui03", "ui04"],
      ],
      [
        "Placing a request",
        "Adding special requests is now quicker, clearer and more intuitive.",
        ["n3", "n4", "ui05", "ui06", "ui07", "ui08"],
      ],
      [
        "Custom request field",
        "Guests can type specific needs beyond the predefined options.",
        ["n2", "ui09", "ui10", "ui11", "ui12", "ui13"],
      ],
      [
        "Chat with hotelier",
        "A new chat, so requests and questions get resolved with the hotel team instantly.",
        ["n1", "ui14", "ui15", "ui16", "ui17", "ui18"],
        "New",
      ],
      [
        "Desktop",
        "The redesign, extended to desktop for one seamless experience across platforms.",
        ["desk1", "desk2"],
      ],
    ],
    board: [
      [
        "16%",
        "25%",
        "Guests reaching Special Requests",
        "More guests now find and use it: funnel access jumped from 16% to 25% within two weeks, a 56% rise.",
      ],
      [
        "20/80",
        "80/20",
        "Multiple vs single requests",
        "Guests now place several requests per booking. The split flipped from 20/80 to 80/20.",
      ],
      [
        "16%",
        "35%",
        "Hotel response rate",
        "Up 120%, as Chat with Hotelier gave hotels a faster, direct way to reply and manage requests.",
      ],
      [
        "",
        "2,800+",
        "Hotels on the new funnel",
        "Stronger engagement and adoption, even with a smaller rollout than the earlier 5,000-hotel coverage.",
      ],
      [
        "",
        "4,500+",
        "Bookings a day use it",
        "Special Requests is now part of how people regularly book.",
      ],
    ],
  };
  // a placeholder phone for each issue in the old flow
  const mmWire = (i) => {
    const bar = (w, c = "") => `<i class="wb ${c}" style="width:${w}%"></i>`;
    if (i === 0)
      return `<div class="wf">${bar(60, "h")}${bar(90)}${bar(80)}<div class="wc">${bar(70)}${bar(50)}</div><div class="wc">${bar(85)}${bar(40)}</div>${bar(75)}<div class="wq"><span>Make a special request?</span><em>🔍</em></div><i class="wcta"></i></div>`;
    if (i === 1)
      return `<div class="wf">${bar(45, "h")}<div class="wlong">${Array.from({ length: 18 }, (_, k) => `<span class="wrow"><i class="cb"></i>${bar(35 + ((k * 23) % 50))}</span>`).join("")}</div><div class="wmore">+ 20 more, all in one list</div></div>`;
    if (i === 2)
      return `<div class="wf">${bar(50, "h")}${[0, 1, 2, 3].map((k) => `<span class="wrow"><i class="cb"></i>${bar(55 - k * 6)}</span>`).join("")}<div class="wbub">🎂 A birthday cake?</div><div class="wnope">no place for this</div></div>`;
    return `<div class="wf">${bar(55, "h")}<div class="wsent"><b>Request sent</b>${bar(70)}<span class="wst">Status <em>?</em></span></div>${bar(80)}${bar(65)}<div class="wdots"><i></i><i></i><i></i></div></div>`;
  };
  // the footer: a bellboy wheels the luggage down the hotel corridor
  const mmHall = () => {
    const door = (x, n) =>
      `<g transform="translate(${x} 0)"><rect x="0" y="96" width="120" height="196" rx="4" fill="#7A4A2C"/><rect x="10" y="106" width="100" height="186" rx="3" fill="#8E5A36"/><rect x="20" y="118" width="80" height="70" rx="3" fill="none" stroke="#6E4127" stroke-width="3"/><rect x="20" y="200" width="80" height="80" rx="3" fill="none" stroke="#6E4127" stroke-width="3"/><circle cx="94" cy="196" r="5" fill="#E8C060"/><rect x="38" y="72" width="44" height="18" rx="4" fill="#E8C060"/><text x="60" y="86" text-anchor="middle" class="hn">${n}</text></g>`;
    const lamp = (x) =>
      `<g transform="translate(${x} 0)"><circle cx="0" cy="130" r="90" fill="url(#mmGlow)"/><rect x="-4" y="116" width="8" height="26" rx="3" fill="#B8862E"/><path d="M-16 112h32l-6-22h-20z" fill="#FFE7B0"/></g>`;
    const plant = (x) =>
      `<g transform="translate(${x} 0)"><path d="M-22 292l6-40h32l6 40z" fill="#C0533A"/><path d="M0 252c-30-10-40-50-24-70 6 18 14 30 24 40 4-30 14-50 30-56 4 30-8 60-30 86z" fill="#3E7D4A"/><path d="M0 252c10-26 30-40 50-40-8 24-26 38-50 40z" fill="#4E9A5A"/></g>`;
    return `<svg viewBox="0 0 1600 360" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><radialGradient id="mmGlow"><stop offset="0" stop-color="#FFE3A3" stop-opacity=".55"/><stop offset="1" stop-color="#FFE3A3" stop-opacity="0"/></radialGradient>
      <pattern id="mmPaper" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#F3E3C6"/><path d="M20 0v40" stroke="#E9D3AE" stroke-width="10"/><circle cx="20" cy="20" r="3" fill="#D9BC88"/></pattern></defs>
      <rect class="wall" width="1600" height="300" fill="url(#mmPaper)"/><rect y="226" width="1600" height="66" fill="#E2C89C"/><rect y="222" width="1600" height="6" fill="#C9A26A"/>
      ${lamp(100)}${door(180, 201)}${lamp(420)}${door(500, 202)}${plant(740)}${lamp(820)}${door(900, 203)}${lamp(1140)}${door(1220, 204)}${plant(1460)}${lamp(1520)}
      <rect y="292" width="1600" height="68" fill="#8C5A35"/><rect y="300" width="1600" height="44" fill="#A8323A"/><rect y="304" width="1600" height="3" fill="#E8C060"/><rect y="337" width="1600" height="3" fill="#E8C060"/>
      <g class="bb"><g class="bb-in">
        <g class="cart"><rect x="70" y="200" width="150" height="8" rx="4" fill="#C9962E"/><path d="M80 208v66M210 208v66" stroke="#C9962E" stroke-width="6"/><rect x="70" y="270" width="150" height="8" rx="4" fill="#C9962E"/><path d="M72 200c0-60 20-90 73-90s73 30 73 90" fill="none" stroke="#C9962E" stroke-width="6"/>
          <rect x="88" y="158" width="66" height="42" rx="6" fill="#2F5D96"/><rect x="88" y="174" width="66" height="5" fill="#244A78"/><rect x="146" y="130" width="58" height="70" rx="7" fill="#C0533A"/><rect x="164" y="122" width="22" height="10" rx="4" fill="none" stroke="#7A2E20" stroke-width="4"/><rect x="96" y="214" width="110" height="52" rx="6" fill="#E9B44C"/><path d="M110 214v52M192 214v52" stroke="#C99632" stroke-width="4"/>
          <circle class="wh" cx="90" cy="290" r="11" fill="#2B2B2B"/><circle class="wh" cx="200" cy="290" r="11" fill="#2B2B2B"/><circle cx="90" cy="290" r="4" fill="#C9962E"/><circle cx="200" cy="290" r="4" fill="#C9962E"/></g>
        <g class="boy"><g class="lg l1"><path d="M28 226l-6 64" stroke="#2B2E3A" stroke-width="13" stroke-linecap="round"/><ellipse cx="22" cy="294" rx="13" ry="6" fill="#1A1A1A"/></g><g class="lg l2"><path d="M40 226l8 64" stroke="#353949" stroke-width="13" stroke-linecap="round"/><ellipse cx="50" cy="294" rx="13" ry="6" fill="#1A1A1A"/></g>
          <path d="M14 162c0-12 10-20 22-20s24 8 24 20l2 70H12z" fill="#C8202A"/><path d="M36 144v86" stroke="#E8C060" stroke-width="3" stroke-dasharray="4 8"/><path d="M58 172c8 8 14 14 22 20" stroke="#C8202A" stroke-width="12" stroke-linecap="round"/><circle cx="82" cy="194" r="6" fill="#E9B07E"/>
          <circle cx="36" cy="126" r="17" fill="#E9B07E"/><path d="M20 118c2-12 30-14 34 0" fill="#3A2416"/><rect x="22" y="100" width="28" height="14" rx="3" fill="#C8202A"/><rect x="20" y="110" width="32" height="5" rx="2" fill="#E8C060"/><circle cx="44" cy="126" r="2" fill="#2B1B12"/><path d="M40 134q4 3 8 0" stroke="#7A3A2A" stroke-width="2" fill="none" stroke-linecap="round"/></g>
      </g></g>
    </svg>`;
  };
  // ---- Special Requests hero: the guest's phone and the hotel's front desk ----
  const SR_I = {
    blanket:
      '<path d="M4 7.5h14.5a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5H4z"/><path d="M4 11.5h16M8.5 7.5v10"/>',
    checkin: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4.2l2.8 1.8"/>',
    pickup:
      '<path d="M5 15.5V12l1.7-4.2A2 2 0 0 1 8.6 6.5h6.8a2 2 0 0 1 1.9 1.3L19 12v3.5"/><path d="M4 15.5h16v1.8a.7.7 0 0 1-.7.7H4.7a.7.7 0 0 1-.7-.7z"/>',
    custom: '<path d="M14.5 5.5l4 4L9 19H5v-4z"/><path d="M12.5 7.5l4 4"/>',
    check: '<path d="M5 12.5l4.2 4L19 7"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    inbox:
      '<path d="M4 13l2.5-7h11L20 13v5H4z"/><path d="M4 13h4.5l1 2h5l1-2H20"/>',
    bed: '<path d="M3 18v-8M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11.5" r="1.6"/>',
    chart: '<path d="M5 19V9M12 19V5M19 19v-7"/>',
    chat: '<path d="M5 18.5l1.2-3.6A7 7 0 1 1 9.2 18.4z"/>',
  };
  const srSvg = (k, cls = "") =>
    `<svg viewBox="0 0 24 24" class="${cls}" aria-hidden="true">${SR_I[k]}</svg>`;
  const SR_ROWS = [
    ["blanket", "Extra blankets", "Brought to your room", "#FFF4ED", "#E8590C"],
    ["checkin", "Early check-in", "Pick a time", "#EFF8FF", "#1570EF"],
    ["pickup", "Airport pickup", "From the terminal", "#ECFDF3", "#079455"],
    ["custom", "Something else", "Write to the hotel", "#F4F3FF", "#6938EF"],
  ];
  const SR_STORY = {
    blanket: {
      title: "Extra blankets × 2",
      desk: "Extra blankets × 2",
      who: "Ananya R.",
      team: "Housekeeping",
      s3: "On its way",
      s3s: "About 8 min",
      tok: "Extra blankets × 2",
      s4: "Delivered to room 204",
      done: "Delivered. No calls, no waiting on hold.",
    },
    checkin: {
      title: "Early check-in at 11:00",
      desk: "Early check-in · 11:00",
      who: "Ananya R.",
      team: "Front desk",
      s3: "Room being prepared",
      s3s: "Ready by 11:00",
      tok: "Early check-in · 11:00",
      s4: "Confirmed for 11:00",
      done: "You’re all set. Check in at 11:00.",
    },
    custom: {
      title: "A small anniversary cake",
      desk: "“It’s our anniversary. Could…”",
      who: "Ananya R.",
      team: "Kitchen",
      s3: "Being arranged",
      s3s: "Tonight, 8 PM",
      tok: "Anniversary cake",
      s4: "Arranged for 8 PM",
      done: "The hotel has it covered. Happy anniversary.",
      text: "It’s our anniversary. Could you arrange a small cake tonight?",
    },
  };
  const SR_SEED = [
    [
      "412",
      "Airport drop · 6:30 AM",
      "Rohan M. · Concierge",
      "prog",
      "In progress",
    ],
    ["118", "Late checkout · 1 PM", "Kavya S. · Front desk", "done", "Done"],
    ["305", "Baby cot", "Meera & Arjun · Housekeeping", "done", "Done"],
  ];
  function srHTML() {
    const row = ([
      k,
      t,
      d,
      bg,
      c,
    ]) => `<div class="sr-row" data-k="${k}" style="--t:${bg};--c:${c}"><span class="ic">${srSvg(k)}</span><span><b>${t}</b><small>${d}</small></span><span class="rd">${srSvg("check")}</span>
      ${k === "checkin" ? '<div class="sr-more"><div class="sr-chips"><span>10:00</span><span>11:00</span><span>12:00</span><span>1 PM</span></div></div>' : ""}
      ${k === "custom" ? '<div class="sr-more"><div class="sr-field"><span class="tx"></span><span class="ca"></span><span class="ph">Tell the hotel what you need…</span></div></div>' : ""}</div>`;
    const q = ([rm, t, who, s, l]) =>
      `<div class="sr-q old"><span class="rm">${rm}</span><span><b>${t}</b><small>Room ${rm} · ${who}</small></span><span class="s ${s}">${l}</span></div>`;
    return `<div class="sr" id="srHero" role="img" aria-label="A guest asks for extra blankets on the MakeMyTrip app; the request lands at the hotel's front desk, gets accepted and is delivered, with the guest tracking it live.">
      <div class="sr-in">
        <div class="sr-tb"><div class="sr-scr">
          <div class="sr-top"><span class="lg">HV</span><span><b>Front desk</b><small>Hotel Valley · Special requests</small></span><span class="sp"></span><span class="sr-live">Live</span><span class="sr-av">PK</span></div>
          <div class="sr-nav"><i class="on">${srSvg("inbox")}<span class="dot"></span></i><i>${srSvg("bed")}</i><i>${srSvg("chat")}</i><i>${srSvg("chart")}</i></div>
          <div class="sr-main"><div class="sr-mh"><b>Guest requests</b><em class="n">3</em><span class="sp"></span><span class="on">All</span><span>New</span><span>In progress</span></div>
            <div class="sr-rows">${SR_SEED.map(q).join("")}</div>
            <div class="sr-toast">${srSvg("bell")}<span>New request · Room 204</span></div></div>
        </div></div>
        <div class="sr-ph"><div class="sr-scr">
          <span class="sr-isl"></span><div class="sr-sb"><span>9:41</span><span><s><b style="height:3px"></b><b style="height:5px"></b><b style="height:7px"></b><b style="height:9px"></b></s><i></i></span></div>
          <div class="sr-hd"><small>Hotel Valley · Room 204 · 12–14 Oct</small><h4>Special requests</h4>${srSvg("chat")}</div>
          <div class="sr-body">
            <div class="sr-list"><p class="sr-lab">Popular with guests</p>${SR_ROWS.map(row).join("")}</div>
            <div class="sr-st"><div class="sr-card"><span class="sr-pill">Request sent</span><h5 class="tt"></h5><small>Hotel Valley · Room 204</small>
              <ol class="sr-tl"><li>Sent to the hotel<small>Just now</small></li><li>Accepted by the <span class="tm"></span><small>Just now</small></li><li class="s3"><span class="l3"></span><small class="s3s"></small><div class="sr-bar"><i></i></div></li><li class="s4"></li></ol></div>
              <div class="sr-done">${srSvg("check")}<span class="dt"></span></div><p class="sr-nc">Track it here. No calls needed.</p></div>
            <div class="sr-cta">Send to hotel</div>
          </div><span class="sr-home"></span>
        </div></div>
        <svg class="sr-fx" aria-hidden="true"><path class="sr-arc"/></svg>
        <div class="sr-tok"><i>${srSvg("check")}</i><span></span></div><span class="sr-tap"></span>
      </div></div>`;
  }
  // later(fn, ms) is the page's cleanup-aware timer; returns nothing we need
  function srInit(wrap, track) {
    const $s = (s) => wrap.querySelector(s),
      $$s = (s) => [...wrap.querySelectorAll(s)],
      inner = $s(".sr-in");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tids = [];
    const T = (ms, f) => {
      const id = setTimeout(f, ms);
      tids.push(id);
      track && track(id);
    };
    const clear = () => {
      tids.forEach(clearTimeout);
      tids = [];
    };
    // fit the fixed-size stage to the page
    let W = 1000,
      H = 560,
      sc = 1;
    const fit = () => {
      const narrow = wrap.clientWidth < 640;
      wrap.classList.toggle("narrow", narrow);
      W = narrow ? 420 : 1000;
      H = narrow ? 800 : 560;
      sc = wrap.clientWidth / W;
      inner.style.transform = `scale(${sc})`;
      wrap.style.height = Math.round(H * sc) + "px";
      $s(".sr-fx").setAttribute("viewBox", `0 0 ${W} ${H}`);
    };
    fit();
    if (window.ResizeObserver) new ResizeObserver(fit).observe(wrap);
    else addEventListener("resize", fit);
    const pt = (el) => {
      const r = el.getBoundingClientRect(),
        R = inner.getBoundingClientRect();
      return [
        (r.left - R.left + r.width / 2) / sc,
        (r.top - R.top + r.height / 2) / sc,
      ];
    };
    const tap = (el) => {
      const [x, y] = pt(el),
        t = $s(".sr-tap");
      t.style.left = x + "px";
      t.style.top = y + "px";
      t.classList.remove("go");
      void t.offsetWidth;
      t.classList.add("go");
    };
    const press = (el) => {
      el.classList.add("press");
      T(160, () => el.classList.remove("press"));
    };
    const rowsEl = $s(".sr-rows"),
      cta = $s(".sr-cta"),
      count = $s(".sr-mh .n");
    const reset = () => {
      wrap.classList.remove("sent", "ping", "fly");
      $$s(".sr-row").forEach((r) => {
        r.classList.remove("on");
        const m = r.querySelector(".sr-more");
        if (m) m.style.height = "0px";
      });
      $$s(".sr-chips span").forEach((c) => c.classList.remove("on"));
      const f = $s(".sr-field");
      if (f) {
        f.querySelector(".tx").textContent = "";
        f.querySelector(".ph").style.display = "";
      }
      cta.classList.remove("ok");
      $$s(".sr-tl li").forEach((l) => l.classList.remove("on", "now"));
      $s(".sr-bar i").style.cssText = "--p:0%";
      $s(".sr-done").classList.remove("on");
    };
    const fly = (from, to, label) => {
      const ph = $s(".sr-ph").getBoundingClientRect(),
        R = inner.getBoundingClientRect();
      let [x1, y1] = pt(from);
      if (W > 600) x1 = (ph.right - R.left) / sc + 4; // leave from the phone's edge, not across its screen
      const [x2, y2] = to,
        top = Math.min(y1, y2) - (W > 600 ? 150 : 90);
      const d = `M ${x1} ${y1} C ${x1 + (x2 - x1) * 0.15} ${top}, ${x2 - (x2 - x1) * 0.25} ${top + 20}, ${x2} ${y2}`;
      const arc = $s(".sr-arc"),
        tok = $s(".sr-tok");
      arc.setAttribute("d", d);
      tok.querySelector("span").textContent = label;
      const len = arc.getTotalLength();
      arc.style.transition = "none";
      arc.style.strokeDasharray = `3 6`;
      arc.style.strokeDashoffset = 0;
      tok.style.transition = "none";
      tok.style.offsetPath = `path('${d}')`;
      tok.style.offsetDistance = "0%";
      tok.style.opacity = "0";
      tok.style.scale = ".6";
      void tok.offsetWidth;
      wrap.classList.add("fly");
      tok.style.transition =
        "offset-distance .95s cubic-bezier(.65,0,.35,1), opacity .25s, scale .4s cubic-bezier(.34,1.56,.64,1)";
      tok.style.opacity = "1";
      tok.style.scale = "1";
      tok.style.offsetDistance = "100%";
      T(950, () => {
        tok.style.transition = "opacity .3s, scale .3s";
        tok.style.opacity = "0";
        tok.style.scale = ".7";
        wrap.classList.remove("fly");
      });
    };
    const addRow = (s) => {
      const el = document.createElement("div");
      el.className = "sr-q in fresh";
      el.innerHTML = `<span class="rm">204</span><span><b>${s.desk}</b><small>Room 204 · ${s.who} · just now</small></span><span class="acc">Accept</span>`;
      rowsEl.prepend(el);
      void el.offsetWidth;
      el.classList.remove("in");
      count.textContent = rowsEl.children.length;
      const extra = [...rowsEl.children].slice(4);
      extra.forEach((x) => {
        x.classList.add("in");
        T(600, () => x.remove());
      });
      return el;
    };
    const story = (k, then) => {
      clear();
      reset();
      const s = SR_STORY[k],
        row = $s(`.sr-row[data-k="${k}"]`),
        more = row.querySelector(".sr-more");
      let t = 450;
      $s(".tt").textContent = s.title;
      $s(".tm").textContent =
        s.team === "Front desk" ? "front desk" : s.team.toLowerCase() + " team";
      $s(".l3").textContent = s.s3;
      $s(".s3s").textContent = s.s3s;
      $s(".s4").textContent = s.s4;
      $s(".dt").textContent = s.done;
      T(t, () => tap(row));
      T(t + 120, () => {
        row.classList.add("on");
        cta.classList.add("ok");
      });
      if (k === "checkin") {
        T(t + 500, () => {
          more.style.height = "40px";
        });
        const chip = row.querySelectorAll(".sr-chips span")[1];
        T(t + 1150, () => tap(chip));
        T(t + 1270, () => chip.classList.add("on"));
        t += 1100;
      }
      if (k === "custom") {
        T(t + 500, () => {
          more.style.height = "64px";
        });
        const tx = row.querySelector(".tx"),
          ph = row.querySelector(".ph");
        [...s.text].forEach((ch, i) =>
          T(t + 950 + i * 38, () => {
            ph.style.display = "none";
            tx.textContent += ch;
          }),
        );
        t += 950 + s.text.length * 38;
      }
      const S = t + 750;
      T(S, () => {
        tap(cta);
        press(cta);
      });
      let row2;
      T(S + 160, () => {
        const r = rowsEl.getBoundingClientRect(),
          R = inner.getBoundingClientRect();
        fly(
          cta,
          [(r.left - R.left) / sc + 120, (r.top - R.top) / sc + 28],
          "Room 204 · " + s.tok,
        );
      });
      T(S + 700, () => {
        wrap.classList.add("sent");
        $s(".sr-tl li").classList.add("on");
      });
      T(S + 1080, () => {
        row2 = addRow(s);
        wrap.classList.add("ping");
      });
      T(S + 2100, () => {
        const a = row2.querySelector(".acc");
        tap(a);
        press(a);
      });
      T(S + 2260, () => {
        const a = row2.querySelector(".acc");
        a.outerHTML = `<span class="s prog">Accepted · ${s.team}</span>`;
        row2.classList.remove("fresh");
        wrap.classList.remove("ping");
        $$s(".sr-tl li")[1].classList.add("on");
      });
      T(S + 2900, () => {
        $s(".sr-tl .s3").classList.add("now");
        row2.querySelector(".s").textContent = s.s3;
        const b = $s(".sr-bar i");
        b.style.transition = "width 2.2s cubic-bezier(.4,0,.2,1)";
        void b.offsetWidth;
        b.style.setProperty("--p", "100%");
      });
      T(S + 5200, () => {
        const l3 = $s(".sr-tl .s3");
        l3.classList.remove("now");
        l3.classList.add("on");
        $s(".sr-tl .s4").classList.add("on");
        $s(".sr-done").classList.add("on");
        const st = row2.querySelector(".s");
        st.className = "s done";
        st.textContent = "Done";
        row2.classList.add("old");
      });
      T(S + 7300, () => then && then());
    };
    const ORDER = ["blanket", "checkin", "custom"];
    let n = 0;
    const loop = () => story(ORDER[n++ % ORDER.length], loop);
    $$s(".sr-row").forEach((r) =>
      r.addEventListener("click", () => {
        n = ORDER.indexOf(r.dataset.k) + 1;
        story(r.dataset.k, loop);
      }),
    );
    if (reduce) {
      // a calm still: the blankets, delivered
      const s = SR_STORY.blanket;
      $s(".tt").textContent = s.title;
      $s(".tm").textContent = "housekeeping team";
      $s(".l3").textContent = s.s3;
      $s(".s3s").textContent = s.s3s;
      $s(".s4").textContent = s.s4;
      $s(".dt").textContent = s.done;
      wrap.classList.add("sent");
      $$s(".sr-tl li").forEach((l) => l.classList.add("on"));
      $s(".sr-bar i").style.setProperty("--p", "100%");
      $s(".sr-done").classList.add("on");
      return clear;
    }
    T(900, loop);
    return clear;
  }
  function mmHTML(w) {
    const Z = (n, a, g) =>
      `<img src="${mi(n)}" alt="${a}" loading="lazy" data-mz="${g}">`;
    const plaque = (n, t) =>
      `<p class="mm-pl" data-rv><span>Room ${String(n).padStart(2, "0")}</span>${t}</p>`;
    return `<div class="cs-bar mm-bar"><button class="cs-close" id="csClose" type="button"><span class="ar" aria-hidden="true">←</span>Back to the box</button><span class="mm-bk"><img src="${mi("logo")}" alt="MakeMyTrip"> Special Requests</span></div>
    <div class="mm">
      <header class="mm-hero" id="mmHero">
        <div class="mm-hw">
          <div class="mm-logo"><img src="${mi("logo")}" alt="MakeMyTrip"></div>
          <p class="mm-k">Special Requests · Product Design Intern</p>
          <h2 class="mm-t"><span class="ln"><span>Skip the calls.</span></span><span class="ln"><span><em>Make it special.</em></span></span></h2>
          <p class="mm-lead">Special Requests bridges the gap between what guests expect and what hotels deliver: a clear way to share your needs, and a way for hotels to act on them.</p>
          <ul class="mm-meta"><li><b>Role</b>Product Design Intern</li><li><b>Timeline</b>1.5 months</li><li><b>Live on</b>App and desktop</li></ul>
        </div>
        <div class="mm-demo">
          ${srHTML()}
          <p class="mm-dcap" id="mmDcap">One tap from the guest. The hotel sees it, accepts it, and the guest tracks it live.</p>
        </div>
      </header>

      <section class="mm-sec" id="mmProb">
        ${plaque(1, "The problem")}
        <h3 class="mm-h" data-rv>Guests wanted things.<br>The app made it hard to ask.</h3>
        <div class="mm-rack" data-rv>${MM.probs.map(([e, t, d], i) => `<div class="mm-key" style="--i:${i}"><span class="mm-ring2"></span><span class="mm-fob"><b>${101 + i}</b><i>${e}</i></span><span class="mm-kc"><b>${t}</b><span>${d}</span></span></div>`).join("")}</div>
      </section>

      <section class="mm-sec" id="mmDesk">
        ${plaque(2, "Business objective")}
        <h3 class="mm-h" data-rv>Two sides of the front desk.<br>One sweet spot.</h3>
        <div class="mm-blds" data-rv>
          <div class="mm-b mmt"><div class="bsign"><img src="${mi("logo")}" alt="MakeMyTrip"></div><div class="bbody"><p class="btag">MakeMyTrip’s office</p>${MM.mmt.map((t, i) => `<div class="bfl" style="--d:${3 - i}"><i></i><span>${t}</span><i></i></div>`).join("")}<div class="bdoor"></div></div></div>
          <div class="mm-link"><span class="lk-l"></span><div class="lk-c"><span class="lk-bell">🛎️</span><b>Special Requests</b><small>connects the two</small></div><span class="lk-l"></span></div>
          <div class="mm-b htl"><div class="bsign"><img src="${mi("hotel")}" alt=""><span>HOTEL</span></div><div class="bbody"><p class="btag">The hotel</p>${MM.htl.map((t, i) => `<div class="bfl" style="--d:${3 - i}"><i></i><span>${t}</span><i></i></div>`).join("")}<div class="bdoor"></div></div></div>
        </div>
      </section>

      <section class="mm-sec" id="mmAudit">
        ${plaque(3, "Current design issues")}
        <h3 class="mm-h" data-rv>What was getting in the way.</h3>
        <div class="mm-wires">${MM.issues.map(([t, d], i) => `<div class="mm-wire" data-rv style="--i:${i}"><div class="mm-wph">${mmWire(i)}</div><div class="mm-wt"><span>${i + 1}</span><b>${t}</b><p>${d}</p></div></div>`).join("")}</div>
      </section>

      <section class="mm-sec mm-fsec" id="mmFac">
        ${plaque(4, "User metrics")}
        <h3 class="mm-h" data-rv>Picture 100 guests checking in.</h3>
        <div class="mm-tabs" role="tablist" data-rv>${MM.stats.map(([n, t], i) => `<button type="button" role="tab" data-s="${i}" style="--sc:${MM.stats[i][4]}"><b>${n}%</b><span>${t}</span></button>`).join("")}</div>
        <div class="mm-fac" data-rv>
          <div class="mm-bld" aria-hidden="true"><div class="mm-sign">HOTEL</div><div class="mm-win" id="mmWin">${"<i></i>".repeat(100)}</div><div class="mm-door"></div></div>
          <div class="mm-sd" id="mmSd"></div>
        </div>
      </section>

      <section class="mm-sec" id="mmComp">
        ${plaque(5, "Competitor analysis")}
        <h3 class="mm-h" data-rv>What the neighbours got right.</h3>
        <div class="mm-tags">${MM.comps.map(([k, n, d], i) => `<button type="button" class="mm-tag" style="--i:${i}" data-rv><span class="mm-tin"><span class="f"><img src="${mi("lg-" + k)}" alt=""><b>${n}</b><small>Flip me</small></span><span class="b"><b>${n}</b><span>${d}</span></span></span></button>`).join("")}</div>
        <figure class="mm-cimg" data-rv>${Z("comp", "How Swiggy, Zomato and other apps handle notes and special requests", "comp")}</figure>
      </section>

      <section class="mm-sec" id="mmIt">
        ${plaque(6, "Iterations and feedback")}
        <h3 class="mm-h" data-rv>Five tries to get the card right.</h3>
        <p class="mm-p" data-rv>The goal: a card on the review page that’s easy to find, easy to use, and small enough not to push everything else down.</p>
        <div class="mm-trw"><div class="mm-tr" data-rv data-v="0">
          <ol class="mm-trk">${MM.its.map(([t], i) => `<li><button type="button" data-v="${i}" aria-label="${i < 5 ? "Try " + (i + 1) : "Shipped"}: ${t}"><i>${i < 5 ? i + 1 : "✓"}</i><span>${i < 5 ? "Try " + (i + 1) : "Shipped"}</span></button></li>`).join("")}<li class="fill" aria-hidden="true"></li></ol>
          <p class="mm-trhint">Keep scrolling to see each try, or tap a number.</p><div class="mm-trb"><div class="mm-trs" id="mmTrs"></div><div class="mm-trc" id="mmTrc"></div></div>
        </div></div>
      </section>

      <section class="mm-sec mm-lsec" id="mmLift">
        ${plaque(7, "The user interface")}
        <h3 class="mm-h" data-rv>Take the lift through the final design.</h3>
        <div class="mm-lift" data-rv data-f="0">
          <div class="mm-pan"><div class="mm-led"><i id="mmArr">▲</i><b id="mmFl">1</b></div>${MM.floors.map(([t, , , nw], i) => `<button type="button" data-f="${i}"><span>${i + 1}</span>${t}${nw ? "<em>New</em>" : ""}</button>`).join("")}</div>
          <div class="mm-car"><div class="mm-fl" id="mmFloor"></div><div class="mm-doors" aria-hidden="true"><i></i><i></i></div></div>
        </div>
      </section>

      <section class="mm-sec" id="mmBoard">
        ${plaque(8, "Impact of the project")}
        <h3 class="mm-h" data-rv>Checking in: the results.</h3>
        <div class="mm-bd mm-wins" data-rv>
          ${MM.board.map(([a, b, t, d], i) => `<div class="mm-rw" style="--i:${i}"><div class="mm-glass"><div class="mm-fx">${a ? `<span class="sf" data-t="${a}"></span><i>↓</i>` : ""}<span class="sf big" data-t="${b}"></span></div><i class="cur l"></i><i class="cur r"></i></div><i class="sill"></i><div class="mm-rt"><b>${t}</b><span>${d}</span></div></div>`).join("")}
        </div>
      </section>

      <section class="mm-sec" id="mmBook">
        ${plaque(9, "What I learned")}
        <h3 class="mm-h" data-rv>Signing the guestbook.</h3>
        <div class="mm-gb" data-rv>
          <p class="o">This project taught me a lot more than just design.</p>
          <p>I learned to pause and really listen to what users were struggling with, not what I <u>thought</u> they were. Understanding the real pain points became my starting line.</p>
          <p>I realised <u>how powerful the right data can be</u>. Working closely with the product team helped me connect numbers to behaviour: funnel entries, CTRs, drop-offs. All of it told a story about what was really happening.</p>
          <p><u>Great design means nothing if it doesn’t move the needle for the business.</u> The sweet spot is an experience users love and the company values.</p>
          <p>Through every round of feedback, iteration and stakeholder conversation, I learned to stay open: defend what mattered, but adapt when needed.</p>
          <p>Most importantly, I learned to <u>own my work completely</u>. Not just the pixels, but the outcome.</p>
          <div class="mm-sig" id="mmSig" aria-label="Signed, James Chugh"><span class="sg">James Chugh</span><span class="pen" aria-hidden="true">✒️</span></div>
        </div>
      </section>

      <footer class="c3-foot mm-foot">
        <div class="c3-w c3-fin"><p class="kicker c3-k" data-rv>${STAR}That’s checkout</p>
          ${edHead("Thanks for", "staying!", "", "b-coral")}
          <p class="c3-p" data-rv>Designed with care by James Chugh.</p>
          <div class="c3-links" data-rv><a class="soc li" href="https://www.linkedin.com/in/jameschughh/" target="_blank" rel="noopener" aria-label="LinkedIn"><svg class="soc-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg><span class="soc-t">LinkedIn ↗</span></a><a class="soc ig" href="https://www.instagram.com/jamesknowswhy" target="_blank" rel="noopener" aria-label="Instagram"><svg class="soc-i" viewBox="0 0 24 24" aria-hidden="true"><path  d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg><span class="soc-t">Instagram ↗</span></a><a class="soc gm" href="mailto:hello@jameschugh.com" aria-label="Email me"><svg class="soc-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/></svg><span class="soc-t">Email me</span></a><a href="https://calendly.com/jameschughh/30min" target="_blank" rel="noopener" data-book>Book a free call ↗</a><button type="button" data-close>Back to the box</button></div>
          ${fbHTML("MakeMyTrip Special Requests", ["The problem", "Business objective", "Design issues", "User metrics", "Competitors", "Iterations", "Final UI", "Impact"])}
          <p class="c3-morek" data-rv>Got a minute for another story?</p>
          <div class="c3-more" data-rv>${WORK.filter(
            (x) => x.id !== "requests" && !CS_SOON.includes(x.id),
          )
            .map(
              (x) =>
                `<button type="button" class="c3-wc" data-switch="${x.id}" style="--bg:${x.bg};--g:${x.glow}"><span class="wc-top">${x.logo ? `<img src="v2/s/${x.logo}.webp" alt="">` : `<i class="wc-ic"><svg viewBox="0 0 24 24">${ICONS[x.icon]}</svg></i>`}<em>${x.status}</em></span><span class="wc-face ${x.face[0]}"><b>${x.face[1]}</b><small>${x.face[2]}</small></span><span class="wc-name"><b>${x.name}</b><small>${x.co}</small></span><span class="wc-go">Read the case study →</span></button>`,
            )
            .join("")}</div></div>
        <div class="mm-hall c3-scene">${mmHall()}</div>
      </footer>
      <div class="mm-lb" id="mmLb" aria-hidden="true"><button type="button" class="x" aria-label="Close">×</button><button type="button" class="p" aria-label="Previous">‹</button><img alt=""><button type="button" class="n" aria-label="Next">›</button><p></p></div>
    </div>`;
  }
  function mmCleanup() {
    if (initMM.kd) removeEventListener("keydown", initMM.kd, true);
    initMM.kd = null;
    if (initMM.sc) csEl.removeEventListener("scroll", initMM.sc);
    initMM.sc = null;
    if (initMM.sc2) csEl.removeEventListener("scroll", initMM.sc2);
    initMM.sc2 = null;
    (initMM.tt || []).forEach(clearTimeout);
    initMM.tt = [];
    (initMM.ts || []).forEach(clearInterval);
    initMM.ts = [];
  }
  function initMM() {
    mmCleanup();
    initMM.ts = [];
    initMM.tt = [];
    const root = csEl,
      later = (f, ms) => initMM.tt.push(setTimeout(f, ms));
    const obs = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          $$(".hl", e.target).forEach((h) => h.classList.add("on"));
          obs.unobserve(e.target);
          if (e.target._on) e.target._on();
        }),
      { root, threshold: 0.18 },
    );
    // the hero: a request goes from the guest's phone to the hotel's front desk, and the guest tracks it back
    const srWrap = $("#srHero", root);
    if (srWrap) srInit(srWrap, (id) => initMM.tt.push(id));
    later(() => $("#mmHero", root).classList.add("in"), 80);
    // keys come off the rack one by one
    $(".mm-rack", root)._on = () =>
      $$(".mm-key", root).forEach((k, i) =>
        later(() => k.classList.add("on"), 250 + i * 650),
      );
    // the hotel facade
    const wins = $$("#mmWin i", root),
      order = wins
        .map((_, i) => i)
        .sort((a, b) => ((a * 37) % 100) - ((b * 37) % 100)),
      sd = $("#mmSd", root);
    const setStat = (i) => {
      const [n, t, h, d, c] = MM.stats[i];
      $$(".mm-tabs button", root).forEach((b) =>
        b.classList.toggle("on", +b.dataset.s === i),
      );
      wins.forEach((w) => w.classList.remove("on"));
      order.slice(0, n).forEach((k, j) => {
        wins[k].style.setProperty("--wc", c);
        wins[k].style.transitionDelay = j * 9 + "ms";
        wins[k].classList.add("on");
      });
      sd.innerHTML = `<p class="h" style="--sc:${c}">${h}</p><p class="n" style="--sc:${c}"><b>${n}</b> of 100 ${t}</p><p class="d">${d}</p>${i === 0 ? '<p class="fn">The old flow was live across 5,000 hotels.</p>' : ""}`;
    };
    $$(".mm-tabs button", root).forEach((b) =>
      b.addEventListener("click", () => setStat(+b.dataset.s)),
    );
    $(".mm-fac", root)._on = () => later(() => setStat(0), 300);
    sd.innerHTML = `<p class="d">Tap a number to light up the windows.</p>`;
    // luggage tags flip
    $$(".mm-tag", root).forEach((t) =>
      t.addEventListener("click", () => t.classList.toggle("fl")),
    );
    // iterations: a progress you can step through
    const tr = $(".mm-tr", root),
      trs = $("#mmTrs", root),
      trc = $("#mmTrc", root),
      N = MM.its.length;
    let curIt = -1;
    const setIt = (i) => {
      i = Math.max(0, Math.min(N - 1, i));
      if (i === curIt) return;
      curIt = i;
      const [t, d, pro, con, ims] = MM.its[i];
      tr.dataset.v = i;
      tr.style.setProperty("--p", i / (N - 1));
      const last = i === N - 1;
      $$(".mm-trk button", root).forEach((b) => {
        const v = +b.dataset.v;
        b.classList.toggle("on", v === i);
        b.classList.toggle("done", v < i);
        b.setAttribute("aria-current", v === i ? "step" : "false");
      });
      trs.innerHTML = `<div class="ph${ims.length > 1 ? " many" : ""}">${ims.map((n) => `<span class="mm-scrw"><img class="mm-scr" src="${mi(n)}" alt="${last ? "The shipped card" : "Try " + (i + 1) + ": " + t}" data-mz="it"></span>`).join("")}</div>${ims.length > 1 ? '<p class="swipe">Swipe sideways for all three →</p>' : ""}`;
      trc.innerHTML = `<p class="v${last ? " ship" : ""}">${last ? "Shipped ✓" : `Try ${i + 1} of 5`}</p><h4>${t}</h4><p class="d">${d}</p>
        ${pro.length ? `<div class="col y"><b>${last ? "What it gives guests" : "What worked"}</b><ul>${pro.map((x) => `<li>${x}</li>`).join("")}</ul></div>` : ""}
        ${con.length ? `<div class="col n"><b>What didn’t</b><ul>${con.map((x) => `<li>${x}</li>`).join("")}</ul></div>` : ""}`;
    };
    // scroll drives the tries: the card stays pinned while the page runs through one step per stretch of scroll
    const trw = $(".mm-trw", root);
    const trGeo = () => {
      const r = trw.getBoundingClientRect(),
        top = parseFloat(getComputedStyle(tr).top) || 0,
        range = Math.max(1, trw.offsetHeight - tr.offsetHeight);
      return { r, top, range };
    };
    let trLock = null;
    const trScroll = () => {
      const { r, top, range } = trGeo(),
        p = clamp((top - r.top) / range),
        i = Math.min(N - 1, Math.floor(p * N));
      if (trLock != null) {
        if (Math.abs(trLock - csEl.scrollTop) > 3) return;
        trLock = null;
      }
      setIt(i);
    };
    // tapping a number scrolls to that try, so scrolling on from there carries on naturally
    const goIt = (i) => {
      i = Math.max(0, Math.min(N - 1, i));
      const { r, top, range } = trGeo();
      const y = Math.round(
        csEl.scrollTop + r.top - top + ((i + 0.5) / N) * range,
      );
      setIt(i);
      trLock = Math.max(0, Math.min(y, csEl.scrollHeight - csEl.clientHeight));
      csEl.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
      later(() => {
        trLock = null;
      }, 1200);
    };
    $$(".mm-trk button", root).forEach((b) =>
      b.addEventListener("click", () => goIt(+b.dataset.v)),
    );
    csEl.addEventListener(
      "scroll",
      (initMM.sc2 = () => requestAnimationFrame(trScroll)),
      { passive: true },
    );
    setIt(0);
    // the lift
    const lift = $(".mm-lift", root),
      floorEl = $("#mmFloor", root),
      fl = $("#mmFl", root),
      arr = $("#mmArr", root);
    const drawFloor = (i) => {
      const [t, d, ims, nw] = MM.floors[i];
      floorEl.innerHTML = `<div class="hd"><h4>${t}${nw ? " <em>New</em>" : ""}</h4><p>${d}</p></div><div class="row">${ims.map((n) => `<span class="mm-scrw"><img class="mm-scr${/^desk/.test(n) ? " dk" : ""}" src="${mi(n)}" alt="${t}" loading="lazy" data-mz="f${i}"></span>`).join("")}</div><p class="sw">Scroll sideways for more →</p>`;
    };
    let curF = 0,
      liftT = 0;
    const setFloor = (i) => {
      if (i === curF) return;
      $$(".mm-pan button", root).forEach((b) =>
        b.classList.toggle("on", +b.dataset.f === i),
      );
      arr.textContent = i > curF ? "▲" : "▼";
      lift.classList.add("moving");
      clearTimeout(liftT);
      liftT = setTimeout(
        () => {
          drawFloor(i);
          fl.textContent = i + 1;
          lift.dataset.f = i;
          curF = i;
          lift.classList.remove("moving");
        },
        reduce ? 0 : 520,
      );
    };
    $$(".mm-pan button", root).forEach((b) =>
      b.addEventListener("click", () => setFloor(+b.dataset.f)),
    );
    drawFloor(0);
    $$(".mm-pan button", root)[0].classList.add("on");
    // the split-flap board
    const CHARS = " 0123456789%/,+";
    $(".mm-bd", root)._on = () => {
      $(".mm-bd", root).classList.add("open");
      $$(".sf", root).forEach((s, k) => {
        const t = s.dataset.t;
        s.innerHTML = [...t].map(() => "<i> </i>").join("");
        const cells = $$("i", s);
        cells.forEach((c, j) => {
          let n = 0;
          const stop = 10 + j * 3 + k * 4;
          const iv = setInterval(
            () => {
              n++;
              c.textContent =
                n >= stop
                  ? t[j]
                  : CHARS[Math.floor(Math.random() * CHARS.length)];
              c.classList.toggle("flip", n % 2 === 0);
              if (n >= stop) {
                clearInterval(iv);
                c.classList.remove("flip");
                if (j === cells.length - 1)
                  later(() => {
                    s.textContent = t;
                  }, 60);
              }
            },
            reduce ? 1 : 55,
          );
          initMM.ts.push(iv);
        });
      });
    };
    $$(".sf", root).forEach((s) => {
      s.textContent = s.dataset.t;
    });
    // the signature writes itself
    const sig = $("#mmSig", root);
    if (innerWidth < 860) {
      sig.classList.add("ph");
      new IntersectionObserver(
        (es, o) =>
          es.forEach((e) => {
            if (e.isIntersecting) {
              sig.style.setProperty("--sp", 1);
              o.disconnect();
            }
          }),
        { root, threshold: 0.6 },
      ).observe(sig);
    } else
      csEl.addEventListener(
        "scroll",
        (initMM.sc = () => {
          const r = sig.getBoundingClientRect(),
            p = clamp((innerHeight * 0.92 - r.top) / (innerHeight * 0.42));
          sig.style.setProperty("--sp", p.toFixed(3));
        }),
        { passive: true },
      );
    initMM.sc && initMM.sc();
    // tap any screen to look closer
    const lb = $("#mmLb", root),
      lbI = $("img", lb),
      lbP = $("p", lb);
    let grp = [],
      gi = 0;
    const show = (i) => {
      gi = (i + grp.length) % grp.length;
      lbI.src = grp[gi].src;
      lbP.textContent =
        grp[gi].alt + (grp.length > 1 ? ` · ${gi + 1} of ${grp.length}` : "");
      lb.classList.toggle("one", grp.length < 2);
    };
    const closeLb = () => {
      lb.classList.remove("open");
      lb.setAttribute("aria-hidden", "true");
    };
    root.addEventListener("click", (e) => {
      const im = e.target.closest("img[data-mz]");
      if (im && !lb.contains(im)) {
        grp = $$(`img[data-mz="${im.dataset.mz}"]`, root);
        show(grp.indexOf(im));
        lb.classList.add("open");
        lb.setAttribute("aria-hidden", "false");
      }
    });
    lb.addEventListener("click", (e) => {
      if (e.target.closest(".n")) show(gi + 1);
      else if (e.target.closest(".p")) show(gi - 1);
      else if (e.target !== lbI) closeLb();
    });
    addEventListener(
      "keydown",
      (initMM.kd = (e) => {
        if (lb.classList.contains("open")) {
          if (e.key === "Escape") {
            closeLb();
            e.stopImmediatePropagation();
          } else if (e.key === "ArrowRight") show(gi + 1);
          else if (e.key === "ArrowLeft") show(gi - 1);
          return;
        }
        const r = tr.getBoundingClientRect();
        if (
          r.top < innerHeight * 0.7 &&
          r.bottom > innerHeight * 0.3 &&
          (e.key === "ArrowRight" || e.key === "ArrowLeft")
        )
          goIt(+tr.dataset.v + (e.key === "ArrowRight" ? 1 : -1));
      }),
      true,
    );
    $$("[data-rv]", root).forEach((el) => obs.observe(el));
  }

  // your opinion: which part could be better, and how you'd have solved it — it reaches me directly
  const fbHTML = (
    id,
    secs,
  ) => `<section class="fb" data-fb="${id}" data-rv><div class="fb-in">
    <div class="fb-intro"><p class="fb-k">Your opinion</p><h3>How would you have solved it?</h3><p class="fb-s">Tell me which part could be better, or how you’d have approached the problem. It lands straight in my inbox.</p>
      <div class="fb-me"><img src="v2/s/photo.webp" alt=""><span><b>James Chugh</b><small>I read every one myself</small></span></div></div>
    <form class="fb-f" novalidate>
      <fieldset><legend class="fb-lg">Which part could be better?</legend><div class="fb-chips">${secs.map((t) => `<button type="button" class="fb-c" aria-pressed="false">${t}</button>`).join("")}</div></fieldset>
      <label class="fb-fl"><span>Your take</span><textarea name="t" maxlength="800" rows="4" placeholder="I would have…"></textarea></label>
      <div class="fb-row"><label class="fb-fl"><span>Name <i>*</i></span><input name="n" maxlength="60" placeholder="Your name" autocomplete="name" required></label><label class="fb-fl"><span>Email <i>*</i></span><input name="e" type="email" maxlength="120" placeholder="you@email.com" autocomplete="email" required></label></div>
      <div class="fb-end"><p class="fb-err" role="alert"></p><button type="submit" class="fb-go">Send it to James <span aria-hidden="true">→</span></button></div>
    </form>
    <div class="fb-done" hidden><span>✓</span><b>Thanks for putting this out there!</b><p>I’ve received it and will reach out to you.</p></div></div></section>`;
  csEl.addEventListener("input", (e) => {
    if (e.target.closest(".fb")) e.target.classList.remove("bad");
  });
  csEl.addEventListener("click", (e) => {
    const c = e.target.closest(".fb-c");
    if (c) {
      const on = c.getAttribute("aria-pressed") !== "true";
      c.setAttribute("aria-pressed", on);
      c.classList.toggle("on", on);
    }
  });
  csEl.addEventListener("submit", async (e) => {
    const f = e.target.closest(".fb-f");
    if (!f) return;
    e.preventDefault();
    const sec = f.closest(".fb"),
      err = $(".fb-err", f),
      go = $(".fb-go", f);
    const text = f.t.value.trim(),
      parts = $$(".fb-c.on", f).map((b) => b.textContent),
      name = f.n.value.trim(),
      email = f.e.value.trim();
    $$(".bad", f).forEach((x) => x.classList.remove("bad"));
    const miss = [];
    if (!text && !parts.length)
      miss.push([f.t, "Pick a part or write a line first."]);
    if (!name) miss.push([f.n, "Add your name."]);
    if (!email) miss.push([f.e, "Add your email, so I can reply."]);
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      miss.push([f.e, "That email doesn’t look right."]);
    if (miss.length) {
      miss.forEach(([el]) => el.classList.add("bad"));
      err.textContent = miss[0][1];
      miss[0][0].focus();
      return;
    }
    err.textContent = "";
    go.disabled = true;
    go.firstChild.textContent = "Sending… ";
    const body = {
      cs: sec.dataset.fb,
      parts,
      text: text.slice(0, 800),
      name: name.slice(0, 60),
      email: email.slice(0, 120),
      at: Date.now(),
    };
    let ok = false;
    if (noteDb && noteUid && noteCanWrite) {
      try {
        await noteDb.collection("feedback/" + noteUid + "/items").add(body);
        ok = true;
      } catch (_) {}
    }
    if (!ok) {
      location.href = `mailto:hello@jameschugh.com?subject=${encodeURIComponent("Feedback on " + sec.dataset.fb + " case study")}&body=${encodeURIComponent((parts.length ? "Could be better: " + parts.join(", ") + "\n\n" : "") + text + (name ? "\n\n— " + name : ""))}`;
    }
    f.hidden = true;
    const dn = $(".fb-done", sec);
    $("b", dn).textContent = `Thanks, ${name.split(" ")[0]}!`;
    dn.hidden = false;
  });

  // Register exports
  window.JC_CASE_STUDIES["mmHTML"] = mmHTML;
  window.JC_CASE_STUDIES["initMM"] = initMM;
  window.JC_CASE_STUDIES["mmCleanup"] = mmCleanup;
})();
