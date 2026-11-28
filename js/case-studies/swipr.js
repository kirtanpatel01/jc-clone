/* Case Study Module: Swipr.AI */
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

  // ---------- MakeMyTrip: Swipr.AI, hotel hunting like a first date ----------
  const si = (n) => `v2/sw/${n}.webp`;
  const SWP = {
    hotels: [
      [
        "banyan",
        "Banyan Tree",
        "₹19,000",
        "4.9",
        "Sukhumvit",
        ["Private villas", "Yoga", "Pool"],
        ["pool", "calm", "spa"],
      ],
      [
        "solitaire",
        "Solitaire Bangkok",
        "₹15,500",
        "4.8",
        "Sukhumvit",
        ["Riverside", "Spa", "Pool"],
        ["pool", "spa", "calm"],
      ],
      [
        "wbkk",
        "W Bangkok",
        "₹19,300",
        "4.8",
        "Pratunam",
        ["Rooftop", "Nightlife", "Breakfast"],
        ["city", "night", "pool"],
      ],
      [
        "mandarin",
        "Mandarin Oriental",
        "₹18,000",
        "4.8",
        "Pratunam",
        ["Rooftop bar", "City views", "Pool"],
        ["city", "night", "luxe"],
      ],
      [
        "sofitel",
        "Sofitel Sukhumvit",
        "₹12,000",
        "4.6",
        "Riverside",
        ["French style", "Breakfast", "Sky bar"],
        ["city", "luxe", "value"],
      ],
      [
        "pratunam",
        "Stay in Pratunam?",
        "Smart filter",
        "✦",
        "Shopping district",
        ["Malls nearby", "Street food", "Metro"],
        ["city", "value", "night"],
      ],
    ],
    tags: {
      pool: "🏊 Pools",
      calm: "🌿 Calm",
      spa: "💆 Spa",
      city: "🏙️ City life",
      night: "🌃 Nightlife",
      luxe: "✨ Luxe",
      value: "💸 Value",
    },
    probs: [
      [
        "Weak visual hierarchy",
        "Price breakdown, inclusions and cancellation policy are buried or set in small type.",
        "Price · inclusions · policy",
      ],
      [
        "No feedback loop",
        "The listing never asks why a hotel was skipped or shortlisted, so it can’t learn.",
        "Why did you skip this?",
      ],
      [
        "Filters feel disconnected",
        "Change a filter and nothing tells you the list is now a better match.",
        "Filters applied… did anything change?",
      ],
      [
        "Repetitive information",
        "Every card repeats the same details, with no progressive disclosure.",
        "Same info, card after card",
      ],
    ],
    comps: [
      [
        "airbnb",
        "Airbnb",
        "Visual storytelling",
        "Semantic, intent-based filters",
      ],
      [
        "booking",
        "Booking.com",
        "Robust filtering",
        "A clean UI that shows personalisation",
      ],
      [
        "expedia",
        "Expedia",
        "Bundles and deals",
        "Personalisation beyond standard preferences",
      ],
      [
        "tinder",
        "Tinder",
        "Swipe-based discovery and instant decisions",
        "Never applied to property search… yet",
      ],
    ],
    data: [
      [5, 40],
      [10, 50],
      [20, 70],
      [30, 80],
    ],
    feats: [
      [
        "Semantic search",
        "Swipr turns what you type or say into a natural-language search, and keeps learning with every swipe.",
        "f1",
      ],
      [
        "Smart filters",
        "Filters adapt instantly to the meaning of your query.",
        "f2",
      ],
      [
        "AI recommendation",
        "The swipe engine re-ranks hotels on the fly from your likes and dislikes.",
        "f3",
      ],
      [
        "Edit prompt",
        "The prompt stays editable, so you can tweak place, budget or vibe without starting over.",
        "f4",
      ],
      [
        "Seamless flow",
        "Go from listing to details to booking without breaking the flow.",
        "f5",
      ],
      [
        "Collections",
        "Every right swipe is saved to a wishlist stack, ready to review.",
        "f6",
      ],
      [
        "Search recall",
        "Pick up a past search instantly instead of starting from scratch.",
        "f7",
      ],
      [
        "Special themes",
        "Occasion themes, like Valentine’s, personalise results and sharpen the AI.",
        "f8",
      ],
    ],
    flows: [
      [
        "Onboarding",
        "A quick setup that personalises the experience from the start.",
        [1, 2, 3, 4, 5],
      ],
      [
        "Semantic search",
        "Search and refine by voice or text, in plain words.",
        [6, 7, 8, 9, 10],
      ],
      [
        "GenAI stack",
        "A fresh AI-curated stack, generated for you.",
        [11, 12, 13, 14, 15],
      ],
      [
        "Prompt refining",
        "Fine-tune the prompt and add filters for sharper results.",
        [16, 17, 18, 19, 20],
      ],
      [
        "Collection stack",
        "Your liked stays, and similar stacks to explore.",
        [21, 22, 23, 24, 25],
      ],
    ],
    impact: [
      [
        40,
        "⏱️",
        "faster time-to-discovery",
        "Relevant stays, found faster than scrolling 50+ listings.",
      ],
      [
        65,
        "❤️",
        "more engagement with cards",
        "Swiping is playful, so people keep browsing.",
      ],
      [
        30,
        "🎯",
        "more accurate matches",
        "AI refinement and semantic search cut irrelevant results.",
      ],
      [
        20,
        "📈",
        "uplift in booking intent",
        "Measured by right-swipes and collections in prototypes.",
      ],
      [
        25,
        "🔁",
        "fewer search drop-offs",
        "Plain-language queries and swiping ease search fatigue.",
      ],
    ],
  };
  function swHTML(w) {
    const plaque = (n, t) =>
      `<p class="sw-pl" data-rv><span>✦ ${String(n).padStart(2, "0")}</span>${t}</p>`;
    const head = (a, b) =>
      `<h3 class="sw-h" data-rv>${a}${b ? `<br><span class="g">${b}</span>` : ""}</h3>`;
    const card = (
      [k, n, p, r, a, chips],
      i,
    ) => `<div class="sw-card${k === "pratunam" ? " smart" : ""}" data-i="${i}"><div class="ph"><img src="${si("h-" + k)}" alt="${n}" draggable="false"><span class="st like">LIKE</span><span class="st nope">NOPE</span>${k === "pratunam" ? "<em>✦ Smart filter card</em>" : ""}</div>
      <div class="bd"><div class="r1"><b>${n}</b><span>${p}</span></div><div class="r2"><i>${r}</i>${a}</div><div class="r3">${chips.map((c) => `<span>${c}</span>`).join("")}</div></div></div>`;
    return `<div class="cs-bar sw-bar"><button class="cs-close" id="csClose" type="button"><span class="ar" aria-hidden="true">←</span>Back to the box</button><span class="sw-bk"><img src="${si("orb")}" alt=""> Swipr.AI</span></div>
    <div class="sw sw-pg">
      <div class="sw-aur" aria-hidden="true"><i></i><i></i><i></i></div>
      <header class="sw-hero" id="swHero">
        <div class="sw-hw">
          <div class="sw-brand"><img src="${si("logo")}" alt="MakeMyTrip | Swipr.AI"></div>
          <p class="sw-k">✦ Future concept · GenAI · AI Deathon runner-up</p>
          <h2 class="sw-t"><span class="ln"><span>Swipe right on</span></span><span class="ln"><span class="g">your next stay.</span></span></h2>
          <p class="sw-lead">Hotel hunting, but like a first date. Tell Swipr what you’re after, swipe on what you like, and it learns your taste as you go.</p>
          <ul class="sw-meta"><li><b>Role</b>Product designer</li><li><b>Made at</b>MakeMyTrip</li><li><b>Award</b>Runner-up, AI Deathon</li></ul>
        </div>
        <div class="sw-play">
          <div class="sw-arena">
            <button type="button" class="sw-act no" id="swNo" aria-label="Skip this stay"><span>✕</span><small>Skip</small></button>
            <div class="sw-deck" id="swDeck">${SWP.hotels.map(card).join("")}<div class="sw-match" id="swMatch"></div><div class="sw-think" id="swThink"><img src="${si("orb")}" alt=""><b>Re-ranking your stack…</b><span>Learned from your last 3 swipes</span></div></div>
            <button type="button" class="sw-act yes" id="swYes" aria-label="Like this stay"><span>♥</span><small>Like</small></button>
          </div>
          <div class="sw-learn"><div class="rr" aria-live="polite"><i class="dots" id="swDots"><b></b><b></b><b></b></i><span id="swRR">Swipe 3 cards and Swipr re-ranks the rest</span></div><div class="tg" id="swTaste"></div></div>
        </div>
      </header>

      <section class="sw-ps" id="swPs" data-rv aria-label="The problem in three lines">${[
        ["Everyone gets the same hotels", "on their very first search."],
        ["Personalisation only kicks in", "on the second visit."],
        ["So people scroll, tire out,", "and leave without booking."],
      ]
        .map(
          (l, j) =>
            `<p class="ln">${l
              .join(" ")
              .split(" ")
              .map(
                (w, i, arr) =>
                  `<span style="--d:${(j * 9 + i) * 70}ms">${w}</span>`,
              )
              .join(" ")}</p>`,
        )
        .join("")}</section>

      <section class="sw-sec" id="swProb">
        ${plaque(1, "The problem")}
        ${head("Everyone gets", "the same list.")}
        <p class="sw-p" data-rv>New users see the same ranked hotels, whatever their taste. Personalisation only kicks in from their second visit.</p>
        <div class="sw-same" data-rv>${[
          ["🏖️", "Beach lover"],
          ["🏙️", "City hopper"],
          ["💆", "Spa fan"],
        ]
          .map(
            ([e, t]) =>
              `<div class="sw-u"><p><span>${e}</span>${t}</p><ol>${["W Bangkok", "Sofitel Sukhumvit", "Mandarin Oriental", "Banyan Tree"].map((h) => `<li>${h}</li>`).join("")}</ol></div>`,
          )
          .join("")}</div>
        <div class="sw-top" data-rv><div class="sq" id="swSq">${Array.from({ length: 100 }, (_, i) => `<i${i < 5 ? ' class="t"' : ""}></i>`).join("")}</div>
          <div class="tx"><b><span class="g">Top 5%</span> of hotels drive <span class="g">80%</span> of bookings.</b><p>Yet people spend minutes scrolling through listings that aren’t for them. That leads to fatigue, indecision and drop-offs.</p></div></div>
        <div class="sw-list" data-rv>
          <div class="sw-lc"><div class="lph"><img src="${si("h-sofitel")}" alt=""></div><div class="lbd"><b>Sofitel Sukhumvit</b><i class="l w60"></i><i class="l w40"></i><i class="l w80 sm"></i><div class="lfoot"><i class="l w30 sm"></i><span>₹12,000</span></div></div>
            ${SWP.probs.map((_, i) => `<button type="button" class="hs h${i}" data-p="${i}" aria-label="Issue ${i + 1}">${i + 1}</button>`).join("")}</div>
          <div class="sw-iss" id="swIss"></div>
        </div>
      </section>

      <section class="sw-sec" id="swComp">
        ${plaque(2, "Competitor study")}
        ${head("Swiping through", "the competition.")}
        <p class="sw-p" data-rv>Each one does something well. None of them learns what you like while you browse.</p>
        <div class="sw-hand" data-rv>${SWP.comps.map(([k, n, g, m], i) => `<article class="sw-cc${k === "tinder" ? " muse" : ""}" style="--i:${i}"><div class="top"><img src="${si("lg-" + k)}" alt=""><b>${n}</b>${k === "tinder" ? "<em>Our muse 💘</em>" : ""}</div><p class="y"><span>✓ Great at</span>${g}</p><p class="n"><span>✕ Missing</span>${m}</p></article>`).join("")}</div>
      </section>

      <section class="sw-sec" id="swData">
        ${plaque(3, "Statistics and data")}
        ${head("The more you look,", "the more you book.")}
        <figure class="sw-chart" data-rv>
          <figcaption class="sw-chh"><span>Chance a user books</span><b id="swDv">40%</b><small id="swDs">after viewing 5 properties</small></figcaption>
          <div class="sw-plot"><svg id="swPlot" viewBox="0 0 640 300" role="img" aria-label="Chance of booking: 40% after 5 properties viewed, 50% after 10, 70% after 20, 80% after 30"></svg></div>
          <p class="sw-chx">Properties viewed</p>
        </figure>
        <div class="sw-ai" data-rv><img class="orb" src="${si("orb")}" alt=""><p class="k">AI meets MakeMyTrip</p><p class="q">One thing became clear: the more people search, the stronger their intent to book.</p><p class="d">So GenAI curates the stack and cuts how many properties you need to see before you decide, using your feedback and smart recommendations.</p></div>
      </section>

      <section class="sw-sec" id="swGoal">
        ${plaque(4, "The goal")}
        ${head("Personal from", "the very first search.")}
        <p class="sw-p" data-rv>Reduce time-to-decision for new users, by building personalisation into their very first session.</p>
        <div class="sw-eq" data-rv><span>⏱️ Faster decisions</span><b>+</b><span>🧠 Smarter results</span><b>+</b><span>⌛ Less time</span><b>=</b><span class="res"><img src="${si("orb")}" alt="">Swipr.AI</span></div>
      </section>

      <section class="sw-sec" id="swIdea">
        ${plaque(5, "The idea")}
        ${head("Tinder for hotels.", "That learns.")}
        <p class="sw-p" data-rv>Swipr blends Tinder-style swiping with live AI personalisation. In under 10 swipes it learns your taste, and it updates the hotel list every 3 swipes.</p>
        <div class="sw-prompt sw-ask" data-rv><img class="orb" src="${si("orb")}" alt=""><span id="swType"></span><i class="caret"></i><span class="mic" aria-hidden="true"><i></i><i></i><i></i></span></div>
        <div class="sw-loop" data-rv>
          <div class="lp l"><span>👈</span><b>Swipe left</b><small>What you avoid</small></div>
          <div class="lp c"><img src="${si("orb")}" alt=""><b>Swipr learns</b><small>Re-ranks the stack</small></div>
          <div class="lp r"><span>👉</span><b>Swipe right</b><small>What you like</small></div>
        </div>
        <div class="sw-nums" data-rv>
          <div><b data-n="6" data-s="th">0</b><span>card is a smart filter that adapts to what you swipe</span></div>
          <div><b data-n="3" data-p="Every ">0</b><span>swipes, re-ranking kicks in to keep the feed relevant</span></div>
          <div><b data-n="20">0</b><span>hotels pre-fetched, so swiping never lags</span></div>
        </div>
      </section>

      <section class="sw-sec" id="swHow">
        ${plaque(6, "How it works")}
        ${head("Eight things", "working behind the swipe.")}
        <p class="sw-p" data-rv>Tap any screen to see it up close.</p>
        <div class="sw-bento" data-rv>${SWP.feats.map(([t, d, img], i) => `<button type="button" class="sw-ft" style="--i:${i}" data-full="${si(img)}"><span class="shot"><img src="${si(img)}" alt="${t}" loading="lazy"></span><span class="tx"><i>${String(i + 1).padStart(2, "0")}</i><b>${t}</b><small>${d}</small></span></button>`).join("")}</div>
      </section>

      <section class="sw-sec" id="swFinal">
        ${plaque(7, "The final UI")}
        ${head("Every screen,", "flow by flow.")}
        <p class="sw-p" data-rv>Pick a flow to see its screens. Tap any screen to look closer.</p>
        <div class="sw-ui" data-rv>
          <div class="sw-tabs" role="tablist">${SWP.flows.map(([t], i) => `<button type="button" role="tab" data-g="${i}"${i ? "" : ' class="on" aria-selected="true"'}>${t}</button>`).join("")}</div>
          <p class="sw-fdsc" id="swFdsc"></p>
          <div class="sw-strip" id="swStrip"></div>
        </div>
      </section>

      <section class="sw-sec" id="swImp">
        ${plaque(8, "Expected impact")}
        ${head("What we expect", "it to move.")}
        <p class="sw-p" data-rv>Projected from prototype testing. It’s a future concept, so these are forecasts, not launch numbers.</p>
        <div class="sw-gauges" data-rv>${SWP.impact.map(([n, e, t, d]) => `<div class="sw-g" style="--v:${n}"><div class="ring"><b>${n}%</b><span>${e}</span></div><p class="t">${t}</p><p class="d">${d}</p></div>`).join("")}</div>
      </section>

      <section class="sw-sec" id="swRes">
        ${plaque(9, "The result")}
        ${head("It’s a match.", "")}
        <div class="sw-win" data-rv>
          <figure class="p1"><img src="${si("stage")}" alt="James presenting Swipr.AI to MakeMyTrip leadership" loading="lazy"><figcaption>Showcased to the CTO, CMO and Head of Design</figcaption></figure>
          <div class="sw-rt"><span class="cup">🏆</span><b>Runner-up</b><p>Among 20 teams and 100+ participants across the Gurgaon and Bangalore offices, at MakeMyTrip’s AI Deathon.</p></div>
          <figure class="p2"><img src="${si("trophy")}" alt="The AI Deathon runner-up trophy" loading="lazy"><figcaption>The trophy, on my desk</figcaption></figure>
          <div class="hearts" aria-hidden="true">${"<i>♥</i>".repeat(10)}</div>
        </div>
      </section>

      <footer class="c3-foot sw-foot">
        <div class="c3-w c3-fin"><p class="kicker c3-k" data-rv>${STAR}That’s a wrap</p>
          ${edHead("Thanks for", "swiping by!", "", "b-lilac")}
          <p class="c3-p" data-rv>Designed with care by James Chugh.</p>
          <div class="c3-links" data-rv><a class="soc li" href="https://www.linkedin.com/in/jameschughh/" target="_blank" rel="noopener" aria-label="LinkedIn"><svg class="soc-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg><span class="soc-t">LinkedIn ↗</span></a><a class="soc ig" href="https://www.instagram.com/jamesknowswhy" target="_blank" rel="noopener" aria-label="Instagram"><svg class="soc-i" viewBox="0 0 24 24" aria-hidden="true"><path  d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg><span class="soc-t">Instagram ↗</span></a><a class="soc gm" href="mailto:hello@jameschugh.com" aria-label="Email me"><svg class="soc-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/></svg><span class="soc-t">Email me</span></a><a href="https://calendly.com/jameschughh/30min" target="_blank" rel="noopener" data-book>Book a free call ↗</a><button type="button" data-close>Back to the box</button></div>
          ${fbHTML("Swipr.AI", ["The problem", "Competitors", "The data", "The idea", "How it works", "Final UI", "Expected impact"])}
          <p class="c3-morek" data-rv>Got a minute for another story?</p>
          <div class="c3-more" data-rv>${WORK.filter(
            (x) => x.id !== "swipr" && !CS_SOON.includes(x.id),
          )
            .map(
              (x) =>
                `<button type="button" class="c3-wc" data-switch="${x.id}" style="--bg:${x.bg};--g:${x.glow}"><span class="wc-top">${x.logo ? `<img src="v2/s/${x.logo}.webp" alt="">` : `<i class="wc-ic"><svg viewBox="0 0 24 24">${ICONS[x.icon]}</svg></i>`}<em>${x.status}</em></span><span class="wc-face ${x.face[0]}"><b>${x.face[1]}</b><small>${x.face[2]}</small></span><span class="wc-name"><b>${x.name}</b><small>${x.co}</small></span><span class="wc-go">Read the case study →</span></button>`,
            )
            .join("")}</div></div>
        <div class="sw-sky c3-scene" aria-hidden="true">${SWP.hotels
          .slice(0, 5)
          .map(
            ([k], i) =>
              `<span class="fc" style="--i:${i}"><img src="${si("h-" + k)}" alt=""><b>♥</b></span>`,
          )
          .join("")}${'<i class="ht">♥</i>'.repeat(12)}</div>
      </footer>
      <div class="sw-lb" id="swLb" aria-hidden="true"><button type="button" class="x" aria-label="Close">×</button><img alt=""></div>
    </div>`;
  }
  function swCleanup() {
    (initSW.tt || []).forEach(clearTimeout);
    (initSW.ti || []).forEach(clearInterval);
    initSW.tt = [];
    initSW.ti = [];
  }
  function initSW() {
    swCleanup();
    const root = csEl,
      later = (f, ms) => initSW.tt.push(setTimeout(f, ms)),
      every = (f, ms) => {
        const t = setInterval(f, ms);
        initSW.ti.push(t);
        return t;
      };
    const obs = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          $$(".hl", e.target).forEach((h) => h.classList.add("on"));
          obs.unobserve(e.target);
          if (e.target._on) e.target._on();
        }),
      { root, threshold: 0.2 },
    );
    later(() => $("#swHero", root).classList.add("in"), 80);
    // the deck: drag or tap, and it learns
    const deck = $("#swDeck", root),
      cards = $$(".sw-card", root),
      taste = {},
      tasteEl = $("#swTaste", root),
      rr = $("#swRR", root),
      dots = $$("#swDots b", root),
      think = $("#swThink", root),
      match = $("#swMatch", root);
    let order = cards.map((_, i) => i),
      swipes = 0,
      busy = false;
    const score = (ci) =>
      SWP.hotels[ci][6].reduce((s, t) => s + (taste[t] || 0), 0);
    const lay = () =>
      order.forEach((ci, k) => {
        const c = cards[ci];
        c.style.zIndex = 20 - k;
        c.style.setProperty("--k", Math.min(k, 3));
        c.classList.toggle("top", k === 0);
      });
    const drawTaste = () => {
      const e = Object.entries(taste)
        .filter(([, v]) => v)
        .sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]))
        .slice(0, 5);
      tasteEl.innerHTML = e
        .map(
          ([k, v]) =>
            `<span class="${v > 0 ? "p" : "m"}">${SWP.tags[k]}</span>`,
        )
        .join("");
    };
    const setDots = (n) =>
      dots.forEach((d, i) => d.classList.toggle("on", i < n));
    const done = () => {
      const liked = SWP.hotels.filter((h, i) => cards[i].dataset.v === "y");
      const best = liked.sort(
        (a, b) =>
          b[6].reduce((s, t) => s + (taste[t] || 0), 0) -
          a[6].reduce((s, t) => s + (taste[t] || 0), 0),
      )[0];
      match.innerHTML = best
        ? `<p class="k">It’s a match!</p><img src="${si("h-" + best[0])}" alt=""><b>${best[1]}</b><span>${best[2]} · ${best[4]}</span><button type="button" id="swAgain">Swipe again ↺</button>`
        : `<p class="k">No match… yet</p><span>Picky! Swipr would keep learning.</span><button type="button" id="swAgain">Swipe again ↺</button>`;
      match.classList.add("on");
      rr.textContent = "Your stack is done";
    };
    const reset = () => {
      Object.keys(taste).forEach((k) => delete taste[k]);
      swipes = 0;
      order = cards.map((_, i) => i);
      cards.forEach((c) => {
        c.classList.remove("out");
        c.style.transform = "";
        delete c.dataset.v;
        c.style.setProperty("--dx", 0);
      });
      match.classList.remove("on");
      setDots(0);
      rr.textContent = "Swipe 3 cards and Swipr re-ranks the rest";
      drawTaste();
      lay();
    };
    match.addEventListener("click", (e) => {
      if (e.target.closest("#swAgain")) reset();
    });
    const fling = (like) => {
      if (busy || !order.length) return;
      busy = true;
      const ci = order.shift(),
        c = cards[ci];
      c.dataset.v = like ? "y" : "n";
      c.classList.add("out");
      c.style.transform = `translate(${like ? 140 : -140}%, -6%) rotate(${like ? 22 : -22}deg)`;
      $(like ? "#swYes" : "#swNo", root).animate(
        [{ scale: 1 }, { scale: 1.18 }, { scale: 1 }],
        { duration: 380, easing: "cubic-bezier(.34,1.56,.64,1)" },
      );
      SWP.hotels[ci][6].forEach((t) => {
        taste[t] = (taste[t] || 0) + (like ? 1 : -1);
      });
      drawTaste();
      swipes++;
      setDots(swipes % 3 || 3);
      rr.textContent =
        swipes % 3 ? `${3 - (swipes % 3)} more to re-rank` : "Re-ranking…";
      if (swipes % 3 === 0 && order.length > 1) {
        think.classList.add("on");
        later(() => {
          order.sort((a, b) => score(b) - score(a));
          lay();
          think.classList.remove("on");
          rr.textContent = "Re-ranked to your taste ✓";
          setDots(0);
          busy = false;
        }, 1300);
      } else {
        lay();
        later(() => {
          busy = false;
        }, 320);
      }
      if (!order.length) later(done, 500);
    };
    let drag = null;
    deck.addEventListener("pointerdown", (e) => {
      const c = e.target.closest(".sw-card.top");
      if (!c || busy) return;
      drag = { c, x: e.clientX, y: e.clientY };
      c.setPointerCapture(e.pointerId);
      c.classList.add("drag");
    });
    deck.addEventListener("pointermove", (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x,
        dy = e.clientY - drag.y;
      drag.dx = dx;
      drag.c.style.transform = `translate(${dx}px, ${dy * 0.3}px) rotate(${dx / 14}deg)`;
      const v = Math.max(-1, Math.min(1, dx / 110));
      drag.c.style.setProperty("--dx", v);
      root.style.setProperty("--lean", v);
    });
    const up = () => {
      if (!drag) return;
      const { c, dx = 0 } = drag;
      drag = null;
      c.classList.remove("drag");
      c.style.setProperty("--dx", 0);
      root.style.setProperty("--lean", 0);
      if (Math.abs(dx) > 90) fling(dx > 0);
      else c.style.transform = "";
    };
    deck.addEventListener("pointerup", up);
    deck.addEventListener("pointercancel", up);
    $("#swYes", root).addEventListener("click", () => fling(true));
    $("#swNo", root).addEventListener("click", () => fling(false));
    lay();
    drawTaste();
    // the issues on a listing card
    const iss = $("#swIss", root),
      setIss = (i) => {
        const [t, d, q] = SWP.probs[i];
        $$(".hs", root).forEach((h) =>
          h.classList.toggle("on", +h.dataset.p === i),
        );
        iss.innerHTML = `<p class="n">Issue ${i + 1} of 4</p><b>${t}</b><p>${d}</p><span class="q">“${q}”</span>`;
      };
    $$(".hs", root).forEach((h) =>
      h.addEventListener("click", () => setIss(+h.dataset.p)),
    );
    setIss(0);
    // more looks, more bookings: the line draws itself, then you can scrub it
    const svg = $("#swPlot", root),
      dv = $("#swDv", root),
      ds = $("#swDs", root),
      D = SWP.data;
    const X = (v) => 56 + (v / 32) * 560,
      Yv = (p) => 252 - (p / 100) * 224,
      P = D.map(([v, o]) => [X(v), Yv(o)]);
    const pts = P;
    let dPath = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i],
        p1 = pts[i],
        p2 = pts[i + 1],
        p3 = pts[i + 2] || p2;
      dPath += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)},${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)},${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0]},${p2[1]}`;
    }
    svg.innerHTML = `<defs><linearGradient id="swLg" x1="0" x2="1"><stop offset="0" stop-color="#FF3D9A"/><stop offset=".55" stop-color="#8B5CF6"/><stop offset="1" stop-color="#22A6F2"/></linearGradient>
      <linearGradient id="swAg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8B5CF6" stop-opacity=".28"/><stop offset="1" stop-color="#8B5CF6" stop-opacity="0"/></linearGradient>
      <clipPath id="swClip"><rect class="rev" x="0" y="0" width="640" height="300"/></clipPath></defs>
      ${[0, 25, 50, 75, 100].map((g) => `<line class="gl" x1="56" x2="616" y1="${Yv(g)}" y2="${Yv(g)}"/><text class="ax" x="44" y="${Yv(g) + 4}">${g}%</text>`).join("")}
      ${D.map(([v]) => `<text class="ax x" x="${X(v)}" y="282">${v}</text>`).join("")}
      <g clip-path="url(#swClip)"><path class="area" d="${dPath} L${X(30)},${Yv(0)} L${X(5)},${Yv(0)} Z"/><path class="ln" d="${dPath}"/></g>
      <line class="cross" id="swX" x1="0" x2="0" y1="${Yv(100)}" y2="${Yv(0)}"/>
      ${P.map(([x, y], i) => `<g class="pt" data-i="${i}" style="--d:${0.5 + i * 0.35}s"><circle class="ring" cx="${x}" cy="${y}" r="9"/><circle class="dot" cx="${x}" cy="${y}" r="5"/><text class="lb" x="${x}" y="${y - 18}">${D[i][1]}%</text><rect class="hit" x="${x - 40}" y="0" width="80" height="300"/></g>`).join("")}`;
    const setD = (i) => {
      const [v, o] = D[i];
      dv.textContent = o + "%";
      ds.textContent = `after viewing ${v} properties`;
      $$(".pt", svg).forEach((g, k) => g.classList.toggle("on", k === i));
      const cx = $("#swX", svg);
      cx.setAttribute("x1", P[i][0]);
      cx.setAttribute("x2", P[i][0]);
      cx.classList.add("on");
    };
    $$(".pt", svg).forEach((g) => {
      g.addEventListener("pointerenter", () => setD(+g.dataset.i));
      g.addEventListener("click", () => setD(+g.dataset.i));
    });
    $(".sw-chart", root)._on = () => {
      let k = 0;
      const t = every(() => {
        setD(k);
        if (++k >= D.length) clearInterval(t);
      }, 520);
    };
    // counters
    $(".sw-nums", root)._on = () =>
      $$(".sw-nums b", root).forEach((b) => {
        const n = +b.dataset.n,
          p = b.dataset.p || "",
          s = b.dataset.s || "";
        let k = 0;
        const t = every(
          () => {
            k++;
            b.textContent = p + Math.min(n, k) + s;
            if (k >= n) clearInterval(t);
          },
          Math.max(40, 900 / n),
        );
      });
    // the prompt types itself when the idea comes into view
    const typeEl = $("#swType", root),
      txt = "Looking for a luxury resort in Bangkok, 15–17 Aug, with a pool";
    $(".sw-ask", root)._on = () => {
      let ti = 0;
      const t = every(() => {
        ti++;
        typeEl.textContent = txt.slice(0, ti);
        if (ti >= txt.length) clearInterval(t);
      }, 34);
    };
    // the final UI, flow by flow
    const strip = $("#swStrip", root),
      fdsc = $("#swFdsc", root);
    const drawFlow = (g) => {
      const [t, d, ims] = SWP.flows[g];
      $$(".sw-tabs button", root).forEach((b) => {
        const on = +b.dataset.g === g;
        b.classList.toggle("on", on);
        b.setAttribute("aria-selected", on);
      });
      fdsc.textContent = d;
      strip.innerHTML = ims
        .map(
          (n, i) =>
            `<button type="button" class="sw-scr" style="--i:${i}" data-full="${si("u" + String(n).padStart(2, "0"))}"><span class="fr"><img src="${si("u" + String(n).padStart(2, "0"))}" alt="${t}, screen ${i + 1}" loading="lazy"></span><small>${String(i + 1).padStart(2, "0")}</small></button>`,
        )
        .join("");
    };
    $$(".sw-tabs button", root).forEach((b) =>
      b.addEventListener("click", () => drawFlow(+b.dataset.g)),
    );
    drawFlow(0);
    // tap a feature or a result photo to look closer
    const lb = $("#swLb", root);
    $(".sw-pg", root).addEventListener("click", (e) => {
      const ft = e.target.closest(".sw-ft, .sw-scr");
      const im = ft ? null : e.target.closest(".sw-win img");
      if (ft || im) {
        $("img", lb).src = ft ? ft.dataset.full : im.src;
        lb.classList.toggle("tall", !!ft);
        lb.classList.add("open");
      } else if (e.target.closest("#swLb")) lb.classList.remove("open");
    });
    $$("[data-rv]", root).forEach((el) => obs.observe(el));
  }

  // Register exports
  window.JC_CASE_STUDIES["swHTML"] = swHTML;
  window.JC_CASE_STUDIES["initSW"] = initSW;
  window.JC_CASE_STUDIES["swCleanup"] = swCleanup;
})();
