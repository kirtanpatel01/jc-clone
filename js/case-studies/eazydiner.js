/* Case Study Module: EazyDiner */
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

  // ---------- EazyDiner: the full case study, told as a scroll story
  const cimg = (n) => `v2/cs/ed-${n}.webp`;
  const HI = new Set(
    "ax1 ax2 ax3 ax4 booster code1 code2 code3 code4 code5 comp1 comp2 comp3 comp4 comp5 comp6 comp7 comp8 ex1 ex2 ex3 ex4 ex5 ex6 flow it1 it2 it3 it4 pay1 pay2 pay3 pay4 up1 up2 up3 up4".split(
      " ",
    ),
  );
  const ED = {
    comic: [
      [
        "story1",
        "Dinner’s done. The bill arrives.",
        "You’re full, happy, and ready to head home.",
      ],
      [
        "story2",
        "Out comes the phone.",
        "PayEazy promises a discount on the bill. Nice.",
      ],
      [
        "story3",
        "So many offers. Which one?",
        "Bank cards, codes, cashback… the hunt begins.",
      ],
      [
        "story4",
        "Yes! The best deal, applied.",
        "This is how it should feel, every single time.",
      ],
    ],
    stages: [
      ["Enter amount", "100 diners open PayEazy to pay their bill."],
      ["Payment summary", "16 leave at the payment summary."],
      [
        "Payment mode",
        "34 more give up choosing how to pay. That’s 40% of those still here.",
      ],
      ["Payment success", "14 more don’t make it. Only 36 pay."],
    ],
    quotes: [
      [
        "User 1",
        "I couldn’t find a great deal quickly, so I just paid the full amount instead of hunting for coupons.",
      ],
      [
        "User 2",
        "I always apply the first coupon I see without checking if it’s actually the best one.",
      ],
      [
        "User 3",
        "The way discounts are shown is confusing. I can’t tell how much I’m saving, and I don’t trust these offers.",
      ],
      [
        "User 5",
        "I can’t search for my bank card to see which offers apply to me.",
      ],
      [
        "User 6",
        "I don’t want to waste time figuring out offers. Can you just show me the best discount?",
      ],
      [
        "User 7",
        "There are way too many offers, and it’s hard to understand which one applies to me. I need to pay my bill fast.",
      ],
    ],
    probs: [
      [
        "Low discoverability",
        "Too many offers, unclear categorisation and an overwhelming UI made it hard to find the best deal.",
      ],
      [
        "Applicability confusion",
        "People couldn’t tell whether a coupon was actually applied to their order.",
      ],
      [
        "Limited personalisation",
        "There was no system to recommend the best coupon automatically.",
      ],
      [
        "Multiple coupons, one choice",
        "People didn’t know how to compare deals, and stacking wasn’t possible in a clear way.",
      ],
      [
        "Hidden best deals",
        "The best possible coupon wasn’t visible upfront, so people missed out on savings.",
      ],
    ],
    its: [
      [
        "it1",
        "Round 1",
        "The foundation",
        [
          "Redesigned the coupon tray with <b>search</b>.",
          "Improved <b>text hierarchy</b> so people instantly saw their savings.",
          "Introduced coupon <b>chips</b> to make navigation and filtering easier.",
        ],
        "",
      ],
      [
        "it2",
        "Round 2",
        "The breakthrough",
        [
          "Introduced <b>sub-chips</b> for cards of different banks, right after picking a payment method.",
          "Redesigned <b>how offers were grouped</b>, since early versions didn’t separate savings categories clearly.",
        ],
        "The catch: people couldn’t compare two banks side by side.",
      ],
      [
        "it3",
        "Round 3",
        "Granular control",
        [
          "Added <b>tabs</b> for All offers, Credit cards, Debit cards and Other offers.",
          "Showed <b>the number of offers</b> next to each category.",
          "Sharpened hierarchy so bank names, discounts and eligibility stand out.",
          "Made the offer list <b>resize smoothly</b>, fixing cut-offs from early tests.",
        ],
        "",
      ],
      [
        "it4",
        "Final",
        "Bringing it all together",
        [
          "Coupon code entry, search, tabs, sub-chips and a <b>new UI</b>, in one tray.",
          "Solved the <b>Axis Bank problem</b> by asking for the first 8 digits of the card.",
          "Fixed tap areas, dynamic heights and UX inconsistencies.",
          "Added <b>smart recommendations</b> that highlight the best saving for your payment method.",
        ],
        "",
      ],
    ],
    // the five ways to save, and the route each one takes through checkout
    paths: [
      [
        "up",
        "#2A7BD1",
        "Upfront coupons",
        "Best deals, zero hunting.",
        "The best coupon for your payment method sits right on the payment summary. Tap it and you’re done.",
        ["up1", "up2", "up3", "up4"],
        ["A", "B", "C1", "D", "E"],
      ],
      [
        "ex",
        "#7B5CD6",
        "Coupon exploration",
        "Search, filter, and find the perfect deal your way.",
        "50+ coupons, organised with tabs, chips and search so people can actually browse them.",
        ["ex1", "ex2", "ex3", "ex4", "ex5", "ex6"],
        ["A", "B", "C2", "D", "E"],
      ],
      [
        "ax",
        "#F4511E",
        "Axis Bank cards",
        "Cutting through 20+ card types.",
        "Enter the first 8 digits of your Axis Bank card to instantly confirm the discount you’re eligible for.",
        ["ax1", "ax2", "ax3", "ax4"],
        ["A", "B", "C3", "D", "E"],
      ],
      [
        "code",
        "#E1306C",
        "Coupon code",
        "Got a coupon code?",
        "Drop it in and unlock your savings, with clear feedback when it works and when it doesn’t.",
        ["code1", "code2", "code3", "code4", "code5"],
        ["A", "B", "C4", "D", "E"],
      ],
    ],
    galSub: {
      up: "The best coupon for your payment method, applied in one tap.",
      ex: "Search, tabs and bank chips to browse 50+ offers with ease.",
      ax: "First 8 digits of an Axis card, then only the offers that apply.",
      code: "Drop in a code and get clear feedback when it works, or doesn’t.",
    },
    nodes: {
      A: [90, 220, "Enter amount"],
      B: [260, 220, "Payment summary"],
      C1: [520, 52, "Best coupon, upfront", "Upfront coupon"],
      C2: [520, 164, "Coupon tray", "Coupon tray"],
      C3: [520, 276, "Axis card, 8 digits", "Axis card"],
      C4: [520, 388, "Coupon code", "Coupon code"],
      D: [775, 220, "Payment mode"],
      E: [925, 220, "Paid"],
    },
    more: [
      ["traum", "The Visibility Game", "Traum · an OYO company", "#1667A8"],
      [
        "requests",
        "The Request Rescue",
        "MakeMyTrip · Special Requests",
        "#D7262B",
      ],
      ["swipr", "Property Matchmaker", "MakeMyTrip · Swipr.AI", "#E4262C"],
      ["lastlook", "LastLook", "My own app · iOS", "#9A6A3E"],
    ],
  };
  const STAR =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1l2.2 7.1L21 5l-3.6 6.5L24 14l-7.1 1.3L19 22l-7-3.9L5 22l2.1-6.7L0 14l6.6-2.5L3 5l6.8 3.1z"/></svg>';
  // a heading whose words rise in one by one, with one brushed phrase
  function edHead(pre, hl = "", post = "", b = "b-sun") {
    let i = 0;
    const W = (t) =>
      t
        .split(" ")
        .filter(Boolean)
        .map((w) => `<span class="w" style="--i:${i++}">${w}</span>`)
        .join(" ");
    return `<h3 class="c3-h" data-rv>${W(pre)}${hl ? ` <span class="hl ${b}">${W(hl)}</span>` : ""}${post ? " " + W(post) : ""}</h3>`;
  }
  const edBig = (t, cls = "") =>
    `<p class="c3-big ${cls}" data-scrub>${t
      .split(" ")
      .map((w) => `<span>${w}</span>`)
      .join(" ")}</p>`;
  function edHTML(w) {
    const I = (n, a = "", extra = "", g = "") =>
      `<img src="${cimg(n)}" alt="${a}" loading="lazy"${HI.has(n) ? ` data-z="${g || "all"}" data-hi="v2/cs/hi/ed-${n}.webp"` : ""} onerror="this.outerHTML='<div class=&quot;c3-ph&quot;>'+(this.alt||'Image coming soon')+'</div>'"${extra}>`;
    const K = (t) => `<p class="kicker c3-k" data-rv>${STAR}${t}</p>`;
    const drop = Array(100).fill(9),
      order = [...Array(100).keys()].sort(
        (a, b) => ((a * 37) % 101) - ((b * 37) % 101),
      );
    order.slice(0, 16).forEach((i) => (drop[i] = 1));
    order.slice(16, 50).forEach((i) => (drop[i] = 2));
    order.slice(50, 64).forEach((i) => (drop[i] = 3));
    const SK = ["#F2C9A0", "#D9A273", "#A8704A", "#7A4B2E", "#F5D5B8"],
      SH = ["#FF6B4A", "#2F7FD8", "#FFD23F", "#4F9E4A", "#B7A2FF", "#FF9E7A"];
    const person = (i) =>
      `style="--s:${SK[(i * 7) % 5]};--c:${SH[(i * 5) % 6]};--d:${(i * 13) % 40}"`;
    const crowd = drop
      .map((d, i) => `<i data-g="${d}" ${person(i)}></i>`)
      .join("");
    const hs = (k) => {
      const v = Math.sin(k * 12.9898) * 43758.5453;
      return v - Math.floor(v);
    };
    const notes = Array.from(
      { length: 42 },
      (_, i) =>
        `<i class="sn" style="left:${2 + hs(i + 1) * 90}%;top:${3 + hs(i + 71) * 85}%;--c:${["#FFE58A", "#FFC9B8", "#C8E6FF", "#D5F2C8", "#E6DAFF"][i % 5]};--r:${((i * 17) % 21) - 10}deg"></i>`,
    ).join("");
    const tick =
      '<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="36" fill="#3DBE6B"/><path d="M24 41l11 11 21-24" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const svgClock =
      '<svg viewBox="0 0 64 64"><circle cx="32" cy="34" r="24" fill="#9FD3FF" stroke="#13233A" stroke-width="3"/><path d="M32 20v14l9 6" fill="none" stroke="#13233A" stroke-width="3.5" stroke-linecap="round"/><path d="M24 6h16M32 6v4" stroke="#13233A" stroke-width="3" stroke-linecap="round"/></svg>';
    const svgTarget =
      '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" fill="#FF6B4A" stroke="#13233A" stroke-width="3"/><circle cx="32" cy="32" r="16" fill="#FFF8EC" stroke="#13233A" stroke-width="3"/><circle cx="32" cy="32" r="6" fill="#FF6B4A" stroke="#13233A" stroke-width="3"/><path d="M32 32l22-22M46 8l8 2 2 8" fill="none" stroke="#13233A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const svgBulb =
      '<svg viewBox="0 0 64 64"><path d="M32 6a19 19 0 0 0-11 34.5c2 1.6 3 3.6 3 6V50h16v-3.5c0-2.4 1-4.4 3-6A19 19 0 0 0 32 6z" fill="#FFD23F" stroke="#13233A" stroke-width="3" stroke-linejoin="round"/><path d="M25 56h14M27 61h10" stroke="#13233A" stroke-width="3" stroke-linecap="round"/><path d="M27 32l5 5 5-5" fill="none" stroke="#13233A" stroke-width="2.5" stroke-linecap="round"/></svg>';
    // rough, hand-drawn lines for the sketch sections
    const rough = (x1, y1, x2, y2, j = 3) => {
      const mx = (x1 + x2) / 2 + (hs(x1 + y2) - 0.5) * j * 2,
        my = (y1 + y2) / 2 + (hs(y1 + x2) - 0.5) * j * 2;
      return `M${x1} ${y1}Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2} ${y2}`;
    };
    const mxLines = [
      rough(6, 200, 594, 203, 4),
      rough(10, 196, 590, 199, 3),
      rough(300, 8, 302, 394, 4),
      rough(296, 12, 299, 390, 3),
      rough(594, 203, 574, 189, 1) + rough(594, 203, 574, 217, 1),
      rough(300, 8, 286, 28, 1) + rough(300, 8, 314, 28, 1),
    ];
    const badge = (k, html, bg, slot) =>
      `<span class="bdg" data-slot="${slot}" style="--bg:${bg}">${html}</span>`;
    const results = [
      [
        "pay",
        "Payment success",
        "+41.18%",
        41.18,
        34.6,
        45.6,
        "diners who paid",
        "p",
      ],
      [
        "cpn",
        "Coupon application",
        "+24.64%",
        24.64,
        55.5,
        67,
        "diners who applied a coupon",
        "t",
      ],
      [
        "flt",
        "Filter engagement",
        "~2.3×",
        0,
        18,
        42,
        "diners who used the filters",
        "c",
      ],
    ];
    return `<div class="cs-bar"><button class="cs-close" id="csClose" type="button"><span class="ar" aria-hidden="true">←</span>Back to the box</button><span class="c3-ch" id="c3Ch">The story</span></div>
      <div class="c3-prog" id="c3Prog"><i></i></div>
      <article class="c3">
      <header class="c3-hero" data-ch="The story"><div class="c3-w">
        ${I("wordmark", "EazyDiner", ' class="brand" data-rv')}
        <h2 data-rv>The Coupon <span class="hl b-coral">Hunter</span></h2>
        <p class="sub" data-rv>Finding the best coupon shouldn’t feel like a treasure hunt. This is how I redesigned the moment you pay for dinner.</p>
        <p class="c3-scrollhint" data-rv>Scroll, it starts at dinner<svg viewBox="0 0 26 40"><path d="M13 3v32M4 26l9 10 9-10"/></svg></p></div></header>

      <div class="c3-track" id="c3Comic" style="height:340vh"><div class="c3-pin"><div class="c3-comic">
        <div class="c3-panels">${ED.comic.map(([n, t], k) => `<figure style="--r:${[-2, 1.5, -1, 2][k]}deg">${I(n, t)}<span>${k + 1}</span></figure>`).join("")}</div>
        <p class="c3-cap" id="c3Cap"></p></div></div></div>

      <div class="c3-w">${edBig("That third panel, the hunt, is where people were getting lost. So I redesigned it, end to end.")}
        <div class="c3-flip" data-rv><button type="button" class="c3-flip-in" id="c3Bill" aria-label="Flip the bill to see more">
          <div class="c3-receipt"><h4>EAZYDINER · PAYEAZY</h4><p class="sm">Coupon selection redesign</p><hr>
            <dl><dt>My role</dt><dd>End-to-end redesign lead</dd><dt>Timeline</dt><dd>Jan – Apr 2025 · 4 months</dd><dt>Team</dt><dd>1 PM, 3 devs, 2 QA, Head of Product</dd></dl><hr>
            <dl><dt>Coupon application</dt><dd>55.5% → <em>67.0%</em></dd><dt>Payment success</dt><dd>34.6% → <em>45.6%</em></dd><dt>Filter engagement</dt><dd>~18% → <em>~42%</em></dd></dl>
            <p class="thx">Tap to flip ↻</p></div>
          <div class="c3-receipt back"><h4>THE ORDER, ITEMISED</h4><p class="sm">Everything that went into it</p><hr>
            <dl><dt>The problem</dt><dd>Only 36 of 100 diners paid</dd><dt>User feedback</dt><dd>Real complaints, checked</dd><dt>Pain points</dt><dd>40+ → 5 core problems</dd><dt>Apps studied</dt><dd>50+</dd><dt>Design rounds</dt><dd>4</dd><dt>Card types handled</dt><dd>80+ Axis cards</dd><dt>Dev handoff</dt><dd>3-hour deep-dive</dd></dl><hr>
            <dl><dt>Status</dt><dd><em>Live on the app</em></dd></dl>
            <p class="thx">Tap to flip back ↻</p></div></button></div>
        <p class="c3-fliphint" data-rv>The bill flips. Go on, tap it.</p></div>

      <section class="c3-sec" data-ch="The drop-off"><div class="c3-w">${K("Chapter 1 · The drop-off")}
        ${edHead("Everyone came for a discount.", "Few paid.")}
        <p class="c3-p" data-rv>People came to PayEazy with one clear goal: <b>get a discount while paying their bill</b>. The data showed this is exactly where things started to break. Let’s follow 100 diners through checkout.</p></div></section>
      <div class="c3-track" id="c3Fun" style="height:440vh"><div class="c3-pin"><div class="c3-fun">
        <div class="c3-steps">${ED.stages.map(([t]) => `<span>${t}</span>`).join("")}</div>
        <div class="c3-phone">
          <div class="c3-scr"><header><b>Cafe Delhi Heights</b><small>Pay your bill</small></header><div class="amt">₹2,810</div><p class="lbl">Enter bill amount</p><div class="c3-keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9, ".", 0, "⌫"].map((k) => `<i>${k}</i>`).join("")}</div></div>
          <div class="c3-scr"><header><b>Payment summary</b><small>Cafe Delhi Heights</small></header><div class="c3-rows"><div><span>Bill amount</span><span>₹2,810</span></div><div class="cp"><span>Apply coupon</span><em>?</em></div><div><span>Convenience fee</span><span>₹0</span></div><div class="tot"><span>To pay</span><span>₹2,810</span></div></div><div class="c3-btn">Select payment option</div></div>
          <div class="c3-scr"><header><b>Choose payment mode</b><small>₹2,810</small></header><div class="c3-modes"><div><b>Credit card</b><s>10% off</s><s>Flat ₹200</s><s>₹150 back</s><s>+6 more</s></div><div><b>Debit card</b><s>5% off</s><s>Flat ₹100</s><s>+4 more</s></div><div><b>UPI</b><s>₹50 back</s><s>2% off</s><s>+3 more</s></div><div><b>Wallets</b><s>Flat ₹75</s><s>+2 more</s></div></div></div>
          <div class="c3-scr ok">${tick}<b>Payment successful</b><span>₹2,810 paid</span></div></div>
        <div class="c3-crowdw"><div class="c3-count"><b id="c3N">100</b>of 100 diners still here</div><div class="c3-crowd" id="c3Crowd">${crowd}</div><p class="c3-fnote" id="c3Fn"></p></div></div></div></div>
      <div class="c3-w"><p class="c3-p" data-rv>Nearly <b>40% of people dropped off</b> between the payment summary and choosing a payment mode. Overall, <b>only 36 out of 100</b> completed the payment.</p>
        <p class="c3-p" data-rv>They wanted the discount, but many couldn’t confidently apply the right coupon, so they left. That made <span class="hl b-sun">payment success and coupon confidence</span> the core problem to solve.</p></div>

      <section class="c3-sec" data-ch="Listening"><div class="c3-w">${K("Chapter 2 · Listening")}
        ${edHead("I read what people were", "telling us.", "", "b-sky")}
        <p class="c3-p" data-rv>I needed to validate my assumptions, so I pulled the data of real users who had raised issues that lined up with the problem I was defining.</p></div></section>
      <div class="c3-track" id="c3Chat" style="height:${ED.quotes.length * 55 + 80}vh"><div class="c3-pin"><div class="c3-chat">
        <header><i></i><div>User feedback<small>Issues raised about paying with coupons</small></div></header>
        <div class="c3-msgs">${ED.quotes.map(([u, q], k) => `<div class="c3-msg"><span class="c3-av" style="background-image:url('${cimg(k < 4 ? "users1" : "users2")}');background-position:${(k % 4) * 33.333}% 0"></span><p><small>${u}</small>${q}</p></div>`).join("")}</div>
        <div class="c3-typing"><i></i><i></i><i></i></div></div></div></div>
      <div class="c3-w">${edBig("Armed with these insights, I knew exactly what needed fixing. Next step: writing out every problem with the current design.")}</div>

      <section class="c3-sec" data-ch="The whiteboard"><div class="c3-w">${K("Chapter 3 · The whiteboard")}
        ${edHead("40+ pain points.", "Five real problems.", "", "b-coral")}
        <p class="c3-p" data-rv>I gathered the team and filled a whiteboard with everything that was broken. From that chaos, I distilled five core problems and built a research-driven approach around them.</p></div></section>
      <div class="c3-track" id="c3Board" style="height:520vh"><div class="c3-pin"><div>
        <div class="c3-board">${notes}<span class="c3-bnum" id="c3Bn">40+ notes</span>
          <div class="c3-five">${ED.probs.map(([t], k) => `<div style="--c:${["#FFE58A", "#FFC9B8", "#C8E6FF", "#D5F2C8", "#E6DAFF"][k]};--r:${[-3, 2, -1.5, 3, -2][k]}deg"><em>0${k + 1}</em>${t}</div>`).join("")}</div></div>
        <div class="c3-w c3-bcap" id="c3Bcap"></div></div></div></div>

      <section class="c3-sec" data-ch="The goal"><div class="c3-w">${K("My primary goal")}
        <p class="c3-goal" data-rv>Help people quickly find and confidently apply the best coupon, so they can pay without hesitation.</p>
        <div class="c3-eq" data-rv><span class="t">${svgClock}<span>Faster decisions</span></span><i>+</i><span class="t">${svgTarget}<span>Smarter results</span></span><i>+</i><span class="t">${svgBulb}<span>Less time</span></span><i>=</i><span class="c3-ticket"><small>The result</small>Coupons that just work</span></div></div></section>

      <section class="c3-sec" data-ch="Looking around"><div class="c3-w">${K("Chapter 4 · Looking around")}
        ${edHead("I studied", "50+ apps", "before drawing a thing.", "b-lilac")}
        <p class="c3-p" data-rv>I wasn’t going to reinvent the wheel without seeing what was already out there: giants like <b>Zomato, BookMyShow, Swiggy, Airtel, OYO</b> and <b>District</b>, and lesser-known but innovative apps.</p></div>
        <div class="c3-logos" data-rv>${["zomato", "swiggy", "bistro", "myntra", "oyo", "bb", "mmt", "ajio"].map((n) => I("lg-" + n, n)).join("")}<span>+40 more</span></div>
        <div class="c3-strip" id="c3Strip">${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => I("comp" + n, "A competitor’s coupon screen", "", "comp")).join("")}</div>
        <div class="c3-w"><p class="c3-p" data-rv style="margin-top:8vh">Then I grabbed a pen and sorted them by how well their UI and UX actually worked.</p></div></section>
      <div class="c3-track" id="c3Mx" style="height:300vh"><div class="c3-pin"><div class="c3-sketch">
        <div class="c3-mx"><svg class="mx-lines" viewBox="0 0 600 400" preserveAspectRatio="none" aria-hidden="true">${mxLines.map((d) => `<path d="${d}"/>`).join("")}</svg>
          <span class="ax x">better UI →</span><span class="ax y">better UX →</span>
          <div class="q" data-q="0"><i class="slot" data-s="0"></i><small>bad UI, great UX</small><b>BookMyShow</b><p>Intuitive sections based on payment methods made navigation seamless.</p></div>
          <div class="q win" data-q="1"><i class="slot" data-s="1"></i><small>great UI, great UX</small><b>EazyDiner</b><p>You’ll be convinced by the end of this case study.</p></div>
          <div class="q" data-q="2"><i class="slot" data-s="2"></i><small>bad UI, bad UX</small><b>Some apps</b><p>They made me wonder how anyone managed to apply a coupon at all.</p></div>
          <div class="q" data-q="3"><i class="slot" data-s="3"></i><small>great UI, bad UX</small><b>District</b><p>The visual hierarchy guided my eyes perfectly, but essential information was missing.</p></div></div>
        ${badge("bms", '<img class="lg" src="v2/cs/logo-bms.webp" alt="BookMyShow">', "#F84464", 0)}${badge("ed", '<img class="lg" src="v2/cs/logo-ed-word.webp" alt="EazyDiner">', "#F4511E", 1)}${badge("q1", '<svg viewBox="0 0 24 24" class="gen"><path d="M4 12.5V5a1 1 0 0 1 1-1h7.5L20 11.5 12.5 19z" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/><circle cx="8.5" cy="8.5" r="1.6" fill="#fff"/></svg>', "linear-gradient(145deg, #7B61FF, #4B3BD6)", 2)}${badge("q2", '<svg viewBox="0 0 24 24" class="gen"><rect x="3.5" y="6" width="17" height="13" rx="3" fill="none" stroke="#fff" stroke-width="2.2"/><path d="M3.5 10h17" stroke="#fff" stroke-width="2.2"/><circle cx="16.5" cy="14.5" r="1.4" fill="#fff"/></svg>', "linear-gradient(145deg, #1FC7A3, #0E8F86)", 2)}${badge("dst", '<img class="lg" src="v2/cs/logo-district.webp" alt="District">', "#5A1FD1", 3)}
        <p class="c3-mxcap" id="c3MxCap"></p></div></div></div>
      <div class="c3-w"><p class="c3-p" data-rv>I took inspiration from these, but crafted a design that solved <b>our specific problems</b>, something no other app had done yet.</p></div>

      <section class="c3-sec" data-ch="Four rounds"><div class="c3-w">${K("Chapter 5 · Four rounds")}
        ${edHead("It took", "four rounds", "to get right.", "b-sky")}
        <p class="c3-p" data-rv>Each round was tested, picked apart and rebuilt. Keep scrolling to flip through them, or tap a round.</p></div></section>
      <div class="c3-track c3-evo" id="c3Evo" style="height:${ED.its.length * 95 + 40}vh"><div class="c3-pin">
        <svg class="c3-doodles" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g transform="translate(34 300) rotate(-4)"><path d="M2 3q30-3 60 0l1 118q-30 2-61 0z"/><path d="M12 22h40M12 34h28M12 50q18 2 38 0M12 66h34M12 82h22"/><path d="M-4 -6l74 136M70 -6l-76 136" class="x"/><text x="4" y="150">v1, too busy</text></g>
          <g transform="translate(1340 560) rotate(5)"><path d="M2 2q32-2 62 1v120q-31 2-62 0z"/><path d="M12 18q20-2 42 0M12 30h30M12 46h40v14H12zM12 72h26M12 86h36"/><path d="M20 140l8 8 18-20" class="ok"/><text x="-10" y="176">this one ✓</text></g>
          <g transform="translate(150 790) rotate(-3)"><path d="M0 30c40-26 90-30 140-8"/><path d="M128 10l14 12-18 6"/><text x="150" y="30">search first?</text></g>
          <g transform="translate(1210 150) rotate(4)"><text x="0" y="0">chips → tabs</text><path d="M0 12q60 8 110-2"/></g>
          <g transform="translate(60 120) rotate(-6)"><text x="0" y="0">too many offers :(</text><path d="M-4 10q90 10 180-4" class="x"/></g>
        </svg>
        <div class="c3-evo-in">
        <div class="c3-row" id="c3Row">${ED.its.map(([im, k, t, li, ch]) => `<div class="c3-slide"><div class="c3-card"><i class="cm"></i>${I(im, k + " design", "", "its")}</div><div class="c3-stxt"><small>${k}</small><h4>${t}</h4><ul>${li.map((x) => `<li>${x}</li>`).join("")}</ul>${ch ? `<p class="chal">${ch}</p>` : ""}</div></div>`).join("")}</div>
        <div class="c3-tabs">${ED.its.map(([, k, t], i) => `<button type="button" data-evo="${i}"><i>${i + 1}</i>${t}</button>`).join("")}</div></div></div></div>

      <section class="c3-sec" data-ch="The Axis problem"><div class="c3-w">${K("Chapter 6 · The Axis problem")}
        ${edHead("80+ card types.", "One simple question.", "", "b-coral")}
        <p class="c3-p" data-rv>Axis Bank has more than 80 card types, each with different offers. Instead of making people scroll through all of them, I asked for the <b>first 8 digits of their card</b> and showed only the deals that apply.</p>
        <div class="c3-try" data-rv><p class="c3-trylbl">Go on, try it</p>
          <div class="c3-cc"><b>AXIS BANK</b><i class="chip"></i><div class="num" id="c3Num"><span>••••</span><span>••••</span><span>XXXX</span><span>XXXX</span></div><small>Credit card</small></div>
          <input id="c3Axis" inputmode="numeric" maxlength="8" placeholder="First 8 digits" aria-label="Type any 8 digits" autocomplete="off">
          <p class="c3-hint" id="c3Hint">Type any 8 digits.</p>
          <div class="c3-offers" id="c3Off"><div><b>Save ₹743</b>10% off up to ₹1,000 on your card</div><div><b>Offer confirmed</b>Minimum bill value of ₹3,000 · valid once a month</div></div></div></div></section>

      <section class="c3-sec" data-ch="The twist"><div class="c3-w">${K("Chapter 7 · The twist")}
        ${edHead("They needed", "confidence,", "not more coupons.", "b-sun")}
        <p class="c3-p" data-rv>One pattern became obvious during research. People weren’t skipping coupons because they didn’t exist. They hesitated because they didn’t know <b>which one was the best</b>, right at the moment confidence mattered most.</p>
        ${edBig("What if people didn’t have to search at all? What if the best coupon was shown upfront?", "q")}
        <p class="c3-twist" data-rv>And here came the twist!<svg viewBox="0 0 200 14" preserveAspectRatio="none"><path d="M3 9c30-6 60-6 90-2s70 4 104-3"/></svg></p>
        <p class="c3-p" data-rv>I introduced an <b>upfront coupon section</b> that automatically surfaces the most relevant, highest-saving coupon for the payment method you picked. Instead of showing everything equally, the system prioritises. Try both versions:</p>
        <div class="c3-demo" data-rv>
          <div class="c3-seg" role="tablist"><button type="button" data-mode="before">Before</button><button type="button" data-mode="after" class="on">After</button></div>
          <div class="c3-dphone" id="c3Demo" data-mode="after">
            <header><small>Cafe Delhi Heights</small><b><s id="c3Old">₹2,810</s><span id="c3Pay">₹2,810</span></b><small>Your bill</small></header>
            <div class="bf"><p class="lab">Offers for you</p><button type="button" class="row" id="c3Tray"><span><b>Apply coupons</b><small>50+ offers inside</small></span><em>›</em></button><p class="toast" id="c3Toast">50+ offers, all shown the same way. Which one is best? 🤷</p></div>
            <div class="af"><p class="lab">Best coupon for you</p><div class="best"><span class="bk">AXIS</span><span><b>Save ₹743</b><small>Valid on Axis Bank selected cards</small></span><button type="button" id="c3Apply">Apply</button></div><p class="all">View all coupons</p></div>
            <div class="sum"><p class="lab">Payment summary</p><div><span>Bill amount</span><span>₹2,810</span></div><div class="disc"><span>Coupon discount</span><span>−₹743</span></div><div class="tot"><span>To pay</span><span id="c3Tot">₹2,810</span></div></div>
            <div class="yay" id="c3Yay">Woohoo! You’re saving ₹743 🎉</div>
            <div class="cta">Select payment option</div>
            <div class="conf" id="c3Conf">${Array.from({ length: 18 }, (_, i) => `<i style="--x:${(hs(i + 9) * 200 - 100).toFixed(0)}px;--y:${(-60 - hs(i + 40) * 140).toFixed(0)}px;--c:${["#FFD23F", "#FF6B4A", "#2F7FD8", "#4F9E4A", "#B7A2FF"][i % 5]};--d:${(i % 6) * 30}ms"></i>`).join("")}</div></div>
          <p class="c3-dcap" id="c3Dcap">One tap. The best saving for your payment method is already there.</p></div>
        <ul class="c3-checks" data-rv><li>The best coupon appears at the top</li><li>Savings are clearly highlighted</li><li>Apply it instantly, no scrolling</li></ul></div>
        <div class="c3-wide"><div class="c3-card c3-booster" data-rv>${I("booster", "The upfront best coupon across states", "", "booster")}<p class="c3-zoomhint">Tap any screen to zoom in</p></div></div></section>

      <section class="c3-sec" data-ch="Handoff"><div class="c3-w">${K("Chapter 8 · Handoff")}
        ${edHead("Three hours with the devs, so the", "why", "shipped too.", "b-mint")}
        <p class="c3-p" data-rv>Once the design was final, I ran a three-hour deep-dive with the developers, walking through every decision in four parts.</p></div>
        <div class="c3-wide"><div class="c3-hand" data-rv>${[
          ["The problems", "What we found, and why each one mattered."],
          ["The solutions", "The logic behind every design decision."],
          ["Functionality", "What we expected every state to do."],
          ["Feasibility", "Aligning the design with development constraints."],
        ]
          .map(
            ([t, d], k) => `<div><i>${k + 1}</i><b>${t}</b><p>${d}</p></div>`,
          )
          .join("")}</div>
        <div class="c3-w" style="margin-top:12vh"><p class="c3-p" data-rv>And we agreed on how we’d know it worked:</p></div>
        <div class="c3-kpi" data-rv>${[
          [
            "card",
            "PayEazy conversion",
            "New-user conversion, before and after the redesign.",
          ],
          [
            "bell",
            "Coupon engagement",
            "How many people interact with the coupon section.",
          ],
          [
            "ticket",
            "Coupon redemption",
            "How many successfully apply a coupon at checkout.",
          ],
          [
            "head",
            "Support tickets",
            "Fewer tickets means more clarity and confidence.",
          ],
        ]
          .map(
            ([ic, t, d], k) =>
              `<div style="--r:${[-1.5, 1, -1, 1.5][k]}deg"><svg viewBox="0 0 24 24">${ICONS[ic]}</svg><b>${t}</b><p>${d}</p></div>`,
          )
          .join("")}</div></div></section>

      <section class="c3-sec c3-paths" data-ch="The paths"><div class="c3-w">${K("Chapter 9 · The paths")}
        ${edHead("Four ways to save,", "zero guesswork.", "", "b-sky")}
        <p class="c3-p" data-rv>However people like to pay, there’s now a clear route from the bill to the best saving. Pick a path and follow it screen by screen.</p></div>
        <div class="c3-wide"><div class="c3-ptabs" id="c3Pt" data-rv>${ED.paths.map(([id, c, t], k) => `<button type="button" data-path="${k}" style="--c:${c}"${k ? "" : ' class="on"'}>${t}</button>`).join("")}</div>
        <div class="c3-pview" id="c3Pv"></div>
</div></section>

      <section class="c3-sec c3-final" data-ch="Final screens"><div class="c3-w">${K("The final designs")}
        ${edHead("Every screen,", "as it shipped.", "", "b-sun")}
        <p class="c3-p" data-rv>All the final mockups in one place, grouped by path. Tap any screen to look closer.</p></div>
        ${ED.paths.map(([id, c, t, h, , ims]) => `<div class="c3-gal" style="--c:${c}" data-rv><div class="c3-w"><p class="c3-galk"><i></i>${t}<small>${ims.length} screens</small></p><p class="c3-gald">${ED.galSub[id]}</p></div><div class="c3-galrow">${ims.map((n, k) => I(n, `${t}, screen ${k + 1}`, "", "final")).join("")}</div></div>`).join("")}</section>

      <section class="c3-sec c3-results" data-ch="Results"><div class="c3-w">${K("Chapter 10 · The results")}
        ${edHead("It’s live, and", "it’s working.", "", "b-mint")}
        <p class="c3-p" data-rv>The coupon redesign shipped in the EazyDiner app. Remember our 100 diners? Out of every 100, about <b>11 more now pay</b> than before.</p></div>
        <div class="c3-wide" id="c3Res"><div class="c3-seg c3-rseg" role="tablist"><button type="button" data-res="0">Before</button><button type="button" data-res="1" class="on">After</button></div>
          <div class="c3-rgrid">${results.map(([id, t, big, , b, a, lab, sh]) => `<div class="c3-rc" data-b="${Math.round(b)}" data-a="${Math.round(a)}"><div class="rh"><span>${t}</span><em class="rd">${big}</em></div><b class="rv" data-from="${b}" data-to="${a}">${b}%</b><div class="c3-dots ${sh}">${Array.from({ length: 100 }, (_, i) => `<i ${sh === "p" ? person(i) : `style="--d:${(i * 13) % 40}"`}></i>`).join("")}</div><p class="rf"><b class="rn">${Math.round(b)}</b> of 100 ${lab}<small data-b="Before the redesign" data-a="Up from ${b}%">Before the redesign</small></p></div>`).join("")}
            <div class="c3-rc tray"><div class="rh"><span>Opening the coupon tray</span><em class="rd">+25.58%</em></div><b class="rv tv" data-b="Baseline" data-a="+25.58%">Baseline</b><div class="c3-tray"><div class="tr-box"><i></i><i></i><i></i><i></i></div></div><div class="c3-tbar"><i></i></div><p class="rf"><span class="tl" data-b="How often people opened the tray before." data-a="More people now open the tray to explore offers.">How often people opened the tray before.</span></p></div></div></div></section>

      <footer class="c3-foot" data-ch="Thanks">
        <div class="c3-w c3-fin"><p class="kicker c3-k" data-rv>${STAR}That’s the bill, settled</p>
          ${edHead("Thanks for", "reading!", "", "b-sun")}
          <p class="c3-p" data-rv>Designed with care by James Chugh.</p>
          <div class="c3-links" data-rv><a class="soc li" href="https://www.linkedin.com/in/jameschughh/" target="_blank" rel="noopener" aria-label="LinkedIn"><svg class="soc-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg><span class="soc-t">LinkedIn ↗</span></a><a class="soc ig" href="https://www.instagram.com/jamesknowswhy" target="_blank" rel="noopener" aria-label="Instagram"><svg class="soc-i" viewBox="0 0 24 24" aria-hidden="true"><path  d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg><span class="soc-t">Instagram ↗</span></a><a class="soc gm" href="mailto:hello@jameschugh.com" aria-label="Email me"><svg class="soc-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/></svg><span class="soc-t">Email me</span></a><a href="https://calendly.com/jameschughh/30min" target="_blank" rel="noopener" data-book>Book a free call ↗</a><button type="button" data-close>Back to the box</button></div>
          ${fbHTML("EazyDiner Coupon Hunter", ["The story", "The drop-off", "Listening", "The paths", "The whiteboard", "Four rounds", "Final screens", "Results"])}
          <p class="c3-morek" data-rv>Got a minute for another story?</p>
          <div class="c3-more" data-rv>${WORK.filter(
            (x) => x.id !== "coupon" && !CS_SOON.includes(x.id),
          )
            .map(
              (x) =>
                `<button type="button" class="c3-wc" data-switch="${x.id}" style="--bg:${x.bg};--g:${x.glow}"><span class="wc-top">${x.logo ? `<img src="v2/s/${x.logo}.webp" alt="">` : `<i class="wc-ic"><svg viewBox="0 0 24 24">${ICONS[x.icon]}</svg></i>`}<em>${x.status}</em></span><span class="wc-face ${x.face[0]}"><b>${x.face[1]}</b><small>${x.face[2]}</small></span><span class="wc-name"><b>${x.name}</b><small>${x.co}</small></span><span class="wc-go">Read the case study →</span></button>`,
            )
            .join("")}</div></div>
        <div class="c3-scene" id="c3Scene"></div></footer>
      </article>
      <div class="c3-lb" id="c3Lb" aria-hidden="true"><button type="button" class="lb-x" aria-label="Close">×</button><button type="button" class="lb-p" aria-label="Previous">‹</button><figure><img alt=""><figcaption></figcaption></figure><button type="button" class="lb-n" aria-label="Next">›</button></div>`;
  }
  function edPathView([id, c, t, h, d, ims]) {
    const arrow =
      '<span class="pf-ar" aria-hidden="true"><svg viewBox="0 0 60 24"><path d="M2 12h50M44 4l10 8-10 8"/></svg></span>';
    return `<h4>${h}</h4><p>${d}</p><div class="c3-phones pflow" style="--c:${c}">${ims.map((n, k) => `${k ? arrow : ""}<figure class="pf-s" style="--k:${k}"><span class="pf-n">${k + 1}</span><img src="${cimg(n)}" alt="${t}, step ${k + 1}" loading="lazy" data-z="path" data-hi="v2/cs/hi/ed-${n}.webp" onerror="this.outerHTML='<div class=&quot;c3-ph&quot;>Screen coming soon</div>'"></figure>`).join("")}</div>`;
  }
  // the checkout flow as a diagram; vertical on narrow screens
  function edFlowSVG(svg, path, vert) {
    const N = ED.nodes,
      P = (k) =>
        vert
          ? [60 + (N[k][1] - 52) * (360 / 336), N[k][0]]
          : [N[k][0], N[k][1]];
    const edges = [
      ["A", "B"],
      ["B", "C1"],
      ["B", "C2"],
      ["B", "C3"],
      ["B", "C4"],
      ["C1", "D"],
      ["C2", "D"],
      ["C3", "D"],
      ["C4", "D"],
      ["D", "E"],
    ];
    const curve = (a, b) => {
      const [x1, y1] = P(a),
        [x2, y2] = P(b);
      if (vert) {
        const m = (y1 + y2) / 2;
        return `M${x1} ${y1}C${x1} ${m} ${x2} ${m} ${x2} ${y2}`;
      }
      const m = (x1 + x2) / 2;
      return `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`;
    };
    const [, c, , , , , route] = path,
      on = new Set(route.slice(1).map((k, i) => route[i] + k));
    const route2 = route
      .slice(1)
      .map((k, i) => curve(route[i], k))
      .map((d, i) => (i ? d.replace(/^M[^C]+/, "") : d))
      .join("");
    svg.setAttribute("viewBox", vert ? "0 0 480 1000" : "0 0 1000 440");
    svg.classList.toggle("v", vert);
    const lineH = vert ? 24 : 17;
    svg.innerHTML = `${edges.map(([a, b]) => `<path class="fe${on.has(a + b) ? " on" : ""}" d="${curve(a, b)}" style="--c:${c}"/>`).join("")}
      <path id="c3Route" d="${route2}" fill="none" stroke="none"/>
      ${Object.keys(N)
        .map((k) => {
          const [x, y] = P(k),
            isC = k[0] === "C",
            lit = route.includes(k),
            label = vert && N[k][3] ? N[k][3] : N[k][2],
            words = label.split(" ");
          const w = vert ? (isC ? 110 : 230) : 150,
            h = vert ? (isC ? 70 : 54) : 56;
          const lines = vert
            ? isC
              ? [words[0], words.slice(1).join(" ")]
              : [label]
            : words.length > 2
              ? [
                  words.slice(0, Math.ceil(words.length / 2)).join(" "),
                  words.slice(Math.ceil(words.length / 2)).join(" "),
                ]
              : [label];
          return `<g class="fn${lit ? " on" : ""}" style="--c:${c}"><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="14"/>${lines.map((l, i) => `<text x="${x}" y="${y + (i - (lines.length - 1) / 2) * lineH + (vert ? 7 : 5)}">${l}</text>`).join("")}</g>`;
        })
        .join("")}
      <circle id="c3Dot" r="${vert ? 12 : 9}" fill="${c}" stroke="#fff" stroke-width="3"/>`;
  }
  // a top-down restaurant: diners at tables, and a waiter bringing the bill
  function edScene() {
    const T = [
      [230, 160, 3],
      [520, 120, 4],
      [830, 170, 2],
      [1110, 130, 4],
      [360, 360, 4],
      [700, 380, 3],
      [1000, 380, 4],
    ];
    const SK = ["#F2C9A0", "#D9A273", "#A8704A", "#7A4B2E", "#F5D5B8"],
      SH = ["#FF6B4A", "#2F7FD8", "#FFD23F", "#4F9E4A", "#B7A2FF", "#FF9E7A"],
      HA = ["#2B1B12", "#5A3A22", "#13233A", "#8A5A2B"];
    let n = 0;
    const diner = (x, y, a) => {
      const r = (a * Math.PI) / 180,
        px = x + Math.cos(r) * 64,
        py = y + Math.sin(r) * 64,
        k = n++;
      return `<g transform="translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${a + 90})"><rect x="-20" y="2" width="40" height="22" rx="8" fill="#9C6B3E"/><ellipse cx="0" cy="4" rx="21" ry="12" fill="${SH[k % 6]}"/><circle cx="0" cy="-2" r="10" fill="${SK[k % 5]}"/><path d="M-10 0a10 10 0 0 1 20 0c0-4-4-12-10-12s-10 8-10 12z" fill="${HA[k % 4]}"/><g class="bob" style="animation-delay:${(k % 5) * 0.4}s"><circle cx="-14" cy="-10" r="5" fill="${SK[k % 5]}"/></g></g>`;
    };
    const table = ([x, y, p], i) =>
      `<g class="tb"><circle cx="${x}" cy="${y + 6}" r="50" fill="rgba(60,30,0,.18)"/>${Array.from({ length: p }, (_, j) => diner(x, y, (360 / p) * j + 25 * i)).join("")}<circle cx="${x}" cy="${y}" r="48" fill="#FFFDF7" stroke="#E9DCC6" stroke-width="3"/>${Array.from(
        { length: p },
        (_, j) => {
          const r = (((360 / p) * j + 25 * i) * Math.PI) / 180;
          return `<circle cx="${(x + Math.cos(r) * 30).toFixed(1)}" cy="${(y + Math.sin(r) * 30).toFixed(1)}" r="11" fill="#fff" stroke="#E2D6C2" stroke-width="2"/><circle cx="${(x + Math.cos(r) * 30).toFixed(1)}" cy="${(y + Math.sin(r) * 30).toFixed(1)}" r="6" fill="${["#F4A261", "#E76F51", "#8AB17D", "#E9C46A"][(i + j) % 4]}"/>`;
        },
      ).join(
        "",
      )}<circle cx="${x}" cy="${y}" r="7" fill="#9FD3FF" opacity=".8"/></g>`;
    const plant = (x, y, s = 1) =>
      `<g transform="translate(${x} ${y}) scale(${s})"><circle r="26" fill="#C8875A"/>${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="${(Math.cos((a * Math.PI) / 180) * 18).toFixed(1)}" cy="${(Math.sin((a * Math.PI) / 180) * 18).toFixed(1)}" rx="16" ry="10" fill="${a % 144 ? "#4F9E4A" : "#6DBB5E"}" transform="rotate(${a} ${(Math.cos((a * Math.PI) / 180) * 18).toFixed(1)} ${(Math.sin((a * Math.PI) / 180) * 18).toFixed(1)})"/>`).join("")}<circle r="9" fill="#3F8A3A"/></g>`;
    return `<svg viewBox="0 0 1340 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A busy restaurant seen from above, with a waiter bringing the bill">
      <defs><pattern id="plk" width="120" height="40" patternUnits="userSpaceOnUse"><rect width="120" height="40" fill="#E8C9A0"/><path d="M0 39.5h120M60 0v20M0 20h120M100 20v20" stroke="#D9B588" stroke-width="2"/></pattern><radialGradient id="lamp"><stop offset="0" stop-color="#FFE7A8" stop-opacity=".55"/><stop offset="1" stop-color="#FFE7A8" stop-opacity="0"/></radialGradient></defs>
      <rect width="1340" height="520" fill="url(#plk)"/>
      <rect x="430" y="250" width="480" height="40" rx="20" fill="#C0533A" opacity=".18"/>
      <g><rect x="0" y="0" width="1340" height="34" fill="#7A4B2E"/><rect x="40" y="34" width="300" height="16" rx="6" fill="#5A3A22"/>${[70, 130, 190, 250, 310].map((x) => `<circle cx="${x}" cy="66" r="13" fill="#2B1B12"/><circle cx="${x}" cy="66" r="8" fill="#C0533A"/>`).join("")}<rect x="1180" y="0" width="110" height="18" fill="#FFF1D9"/><text x="1235" y="13" class="sg">KITCHEN</text></g>
      ${T.map(table).join("")}
      ${plant(40, 480, 1.1)}${plant(1300, 470, 1)}${plant(1300, 80, 0.8)}
      ${T.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="120" fill="url(#lamp)"/>`).join("")}
      <g transform="translate(700 380)"><g class="bubble"><rect x="-92" y="-136" width="184" height="44" rx="14" fill="#fff"/><path d="M-8 -93l8 14 8-14z" fill="#fff"/><text x="0" y="-108" class="bb">Best coupon applied ✓</text></g></g>
      <g class="waiter"><g class="wk"><ellipse cx="0" cy="4" rx="22" ry="13" fill="#13233A"/><path d="M-6 -6h12l-2 14h-8z" fill="#fff"/><circle cx="0" cy="-2" r="10" fill="#D9A273"/><path d="M-10 -2a10 10 0 0 1 20 0c0-5-4-11-10-11s-10 6-10 11z" fill="#2B1B12"/><rect x="18" y="-14" width="30" height="22" rx="4" fill="#2B1B12"/><rect x="23" y="-11" width="20" height="16" rx="2" fill="#fff"/><path d="M26 -6h14M26 -2h10M26 2h12" stroke="#9AA3B2" stroke-width="1.6"/></g></g>
    </svg>`;
  }
  function edCleanup() {
    mmCleanup();
    swCleanup();
    tfCleanup();
    soonCleanup();
    clearInterval(initED.fi);
    cancelAnimationFrame(initED.raf);
    if (initED.sc) csEl.removeEventListener("scroll", initED.sc);
    if (initED.rs) removeEventListener("resize", initED.rs);
    if (initED.kd) removeEventListener("keydown", initED.kd, true);
    initED.sc = initED.rs = initED.kd = null;
  }
  function initED() {
    edCleanup();
    const root = csEl,
      prog = $("#c3Prog", root),
      chEl = $("#c3Ch", root);
    const obs = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const t = e.target;
          t.classList.add("in");
          if (t.classList.contains("hl")) t.classList.add("on");
          $$(".hl", t).forEach((h) => h.classList.add("on"));
          obs.unobserve(t);
        }),
      { root, threshold: 0.2 },
    );
    $$("[data-rv], .c3-p .hl", root).forEach((el) => obs.observe(el));
    const comic = $("#c3Comic", root),
      panels = $$(".c3-panels figure", root),
      cap = $("#c3Cap", root);
    const fun = $("#c3Fun", root),
      scr = $$(".c3-scr", root),
      steps = $$(".c3-steps span", root),
      folk = $$("#c3Crowd i", root),
      nEl = $("#c3N", root),
      fn = $("#c3Fn", root);
    const chat = $("#c3Chat", root),
      msgs = $$(".c3-msg", root),
      typing = $(".c3-typing", root);
    const board = $("#c3Board", root),
      sn = $$(".c3-board .sn", root),
      five = $$(".c3-five div", root),
      bn = $("#c3Bn", root),
      bcap = $("#c3Bcap", root);
    const evo = $("#c3Evo", root),
      row = $("#c3Row", root),
      tabs = $$("[data-evo]", root),
      strip = $("#c3Strip", root);
    const mx = $("#c3Mx", root),
      mxPin = $(".c3-sketch", root),
      mxPaths = $$(".mx-lines path", root),
      bdgs = $$(".bdg", root),
      slots = $$(".c3-mx .slot", root),
      qs = $$(".c3-mx .q", root),
      mxCap = $("#c3MxCap", root);
    const scrubs = $$("[data-scrub]", root).map((el) => ({
      el,
      w: $$("span", el),
      n: -1,
    }));
    const chs = $$("[data-ch]", root);
    const S = { c: -1, f: -1, q: -1, b: "", e: -1, m: "" };
    const PHONE = innerWidth < 860;
    const prg = (el) => {
      if (PHONE) return el._p || 0;
      if (el.dataset.done) return 1;
      const r = el.getBoundingClientRect();
      return clamp(-r.top / Math.max(1, r.height - vh));
    };
    // a scene that has played to its end folds to one screen: scrolling back never replays or reverses it
    let evoPick = -1;
    const foldCS = () => {
      if (PHONE) return;
      [comic, fun, chat, board, mx, evo].forEach((el) => {
        if (el.dataset.done) return;
        const r = el.getBoundingClientRect();
        if (r.bottom > root.clientHeight + 2) return;
        const before = r.height;
        el.dataset.done = 1;
        el.style.height = "100vh";
        el.style.height = "100svh";
        root.scrollTop -= before - el.offsetHeight;
      });
    };
    let ticking = false;
    function update() {
      ticking = false;
      foldCS();
      const H = root.scrollHeight - root.clientHeight;
      prog.style.setProperty(
        "--p",
        ((root.scrollTop / Math.max(1, H)) * 100).toFixed(2) + "%",
      );
      let name = "The story";
      chs.forEach((c) => {
        if (c.getBoundingClientRect().top < vh * 0.5) name = c.dataset.ch;
      });
      if (chEl.textContent !== name) chEl.textContent = name;
      // big lines light up word by word as they cross the screen
      scrubs.forEach((s) => {
        if (s.n >= s.w.length) return;
        if (!s.t0) {
          const r = s.el.getBoundingClientRect();
          if (r.top > vh * 0.85 || r.bottom < 0) return;
          s.t0 = performance.now();
        }
        const f = clamp(
            (performance.now() - s.t0) / Math.max(900, s.w.length * 90),
          ),
          k = Math.round(f * s.w.length);
        if (k !== s.n) {
          s.n = k;
          s.w.forEach((w, i) => w.classList.toggle("lit", i < k));
        }
      });
      const c = Math.min(3, Math.floor(prg(comic) * 4.2));
      if (c !== S.c) {
        S.c = c;
        panels.forEach((p, k) => {
          p.classList.toggle("on", k === c);
          p.classList.toggle("seen", k < c);
        });
        cap.innerHTML = `${ED.comic[c][1]}<small>${ED.comic[c][2]}</small>`;
      }
      const f = Math.min(3, Math.floor(prg(fun) * 4.3));
      if (f !== S.f) {
        S.f = f;
        scr.forEach((s2, k) => s2.classList.toggle("on", k === f));
        steps.forEach((s2, k) => {
          s2.classList.toggle("on", k <= f);
          s2.classList.toggle("cur", k === f);
        });
        folk.forEach((p) => p.classList.toggle("gone", +p.dataset.g <= f));
        nEl.textContent = [100, 84, 50, 36][f];
        fn.textContent = ED.stages[f][1];
      }
      const q = Math.min(
        msgs.length,
        1 + Math.floor(prg(chat) * (msgs.length + 0.3)),
      );
      if (q !== S.q) {
        S.q = q;
        msgs.forEach((m, k) => m.classList.toggle("on", k < q));
        typing.style.visibility = q < msgs.length ? "visible" : "hidden";
      }
      const bp = prg(board),
        col = ss(clamp(bp / 0.22)),
        bi = bp < 0.26 ? -1 : Math.min(4, Math.floor(((bp - 0.26) / 0.74) * 5));
      sn.forEach((n, k) => {
        n.style.opacity = (1 - clamp(col * 1.4 - (k % 7) * 0.05)).toFixed(3);
        n.style.transform = `rotate(${n.style.getPropertyValue("--r")}) scale(${(1 - col * 0.5).toFixed(3)})`;
      });
      const key = (col > 0.6) + "|" + bi;
      if (key !== S.b) {
        S.b = key;
        five.forEach((d, k) => {
          d.classList.toggle("in", col > 0.6);
          d.classList.toggle("on", k === bi);
        });
        bn.textContent = col > 0.6 ? "5 problems" : "40+ notes";
        bcap.innerHTML =
          bi < 0
            ? `<p>${col > 0.6 ? "Five problems were left standing." : "Everything that was broken, on one board."}</p>`
            : `<b>0${bi + 1} · ${ED.probs[bi][0]}</b><p>${ED.probs[bi][1]}</p>`;
      }
      // the sketch stays put; each app flies into its corner as you scroll
      const mp = prg(mx);
      if (mp > 0 || mx.getBoundingClientRect().top < vh) {
        const pr = mxPin.getBoundingClientRect();
        let landed = 0;
        bdgs.forEach((b, i) => {
          const t = ss(clamp((mp - 0.08 - i * 0.14) / 0.22)),
            sl = slots[+b.dataset.slot].getBoundingClientRect(),
            twin = b.dataset.slot === "2" ? (i === 2 ? -30 : 30) : 0;
          const tx = sl.left + sl.width / 2 - pr.left + twin,
            ty = sl.top + sl.height / 2 - pr.top,
            sx = pr.width / 2 + (i - 2) * 70,
            sy = pr.height + 80;
          const x = sx + (tx - sx) * t,
            y = sy + (ty - sy) * t - Math.sin(Math.PI * t) * 90;
          b.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%) rotate(${((1 - t) * (i % 2 ? 25 : -25)).toFixed(1)}deg) scale(${(0.6 + 0.4 * t).toFixed(3)})`;
          b.style.opacity = t > 0 ? 1 : 0;
          if (t >= 1) landed |= 1 << +b.dataset.slot;
        });
        const m = landed === 15 ? "And one app made it to the top right." : "";
        if (m !== S.m) {
          S.m = m;
          mxCap.textContent = m;
        }
      }
      const ep = prg(evo),
        n = tabs.length,
        et = ep * (n - 1),
        e0 = Math.min(n - 2, Math.floor(et)),
        ex = evoPick >= 0 ? evoPick : e0 + ss(clamp((et - e0 - 0.35) / 0.45));
      if (!PHONE)
        row.style.transform = `translate3d(${(-ex * root.clientWidth).toFixed(1)}px, 0, 0)`;
      const ei = Math.round(ex);
      if (ei !== S.e) {
        S.e = ei;
        tabs.forEach((t, k) => t.classList.toggle("on", k === ei));
      }
      const sr = strip.getBoundingClientRect();
      if (!PHONE && sr.bottom > 0 && sr.top < vh)
        strip.style.transform = `translate3d(${(-(1 - (sr.top + sr.height) / (vh + sr.height)) * Math.max(0, strip.scrollWidth - root.clientWidth)).toFixed(1)}px, 0, 0)`;
    }
    root.addEventListener(
      "scroll",
      (initED.sc = () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      }),
      { passive: true },
    );
    // phones: each scene is one screen with Back / Next, nothing scrubs with the scroll
    if (PHONE) {
      // phones: no step carousels. Each scene is one screen you tap, or a simple button
      const L = msgs.length;
      const tw = (el, to, ms = 700) => {
        const from = el._p || 0,
          t0 = performance.now();
        const f = (now) => {
          const k = Math.min(1, (now - t0) / ms);
          el._p = from + (to - from) * ss(k);
          update();
          if (k < 1) requestAnimationFrame(f);
        };
        requestAnimationFrame(f);
      };
      const btn = (lab, cls = "") => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "c3-pb " + cls;
        b.textContent = lab;
        return b;
      };
      [comic, fun, chat, board, mx].forEach((el) => {
        el.style.height = "100svh";
        el._p = 0;
      });
      // 1 · the comic: tap a panel to play it
      panels.forEach((p, k) => {
        p.style.cursor = "pointer";
        p.addEventListener("click", () => {
          comic._p = (k + 0.01) / 4.2;
          update();
        });
      });
      comic._p = 0.001;
      // 2 · the 100 diners: small arrows beside the phone
      const fnav = document.createElement("div");
      fnav.className = "c3-fnav";
      fnav.innerHTML =
        '<button type="button" data-d="-1" aria-label="Previous step" disabled>‹</button><button type="button" data-d="1" aria-label="Next step">›</button>';
      $(".c3-phone", fun).after(fnav);
      let fi = 0;
      fnav.addEventListener("click", (e) => {
        const b = e.target.closest("[data-d]");
        if (!b) return;
        fi = Math.max(0, Math.min(3, fi + +b.dataset.d));
        fun._p = (fi + 0.01) / 4.3;
        update();
        fnav.children[0].disabled = fi === 0;
        fnav.children[1].disabled = fi === 3;
      });
      // 3 · the quotes: one Next button, no dots
      chat._p = 0.01;
      const nq = btn("Next quote →", "in");
      $(".c3-msgs", chat).append(nq);
      let qi = 1;
      nq.addEventListener("click", () => {
        qi = Math.min(L, qi + 1);
        chat._p = (qi - 0.99) / (L + 0.3);
        update();
        if (qi >= L) nq.hidden = true;
      });
      // 4 · the whiteboard: one button reveals the five problems; tap any to read it
      const tb = btn("See the top 5 problems");
      $(".c3-board", board).after(tb);
      tb.addEventListener("click", () => {
        tw(board, 0.26 + (0.5 / 5) * 0.74, 900);
        tb.hidden = true;
      });
      five.forEach((d, k) => {
        d.style.cursor = "pointer";
        d.addEventListener("click", () => {
          if (!tb.hidden) return;
          board._p = 0.26 + ((k + 0.5) / 5) * 0.74;
          update();
        });
      });
      // 6 · the matrix: one button drops every app into place
      const mb = btn("Mark the apps");
      $(".c3-sketch", mx).appendChild(mb);
      mb.addEventListener("click", () => {
        tw(mx, 1, 1600);
        mb.hidden = true;
      });
      // 7 · iterations: all four rounds stacked, read them as you scroll
      evo.style.height = "auto";
      evoPick = 0;
      // 8 · the upfront coupon screens: 2 × 2
      const bo = $(".c3-booster img", root);
      if (bo) {
        const g = document.createElement("div");
        g.className = "c3-b2";
        g.innerHTML = [0, 1, 2, 3]
          .map(
            (k) =>
              `<span style="--k:${k}"><img src="${bo.currentSrc || bo.src}" alt="${bo.alt}" data-z="${bo.dataset.z || ""}" ${bo.dataset.hi ? `data-hi="${bo.dataset.hi}"` : ""}></span>`,
          )
          .join("");
        bo.replaceWith(g);
      }
    }
    // checkout paths
    const flow = $("#c3Flow", root);
    let pathI = 0,
      vert = null;
    const drawFlow = () => {};
    const showPath = (i) => {
      pathI = i;
      $("#c3Pv", root).innerHTML = edPathView(ED.paths[i]);
      $$("[data-path]", root).forEach((x, k) =>
        x.classList.toggle("on", k === i),
      );
    };
    $$("[data-path]", root).forEach((b) =>
      b.addEventListener("click", () => showPath(+b.dataset.path)),
    );
    showPath(0);
    let t0 = performance.now();
    const dotLoop = (now) => {
      initED.raf = requestAnimationFrame(dotLoop);
      const r = flow.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const route = $("#c3Route", flow),
        dot = $("#c3Dot", flow);
      if (!route || !dot) return;
      const L = route.getTotalLength(),
        u = ((now - t0) / 3200) % 1,
        p = route.getPointAtLength(L * ss(u));
      dot.setAttribute("cx", p.x);
      dot.setAttribute("cy", p.y);
    };
    // headings stay on one line on wide screens: shrink any that would overflow
    const fitHeads = () =>
      $$(".c3-h", root).forEach((h) => {
        h.style.fontSize = "";
        if (getComputedStyle(h).whiteSpace !== "nowrap") return;
        const r = h.clientWidth / h.scrollWidth;
        if (r < 1)
          h.style.fontSize =
            (parseFloat(getComputedStyle(h).fontSize) * r * 0.97).toFixed(1) +
            "px";
      });
    document.fonts && document.fonts.ready.then(fitHeads);
    const fitW = () => {
      root.style.setProperty("--cw", root.clientWidth + "px");
      if (root.clientWidth < 700 !== vert) drawFlow();
      fitHeads();
      update();
    };
    addEventListener("resize", (initED.rs = fitW));
    fitW();
    tabs.forEach((t) =>
      t.addEventListener("click", () => {
        if (evo.dataset.done) {
          evoPick = +t.dataset.evo;
          row.style.transition = "transform .7s cubic-bezier(.22,1,.36,1)";
          update();
          return;
        }
        const r = evo.getBoundingClientRect();
        root.scrollTo({
          top:
            root.scrollTop +
            r.top +
            (r.height - vh) * (+t.dataset.evo / (tabs.length - 1)),
          behavior: "smooth",
        });
      }),
    );
    // the axis card
    const ax = $("#c3Axis", root),
      num = $$("#c3Num span", root),
      hint = $("#c3Hint", root),
      off = $("#c3Off", root);
    ax.addEventListener("input", () => {
      const v = ax.value.replace(/\D/g, "").slice(0, 8);
      ax.value = v;
      num[0].textContent = (v.slice(0, 4) + "••••").slice(0, 4);
      num[1].textContent = (v.slice(4, 8) + "••••").slice(0, 4);
      num[0].classList.toggle("f", v.length > 0);
      num[1].classList.toggle("f", v.length > 4);
      const ok = v.length === 8;
      off.classList.toggle("on", ok);
      hint.textContent = ok
        ? "Card found. Only the offers that apply to it:"
        : v.length
          ? `${8 - v.length} more to go…`
          : "Type any 8 digits.";
    });
    // before / after: the one-tap best coupon
    const demo = $("#c3Demo", root),
      apply = $("#c3Apply", root),
      dcap = $("#c3Dcap", root);
    const setApplied = (on) => {
      demo.classList.toggle("applied", on);
      apply.textContent = on ? "Remove" : "Apply";
      $("#c3Pay", root).textContent = on ? "₹2,067" : "₹2,810";
      $("#c3Tot", root).textContent = on ? "₹2,067" : "₹2,810";
      if (on) {
        const cf = $("#c3Conf", root);
        cf.classList.remove("go");
        void cf.offsetWidth;
        cf.classList.add("go");
      }
      dcap.textContent = on
        ? "Done in one tap. That’s ₹743 saved, without opening a single list."
        : "One tap. The best saving for your payment method is already there.";
    };
    apply.addEventListener("click", () =>
      setApplied(!demo.classList.contains("applied")),
    );
    $("#c3Tray", root).addEventListener("click", () => {
      const t = $("#c3Toast", root);
      t.classList.remove("on");
      void t.offsetWidth;
      t.classList.add("on");
    });
    $$("button[data-mode]", root).forEach((b) =>
      b.addEventListener("click", () => {
        $$("button[data-mode]", root).forEach((x) =>
          x.classList.toggle("on", x === b),
        );
        demo.dataset.mode = b.dataset.mode;
        setApplied(false);
        dcap.textContent =
          b.dataset.mode === "before"
            ? "Before: the best deal was hidden somewhere inside 50+ offers. Tap the tray and see."
            : "One tap. The best saving for your payment method is already there.";
      }),
    );
    // results: flip between before and after
    const res = $("#c3Res", root),
      rcs = $$(".c3-rc[data-a]", root);
    const countTo = (el, from, to, fmt) => {
      const t0 = performance.now();
      const tick = (n) => {
        const f = Math.min(1, (n - t0) / 900),
          e = 1 - Math.pow(1 - f, 3);
        el.textContent = fmt(from + (to - from) * e);
        if (f < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    let resAfter = null;
    const setRes = (after) => {
      if (after === resAfter) return;
      const was = resAfter;
      resAfter = after;
      $$("[data-res]", root).forEach((x) =>
        x.classList.toggle("on", +x.dataset.res === +after),
      );
      res.classList.toggle("after", after);
      rcs.forEach((rc) => {
        const k = +(after ? rc.dataset.a : rc.dataset.b),
          k0 = +(after ? rc.dataset.b : rc.dataset.a);
        $$(".c3-dots i", rc).forEach((d, i) =>
          d.classList.toggle("lit", i < k),
        );
        const rv = $(".rv", rc),
          a = +rv.dataset.to,
          b = +rv.dataset.from;
        if (was === null) {
          rv.textContent = (after ? a : b) + "%";
          $(".rn", rc).textContent = k;
        } else {
          countTo(
            rv,
            after ? b : a,
            after ? a : b,
            (v) => Math.round(v * 10) / 10 + "%",
          );
          countTo($(".rn", rc), k0, k, (v) => Math.round(v));
        }
        const sm = $(".rf small", rc);
        sm.textContent = after ? sm.dataset.a : sm.dataset.b;
      });
      $$("[data-b][data-a]", $(".c3-rc.tray", root)).forEach(
        (el) => (el.textContent = after ? el.dataset.a : el.dataset.b),
      );
    };
    $$("[data-res]", root).forEach((b) =>
      b.addEventListener("click", () => setRes(b.dataset.res === "1")),
    );
    setRes(false);
    new IntersectionObserver(
      (es, o) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            o.disconnect();
            setTimeout(() => setRes(true), 900);
          }
        }),
      { root, threshold: 0.35 },
    ).observe(res);
    // the bill flips over
    const bill = $("#c3Bill", root);
    bill.addEventListener("click", () => bill.classList.toggle("flipped"));
    // the footer restaurant
    $("#c3Scene", root).innerHTML = edScene();
    // tap any screen to zoom in
    const lb = $("#c3Lb", root),
      lbImg = $("img", lb),
      lbCap = $("figcaption", lb);
    let group = [],
      gi = 0;
    const show = (i) => {
      gi = (i + group.length) % group.length;
      const im = group[gi];
      lbImg.src = im.dataset.hi || im.src;
      lbImg.alt = im.alt;
      lbCap.textContent =
        im.alt + (group.length > 1 ? ` · ${gi + 1} of ${group.length}` : "");
      lb.classList.toggle("one", group.length < 2);
    };
    const openLb = (im) => {
      group = $$(`img[data-z="${im.dataset.z}"]`, root);
      show(group.indexOf(im));
      lb.classList.add("open");
      lb.setAttribute("aria-hidden", "false");
    };
    const closeLb = () => {
      lb.classList.remove("open");
      lb.setAttribute("aria-hidden", "true");
    };
    root.addEventListener("click", (e) => {
      const im = e.target.closest("img[data-z]");
      if (im && !lb.contains(im)) openLb(im);
    });
    false &&
      $("#c3FullFlow", root).addEventListener("click", () => {
        group = [
          {
            dataset: { hi: "v2/cs/hi/ed-flow.webp" },
            src: cimg("flow"),
            alt: "The full coupon flow",
          },
        ];
        show(0);
        lb.classList.add("open");
      });
    lb.addEventListener("click", (e) => {
      if (e.target.closest(".lb-n")) show(gi + 1);
      else if (e.target.closest(".lb-p")) show(gi - 1);
      else if (!e.target.closest("img")) closeLb();
    });
    let sx0 = null;
    lb.addEventListener(
      "touchstart",
      (e) => {
        sx0 = e.touches[0].clientX;
      },
      { passive: true },
    );
    lb.addEventListener("touchend", (e) => {
      if (sx0 == null) return;
      const dx = e.changedTouches[0].clientX - sx0;
      if (Math.abs(dx) > 50) show(gi + (dx < 0 ? 1 : -1));
      sx0 = null;
    });
    addEventListener(
      "keydown",
      (initED.kd = (e) => {
        if (!lb.classList.contains("open")) return;
        if (e.key === "Escape") {
          closeLb();
          e.stopImmediatePropagation();
        } else if (e.key === "ArrowRight") show(gi + 1);
        else if (e.key === "ArrowLeft") show(gi - 1);
      }),
      true,
    );
  }

  // Register exports
  window.JC_CASE_STUDIES["edHTML"] = edHTML;
  window.JC_CASE_STUDIES["initED"] = initED;
  window.JC_CASE_STUDIES["edCleanup"] = edCleanup;
})();
