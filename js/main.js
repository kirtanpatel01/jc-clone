(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ss = (t) => t * t * (3 - 2 * t);
  const range = (v, a, b) => clamp((v - a) / (b - a));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hoverable = matchMedia("(hover: hover)").matches;
  const CS = "https://uxwithjames.framer.website/projects/";

  /* ---------- content: from James's own portfolio ---------- */
  const PLACES = {
    nsut: {
      c: "#C4553A",
      side: "right",
      tag: "Chapter 01 · 2021 · New Delhi",
      t: "NSUT",
      r: "B.Tech, Mechanical Engineering · 2021 – 2025",
      h: "The day JEE changed everything.",
      st: [
        "I cleared JEE and got into <b>NSUT</b> for Mechanical Engineering. Four years of machines, drawings and tolerances taught me how things work.",
        "Somewhere in there I got hooked on <i>why</i> people use them, and started designing on the side, like <b>CampusX</b>, a social network for college life.",
      ],
      n: [],
      j: 0,
    },
    eazydiner: {
      c: "#EE5A2B",
      side: "left",
      tag: "Chapter 02 · Feb – Apr 2025",
      t: "EazyDiner",
      r: "Product Design Intern",
      h: "EazyDiner taught me to look beyond the screen.",
      st: [
        "At the end of a meal, people were hunting through <b>300+ bank and restaurant offers</b> just to get a discount. Some gave up and paid full price.",
        "I led the redesign of the PayEazy coupon tray, <b>The Coupon Hunter</b>, so the best deal is waiting for you upfront. It’s live on the app.",
      ],
      n: [
        ["+41%", "payment success"],
        ["55.5 → 67%", "coupon application"],
        ["18 → 42%", "filter engagement"],
      ],
      j: 4,
      cs: "coupon",
      csL: "View case study",
    },
    mmt: {
      c: "#E4262C",
      side: "left",
      tag: "Chapter 03 · Apr – Oct 2025",
      t: "MakeMyTrip",
      r: "Product Design Intern",
      h: "Then everything got bigger.",
      st: [
        "Millions of users, complicated journeys, and tiny decisions that suddenly mattered a lot more.",
        "I turned a buried <b>Special Requests</b> flow into one people actually use, and added <b>Chat with Hotelier</b> so hotels reply in real time.",
      ],
      n: [
        ["16 → 35%", "hotel response rate"],
        ["4,500+", "bookings a day use it"],
        ["2,800+", "hotels on the new flow"],
      ],
      j: 5,
      cs: "requests",
      csL: "View case study",
    },
    oyo: {
      c: "#DC402A",
      side: "left",
      tag: "Chapter 04 · Dec 2025 → now",
      t: "OYO",
      r: "Associate Product Designer",
      h: "Then OYO, and the whole stay.",
      st: [
        "Where I am right now: <b>self check-in, room selection and cancellations</b>. For <b>Traum</b>, an OYO company in Germany, I redesigned the dashboard holiday-home owners use every day.",
      ],
      n: [
        ["500", "properties validated"],
        ["6,000+", "approved next"],
      ],
      j: 6,
      cs: "traum",
      csL: "View case study",
    },
    me: {
      c: "#F2B705",
      side: "right",
      tag: "About me",
      t: "Hey, I’m James",
      r: "23 · Product designer · Builder · Engineer",
      h: "I design so people don’t rage quit.",
      st: [],
      fun: [
        [
          "School",
          "#D2553A",
          [
            [
              "Mechanical Engineering, NSUT",
              "7 CGPA. Never liked it. Graduated anyway.",
            ],
            [
              "Cleared JEE and Waterloo Maths",
              "Then picked Delhi. Still think I was right.",
            ],
            [
              "Found design by accident",
              "A friend’s app flopped. I opened Figma and never closed it.",
            ],
          ],
        ],
        [
          "Work",
          "#2F7FD8",
          [
            [
              "2 years, 4 logos",
              "Hindustan Times → EazyDiner → MakeMyTrip → OYO. Products used by millions.",
            ],
            ["+41% payment success", "My coupon redesign at EazyDiner."],
            [
              "LastLook, my own iOS app",
              "Designed, built and shipped it solo. 400+ downloads.",
            ],
          ],
        ],
        [
          "Off the clock",
          "#4F9E4A",
          [
            [
              "Drums, piano and guitar",
              "The happy noise. Apple Music is on. Always.",
            ],
            ["Olive, my roommate", "A golden retriever. He runs the flat."],
            [
              "Delhi ⇄ Dubai",
              "Long drives, music way too loud. Gym is my reset button.",
            ],
          ],
        ],
      ],
      n: [
        ["2 yrs", "industry experience"],
        ["3", "products shipped at scale"],
      ],
      j: 7,
      photos: [
        ["photo", "Me, mid-laugh"],
        ["life-coldplay", "Coldplay. Best night ever."],
        ["life-olive", "My roommate, Olive"],
      ],
      links: true,
      about: true,
    },
  };

  const ICONS = {
    cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/><path d="M22 9v6"/>',
    fork: '<path d="M7 3v8"/><path d="M5 3v5a2 2 0 0 0 4 0V3"/><path d="M7 11v10"/><path d="M17 21V3c-2 1-3 4-3 7h3"/>',
    plane: '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>',
    bed: '<path d="M3 18V6"/><path d="M3 14h18v4"/><path d="M21 14v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11" r="1.6"/>',
    pin: '<path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    ticket:
      '<path d="M3 7a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-3a2 2 0 0 0 0-4z"/><path d="M14 5v14" stroke-dasharray="2 2"/>',
    bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21a2 2 0 0 0 4 0"/>',
    heart:
      '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
    card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>',
    head: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
    check: '<path d="M5 12.5l4 4L19 7"/>',
    phone:
      '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
    bulb: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
    news: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    rocket:
      '<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2"/><path d="M9 15l-3-3c1-4 5-9 12-9 0 7-5 11-9 12z"/><circle cx="15" cy="9" r="1.5"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    in: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/>',
    bench: '<path d="M4 10h16M5 14h14M7 14v5M17 14v5M6 10V6h12v4"/>',
    camera:
      '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    arrowR: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowL: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14"/><path d="M15 6v14"/>',
  };
  const LI = "https://www.linkedin.com/in/jameschughh/",
    IG = "https://www.instagram.com/jamesknowswhy",
    APP =
      "https://apps.apple.com/in/app/lastlook-adhd-item-checklist/id6785531140";
  const STOPS = [
    {
      id: "jee",
      when: "2021",
      place: "New Delhi",
      icon: "cap",
      logo: "logo-nsut",
      c: "#D2553A",
      at: [400, 1420],
      lift: 175,
      name: "NSUT",
      title: "The day JEE changed everything.",
      txt: "I cleared JEE and got into <b>NSUT</b> for Mechanical Engineering. I had even cleared Waterloo Mathematics, but somehow, Delhi felt like where I was meant to be. I just didn’t know yet that engineering wouldn’t be the path I’d end up following.",
      photos: [
        ["nsut-day1", "First day at NSUT"],
        ["nsut-project", "Final project, submitted"],
        ["nsut-band", "The college band"],
        ["nsut-degree", "Degree day, 2025"],
      ],
      pois: [[-170, -120, "check", "Cleared Waterloo Mathematics too."]],
    },
    {
      id: "app",
      when: "April 2022",
      place: "New Delhi",
      icon: "phone",
      logo: "logo-campusx",
      c: "#7B5CD6",
      at: [960, 960],
      lift: 150,
      name: "The failed app",
      title: "A failed app changed my life.",
      txt: "A friend and I tried building an app together. It didn’t work, but somewhere along the way I opened <b>Figma</b> and got completely hooked. The app failed. I accidentally found UX, and, eventually, the career I wanted.",
      photos: [
        ["cx-first", "The first screen I ever designed"],
        ["cx-attendance", "Pivot: everyone’s attendance"],
        ["cx-beta", "First beta test"],
      ],
      pois: [[160, 90, "pen", "Opened Figma. Never really closed it."]],
    },
    {
      id: "iitd",
      when: "2022 – 2023",
      place: "New Delhi",
      icon: "bulb",
      logo: "logo-iit",
      c: "#2E9E6B",
      at: [1520, 1320],
      lift: 165,
      name: "IIT Delhi",
      title: "I started chasing that feeling.",
      txt: "I began teaching myself design and got an internship at <b>IIT Delhi</b>. For the first time, the things I was learning at night were solving problems for someone beyond myself. I realised I didn’t just enjoy designing. I enjoyed figuring things out.",
      photos: [],
      pois: [[170, 90, "book", "Learning at night, designing by day."]],
    },
    {
      id: "ht",
      when: "2024",
      place: "New Delhi",
      icon: "news",
      logo: "logo-ht",
      c: "#1E7FC8",
      at: [2080, 880],
      lift: 272,
      name: "Hindustan Times",
      title: "HT Media made it real.",
      txt: "At <b>Hindustan Times</b>, design became a real job, not just something I was learning on the side. For the first time, the things I designed shipped to people I’d never meet.",
      photos: [
        ["ht-desk", "Day 1 at HT"],
        ["ht-month", "One month at HT House"],
      ],
      pois: [[160, 90, "news", "Design became a real job here."]],
    },
    {
      id: "eazydiner",
      when: "Feb – Apr 2025",
      place: "New Delhi",
      logo: "logo-eazydiner",
      c: "#F4511E",
      at: [2640, 1400],
      lift: 150,
      name: "EazyDiner",
      title: "EazyDiner taught me to look beyond the screen.",
      txt: "I started noticing that good design wasn’t really about the interface. It was about what people <b>felt, understood, and did</b> because of it. That shift quietly changed the way I approached every product after that.",
      stats: [
        ["+41%", "payment success"],
        ["300+", "offers, ranked"],
      ],
      work: CS + "eazydiner",
      photos: [
        ["ed-live", "First project, live"],
        ["ed-office", "The office"],
        ["ed-meetup", "First event"],
      ],
      pois: [
        [150, 100, "ticket", "300+ offers, and the best one shown first."],
      ],
    },
    {
      id: "mmt",
      when: "Apr – Oct 2025",
      place: "Gurgaon",
      logo: "logo-mmt",
      c: "#E4262C",
      at: [3260, 1000],
      lift: 238,
      name: "MakeMyTrip",
      title: "Then everything got bigger at MakeMyTrip.",
      txt: "Millions of users. Complicated journeys. Tiny decisions that suddenly mattered a lot more. <b>MakeMyTrip</b> showed me what product design looked like at scale, and pushed me to think beyond individual screens.",
      stats: [
        ["4,500+", "bookings a day use it"],
        ["16 → 35%", "hotels replying"],
      ],
      work: CS + "requests",
      photos: [
        ["mmt-day1", "Day 1 at HQ"],
        ["mmt-view", "My desk view"],
      ],
      pois: [
        [160, 100, "bell", "Hotels now reply: 16% → 35%."],
        [-170, 110, "heart", "Swipr.AI: swipe right on a hotel."],
      ],
    },
    {
      id: "oyo",
      when: "Dec 2025",
      place: "Gurgaon",
      logo: "logo-oyo",
      c: "#DC402A",
      at: [3820, 1460],
      lift: 200,
      name: "OYO",
      title: "Then OYO, and the whole stay.",
      txt: "At <b>OYO</b>, a hospitality chain, I design the moments between booking a room and walking into it: <b>self check-in, room selection and cancellations</b>. For <b>Traum</b>, an OYO company, I redesigned the host dashboard.",
      stats: [
        ["500", "properties validated"],
        ["6,000+", "approved next"],
      ],
      photos: [
        ["oyo-floor", "The OYO floor"],
        ["oyo-building", "Spaze Palazo, by night"],
        ["oyo-prism-figma", "Designing PRISM"],
        ["oyo-prism-wall", "PRISM, live on the wall"],
      ],
      work: "traum",
      pois: [[160, 100, "key", "Self check-in, straight to your room."]],
    },
    {
      id: "lastlook",
      when: "2026",
      place: "On the App Store",
      logo: "logo-lastlook",
      c: "#9A6A3E",
      at: [4380, 940],
      lift: 190,
      name: "LastLook",
      title: "Then I built something of my own.",
      txt: "<b>LastLook</b> started as a problem I wanted to solve for myself: I kept forgetting my things. So I designed it, built it and launched it on iOS.",
      stats: [
        ["400+", "downloads"],
        ["10", "paying subscribers"],
        ["500K+", "organic views"],
      ],
      work: APP,
      photos: [
        ["ll-testflight", "First testers on TestFlight"],
        ["ll-builds", "15 builds to get it right"],
        ["ll-approved", "Approved for the App Store"],
      ],
      pois: [[160, 100, "rocket", "Idea to App Store, solo."]],
    },
    {
      id: "creator",
      when: "Always on",
      place: "Instagram & LinkedIn",
      icon: "camera",
      c: "#E1306C",
      at: [4940, 1260],
      lift: 150,
      name: "Creator corner",
      title: "And I share it all along the way.",
      txt: "On <b>Instagram and LinkedIn</b>, I share what I make: design, building, career, and a few things I’ve learned along the way.",
      share: true,
      photos: [
        ["cr-desk", "Pen, paper, then post"],
        ["cr-night", "Building, after hours"],
        ["cr-takes", "Take 9 of many"],
      ],
      pois: [
        [-90, 110, "in", "LinkedIn", LI, "#0A66C2"],
        [90, 110, "ig", "Instagram", IG, "#E1306C"],
      ],
    },
  ];
  const CS_SOON = ["lastlook", "campusx", "traum"]; // case studies still being written: never offered as "another story"
  const WORK = [
    {
      id: "coupon",
      bg: "radial-gradient(120% 80% at 15% 0%, #FFC9A8 0%, transparent 55%), radial-gradient(90% 70% at 100% 100%, #E8402A 0%, transparent 60%), linear-gradient(165deg, #FF9A6B, #F25A38)",
      glow: "#FF7A4F",
      logo: "logo-eazydiner",
      face: ["big", "+41%", "payment success"],
      name: "The Coupon Hunter",
      co: "EazyDiner · PayEazy",
      t: "#FFE3D6",
      c: "#EE5A2B",
      icon: "ticket",
      cs: CS + "eazydiner",
      status: "Live on app",
      pitch:
        "Finding the best coupon shouldn’t feel like a treasure hunt. I rebuilt the coupon tray so the best deal is waiting for you.",
      meta: [
        ["Role", "Led the end-to-end redesign"],
        ["Timeline", "Jan – Apr 2025, 4 months"],
        ["Team", "1 PM, 3 devs, 2 QA, Head of Product"],
      ],
      problem:
        "People came to PayEazy to get a discount while paying their bill. Only 36 of every 100 finished paying, and 40% dropped the moment they had to pick a payment mode. They wanted the deal, but couldn’t tell which coupon was the best one, or whether it had even applied.",
      did: [
        'Pulled real complaints to check the problem was real: "I just apply the first coupon I see."',
        "Filled a whiteboard with 40+ pain points and boiled them down to 5 core problems",
        "Studied 50+ apps, from Zomato and Swiggy to BookMyShow and District",
        "Went through 4 rounds: search and chips, bank sub-chips, tabs by card type, then the final tray",
        "Solved the Axis Bank puzzle (80+ card types) by asking for the first 8 digits of the card",
        "Put the single best coupon upfront, based on your payment method",
        "Ran a 3-hour handoff with the devs so the logic behind every decision shipped too",
      ],
      res: [
        ["+41%", "payment success, 34.6% → 45.6%"],
        ["+25%", "coupon application, 55.5% → 67%"],
        ["18 → 42%", "filter engagement"],
        ["+26%", "coupon tray opens"],
      ],
      shots: ["ed1", "ed2", "ed3", "ed4"],
    },
    {
      id: "traum",
      bg: "radial-gradient(90% 60% at 0% 0%, #FFD24D 0%, transparent 55%), radial-gradient(90% 70% at 100% 100%, #EE4B73 0%, transparent 60%), linear-gradient(165deg, #3AA6E0, #1667A8)",
      glow: "#3AA6E0",
      logo: "logo-traum",
      face: ["mid", "A score worth chasing.", "B2B host dashboard"],
      name: "The Visibility Game",
      co: "Traum · an OYO company",
      t: "#F4F4F2",
      c: "#1667A8",
      icon: "pin",
      cs: "",
      status: "Desktop & mobile web",
      pitch:
        "Turning a property dashboard into a system that tells owners what to do next, one score at a time.",
      meta: [
        ["Role", "Sole product designer"],
        ["Timeline", "1 month"],
        ["Platforms", "Desktop and mobile web"],
      ],
      problem:
        "Hosts couldn’t tell whether their listings were working, so they never bought add-ons and often missed renewals.",
      did: [
        "Reframed the brief around what hosts couldn’t see",
        "Designed a visibility score, almost half of it earned for free",
        "Iterated the page six times with business, product and engineering",
        "Shipped desktop and mobile, with seasonal skins",
      ],
      res: [],
      wins: [
        "A visibility score on every listing",
        "Next steps picked for each owner",
        "Clearer listing states",
      ],
      goals: [
        ["+5%", "engagement"],
        ["+3–4%", "renewals"],
      ],
      shots: [],
    },
    {
      id: "requests",
      bg: "radial-gradient(110% 70% at 10% 0%, #FF9A8C 0%, transparent 55%), radial-gradient(90% 80% at 100% 100%, #8E0D14 0%, transparent 60%), linear-gradient(165deg, #F2453D, #C8161E)",
      glow: "#EF3B35",
      logo: "logo-mmt",
      face: ["big", "2×", "hotel replies"],
      name: "The Request Rescue",
      co: "MakeMyTrip · Special Requests",
      t: "#FFE2DE",
      c: "#D7262B",
      icon: "bell",
      cs: CS + "requests",
      status: "Live on app & desktop",
      pitch:
        "Skip the calls, make it special, right in the app. Guests can ask for a late check-in or a birthday surprise, and hotels actually reply.",
      meta: [
        ["Role", "Product Design Intern"],
        ["Timeline", "Apr – Oct 2025"],
        ["Platforms", "App and desktop"],
      ],
      problem:
        "Only 16% of guests ever found Special Requests, and 84% of those dropped off mid-flow. Every request sat in one long list, and only 16% of guests ever heard back from the hotel. So people just called.",
      did: [
        "Gave Special Requests a clear entry point on the review page",
        "Split requests into groups you can scan, with a separate field for custom asks",
        "Iterated on the card until it was visible without pushing down the rest of the page",
        "Added Chat with Hotelier, so hotels can confirm requests in real time",
        "Carried the redesign over to desktop",
      ],
      res: [
        ["16 → 25%", "guests reaching the flow, in 2 weeks"],
        ["16 → 35%", "hotel response rate"],
        ["20 → 80%", "bookings with 2+ requests"],
        ["4,500+", "bookings a day use it"],
      ],
      shots: ["mmt1", "mmt2", "mmt3"],
    },
    {
      id: "swipr",
      bg: "radial-gradient(110% 80% at 0% 0%, #FFA6D2 0%, transparent 55%), radial-gradient(100% 80% at 100% 100%, #1F4FE0 0%, transparent 60%), linear-gradient(150deg, #FF5FA8, #7B6BFF 55%, #3868FF)",
      glow: "#9A6BFF",
      logo: "logo-mmt",
      face: ["mid", "Swipe right on your next stay.", "GenAI hotel search"],
      name: "Property Matchmaker",
      co: "MakeMyTrip · Swipr.AI",
      t: "#F1E6FF",
      c: "#5B5CF0",
      icon: "heart",
      cs: CS + "swipr",
      status: "Award holder",
      pitch:
        "Hotel hunting, but like a first date. Chat, swipe, and let GenAI find your match. No boring forms required.",
      meta: [
        ["Role", "Product designer"],
        ["Made at", "MakeMyTrip"],
        ["Recognition", "Award holder"],
      ],
      problem:
        "New users all see the same ranked list, whatever their taste. The top 5% of hotels drive 80% of bookings, yet people scroll through minutes of listings that don’t fit them. The data showed the more properties someone views, the more likely they book: 40% at 5 properties, 80% at 30.",
      did: [
        "Let people describe the stay they want in plain words",
        "Turned results into a swipe deck, right to shortlist and left to skip",
        "Used every swipe as feedback to sharpen the next cards",
        "Brought price, inclusions and cancellation policy to the front of each card",
      ],
      res: [
        ["40%", "faster to discovery (projected)"],
        ["65%", "more engagement with cards (projected)"],
        ["30%", "more accurate matches (projected)"],
        ["25%", "fewer search drop-offs (projected)"],
      ],
      shots: ["sw1", "sw2", "sw3"],
    },

    {
      id: "lastlook",
      bg: "radial-gradient(110% 70% at 15% 0%, #E2B98A 0%, transparent 55%), radial-gradient(90% 70% at 100% 100%, #3E2614 0%, transparent 60%), linear-gradient(165deg, #A8774B, #5E3B22)",
      glow: "#B8834F",
      logo: "logo-lastlook",
      face: ["mid", "FindMy, but for everything ↗", "Live on iOS"],
      name: "LastLook",
      co: "My own app · iOS",
      t: "#F6E7D4",
      c: "#9A6A3E",
      icon: "pin",
      cs: "https://apps.apple.com/in/app/lastlook-adhd-item-checklist/id6785531140",
      csLabel: "Get it on iOS",
      status: "On the App Store",
      pitch:
        "I kept forgetting where I left things. So I built an app. FindMy, but for everything you own.",
      meta: [
        ["Role", "Designer and builder"],
        ["Platform", "iOS"],
        ["Status", "Live on the App Store"],
      ],
      problem:
        "Keys, headphones, a tiffin, a laptop charger. The things we lose most aren’t the ones with trackers, and we only notice after we’ve left.",
      did: [
        "Link your things to the places you take them, like office, gym or college",
        "LastLook notices when you leave a place and reminds you what you carry",
        "Memory Insights turns that activity into patterns, like what you forget most",
        "Designed, built and shipped it myself",
      ],
      res: [
        ["Solo", "designed, built and shipped"],
        ["0 → 1", "idea to App Store"],
      ],
      shots: ["ll1", "ll2", "ll3", "ll4"],
    },
  ];
  const PROC = [
    ["Get the numbers", "Only 36 of 100 users paid.", "#FFD23F"],
    ["Hear real users", '"I just apply the first coupon I see."', "#9FD3FF"],
    ["Find the real problem", "40+ pain points, boiled down to 5.", "#FFB4A0"],
    ["Study the field", "50+ apps, from Zomato to BookMyShow.", "#D9CCFF"],
    ["Iterate, a lot", "4 rounds, each one tested.", "#BDEBC0"],
    ["Hand off properly", "A 3-hour deep dive with the devs.", "#FFD23F"],
    ["Measure it", "Payment success up 41%.", "#9FD3FF"],
  ];
  const img = (k) => `v2/s/${k}.webp`;

  /* ---------- smooth scroll ---------- */
  const lenis =
    !reduce &&
    window.Lenis &&
    innerWidth >= 860 &&
    !matchMedia("(pointer: coarse)").matches
      ? new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.9 })
      : null;
  const Y = () => (lenis ? lenis.scroll : window.scrollY);
  const HW = {};
  const goTo = (y, dur = 0) => {
    for (const k in HW) delete HW[k];
    return lenis
      ? lenis.scrollTo(
          y,
          dur
            ? { duration: dur, easing: (t) => 1 - Math.pow(1 - t, 4) }
            : { immediate: true, force: true },
        )
      : scrollTo({ top: y, behavior: dur && !reduce ? "smooth" : "auto" });
  };
  // once a scroll scene has played, its long scroll track folds away: it never replays, and scrolling back is quick
  const DONE = {};
  // scroll-linked scenes only move forward: scrolling up leaves them as they are,
  // and once you scroll back above a scene it resets and plays again on the way down
  const held = (k, y, resetAt) => {
    if (y <= resetAt || HW[k] === undefined) HW[k] = y;
    else HW[k] = Math.max(HW[k], y);
    return HW[k];
  };
  const top = (el) => el.getBoundingClientRect().top + window.scrollY;

  let vw = innerWidth,
    vh = innerHeight,
    mobile = vw < 860;
  // unlit words read a little brighter at night
  const DIMW = () =>
    document.documentElement.dataset.theme === "dark" ? 0.34 : 0.13;
  addEventListener("themechange", () => {
    lastQ = -1;
    llLit = -1;
  });

  /* =========================================================
     1 · THE VALLEY
     ========================================================= */
  const heroScrim = $("#heroScrim"),
    stage = $("#stage"),
    cam = $("#cam"),
    scene = $("#scene"),
    valley = $("#top");
  const layers = $$(".ly", scene).map((el) => ({ el, d: +el.dataset.d || 0 }));
  const chips = document.createElement("div"),
    heroCopy = $("#heroCopy"),
    places = document.createElement("div"),
    cue = $("#cue"),
    hint = $("#hint"),
    sheet = $("#sheet");
  const shade = $("#shade");
  const t0 = performance.now();
  let SW = 0,
    SH = 0,
    baseX = 0,
    baseY = 0,
    ax = 0.5,
    vTop = 0,
    vRange = 1,
    pV = 0;
  const cur = { x: 0, y: 0, s: 1 },
    ptr = { x: 0, y: 0, sx: 0, sy: 0 }; // the painting starts exactly where it rests: no intro zoom that would glide once loading ends
  let focusId = null,
    rate = 2;
  const tour = {
    llLit: null,
    e: null,
    ev: 0,
    cam: null,
    rate: 1,
    lit: false,
    spot: null,
  }; // the guided tour steers the valley through these
  // "scroll to fly in" appears 4s after the page opens (or at once, if loading took longer); it hides once you scroll and returns if you settle back at the top
  let cueT = 0;
  const cueArm = (wait = 1500) => {
    clearTimeout(cueT);
    cueT = setTimeout(() => {
      if (pV < 0.002 && !focusId && !document.hidden) cue.classList.add("idle");
    }, wait);
  };
  ["scroll", "wheel", "keydown", "touchstart"].forEach((ev) =>
    addEventListener(ev, () => cueArm(), { passive: true }),
  );
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) cueArm();
  });
  cueArm(Math.max(0, 4000 - performance.now()));

  /* the painting is a WebGL plate: a 4000px texture with mipmaps (a zoom stays sharp) and a hand-built depth map, so the pointer and the scroll move near things more than far ones */
  const AR = 2000 / 1126,
    PAR = [0, 0],
    FOC = [0.52, 0.58]; // no mouse parallax: the painting stays put under the pointer
  const EXT_D =
      "data:image/webp;base64,UklGRrYKAABXRUJQVlA4IKoKAABwZgCdASqAAdgAPpVAmUiztLYmLDZs8sASiWVulvU9/f/5wfXmwSr/27h2nwpGoJyfug0k7hWKKtux/09tvoBXPhK7s945fvqzTNfVQ+97wH//0f7ht/A//96XPg3/V48/hP/Ll0g2674I+IYv3Cthg558+YFZyXLZ7vAQjtS0Bx5y5o6xyubpi4p0fGcpBxHqQdGg87HGc231PnAvf6X0R/Wu46vd+w7Bbn2CBQMmwbhDxYbvGgbA7St7Snu3wxEYAsqsc2o76eDaR8n8uTXlXi1zzqdRrSq+bXH9EuU4K8tkdJNguZttaYtbHF8C//6WpofnfYQkuJamn/030HfrWMHZ6iONXYSoQkI2WcvpgKhdASk2aKCovHVSUIJYGutzj//++yE2gsAzRsnmkuKlqDEwsioeW1ZqOu+lcHwd6SPR3Q/SZFW6IbUJDbxAHkUv7ZL7nFG52M25mu/wY4WUMc4LlGXMQdBm464i0LUTb88W+DarFRcypTEGaXvLqXSHtzRM7JEUx32rsaSfWWP9zGPGKgIL8cTo0sAIhU9TcvPz96M+akOgd+SLCOKxUI8A2tpcLgfU4ug8/nvmEANOPq0LfBvlQvFitpxvQaR+sZGByoCOm1XmILhuG+A3zFU2LXBwwFs9UIGTUd8zpl0RV7C6J+f5gSCOq4x016fNMxysZ6VDelx+8fSRFa2NSFexkYpHBYXkRYEGbFjIY93nLy4dCj4A6Kfr7RJ6Rj79Y4BP/CwhQzf4xZcltg5DXg8nmiRI4y/798momwFkHtSVvBcANJXwF0D5djnsbtirDNbkxDjFFR6oFfTCWOH2jqUI/7u8ITncu4+jCt6HOwMM7Bp53fq4Ry3VUvQHBTqjd51pmHU7XXoCe1DJwSmKcZfugAk1sbUVlZ01besd+JMvxyWwuHv6oA9JdqjS8hOV3I5+zERSoo/33iRUDHOh/eHAFs6ndsNmP/PpZF/XWiUHHF7Z9JGRczfEBa2LI4Aez6q8cbXuLL1P+2kh34FVXE+luH5pncbmordgttpc2ull5JHSNVT5C+X2tjNP9FtgtxDou1s/5QMtY83L++dfWqqjC2nHFLt/fjbirAAA/tAo+znrR0F6ccW8etrvKTMGWvO+zAlxHbiqXCt1xfazcQMUP1eJz2JUN4MArG/kH7nPQIe016ZifesIhJOYzFTU+2asWdBQgDP+1+wxQ2Iv+BRr6MXRJZ4ljmS0DSl7D9cE8CqC2DzgrL4xfTfR8Ig/+j6K9OFR6fnaSoJ2uFBvxhgzLHL1WTnc6LjSyg6cb9pDzrnnpFzY898jZLuqOAkepJO0+P2xmH93E5XuzaJoQlG2Hpq7vANG09rLjnZW4J4M73tOVgAoqYL127u2VsZhnzbRYBmJdOFKXzgbr0hmRcGT0NHlMDBkOmAAYTMWECtkaR51UI0kKYEA8ygCXzgg6sX1t1pQgdUKLvA4gAu1tTkkJNqW+PY4nb8o+pgIhZ2J7Zr8ovLIL9tGa4fh1AW2yS9l5otCZuTz4x68qWWpLc+aoRvZCA/6uDyK+XzoS5xh90OIwDh6mneJolaX4zszcyCDqzWUYWfIOvUjZBHGlmkh/nnKrywhdamVqLS75tUeLzF9ZdyU+ssll3gHiEheNlN1EIdLY190vd/e94pc0nEWXLBgi4SFbrz3/cn2EFiEPQ4CR40R4fWbVM73dNOjYPllDIgeD76V5Lr6m7cimKlV1nC2sHvzfZ8MbPhvHbbDWeiVJFuFF2Mc24PxroZmgEvt5aOcu+STBp1r6Bj9R3AIKbPNMQcxwy+I4bYkQtmwYjLtDJJ125LekKOnE34kvFeERca728Hg9UIleuB4xYkAGJmKTl9S8KO/tXyGe2XWVvQJ5LAOiMGymvL/hwgDj7lsHcZX+qT6Dv9RF+pSTt/rtAFXwcUomoH12sSAX7vRcbsO+tVvcmnXD7PY35WCEMh3VJzg2NUPUSlpRv3K3VCn8VufsGFMs/OrC79GHbe1Jt3YL7U+VdL8AgqcbFcoBy9cxtOURDRkhhfog0F35IXlpRIlIq+qDWqiPpX8ZiV4+iC6PNF9GKvoRukYdEAv/7NEyjm2FpsLFcXSV2CQ7YxXXbAzX5ZMPYV7BGyxwu7MzKJ6JX9gQ4bZ9sTwR826p0jIeu1AcHv65CNh+0MCLMGu453XrVc1Y5ABKNFEn990kB/56Bg/bkk+en1/YV+bSbTZWDygggZ42yqpk5q6j7qkr7a2lcmx4xBOp8ZcuyrKhKhfLXraAyKulP3T2/3wwcnKtKzUjkhXfE6YGYW/TjWY6VSwGMg3OC3ghMNh43CKLtlvcFWG2oSJ99PNB9SoegPIuDbbqBK007klP9MKVzmYPQ8UzlRewoOmU/lREiIyYfRgRIT/OZ2K4kJJCjNF2wXBp+BTsfHW2pNJik1njOc5SsIqyRAt/gTywXdeSF/2J73Xyd5DJbJ+YUyhuclEZoEA1LvsUNn7LqWmKUE0+fgaQb7HT3NWtO5bf5aHWHjeoN+Sa2LQ1FGpvHlGRs4C272u45I5AXYWc+h5/PopffHtjeGxapwSPZ0gqI56VxQYEQvcKzNGdWxaJy9KeZWoMvROvgYJ49S6YK52uQfSPJDsLo8xE5D1iL15/qFFqlZZqvztghVpdfQ36yyjTi2/F9yE+dlfXMBulUItIXmE9NaYIr3z8xQAPWfjBDa0u8s+h1R71IpPINoUuiBSYjACxdgpVeeqUUwYOosi6GjFpmdsbe2DArK4XA7FMLZtwx3J7XmB7NZEprEZGiVCtQSLetQnN9k5JIEbFUW4GsQddhgufpAIaNWEHwtM4tZRwN0xsx1viIb2UcpO3uTEC8KB4B/xO687aSDzSWTfoy7XiDJuzuhRCVWBxQW6HlsAGCCPgIShHW0y+/dV42oJRYGyrsPB6jHBQwQsO24u4jYupZM8j8OPYy3uwhUnbZME7ndOyjwL4mEKSgLmxmb99n1U6TsbPFwou+J3tMG1R7k5M/eWmMIoWI6/407NtnTNFdydhnbJRtV7pzWxd8ymKvJbK4sylU19vYk+tsUfnO+xm9q0HbzOpWZRJkRA2nGmpfsAgYSr5/d+bQ4t9JUI3zC3NVwumikHqKWo7MOuhvwaHT8RC/ITSQx02Ahjf6KJP76Ix79Ze6y4Gm/Jpbsl5fTL34eHSage4NE6ooReTTyyXGvK00eJDbtITo2O0r/cgjGaWWBIWbgQ2EEiwk0j1NZQfPysFAaW7iVRNc9+gsrsYRKg5kjJ6MjcZXZQRC6NL38svxnqC3tBNhO1wXzzHNPvGlSIXhyDgKA8GMII7BkDRFRAxPhQbOqJeea1VGIKRAXq3uIWOR4x3xWTBrmi78Qjbs4e0iX7NrHMFAVGVut6lGbzjkOj1aCzdML9CCjrKFGsybxtJR2tj/SXIrzOWrtDCmqXuE5FBThOryNbvvsqAkvan1JUTqAK5kS2eFnRMlOYir4Cw2IF50anZKJTkIdSaULIfxXatLjA4qCzYKH2AHBLbxsSmsvw/Zgq7VQBx+UJLzsU+JJT8x97omm6vdDDigORPYHn0eix5blffCmfKFjKmXtsNEcnfq7FyfEJ5zydtb7qfaAO5b0XZQStVbP3V7+n4Xs53SQAAAA=",
    EXT_N =
      "data:image/webp;base64,UklGRg4JAABXRUJQVlA4IAIJAABwSQCdASqAAdgAPpVEnEqztbIrpxRb+rASiWVu2TjwBjYSPkZMfFZI3Od8Lzrp0ieJ6/y7xC6b96kmi35zhoYAP//o/3ET+Af/zvAf/naD/+8vuEf62tz1Jy36uxpfohnOdfdy1dVViAZkUT1chDECMsQhAXiqA9+Qd1dsz+jThf7umkFTIkehsdJUI3MKFWFfo9YWMpU3MNDkuvXnIGxN6nHpFSxNK65xl64O8Ud0/Zht30jUaOgAbuk/cQMKHFmVscu/TlFLNz9iLQ9YuyxbUqtz0D/GYqL5qBi/AiTgbeWxrRwahwHD04TKyHgl8/pk+qPGCfH7PWrZcbEA1kko/wT2Z2bZLMhZ5oEX394uRzUon0EsyuPgShh1JYKmiVj5/8nfUFhuVEdrrLZoYAJd2b16CNCeHfvh4gdnDm/u/3F0BgJ9A7BIyzM6UIR29EM76iP8u68DLkZ+vjt3UhuuHvU64fIC2CBGtEd5skOTEfZyYpg5NBd7vFvW7KUN3E2ySGf8UShBvc5/GLblMOgSB487y60PxGi+67LABNmzDUQ3N5JUKVxwBftkJMLc9PO0HfiOc6KS85+5RrrOtsIBWQgEeubMxkDamA/MJ4oaxnys1ImbjkLpRkfCdjZ7c4Yh5dyCaR0XgSjyovbeELCP/rflB7CqemPS9dQmhqAyumkiZO7siMZPxQqhThhOATQSIIv/T/ioyBIhrRvULlHr20DO4wT74PJKihj7vNhWv+qepZ9e+wftYhO4EpzWlKkT1I1nBz++Y1p2QfmpKrF5EWyIAAD+8v0IovULunAqAmsWMnj5dbOls+SE2PyUgv4l1dHbr8usVymf5TxKH04viW9jjEnOllmWQwCw5IiiB+GJ3FffaT+Cv3ThLaDSzSlDplVosXX91kT6wj89ox9IMCN0vBAO1o0Pck1z4plm0zwCkRNA35e71jgroo3JDgBnIa8bxbZ+4jZlL8toxrtyi0vnHP6ojCgeFQt/af1GLfQR/Kylwn9Y+t+LDvLeH5vu84PLmroSXzX3oCRleSi8uFwAjazBIURlvmVIpQdwYiS9fkyibYSE8bhMXYq8nojpwrH4Qo6apaYLVRQUniBUyRacZfHtiX4XmXuDDlLhY0e1EkkPAtva3tB2PhjrpBkPHymtPDZwCQpc+xlQ/EcSOQ34l+cTaQbmnFDC87ohM1Q4mLqBWI/4FBmcWSNfIoPWseJ+23heAVufNjAOzCoIBGdBE0mb1cx82REvs5z+fUn6D0xxXR/JAmfanIqz1IO/+FbvZgv4n+d+m+IwlhTRt0H782tr0hKpENNCMfUagCFzILCSNxYcPVJqbnSBn72lPgPkqOfKZJtIds8Xpk8rhN3cCoK9wedTDHbAy0yhiRv2lD7/BLm/Z4DDp+Bxc7+eqb3gNkQQ3nqkiu3N9M47nYvvOT2Qg3C0uEEd2aEWa/X2hDXDvzMXXBgJ6taztVgN1h79v2ELK2eySqYzMTRrjmMiY9D2NJITR7X4jwyPiYUzT9471Q9vwPnJhjrn4VnNkzSREW66z5e6WGBbXj9ZgmwgGqifzUaCAoAqc3oh7WbUQwKssifSu0FSRe9HFBpX3QKVfAAgF+WFTLbPnl6Owf0KLTH625R8RmAV0qB8WA4JSzPl6rK6ub0r4XbTLXY6tfOmD1qsTKuS75V8rIqaPbC9JEut2L2592fezGQMgOQBlcbtphKGPbf2jqC1TxVtLD2EF4vt4bf5TrIJCyg5x5ZPBuqAaZLi+pAa7n4xe/2cfdtxPBl0Oekg3UI1x56jp2b8qldtBI24wfOokxruptJTlp7J9x2hDRdZ6q1LFvej0mBzgExhzG00TFxktnePEX9nZIoFkpZIxf8TNXXAmtEn9lIZmj7QS1RIS3B+fzWm3jQKtVEiJfgZ6ZHQgcquOExo8jUm4BZSYfiILYMtviKUSQHeFZdcM5W1qM146wbLQiH9BBGHULZzB7fEIslA2XPh+i1JWyfwpcift/THAwsjyKg12UJ/G/tK380jmhp/pyzH5RXJe63/Pox0jJaK15hCUIIOjcD4uTfow51SVhzuIUuFqh+KxkNufwgzQxz/SuScdLGHRNV52N2xgbRpmOb692LGxFFT1jIRqjmbmuGN/2trDHXClXybO/1+D8UOpvZcQLe04SXCv7IqrdJ+4V5xcpp+PXn3H9w4JBLNjl9sKoAOdFy0zG8C0LnGCkGL1Ks/c3lmt9Hn6jQ7rWmMPCpfPyyjDVNbMSFdb7mDYH0fPQMaVFNF+2fhvN0ynSCpoBU5YyRw4HmeD6R41x7QtjOcm6p4iTfnoTFkhwqF3v4ocRd5lw/+axNHTS51buAPX2R+0dd5TUZ+7Qxh5a23y3MLt8azXzVesAIzHDjWFUPWBYlDuZ0MIrdHL1ZaHgEHymSHj6d86gr5ZjNfRL/89fBCJdE0YXiik4BsHy5nu2M99WM7w6Hg2d6Woy07QBCQippZER8a/2f5UntNPC9kb9P5MVM7D599YUY8EKXyJNkdPXKYmTribYxmBjpkScy5pvQ2kxYS/+v17U7LnlRXzRz5f9qVrEguWCUB8ABC62FzNm26V1CtcnBoDJrvofmQ5AsFm3Xx8b4kuUpQbd02wpymhPciV5U8Hy/UpJ+dUU9w3SrGBmsS8SXr/sGTGKPKHNVbesSKQlksUXoQRhXxwVoFT+tGtZcKYmjqGsBjueK4sbiLjBV+znio1y4V2Z4oq3cFvzysbFODMj/5h0Cc6IB/OBNQWPt/uihkozkPVC48A8W9245Ovdn/UG+elF+yOtjbFxufeEk4Q1mOXoEY6i+HxMboFxgHmJpGHtZzri76ANnxSHkZJ5PwIKERO0sLZMsIjHMlLqeT4ZfX/jkUlmKYlLTwqrDCOUkTg1wm0n24yx6JJQYTKzevxH/tF+3TGIlJMlMc5pw6rN3AUSZhXcha6P5viuC3UYv7ucW8T745yJ0Sooc3BAbYM4YtQSeX+KIAJAGuKDWii7ywhUO/0VcGb9SPLmpwbsatWf8LyIq1IY3lkpGNzJxLLcBGNnF9JlPYFwE7fRGbVbbnDSdAAA==";
  const SPOT = {
    nsut: [0.115, 0.41, 0.1, 0.13],
    oyo: [0.92, 0.31, 0.1, 0.12],
    mmt: [0.72, 0.45, 0.1, 0.085],
    eazydiner: [0.81, 0.67, 0.1, 0.09],
    me: [0.19, 0.76, 0.17, 0.17],
  };
  const glc = $("#glPlate");
  let lastDraw = [0, 0, 0],
    glKey = "",
    nightLoad = null,
    nightReady = false,
    nf = 0,
    gl = null,
    glU = null,
    glReady = false,
    fa = 0,
    hspot = SPOT.eazydiner;
  const gain = (e, d) => 1 + e * (0.02 + d * 0.12);
  // the painting's texture upload is heavy, so it starts once the headline has finished arriving (the plain image shows until then)
  setTimeout(function initGL() {
    if (matchMedia("(max-width: 859px)").matches) {
      addEventListener("resize", () => {
        if (!gl && innerWidth >= 860) initGL();
      });
    }
    let g;
    try {
      g = glc.getContext("webgl2", {
        antialias: false,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch (_) {}
    if (!g) return;
    const sh = (t, src) => {
      const o = g.createShader(t);
      g.shaderSource(o, src);
      g.compileShader(o);
      if (!g.getShaderParameter(o, g.COMPILE_STATUS))
        throw new Error(g.getShaderInfoLog(o));
      return o;
    };
    try {
      const pr = g.createProgram();
      g.attachShader(
        pr,
        sh(
          g.VERTEX_SHADER,
          `#version 300 es
in vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }`,
        ),
      );
      g.attachShader(
        pr,
        sh(
          g.FRAGMENT_SHADER,
          `#version 300 es
precision highp float;
uniform sampler2D uTex, uTexN, uDep, uExt, uExtN; uniform vec2 uRes, uSize, uOff; uniform vec3 uCam; uniform float uE, uDpr, uFocus, uNight, uDim; uniform vec4 uSpot;
out vec4 o;
const vec2 F = vec2(.52, .58);
float gn(float d) { return 1. + uE * (.02 + d * .12); }
void main() {
  vec2 css = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
  vec2 uv = ((css - uCam.xy) / uCam.z) / uSize;
  float edge = min(min(uv.x, 1. - uv.x), min(uv.y, 1. - uv.y));
  vec2 off = uOff * smoothstep(0., .05, edge);
  vec2 c = uv;
  for (int i = 0; i < 3; i++) { float d = texture(uDep, clamp(c, 0., 1.)).r; c = F + (uv - off * (d - .45) - F) / gn(d); }
  // past the painting's edge the picture folds back on itself (a mirror), so the strip is real painting that matches the edge exactly
  vec2 oo = max(max(-c, c - 1.), 0.);
  vec2 mc = 1. - abs(1. - mod(c, 2.));
  float od = max(oo.x, oo.y), bias = clamp(od * 40., 0., 2.6);
  vec3 col = textureLod(uTex, mc, bias).rgb;
  if (uNight > .001) col = mix(col, textureLod(uTexN, mc, bias).rgb, uNight);
  col *= 1. - .35 * smoothstep(0., .1, od);
  float m = 1. - smoothstep(.58, 1., length((c - uSpot.xy) / uSpot.zw));
  float l = dot(col, vec3(.299, .587, .114));
  vec3 dim = mix(vec3(l), col, .55) * uDim, lit = mix(vec3(l), col, 1.12) * 1.06;
  col = mix(col, mix(dim, lit, m), uFocus);
  o = vec4(col, 1.);
}`,
        ),
      );
      g.linkProgram(pr);
      if (!g.getProgramParameter(pr, g.LINK_STATUS))
        throw new Error(g.getProgramInfoLog(pr));
      g.useProgram(pr);
      g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
      g.bufferData(
        g.ARRAY_BUFFER,
        new Float32Array([-1, -1, 3, -1, -1, 3]),
        g.STATIC_DRAW,
      );
      const a = g.getAttribLocation(pr, "p");
      g.enableVertexAttribArray(a);
      g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
      glU = {};
      [
        "uTex",
        "uTexN",
        "uDep",
        "uExt",
        "uExtN",
        "uRes",
        "uSize",
        "uOff",
        "uCam",
        "uE",
        "uDpr",
        "uFocus",
        "uNight",
        "uSpot",
        "uDim",
      ].forEach((n) => (glU[n] = g.getUniformLocation(pr, n)));
      const load = (src, unit, mips) =>
        fetch(src)
          .then((r) => r.blob())
          .then((b) =>
            createImageBitmap(b, {
              imageOrientation: "none",
              premultiplyAlpha: "none",
            }),
          )
          .then((bm) => {
            const t = g.createTexture();
            g.activeTexture(g.TEXTURE0 + unit);
            g.bindTexture(g.TEXTURE_2D, t);
            g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, bm);
            g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
            g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
            g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
            if (mips) {
              g.generateMipmap(g.TEXTURE_2D);
              g.texParameteri(
                g.TEXTURE_2D,
                g.TEXTURE_MIN_FILTER,
                g.LINEAR_MIPMAP_LINEAR,
              );
              const an = g.getExtension("EXT_texture_filter_anisotropic");
              if (an)
                g.texParameterf(
                  g.TEXTURE_2D,
                  an.TEXTURE_MAX_ANISOTROPY_EXT,
                  Math.min(
                    8,
                    g.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT),
                  ),
                );
            } else
              g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
            bm.close && bm.close();
          });
      g.uniform1i(glU.uTex, 0);
      g.uniform1i(glU.uDep, 1);
      g.uniform1i(glU.uTexN, 2);
      g.uniform1i(glU.uExt, 3);
      g.uniform1i(glU.uExtN, 4);
      gl = g;
      Promise.all([
        load("v2/h/plate.webp", 0, true),
        load("v2/h/depth2.png", 1, false),
        load(EXT_D, 3, false),
        load(EXT_N, 4, false),
      ])
        .then(() => {
          // draw first, show the canvas under the page's own copy, and only then hide that copy: nothing changes on screen at the hand-over
          glReady = true;
          sizeGL();
          glKey = "";
          drawGL(lastDraw[0], lastDraw[1], lastDraw[2], 0.016);
          glc.classList.add("on");
          requestAnimationFrame(() =>
            requestAnimationFrame(() => scene.classList.add("gl")),
          );
          // the night painting loads once it is wanted (or a few seconds after the day one)
          const wantN = () => {
            if (nightLoad) return;
            nightLoad = load("v2/h/plate-night2.webp", 2, true)
              .then(() => {
                nightReady = true;
                glc.classList.add("nt");
              })
              .catch(() => {});
          };
          if (document.documentElement.dataset.theme === "dark") wantN();
          else
            setTimeout(
              () =>
                (window.requestIdleCallback || ((f) => f()))(wantN, {
                  timeout: 4000,
                }),
              8000,
            );
          addEventListener("themechange", () => {
            wantN();
            if (glReady && !mobile) {
              glKey = "";
              drawGL(lastDraw[0], lastDraw[1], lastDraw[2], 0.016);
            }
          });
        })
        .catch(() => {
          gl = null;
        });
    } catch (err) {
      console.warn("plate shader", err);
      gl = null;
    }
  }, 3300);
  function sizeGL() {
    const dpr = Math.max(
        1,
        Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(2.2e6 / (vw * vh))),
      ),
      w = Math.round(vw * dpr),
      h = Math.round(vh * dpr);
    if (glc.width !== w || glc.height !== h) {
      glc.width = w;
      glc.height = h;
      gl.viewport(0, 0, w, h);
      glKey = "";
    }
  }
  function drawGL(e, px, py, dt) {
    if (!gl || !glReady || mobile) return;
    const dpr = glc.width / vw;
    fa +=
      ((focusId || tour.lit ? 1 : 0) - fa) *
      (reduce ? 1 : clamp(dt * (tour.lit ? 2.4 : 3.2)));
    const nt =
      nightReady && document.documentElement.dataset.theme === "dark" ? 1 : 0;
    nf =
      reduce || document.startViewTransition
        ? nt
        : nf + (nt - nf) * clamp(dt * 3);
    lastDraw = [e, px, py];
    if (focusId && SPOT[focusId]) hspot = SPOT[focusId];
    else if (tour.lit && tour.spot) hspot = tour.spot;
    const key = [
      cur.x,
      cur.y,
      cur.s,
      SW,
      px,
      py,
      e,
      fa,
      nf,
      glc.width,
      glc.height,
      hspot[0],
      hspot[1],
    ]
      .map((v) => v.toFixed(3))
      .join();
    if (key === glKey) return;
    glKey = key; // nothing moved: leave the last picture on screen
    gl.uniform2f(glU.uRes, glc.width, glc.height);
    gl.uniform1f(glU.uDpr, dpr);
    gl.uniform3f(glU.uCam, cur.x, cur.y, cur.s);
    gl.uniform2f(glU.uSize, SW, SH);
    gl.uniform2f(
      glU.uOff,
      -px * PAR[0] * (1 - fa),
      -py * PAR[1] * (1 - fa) * (SW / SH),
    );
    gl.uniform1f(glU.uE, e);
    gl.uniform1f(glU.uFocus, fa);
    gl.uniform1f(glU.uNight, nf);
    gl.uniform4f(glU.uSpot, hspot[0], hspot[1], hspot[2], hspot[3]);
    gl.uniform1f(glU.uDim, tour.lit ? 0.46 : 0.86); // the tour's spotlight is a touch deeper, so the place she names really stands out
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  // short or narrow laptop windows: the headline block shrinks until it clears every place tag, so nothing ever sits on top of the words
  function fitCopy() {
    if (mobile || !heroCopy) {
      if (heroCopy) heroCopy.style.removeProperty("--hs");
      return;
    }
    const tags = $$(".pin[data-id]", scene)
      .filter((p) => !p.classList.contains("rpin"))
      .map((p) => {
        const b = $("b", p),
          x = baseX + (parseFloat(p.style.left) / 100) * SW,
          y = baseY + (parseFloat(p.style.top) / 100) * SH;
        return {
          l: x - b.offsetWidth / 2 - 8,
          r: x + b.offsetWidth / 2 + 8,
          t: y - b.offsetHeight - 30,
          b: y,
        };
      });
    let hs = 1;
    heroCopy.style.setProperty("--hs", 1);
    for (let i = 0; i < 8 && hs > 0.55; i++) {
      const o = (e) => ({
        l: heroCopy.offsetLeft + e.offsetLeft,
        t: heroCopy.offsetTop + e.offsetTop,
        r: heroCopy.offsetLeft + e.offsetLeft + e.offsetWidth,
        b: heroCopy.offsetTop + e.offsetTop + e.offsetHeight,
      });
      const boxes = [
        $(".hey", heroCopy),
        ...$$("h1 .ln > span", heroCopy),
        $(".sub", heroCopy),
      ]
        .filter((e) => e && e.offsetWidth)
        .map(o);
      if (
        !tags.some((t) =>
          boxes.some((r) => r.l < t.r && r.r > t.l && r.t < t.b && r.b > t.t),
        )
      )
        break;
      hs = Math.max(0.55, hs * 0.94);
      heroCopy.style.setProperty("--hs", hs.toFixed(3));
    }
  }
  function layoutValley() {
    // phones: the whole valley fits the width and sits above the places bar, so every place is in view
    // desktop shows the whole painting (nothing cropped); phones keep their own hero
    SW = mobile ? vw * 1.14 : Math.min(vw, vh * AR);
    SH = mobile ? (SW * 944) / 1680 : SW / AR;
    cam.style.width = SW + "px";
    cam.style.height = SH + "px";
    if (mobile) ax = clamp(ax, 0, 1);
    baseX = (vw - SW) * (mobile ? ax : 0.5);
    baseY = mobile
      ? vh -
        SH -
        (parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue("--navh"),
        ) || 92) *
          0.55
      : (vh - SH) * 0.5;
    if (gl) sizeGL();
    fitCopy();
    if (mobile && !cur.ok) cur.s = 1;
    vTop = top(valley);
    vRange = Math.max(1, valley.offsetHeight - vh);
    if (!cur.ok) {
      cur.x = baseX - (cur.s - 1) * SW * 0.5;
      cur.y = baseY - (cur.s - 1) * SH * 0.55;
      cur.ok = true;
    }
  }
  // a zoomed camera never shows past the painting; while the painting is smaller than the window it stays centred
  const fit = (v, size, lo) =>
    size >= lo ? Math.min(0, Math.max(lo - size, v)) : (lo - size) / 2;
  const clampCam = (o) => {
    o.x = fit(o.x, o.s * SW, vw);
    o.y = fit(o.y, o.s * SH, vh);
    return o;
  };
  function focusCam(id) {
    const r = $(`.hot[data-id="${id}"]`, scene);
    const fx = (parseFloat(r.style.left) + parseFloat(r.style.width) / 2) / 100,
      fy = (parseFloat(r.style.top) + parseFloat(r.style.height) / 2) / 100;
    const s = mobile ? 1.9 : 1.32,
      P = PLACES[id];
    const sx = mobile ? vw * 0.5 : P.side === "left" ? vw * 0.68 : vw * 0.32,
      sy = mobile ? vh * 0.2 : vh * 0.52;
    if (mobile)
      return {
        x: clamp(sx - s * fx * SW, vw - s * SW, 0),
        y: sy - s * fy * SH,
        s,
      };
    return clampCam({ x: sx - s * fx * SW, y: sy - s * fy * SH, s });
  }

  function fillSheet(id) {
    const P = PLACES[id],
      S = STOPS[P.j];
    sheet.style.setProperty("--c", P.c);
    $("#s-tag").textContent = P.tag;
    $("#s-t").textContent = P.t;
    $("#s-r").textContent = P.r;
    $("#s-l").textContent = P.h;
    $("#s-d").innerHTML = P.st.map((t) => `<p>${t}</p>`).join("");
    $("#s-d").hidden = !P.st.length;
    const fun = P.fun || [];
    $("#s-f").innerHTML = fun.length
      ? `<div class="sf-tabs" role="tablist">${fun.map(([t, c], k) => `<button type="button" role="tab" data-ft="${k}" style="--fc:${c}" aria-selected="${!k}">${t}</button>`).join("")}</div>` +
        fun
          .map(
            ([, c, items], k) =>
              `<ul class="sf-pane" data-fp="${k}" style="--fc:${c}"${k ? " hidden" : ""}>${items.map(([b, t]) => `<li><b>${b}</b><span>${t}</span></li>`).join("")}</ul>`,
          )
          .join("")
      : "";
    $("#s-f").hidden = !fun.length;
    $("#s-n").innerHTML = P.n
      .map(([b, s]) => `<li><b>${b}</b><span>${s}</span></li>`)
      .join("");
    const ph = P.photos || (S && S.photos) || [];
    $("#s-p").innerHTML = ph.length
      ? `<p>Gallery</p><div style="--n:${ph.length}">${ph.map(([src, cap], k) => `<button type="button" class="jc-ph" data-sg="${k}" aria-label="Open photo: ${cap}" style="--r:${[-3, 2, -1.5][k % 3]}deg"><span class="ph${src ? "" : " empty"}">${src ? `<img src="${img(src)}" alt="" loading="lazy">` : `<svg viewBox="0 0 24 24">${ICONS.camera}</svg>`}</span><small>${cap}</small></button>`).join("")}</div>`
      : "";
    $("#s-p").hidden = !ph.length;
    $("#s-n").hidden = !P.n.length;
    const cta = P.links
      ? `<a class="s-link" href="${LI}" target="_blank" rel="noopener"><i style="background:#0A66C2"><svg viewBox="0 0 24 24">${ICONS.in}</svg></i>LinkedIn</a><a class="s-link" href="${IG}" target="_blank" rel="noopener"><i style="background:linear-gradient(45deg,#F58529,#DD2A7B,#8134AF)"><svg viewBox="0 0 24 24">${ICONS.ig}</svg></i>Instagram</a><a class="s-link" href="mailto:hello@jameschugh.com"><i style="background:#EA4335"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="#fff" stroke-width="2"/><path d="M3.5 6.5L12 13l8.5-6.5" fill="none" stroke="#fff" stroke-width="2"/></svg></i>Gmail</a>`
      : P.cs
        ? `<button type="button" class="btn btn-ink s-cta" data-case="${P.cs}">${P.csL} <span aria-hidden="true">→</span></button>`
        : P.mail
          ? `<a class="btn btn-ink s-cta" href="${P.mail}">${P.csL} <span aria-hidden="true">↗</span></a>`
          : "";
    $("#s-row").innerHTML = cta;
    $("#s-row").hidden = !cta;
  }

  function focus(id) {
    if (!PLACES[id] || pV > 0.04) {
      if (PLACES[id]) {
        goTo(vTop);
        setTimeout(() => focus(id), 900);
      }
      return;
    }
    if (focusId === id) return;
    stage.classList.add("still");
    focusId = id;
    rate = 3;
    moved = 0;
    focusAt = performance.now();
    clearTimeout(leaveT);
    leaveT = 0;
    fillSheet(id);
    sheet.classList.toggle("left", PLACES[id].side === "left");
    sheet.classList.add("on");
    scene.classList.add("focusing");
    layers.forEach((L) => {
      const on = L.el.dataset.id === id;
      L.el.classList.toggle("on", on);
      L.el.classList.toggle("lift", on);
    });
    $$(".pin, #places button").forEach((b) =>
      b.classList.toggle("on", b.dataset.id === id),
    );
    heroCopy.style.opacity = 0;
    hint.style.opacity = 0;
    chips.style.opacity = 0;
  }
  function unfocus() {
    if (!focusId) return;
    stage.classList.remove("still");
    focusId = null;
    rate = 2.6;
    sheet.classList.remove("on");
    scene.classList.remove("focusing");
    layers.forEach((L) => L.el.classList.remove("on", "lift"));
    $$(".pin, #places button").forEach((b) => b.classList.remove("on"));
    heroCopy.style.opacity = "";
    hint.style.opacity = "";
    chips.style.opacity = "";
  }
  let hoverT = 0,
    leaveT = 0;
  $$(".hot, .pin:not(.rpin)", scene).forEach((el) => {
    const pinFor = $(`.pin[data-id="${el.dataset.id}"]`, scene);
    el.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse") pinFor.classList.add("hov");
    });
    el.addEventListener("pointerleave", () => pinFor.classList.remove("hov"));
    el.addEventListener("click", () => focus(el.dataset.id));
  });
  let moved = 0,
    lmx = null,
    lmy = null,
    focusAt = 0;
  stage.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    lmx = e.clientX;
    lmy = e.clientY;
  });
  places.id = "places";
  places.className = "places";
  places.setAttribute("aria-label", "Places in the valley");
  places.innerHTML = Object.entries(PLACES)
    .map(
      ([id, P]) =>
        `<button type="button" data-id="${id}" style="--c:${P.c}">${id === "me" ? "Me" : P.t.replace(/,.*/, "")}</button>`,
    )
    .join("");
  stage.appendChild(places);
  $$("#places button").forEach((b) =>
    b.addEventListener("click", () =>
      focusId === b.dataset.id ? unfocus() : focus(b.dataset.id),
    ),
  );
  $("#s-x").addEventListener("click", unfocus);
  // the mouse wheel over an open card scrolls the card, and never the page behind it
  sheet.addEventListener(
    "wheel",
    (e) => {
      const up = e.deltaY < 0,
        top = sheet.scrollTop <= 0,
        end = sheet.scrollTop + sheet.clientHeight >= sheet.scrollHeight - 1;
      if ((up && top) || (!up && end)) e.preventDefault();
    },
    { passive: false },
  );
  sheet.addEventListener("click", (e) => {
    const ft = e.target.closest("[data-ft]");
    if (ft) {
      const k = ft.dataset.ft;
      $$("[data-ft]", sheet).forEach((b) =>
        b.setAttribute("aria-selected", b === ft),
      );
      $$("[data-fp]", sheet).forEach((u) => (u.hidden = u.dataset.fp !== k));
      return;
    }
    const w = e.target.closest("[data-walk]");
    if (w) {
      unfocus();
      walkTo(+w.dataset.walk);
      return;
    }
    const g = e.target.closest("[data-sg]");
    if (g && focusId) {
      const P = PLACES[focusId];
      openLB(
        P.j,
        +g.dataset.sg,
        P.photos && {
          c: P.c,
          when: P.tag,
          place: "off the clock",
          title: "That’s me",
          photos: P.photos,
        },
      );
      return;
    }
    const c = e.target.closest("[data-case]");
    if (c) openCaseAt(c.dataset.case, c);
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") unfocus();
  });
  stage.addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse") {
      ptr.x = (e.clientX / vw) * 2 - 1;
      ptr.y = (e.clientY / vh) * 2 - 1;
    }
  });
  stage.addEventListener("click", (e) => {
    if (focusId && !e.target.closest(".hot, .pin, .sheet, .places")) unfocus();
  });
  // phones: the portrait painting gets its own place pins, pinned to the buildings in it
  (() => {
    const ov = document.createElement("div");
    ov.className = "ph-pins";
    const SPOTS = [
      ["nsut", 15, 51, "l"],
      ["mmt", 89, 52, "r"],
      ["oyo", 92, 35, "r"],
      ["eazydiner", 84, 64, "r"],
      ["me", 21, 66.5, "l"],
    ];
    ov.innerHTML = SPOTS.map(([id, x, y, a]) => {
      const p = $(`.pin[data-id="${id}"]`, scene);
      if (!p) return "";
      const c = p.cloneNode(true);
      $$(".hint", c).forEach((h) => h.remove());
      c.classList.add("ph-pin");
      if (id === "mmt") {
        const b = $("b", c),
          t = [...b.childNodes]
            .reverse()
            .find((n) => n.nodeType === 3 && n.textContent.trim());
        if (t) t.textContent = "MMT";
      }
      if (a) c.classList.add(a);
      c.style.left = x + "%";
      c.style.top = y + "%";
      return c.outerHTML;
    }).join("");
    $(".ph-hero", stage).after(ov);
    $$(".ph-pin[data-id]", ov).forEach((b) =>
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        focusId === b.dataset.id ? unfocus() : focus(b.dataset.id);
      }),
    );
    // a pin never sits on the headline or its subtitle: if it would, it hangs below its spot instead
    const clear = () => {
      const t = $(".hero-copy", stage);
      if (!t || innerWidth >= 860) return;
      const lim = t.getBoundingClientRect().bottom + 6;
      $$(".ph-pin", ov).forEach((p) => {
        p.classList.remove("down");
        if (p.dataset.id === "oyo" || p.getBoundingClientRect().top < lim)
          p.classList.add("down");
      });
      // and never under the bottom nav: on real phones the browser bars and home bar push the nav up over the lowest pins
      const nav = [...document.querySelectorAll("nav")].find((n) => {
        const r = n.getBoundingClientRect();
        return r.height && r.top > innerHeight * 0.6;
      });
      const floor =
        (nav ? nav.getBoundingClientRect().top : innerHeight - 92) - 12;
      $$(".ph-pin", ov).forEach((p) => {
        p.style.translate = "";
        const r = p.getBoundingClientRect(),
          over = r.bottom - floor,
          dx = Math.round(
            Math.min(0, innerWidth - 10 - r.right) + Math.max(0, 10 - r.left),
          );
        if (over > 0 || dx)
          p.style.translate = `${dx}px ${over > 0 ? -Math.ceil(over) : 0}px`;
      });
    };
    addEventListener("resize", clear);
    addEventListener("load", clear);
    setTimeout(clear, 900);
    setTimeout(clear, 2000);
    if (window.visualViewport) visualViewport.addEventListener("resize", clear);
  })();

  // mobile: drag to look around
  let drag0 = null;
  stage.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" && mobile && !focusId)
      drag0 = { x: e.clientX, ax };
  });
  stage.addEventListener("pointermove", (e) => {
    if (drag0) {
      ax = clamp(drag0.ax - (e.clientX - drag0.x) / Math.max(1, SW - vw));
      baseX = (vw - SW) * ax;
    }
  });
  addEventListener("pointerup", () => (drag0 = null));
  setTimeout(() => stage.classList.add("ready"), 4700);
  if (!hoverable)
    hint.innerHTML = hint.innerHTML.replace("click a place", "tap a place");

  function frameValley(dt, y) {
    pV = mobile ? 0 : clamp((y - vTop) / vRange);
    if (focusId && pV > 0.04) unfocus();
    const e0 = ss(pV);
    tour.ev =
      tour.e != null
        ? tour.e
        : tour.back && Math.abs(tour.ev - e0) > 0.002
          ? tour.ev + (e0 - tour.ev) * clamp(dt * 2.4)
          : ((tour.back = false), e0); // after a tour, the valley eases home instead of jumping
    const e = tour.ev;
    rate += ((focusId ? 3 : 2.2) - rate) * clamp(dt);
    const T =
      tour.cam || (focusId ? focusCam(focusId) : { x: baseX, y: baseY, s: 1 });
    const k = reduce ? 1 : 1 - Math.exp(-dt * (tour.cam ? tour.rate : rate));
    cur.x += (T.x - cur.x) * k;
    cur.y += (T.y - cur.y) * k;
    cur.s += (T.s - cur.s) * k;
    ptr.sx += (ptr.x - ptr.sx) * clamp(dt * 1.6);
    ptr.sy += (ptr.y - ptr.sy) * clamp(dt * 1.6);
    const intro = reduce
      ? 0
      : 1 - ss(clamp((performance.now() - t0 - 200) / 2000));

    // only touch the DOM when something actually moved, so an idle hero costs nothing
    const ct = `translate3d(${cur.x.toFixed(2)}px, ${cur.y.toFixed(2)}px, 0) scale(${cur.s.toFixed(4)})`;
    if (ct !== frameValley.ct) {
      frameValley.ct = ct;
      cam.style.transform = ct;
      cam.style.setProperty("--ps", Math.pow(cur.s, -0.75).toFixed(3));
    }
    const fl = pV > 0.03;
    if (fl !== frameValley.fl) {
      frameValley.fl = fl;
      cam.classList.toggle("flying", fl);
    }
    // fly-through: each layer grows around the valley's focal point by depth; foreground flies out
    const px = reduce ? 0 : ptr.sx,
      py = reduce ? 0 : ptr.sy;
    // the DOM layers (pins, hot areas, the gramophone) ride the same depth maths as the shader, so they stay glued to their buildings
    for (const L of layers) {
      const d = L.d,
        sc = gain(e, d),
        k = (d - 0.45) * (1 - fa);
      const lt = `translate3d(${(-px * PAR[0] * k * SW).toFixed(1)}px, ${(-py * PAR[1] * k * SW).toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
      if (lt !== L.t) {
        L.t = lt;
        L.el.style.transform = lt;
      }
    }
    drawGL(e, px, py, dt);
    const t = range(pV, 0.02, 0.3);
    heroCopy.style.transform = `translate3d(0, ${(-t * vh * 0.35).toFixed(1)}px, 0)`;
    if (!focusId) heroCopy.style.opacity = (1 - t * 1.2).toFixed(3);
    heroScrim.style.opacity = focusId ? 0 : Math.max(0, 1 - t * 1.2).toFixed(3);
    places.style.opacity =
      pV > 0.002 ? (1 - range(pV, 0.0, 0.08)).toFixed(3) : "";
    places.style.pointerEvents = pV > 0.06 ? "none" : "";
    if ((pV > 0.002 || focusId) && cue.classList.contains("idle"))
      cue.classList.remove("idle");
    shade.style.opacity = range(pV, 0.25, 0.65).toFixed(3);
    if (!focusId) {
      const fo = 1 - range(pV, 0.0, 0.12);
      chips.style.opacity = pV > 0.002 ? fo.toFixed(3) : "";
      hint.style.opacity = pV > 0.002 ? fo.toFixed(3) : "";
    }
  }

  /* =========================================================
     2 · HOW I GOT HERE
     ========================================================= */
  const tell = $("#tell"),
    tellBox = $("#tellBox"),
    story = $("#story"),
    svgD = $("#doodles");
  const words = [],
    marks = [];
  (function split(node, mark) {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const f = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((tok) => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) {
            f.appendChild(document.createTextNode(tok));
            return;
          }
          const s = document.createElement("span");
          s.className = "w";
          s.textContent = tok;
          f.appendChild(s);
          words.push({ el: s, mark });
        });
        n.replaceWith(f);
      } else if (n.classList && n.classList.contains("hl")) {
        const m = { el: n, last: 0, dd: n.dataset.dd, paths: [] };
        marks.push(m);
        split(n, m);
      }
    });
  })(tell, null);
  words.forEach((w, i) => {
    if (w.mark) w.mark.last = i;
  });
  const stickies = $$(".sticky", tellBox);
  let sTop = 0,
    sRange = 1;

  const rnd = (
    (a) => () =>
      (a = (a * 16807) % 2147483647) / 2147483647
  )(7);
  function roughEllipse(cx, cy, rx, ry) {
    let d = "";
    const n = 36,
      turns = 1.12,
      st = -0.4;
    for (let i = 0; i <= n; i++) {
      const t = st + (i / n) * Math.PI * 2 * turns,
        j = 1 + (rnd() - 0.5) * 0.06 + (i / n) * 0.05;
      const x = cx + Math.cos(t) * rx * j,
        y = cy + Math.sin(t) * ry * j;
      d += (i ? " L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
    }
    return d;
  }
  function buildDoodles() {
    const B = tellBox.getBoundingClientRect();
    svgD.innerHTML = "";
    svgD.setAttribute("viewBox", `0 0 ${B.width} ${B.height}`);
    const add = (d, color, w, m) => {
      const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
      p.setAttribute("d", d);
      p.setAttribute("stroke", color);
      p.setAttribute("stroke-width", w);
      svgD.appendChild(p);
      const L = p.getTotalLength();
      p.style.strokeDasharray = L;
      p.style.strokeDashoffset = L;
      m.paths.push({ p, L });
    };
    const rectOf = (m) => {
      const rs = [...m.el.getClientRects()];
      const r = rs[rs.length - 1];
      return {
        x: r.left - B.left,
        y: r.top - B.top,
        w: r.width,
        h: r.height,
        first: rs[0],
      };
    };
    marks.forEach((m) => {
      m.paths = [];
      const r = rectOf(m);
      if (m.dd === "circle") {
        const rs = [...m.el.getClientRects()];
        const x0 = Math.min(...rs.map((q) => q.left)) - B.left,
          x1 = Math.max(...rs.map((q) => q.right)) - B.left,
          y0 = Math.min(...rs.map((q) => q.top)) - B.top,
          y1 = Math.max(...rs.map((q) => q.bottom)) - B.top;
        add(
          roughEllipse(
            (x0 + x1) / 2,
            (y0 + y1) / 2,
            (x1 - x0) / 2 + 18,
            (y1 - y0) / 2 + 12,
          ),
          "#FF6B4A",
          4,
          m,
        );
      } else if (m.dd === "gear") {
        const cx = r.x + r.w + 8,
          cy = r.y - 6,
          R = Math.max(14, r.h * 0.28);
        let d = "";
        for (let i = 0; i <= 48; i++) {
          const t = (i / 48) * Math.PI * 2,
            rr = R * (i % 6 < 3 ? 1 : 0.78);
          d +=
            (i ? " L" : "M") +
            (cx + Math.cos(t) * rr).toFixed(1) +
            " " +
            (cy + Math.sin(t) * rr).toFixed(1);
        }
        add(d, "#13233A", 3, m);
        add(roughEllipse(cx, cy, R * 0.35, R * 0.35), "#13233A", 3, m);
      } else if (m.dd === "under") {
        const y = r.y + r.h - 2;
        let d = `M${r.x} ${y}`;
        const seg = 26;
        for (let x = r.x; x < r.x + r.w; x += seg)
          d += ` q ${seg / 2} ${(x / seg) % 2 ? 9 : -9} ${seg} 0`;
        add(d, "#13233A", 3.5, m);
      } else if (m.dd === "stars" && !mobile) {
        const sx = r.x + r.w + 14,
          sy = r.y + 4,
          star = (x, y, s) =>
            `M${x} ${y - s}L${x} ${y + s}M${x - s} ${y}L${x + s} ${y}M${x - s * 0.6} ${y - s * 0.6}L${x + s * 0.6} ${y + s * 0.6}M${x + s * 0.6} ${y - s * 0.6}L${x - s * 0.6} ${y + s * 0.6}`;
        add(star(sx + 10, sy + 6, 13), "#FF6B4A", 3.5, m);
        add(star(sx + 36, sy - 16, 8), "#2F7FD8", 3, m);
        add(star(sx + 4, sy - 24, 6), "#13233A", 2.5, m);
      } else if (m.dd === "scribble" && !mobile) {
        const y = r.y + r.h * 0.98;
        add(
          `M${r.x - 6} ${y} C ${r.x + r.w * 0.3} ${y + 10}, ${r.x + r.w * 0.6} ${y - 6}, ${r.x + r.w + 8} ${y + 4} M${r.x + 4} ${y + 12} C ${r.x + r.w * 0.4} ${y + 18}, ${r.x + r.w * 0.7} ${y + 6}, ${r.x + r.w} ${y + 14}`,
          "#FF6B4A",
          3.5,
          m,
        );
      }
    });
  }
  // phones: a reveal starts when its block comes into view and plays on its own, the scroll never holds it
  const PLAY = {};
  function playIn(el, k, ms) {
    if (!PLAY[k]) {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.8 && r.bottom > 0) PLAY[k] = performance.now();
      else return 0;
    }
    return clamp((performance.now() - PLAY[k]) / ms);
  }
  function layoutStory() {
    sTop = top(story);
    sRange = Math.max(1, story.offsetHeight - vh);
    const dk =
      Math.round(tellBox.offsetWidth) +
      "x" +
      Math.round(tellBox.offsetHeight) +
      ":" +
      words.length;
    if (dk !== layoutStory.dk) {
      layoutStory.dk = dk;
      buildDoodles();
      lastQ = -1;
    }
  }
  let lastQ = -1;
  function frameStory(y) {
    const q = playIn(tell, "st", 2800);
    if (Math.abs(q - lastQ) < 0.001) return;
    lastQ = q;
    const lit = q * words.length * 1.05;
    const b0 = DIMW();
    words.forEach((w, i) => {
      w.el.style.opacity = (b0 + (1 - b0) * clamp(lit - i)).toFixed(3);
    });
    marks.forEach((m) => {
      const on = lit >= m.last + 1;
      m.el.classList.toggle("on", on);
      const t = clamp((lit - m.last - 1) / 3);
      m.paths.forEach((P, k) => {
        const tt = clamp(t * m.paths.length - k);
        P.p.style.strokeDashoffset = (P.L * (1 - ss(tt))).toFixed(1);
      });
    });
    stickies.forEach((s) => {
      if (q >= +s.dataset.at) s.classList.add("in");
    });
    const mh = $("#moveHint");
    if (q > 0.8 && !mh.classList.contains("in")) placeHint();
    mh.classList.toggle("in", q > 0.8);
  }
  // "these notes move" sits on the left edge of the yellow note, pointing into it
  function placeHint() {
    const mh = $("#moveHint"),
      note = stickies[0];
    if (!mh || !note) return;
    mh.style.left = note.offsetLeft - mh.offsetWidth + 16 + "px";
    mh.style.top =
      note.offsetTop + note.offsetHeight * 0.72 - mh.offsetHeight / 2 + "px";
  }
  addEventListener("resize", () => {
    if ($("#moveHint").classList.contains("in")) placeHint();
  });
  function draggable(el, onMove) {
    let s = null;
    el.addEventListener("pointerdown", (e) => {
      if (e.target.closest("a, button")) return;
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      el.classList.add("drag");
      const cs = getComputedStyle(el);
      s = {
        x: e.clientX,
        y: e.clientY,
        tx: parseFloat(cs.getPropertyValue("--tx")) || 0,
        ty: parseFloat(cs.getPropertyValue("--ty")) || 0,
      };
      el.style.zIndex = ++draggable.z;
    });
    el.addEventListener("pointermove", (e) => {
      if (!s) return;
      el.style.setProperty("--tx", s.tx + e.clientX - s.x + "px");
      el.style.setProperty("--ty", s.ty + e.clientY - s.y + "px");
      el.dataset.moved = 1;
      onMove && onMove();
    });
    const end = () => {
      s = null;
      el.classList.remove("drag");
    };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
  }
  draggable.z = 10;
  stickies.forEach((s) => {
    draggable(s);
    s.addEventListener(
      "pointerdown",
      () => $("#moveHint").classList.add("done"),
      { once: true },
    );
  });
  $$(".item", $("#desk")).forEach((el) => {
    el.style.transform =
      "translate(var(--tx,0), var(--ty,0)) rotate(var(--r,0deg))";
    draggable(el);
    if (el.classList.contains("vinyl")) {
      let d0 = null;
      el.addEventListener("pointerdown", (e) => {
        d0 = [e.clientX, e.clientY];
      });
      el.addEventListener("pointerup", (e) => {
        if (e.target.closest("a, button")) return;
        if (d0 && Math.hypot(e.clientX - d0[0], e.clientY - d0[1]) < 6)
          el.classList.toggle("ask");
        d0 = null;
      });
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          el.classList.toggle("ask");
        }
      });
      $(".vn-x", el).addEventListener("click", () =>
        el.classList.remove("ask"),
      );
    }
    if (el.classList.contains("mag"))
      el.addEventListener("pointerdown", () => {
        el.classList.remove("wig");
        void el.offsetWidth;
        el.classList.add("wig");
      });
  });

  /* =========================================================
     3 · THE JOURNEY (a map you discover)
     ========================================================= */
  const journey = $("#journey"),
    jTrack = $("#jTrack"),
    mapview = $("#mapview"),
    world3 = $("#world3"),
    mapArt = $("#mapArt"),
    jcard = $("#jcard"),
    jcIn = $("#jcIn"),
    compass = $("#compass"),
    needle = $("#needle"),
    meTip = $("#meTip"),
    polsEl = $("#pols");
  const N = STOPS.length,
    MW = 4720,
    MH = 3900;
  // the route is a heart: it starts at the tip, climbs the Delhi lobe, crosses the river, and comes home down the Gurgaon side
  const HX = MW / 2,
    HY = 1780,
    HKX = 110,
    HKY = 100;
  const heartAt = (t) => [
    HX + 16 * Math.sin(t) ** 3 * HKX,
    HY -
      (13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)) *
        HKY,
  ];
  const heartPts = Array.from({ length: 721 }, (_, k) =>
    heartAt(Math.PI + (2 * Math.PI * k) / 720),
  );
  const heartLen = [0];
  for (let k = 1; k < heartPts.length; k++)
    heartLen.push(
      heartLen[k - 1] +
        Math.hypot(
          heartPts[k][0] - heartPts[k - 1][0],
          heartPts[k][1] - heartPts[k - 1][1],
        ),
    );
  const heartPoint = (f) => {
    const L = f * heartLen[heartLen.length - 1];
    let k = 1;
    while (k < heartLen.length - 1 && heartLen[k] < L) k++;
    const a = heartPts[k - 1],
      b = heartPts[k],
      u = (L - heartLen[k - 1]) / Math.max(1e-6, heartLen[k] - heartLen[k - 1]);
    return [
      Math.round(a[0] + (b[0] - a[0]) * u),
      Math.round(a[1] + (b[1] - a[1]) * u),
    ];
  };
  const HEART_F = [0.075, 0.15, 0.23, 0.31, 0.39, 0.61, 0.7, 0.79, 0.88];
  STOPS.forEach((st, i) => {
    st.at = heartPoint(HEART_F[i]);
  });
  const heartD =
    "M" +
    heartPts.map((p) => p[0].toFixed(1) + " " + p[1].toFixed(1)).join("L");
  const jHead = $("#jHead"),
    jFade = $("#jFade");
  let spot, spotG;
  const spotC = { x: STOPS[0].at[0], y: STOPS[0].at[1] };
  let jCar = false,
    jpos = -1,
    jposT = -1,
    jdrag = false,
    jIdx = -1;
  const holeR = STOPS.map(() => 0);
  let jTop = 0,
    jRange = 1,
    carve,
    casing,
    ghost,
    fogPath,
    holes = [],
    pathLen = 0,
    stopL = [],
    jmarks = [],
    pois = [],
    lastCard = -2,
    heading = 0,
    polFor = -2;
  const mrand = (
    (a) => () =>
      (a = (a * 16807) % 2147483647) / 2147483647
  )(42);
  const blob = (cx, cy, rx, ry, amp, seed) => {
    let d = "";
    for (let a = 0; a <= 64; a++) {
      const t = (a / 64) * Math.PI * 2,
        w =
          1 +
          amp *
            (Math.sin(3 * t + seed) * 0.6 +
              Math.sin(5 * t + seed * 2) * 0.3 +
              Math.sin(8 * t + seed) * 0.1);
      d +=
        (a ? "L" : "M") +
        (cx + Math.cos(t) * rx * w).toFixed(1) +
        " " +
        (cy + Math.sin(t) * ry * w).toFixed(1);
    }
    return d + "Z";
  };
  const grad = (c) =>
    `linear-gradient(145deg, color-mix(in srgb, ${c} 55%, #fff), ${c})`;
  (function drawMap() {
    const FONT = "Bricolage Grotesque, sans-serif",
      LAND = "#FDFCF9",
      PARK = "#CDE8C4",
      PARK2 = "#BEDCA0",
      WATER = "#AAD3F2",
      WATER_E = "#86C1EA";
    let h = `<defs><radialGradient id="hole"><stop offset="0" stop-color="#000"/><stop offset=".35" stop-color="#000"/><stop offset=".7" stop-color="#777"/><stop offset="1" stop-color="#fff"/></radialGradient>
      <mask id="fogMask" maskUnits="userSpaceOnUse" x="-900" y="-900" width="${MW + 1800}" height="${MH + 1800}"><rect x="-900" y="-900" width="${MW + 1800}" height="${MH + 1800}" fill="#fff"/>
      <path id="fogPath" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="260" stroke-linecap="round" stroke-linejoin="round"/>${STOPS.map((_, i) => `<circle id="hole${i}" r="0" fill="url(#hole)"/>`).join("")}</mask>
      <radialGradient id="spotG" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="820"><stop offset="0" stop-color="${LAND}" stop-opacity="0"/><stop offset=".4" stop-color="${LAND}" stop-opacity="0"/><stop offset="1" stop-color="${LAND}" stop-opacity=".86"/></radialGradient>
      <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EAF3FD"/><stop offset="1" stop-color="#C9DDF2"/></linearGradient></defs>`;
    h += `<rect x="-3000" y="-3000" width="${MW + 6000}" height="${MH + 6000}" fill="${LAND}"/>`;
    // two cities: a tight street grid with building footprints between the streets
    const CITIES = [
      [HX - 1050, HY + 150, 1380],
      [HX + 1050, HY + 150, 1380],
    ];
    h += `<defs><radialGradient id="cityG"><stop offset="0" stop-color="#ECE8E1"/><stop offset=".8" stop-color="#EEEAE3"/><stop offset="1" stop-color="${LAND}" stop-opacity="0"/></radialGradient>${CITIES.map(([cx, cy, R], k) => `<clipPath id="cityC${k}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath>`).join("")}</defs>`;
    const ST = 150,
      AR = 600,
      dens = (x, y) =>
        Math.max(
          ...CITIES.map(
            ([cx, cy, R]) => 1 - Math.hypot(x - cx, y - cy) / (R * 1.25),
          ),
        );
    let bld = "",
      minor = "",
      major = "";
    for (let x0 = -ST * 2; x0 < MW + ST * 2; x0 += ST)
      for (let y0 = -ST * 2; y0 < MH + ST * 2; y0 += ST) {
        const dn = dens(x0 + ST / 2, y0 + ST / 2);
        if (mrand() > 0.12 + dn * 0.95) continue;
        const n =
            dn < 0.2 ? 1 : mrand() < 0.35 ? 1 : 2 + Math.floor(mrand() * 2),
          m = 18;
        for (let q = 0; q < n; q++) {
          const w = (ST - m * 2) / (n > 2 ? 2 : n) - 6,
            hh = n > 2 ? (ST - m * 2) / 2 - 6 : ST - m * 2 - mrand() * 40;
          const bx = x0 + m + (n > 2 ? (q % 2) * (w + 12) : q * (w + 12)),
            by = y0 + m + (n > 2 ? Math.floor(q / 2) * (hh + 12) : 0);
          if (mrand() < 0.9)
            bld += `<rect x="${bx.toFixed(0)}" y="${by.toFixed(0)}" width="${Math.max(10, w).toFixed(0)}" height="${Math.max(10, hh).toFixed(0)}" rx="4"/>`;
        }
      }
    for (let g = -ST * 2; g <= Math.max(MW, MH) + ST * 2; g += ST) {
      const isA = g % AR === 0;
      const seg =
        (g <= MW + ST * 2 ? `M${g} -400V${MH + 400}` : "") +
        (g <= MH + ST * 2 ? `M-400 ${g}H${MW + 400}` : "");
      if (isA) major += seg;
      else minor += seg;
    }
    CITIES.forEach(([cx, cy, R]) => {
      major += `M${cx - R} ${cy - R * 0.7}L${cx + R} ${cy + R * 0.8}`;
    });
    // the grid fades out softly at the edges of the map, so it never ends in a hard line
    h += `<defs><radialGradient id="edgeG" cx=".5" cy=".5" r=".62"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient><mask id="edgeM" maskUnits="userSpaceOnUse" x="-400" y="-400" width="${MW + 800}" height="${MH + 800}"><rect x="-400" y="-400" width="${MW + 800}" height="${MH + 800}" fill="url(#edgeG)"/></mask></defs>
      <g mask="url(#edgeM)"><g fill="#E3DED5">${bld}</g>
      <path d="${minor}" fill="none" stroke="#E2DDD3" stroke-width="12"/><path d="${minor}" fill="none" stroke="#FFFFFF" stroke-width="8"/>
      <path d="${major}" fill="none" stroke="#DCD5C9" stroke-width="22"/><path d="${major}" fill="none" stroke="#FFFFFF" stroke-width="16"/></g>`;
    // parks and water, flat like a real map
    [
      [HX - 1020, HY + 820, 300, 140],
      [HX + 1000, HY - 60, 280, 160],
      [520, 520, 360, 190],
      [MW - 520, 560, 340, 180],
      [560, MH - 420, 380, 160],
      [MW - 560, MH - 380, 360, 150],
      [HX - 1500, HY + 380, 170, 110],
      [HX + 1420, HY + 700, 190, 110],
    ].forEach(([cx, cy, rx, ry], k) => {
      h += `<path d="${blob(cx, cy, rx, ry, 0.1, k * 1.7)}" fill="${PARK}"/>`;
    });
    h += `<path d="${blob(HX - 1000, HY - 80, 230, 120, 0.1, 3)}" fill="${WATER}"/>`;
    // the river splits Delhi from Gurgaon, right down the middle
    const river = `M${HX - 40} -300 C ${HX + 70} 500, ${HX - 70} 1300, ${HX} 2100 S ${HX + 60} 3200, ${HX - 20} ${MH + 400}`;
    h += `<path d="${river}" fill="none" stroke="${WATER}" stroke-width="80" stroke-linecap="round"/>`;
    // the expressway between the two cities
    const main = `M-300 ${HY + 420} C ${MW * 0.25} ${HY + 360}, ${MW * 0.5} ${HY + 480}, ${MW * 0.75} ${HY + 400} S ${MW + 200} ${HY + 380}, ${MW + 400} ${HY + 420}`;
    h += `<path d="${main}" fill="none" stroke="#EDC458" stroke-width="30" stroke-linecap="round"/><path d="${main}" fill="none" stroke="#FCDE86" stroke-width="24" stroke-linecap="round"/>`;
    h += `<g transform="translate(${HX - 260} ${HY + 420})"><rect x="-30" y="-14" width="60" height="28" rx="6" fill="#fff" stroke="#E4B847" stroke-width="2.5"/><text y="7" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="17" fill="#8A6A1E">NH48</text></g>`;
    // the route runs on a road of its own
    h += `<path d="${heartD}" fill="none" stroke="#DCD5C9" stroke-width="34" stroke-linejoin="round"/><path d="${heartD}" fill="none" stroke="#FFFFFF" stroke-width="27" stroke-linejoin="round"/>`;
    // labels: quiet grey with a paper halo, like a real map
    h += `<g font-family="${FONT}" font-weight="700" fill="#8C9096" stroke="${LAND}" stroke-width="10" paint-order="stroke" stroke-linejoin="round" letter-spacing="14" text-anchor="middle" font-size="46"><text x="${HX - 1000}" y="${HY + 250}">NEW DELHI</text><text x="${HX + 1000}" y="${HY + 250}">GURGAON</text></g>`;
    h += `<g font-family="${FONT}" font-weight="600" font-size="22" fill="#6E9FCB" text-anchor="middle"><text x="${HX - 1000}" y="${HY - 72}">Blue Lake</text></g>`;
    window.__mapRoads = { main, river };
    // ---- the trail
    const d = heartD;
    // ---- landmarks, drawn flat in the map's own style
    const box = (x, y, w, hh, dd, f, sd, rf) => {
      const dx = dd * 0.55,
        dy = -dd * 0.4;
      return `<path d="M${x} ${y - hh}h${w}v${hh}h${-w}z" fill="${f}"/><path d="M${x + w} ${y - hh}l${dx} ${dy}v${hh}l${-dx} ${-dy}z" fill="${sd}"/><path d="M${x} ${y - hh}l${dx} ${dy}h${w}l${-dx} ${-dy}z" fill="${rf}"/>`;
    };
    const wins = (x, y, cols, rows, cw, ch, gx, gy, c) => {
      let o = "";
      for (let i = 0; i < cols; i++)
        for (let j = 0; j < rows; j++)
          o += `<rect x="${x + i * (cw + gx)}" y="${y + j * (ch + gy)}" width="${cw}" height="${ch}" rx="2" fill="${c}"/>`;
      return o;
    };
    const tree = (x, y, r = 16, c = "#8CC26C") =>
      `<rect x="${x - 2}" y="${y - 6}" width="4" height="12" fill="#8B6B45"/><circle cx="${x}" cy="${y - r}" r="${r}" fill="${c}"/><circle cx="${x - r * 0.35}" cy="${y - r * 1.2}" r="${r * 0.5}" fill="#A9D48A"/>`;
    const pad = (x, y, rx = 170, ry = 58, c = "#EADFC8") =>
      `<rect x="${x - rx}" y="${y - ry * 0.9}" width="${rx * 2 + 30}" height="${ry * 1.5}" rx="22" fill="${c}" stroke="#DDCFB3" stroke-width="3"/><rect x="${x - 18}" y="${y + ry * 0.6}" width="36" height="34" fill="#F4EEE2"/>`;
    const logoSign = (src, cx, cy, sz, post) =>
      `${post ? `<rect x="${cx - 2.5}" y="${cy + sz / 2}" width="5" height="${post}" fill="#6B7280"/>` : ""}<clipPath id="lc-${src}"><rect x="${cx - sz / 2}" y="${cy - sz / 2}" width="${sz}" height="${sz}" rx="${sz * 0.24}"/></clipPath><rect x="${cx - sz / 2 - 5}" y="${cy - sz / 2 - 5}" width="${sz + 10}" height="${sz + 10}" rx="${sz * 0.3}" fill="#fff" stroke="#E6DCC8" stroke-width="2"/><image href="${img(src)}" x="${cx - sz / 2}" y="${cy - sz / 2}" width="${sz}" height="${sz}" clip-path="url(#lc-${src})" preserveAspectRatio="xMidYMid slice"/>`;
    const house = (x, y, w, hh, wall, roof, win) =>
      `<rect x="${x}" y="${y - hh}" width="${w}" height="${hh}" fill="${wall}"/><path d="M${x - 10} ${y - hh + 2}L${x + w / 2} ${y - hh - w * 0.42}L${x + w + 10} ${y - hh + 2}z" fill="${roof}"/>` +
      wins(x + 12, y - hh + 14, 2, 1, 22, 20, w - 70, 0, win) +
      `<rect x="${x + w / 2 - 12}" y="${y - 32}" width="24" height="32" rx="3" fill="${roof}"/>`;
    // ---- places: clean front-view illustrations, one soft palette, no blocky extrusions
    const gnd = (x, y, w) =>
      `<ellipse cx="${x}" cy="${y + 3}" rx="${w / 2}" ry="${Math.max(10, w * 0.075)}" fill="#3A2A12" opacity=".09"/>`;
    const tr = (x, y, s = 1, c = "#7DB968") =>
      `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="-24" width="6" height="24" rx="3" fill="#8A6A48"/><circle cy="-42" r="21" fill="${c}"/><circle cx="-8" cy="-49" r="8" fill="#fff" opacity=".2"/></g>`;
    const bush = (x, y, s = 1) =>
      `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="-8" rx="17" ry="10" fill="#8AC474"/><ellipse cx="-5" cy="-12" rx="6" ry="3.5" fill="#fff" opacity=".22"/></g>`;
    const grid = (x, y, cols, rows, w, h, gx, gy, c, r = 2.5, hi = false) => {
      let o = "";
      for (let a = 0; a < cols; a++)
        for (let b = 0; b < rows; b++) {
          const X = x + a * (w + gx),
            Y = y + b * (h + gy);
          o += `<rect x="${X}" y="${Y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
          if (hi)
            o += `<path d="M${X + 3} ${Y + h - 3}L${X + w - 3} ${Y + 3}" stroke="#fff" stroke-width="1.6" opacity=".45"/>`;
        }
      return o;
    };
    const arches = (x, y, n, w, h, gap, c) => {
      let o = "";
      for (let a = 0; a < n; a++) {
        const X = x + a * (w + gap);
        o += `<path d="M${X} ${y + h}V${y + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${y + h}z" fill="${c}"/>`;
      }
      return o;
    };
    const LM = {
      jee: (x, y) =>
        gnd(x, y, 330) +
        tr(x - 170, y, 1.05) +
        tr(x + 175, y, 0.9, "#8CC66F") +
        bush(x - 118, y) +
        bush(x + 125, y, 0.9) +
        `<rect x="${x - 135}" y="${y - 82}" width="270" height="82" rx="4" fill="#D66C4E"/><rect x="${x - 141}" y="${y - 90}" width="282" height="11" rx="3" fill="#B4513A"/>` +
        arches(x - 120, y - 70, 4, 18, 28, 12, "#FCEBD6") +
        arches(x + 29, y - 70, 4, 18, 28, 12, "#FCEBD6") +
        grid(x - 120, y - 30, 4, 1, 18, 18, 12, 0, "#FCEBD6") +
        grid(x + 29, y - 30, 4, 1, 18, 18, 12, 0, "#FCEBD6") +
        `<rect x="${x - 30}" y="${y - 178}" width="60" height="178" rx="3" fill="#E3805F"/><rect x="${x + 16}" y="${y - 178}" width="14" height="178" fill="#C8654A"/>` +
        `<path d="M${x - 38} ${y - 178}L${x} ${y - 226}L${x + 38} ${y - 178}z" fill="#9C4430"/><rect x="${x - 38}" y="${y - 182}" width="76" height="8" rx="2" fill="#B4513A"/>` +
        `<circle cx="${x}" cy="${y - 146}" r="16" fill="#FFF8EC" stroke="#9C4430" stroke-width="3"/><path d="M${x} ${y - 155}v9h7" stroke="#13233A" stroke-width="2.6" fill="none" stroke-linecap="round"/>` +
        arches(x - 11, y - 118, 1, 22, 34, 0, "#FCEBD6") +
        `<path d="M${x - 16} ${y}V${y - 26}a16 16 0 0 1 32 0V${y}z" fill="#6E2C1F"/><rect x="${x - 50}" y="${y - 4}" width="100" height="6" rx="2" fill="#EADCC6"/>` +
        `<path d="M${x} ${y - 226}v-26" stroke="#6E2C1F" stroke-width="3"/><path d="M${x} ${y - 252}h24l-6 7 6 7h-24z" fill="#FFD23F"/>`,
      app: (x, y) =>
        gnd(x, y, 250) +
        tr(x - 120, y, 0.95) +
        bush(x + 108, y) +
        `<rect x="${x - 82}" y="${y - 104}" width="164" height="104" rx="6" fill="#F1ECFB"/><rect x="${x - 90}" y="${y - 116}" width="180" height="16" rx="6" fill="#7B5CD6"/>` +
        `<rect x="${x - 64}" y="${y - 84}" width="82" height="58" rx="6" fill="#2B2140"/><rect x="${x - 54}" y="${y - 76}" width="62" height="40" rx="3" fill="#B8A8FF"/>` +
        `<circle cx="${x - 38}" cy="${y - 62}" r="5" fill="#F24E1E"/><circle cx="${x - 26}" cy="${y - 62}" r="5" fill="#1ABCFE"/><circle cx="${x - 14}" cy="${y - 62}" r="5" fill="#0ACF83"/><rect x="${x - 44}" y="${y - 50}" width="40" height="5" rx="2.5" fill="#fff" opacity=".7"/>` +
        `<rect x="${x + 30}" y="${y - 66}" width="34" height="66" rx="5" fill="#7B5CD6"/><circle cx="${x + 56}" cy="${y - 34}" r="2.5" fill="#FFD23F"/>` +
        `<g transform="translate(${x} ${y - 150})"><circle r="16" fill="#FFE27A"/><rect x="-7" y="14" width="14" height="10" rx="3" fill="#B8A8FF"/><path d="M-26 -14l-8-6M26 -14l8-6M0 -26v-9M-30 4h-9M30 4h9" stroke="#FFC21A" stroke-width="3.4" stroke-linecap="round"/></g>` +
        `<circle cx="${x + 88}" cy="${y - 7}" r="8" fill="#fff" stroke="#D8D0EC" stroke-width="2"/><path d="M${x + 83} ${y - 9}l6 3M${x + 86} ${y - 3}l5-6" stroke="#C8BFE3" stroke-width="1.6"/>`,
      iitd: (x, y) =>
        gnd(x, y, 360) +
        tr(x - 190, y, 1.05) +
        tr(x + 195, y, 0.95, "#8CC66F") +
        bush(x - 150, y, 0.9) +
        bush(x + 152, y, 0.9) +
        `<rect x="${x - 160}" y="${y - 66}" width="320" height="66" rx="4" fill="#F1EBDD"/><rect x="${x - 166}" y="${y - 74}" width="332" height="10" rx="3" fill="#CFC4AC"/>` +
        grid(x - 146, y - 56, 10, 1, 12, 34, 16, 0, "#5B7FA8", 2, true) +
        grid(x + 42, y - 56, 4, 1, 12, 34, 16, 0, "#5B7FA8", 2, true) +
        `<rect x="${x - 44}" y="${y - 160}" width="88" height="160" rx="4" fill="#E7DFCD"/><rect x="${x - 50}" y="${y - 168}" width="100" height="10" rx="3" fill="#CFC4AC"/>` +
        grid(x - 32, y - 146, 4, 4, 12, 18, 8, 10, "#5B7FA8", 2, true) +
        grid(x - 34, y - 44, 5, 1, 6, 44, 11, 0, "#D9CFB8", 2) +
        `<g transform="translate(${x} ${y - 196})"><circle r="22" fill="#2E9E6B"/><path d="M-7 8h14M-5 14h10M0 -10a10 10 0 0 0-5 18h10a10 10 0 0 0-5-18z" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>` +
        `<ellipse cx="${x}" cy="${y + 26}" rx="120" ry="12" fill="#A6D38C" opacity=".6"/>`,
      ht: (x, y) =>
        gnd(x, y, 260) +
        tr(x - 125, y, 0.95) +
        bush(x + 118, y) +
        `<rect x="${x - 118}" y="${y - 74}" width="74" height="74" rx="4" fill="#F3EEE3"/>` +
        grid(x - 108, y - 64, 3, 3, 14, 14, 9, 8, "#9CB7D6", 2) +
        `<defs><linearGradient id="htG" x1="0" x2="1"><stop offset="0" stop-color="#3A7BC4"/><stop offset="1" stop-color="#1F4E8A"/></linearGradient></defs>` +
        `<rect x="${x - 46}" y="${y - 236}" width="92" height="236" rx="5" fill="url(#htG)"/>` +
        grid(x - 34, y - 222, 4, 11, 12, 12, 8, 8, "#BFD9F2", 2) +
        `<rect x="${x - 58}" y="${y - 270}" width="116" height="36" rx="8" fill="#fff"/><text x="${x}" y="${y - 244}" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="22" fill="#1E4E86" letter-spacing="1">HT</text>` +
        `<rect x="${x - 16}" y="${y - 30}" width="32" height="30" rx="3" fill="#163A66"/>`,
      eazydiner: (x, y) =>
        gnd(x, y, 300) +
        tr(x - 155, y) +
        tr(x + 158, y, 0.9, "#8CC66F") +
        `<rect x="${x - 115}" y="${y - 104}" width="230" height="104" rx="5" fill="#FFF4E6"/><rect x="${x - 121}" y="${y - 112}" width="242" height="13" rx="4" fill="#F4511E"/>` +
        `<rect x="${x - 98}" y="${y - 62}" width="72" height="46" rx="4" fill="#FFD9A8"/><rect x="${x + 26}" y="${y - 62}" width="72" height="46" rx="4" fill="#FFD9A8"/><rect x="${x - 17}" y="${y - 58}" width="34" height="58" rx="4" fill="#7A3A1E"/>` +
        `<g>${Array.from({ length: 11 }, (_, k) => `<rect x="${x - 110 + k * 20}" y="${y - 88}" width="20" height="16" fill="${k % 2 ? "#fff" : "#F4511E"}"/>`).join("")}<path d="M${x - 110} ${y - 72}${"q10 9 20 0".repeat(11)}" fill="#F4511E"/></g>` +
        [
          [-70, "#FFB38A"],
          [70, "#F4511E"],
        ]
          .map(
            ([d, c]) =>
              `<g transform="translate(${x + d} ${y + 34})"><rect x="-2" y="-30" width="4" height="30" fill="#6B4A2E"/><path d="M-24 -28q24 -20 48 0z" fill="${c}"/><ellipse rx="15" ry="5" fill="#D8C4A4"/></g>`,
          )
          .join("") +
        logoSign("logo-eazydiner", x, y - 146, 44, 22),
      mmt: (x, y) =>
        gnd(x, y, 290) +
        tr(x - 140, y) +
        bush(x + 130, y) +
        `<defs><linearGradient id="mmtG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D9EAFB"/><stop offset="1" stop-color="#8FB7E3"/></linearGradient></defs>` +
        `<rect x="${x - 110}" y="${y - 42}" width="220" height="42" rx="4" fill="#EEF3F9"/><rect x="${x - 26}" y="${y - 34}" width="52" height="34" rx="3" fill="#6E93BE"/>` +
        `<rect x="${x - 70}" y="${y - 206}" width="140" height="170" rx="6" fill="url(#mmtG)"/><rect x="${x + 44}" y="${y - 206}" width="26" height="170" fill="#7FA6CF" opacity=".55"/>` +
        grid(x - 58, y - 194, 5, 8, 16, 12, 6, 7, "#F4F9FF", 2) +
        logoSign("logo-mmt", x, y - 236, 48, 14),
      oyo: (x, y) =>
        gnd(x, y, 270) +
        tr(x - 132, y, 0.95) +
        tr(x + 135, y, 0.85, "#8CC66F") +
        `<rect x="${x - 84}" y="${y - 186}" width="168" height="186" rx="6" fill="#FFFFFF"/><rect x="${x + 60}" y="${y - 186}" width="24" height="186" fill="#EFEAE3"/><rect x="${x - 90}" y="${y - 194}" width="180" height="12" rx="4" fill="#E9E2D8"/>` +
        Array.from(
          { length: 4 },
          (_, r) =>
            grid(x - 66, y - 174 + r * 34, 4, 1, 22, 20, 12, 0, "#F4CBC3", 3) +
            `<path d="M${x - 70} ${y - 150 + r * 34}h140" stroke="#DC402A" stroke-width="3" stroke-linecap="round"/>`,
        ).join("") +
        `<rect x="${x - 38}" y="${y - 44}" width="76" height="9" rx="4" fill="#DC402A"/><rect x="${x - 16}" y="${y - 35}" width="32" height="35" rx="3" fill="#8E2A1B"/>` +
        logoSign("logo-oyo", x, y - 224, 46, 14),
      lastlook: (x, y) =>
        gnd(x, y, 230) +
        tr(x - 118, y, 0.95) +
        bush(x + 112, y) +
        `<rect x="${x - 50}" y="${y - 196}" width="100" height="196" rx="22" fill="#2B2118"/><rect x="${x - 42}" y="${y - 184}" width="84" height="172" rx="15" fill="#F6DCB9"/><rect x="${x - 14}" y="${y - 192}" width="28" height="7" rx="3.5" fill="#2B2118"/>` +
        `<rect x="${x - 30}" y="${y - 70}" width="60" height="9" rx="4.5" fill="#D9B98E"/><rect x="${x - 22}" y="${y - 54}" width="44" height="9" rx="4.5" fill="#E6CCA6"/>` +
        logoSign("logo-lastlook", x, y - 124, 50) +
        `<g transform="translate(${x + 78} ${y - 6})"><path d="M0 0C0 0 -24 -32 -24 -52a24 24 0 0 1 48 0c0 20 -24 52 -24 52z" fill="#9A6A3E"/><circle cy="-53" r="9" fill="#fff"/></g>`,
      creator: (x, y) =>
        gnd(x, y, 250) +
        tr(x + 125, y, 0.9, "#8CC66F") +
        `<rect x="${x - 78}" y="${y - 98}" width="156" height="98" rx="6" fill="#FFEAF1"/><rect x="${x - 86}" y="${y - 110}" width="172" height="15" rx="6" fill="#E1306C"/>` +
        `<rect x="${x - 60}" y="${y - 80}" width="74" height="50" rx="6" fill="#2B1D26"/><path d="M${x - 29} ${y - 66}v22l18-11z" fill="#fff"/>` +
        `<rect x="${x + 28}" y="${y - 62}" width="32" height="62" rx="5" fill="#E1306C"/>` +
        `<g transform="translate(${x - 118} ${y})"><path d="M0 -58v58M-12 0l12 -16 12 16" stroke="#13233A" stroke-width="3" fill="none"/><circle cy="-80" r="22" fill="none" stroke="#FFE08A" stroke-width="7"/><circle cy="-80" r="22" fill="#FFF6CC" opacity=".35"/></g>`,
    };
    let lmH = "",
      rtH = "";
    STOPS.forEach((st, i) => {
      rtH += `<circle class="ripple" id="rip${i}" cx="${st.at[0]}" cy="${st.at[1] - 60}" r="90" fill="none" stroke="${st.c}" stroke-width="6"/>`;
      lmH += `<g class="lm" id="lm${i}">${LM[st.id](st.at[0], st.at[1] - 40)}</g>`;
    });
    // start and finish flags
    h += `<g font-family="${FONT}" font-weight="800" font-size="22"><g transform="translate(${HX - 70} ${HY + 1720})"><path d="M0 0v-70" stroke="#13233A" stroke-width="4"/><path d="M0 -70h54l-10 14 10 14h-54z" fill="#FF6B4A"/><text x="8" y="-49" fill="#fff" font-size="16">2021</text></g>
      <g transform="translate(${HX + 40} ${HY + 1720})"><path d="M0 0v-70" stroke="#13233A" stroke-width="4"/><path d="M0 -70h70l-10 14 10 14h-70z" fill="#4285F4"/><text x="8" y="-49" fill="#fff" font-size="16">NOW</text></g></g>`;
    rtH += `<path id="ghostPath" d="${d}" fill="none" stroke="#4285F4" stroke-opacity=".8" stroke-width="3.5" stroke-dasharray="1 9" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`;
    rtH += `<path id="casing" d="${d}" fill="none" stroke="#1A5FD0" stroke-width="15" stroke-linecap="round"/><path id="carve" d="${d}" fill="none" stroke="#4285F4" stroke-width="10" stroke-linecap="round"/>`;
    mapArt.setAttribute("viewBox", `0 0 ${MW} ${MH}`);
    mapArt.innerHTML = h;
    // the base map is drawn once into a bitmap (per theme), so moving the camera only slides an image and never repaints thousands of shapes
    (function bakeMap() {
      const DARK = {
        fill: {
          "#FDFCF9": "#1C1C1C",
          "#E3DED5": "#262626",
          "#CDE8C4": "#1E2B22",
          "#AAD3F2": "#1A2733",
          "#fff": "#2A2D32",
          "#8C9096": "#8A9099",
          "#6E9FCB": "#8A9099",
          "#8A6A1E": "#C9B27A",
        },
        stroke: {
          "#E2DDD3": "#17181A",
          "#DCD5C9": "#17181A",
          "#FFFFFF": "#333333",
          "#AAD3F2": "#1A2733",
          "#EDC458": "#5C4A1F",
          "#FCDE86": "#7A6328",
          "#FDFCF9": "#1C1C1C",
          "#E4B847": "#7A6328",
        },
      };
      const svgFor = (dark) => {
        let b = h.replace(
          /<defs><radialGradient id="hole">[\s\S]*?<\/defs>/,
          "",
        );
        if (dark) {
          const keep = [];
          b = b.replace(
            /<mask[\s\S]*?<\/mask>/g,
            (m) => (keep.push(m), `@@M${keep.length - 1}@@`),
          );
          b = b.replace(/(fill|stroke)="(#[0-9A-Fa-f]{3,6})"/g, (m, a, c) => {
            const t = DARK[a][c] || DARK[a][c.toUpperCase()];
            return t ? `${a}="${t}"` : m;
          });
          b = b.replace(/@@M(\d+)@@/g, (m, i) => keep[+i]);
        }
        // decode the svg straight at the bitmap size: a full-size decode is ~75MB and can kill a phone's tab
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MW} ${MH}" width="${Math.round(MW * R)}" height="${Math.round(MH * R)}">${b}</svg>`;
      };
      const cache = {};
      let cv = null;
      const R = Math.min(innerWidth < 860 ? 0.42 : 0.75, 4096 / MW);
      const bake = () => {
        const dark = document.documentElement.dataset.theme === "dark",
          key = dark ? "d" : "l";
        const show = (c) => {
          if (cv && cv !== c) cv.remove();
          cv = c;
          if (!c.isConnected) mapArt.after(c);
          mapArt.style.visibility = "hidden";
        };
        if (cache[key]) return show(cache[key]);
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          const c = document.createElement("canvas");
          c.className = "mapbake";
          c.width = Math.round(MW * R);
          c.height = Math.round(MH * R);
          const x = c.getContext("2d");
          if (!x) {
            mapArt.style.visibility = "";
            return;
          }
          x.drawImage(img, 0, 0, c.width, c.height);
          x.scale(R, R);
          URL.revokeObjectURL(img.src);
          // the edges dissolve into the page: solid in the middle, fading out towards every side
          x.globalCompositeOperation = "destination-in";
          x.save();
          x.translate(MW / 2, MH / 2);
          x.scale(MW / 2, MH / 2);
          const g = x.createRadialGradient(0, 0, 0, 0, 0, 1);
          g.addColorStop(0, "#000");
          g.addColorStop(0.58, "#000");
          g.addColorStop(0.8, "rgba(0,0,0,.55)");
          g.addColorStop(0.97, "rgba(0,0,0,0)");
          x.fillStyle = g;
          x.fillRect(-1, -1, 2, 2);
          x.restore();
          x.globalCompositeOperation = "source-over";
          // hand the pixels to a plain image and free the canvas: the browser can drop and re-decode an image under memory pressure, a canvas it can't
          c.toBlob(
            (b) => {
              const out = new Image();
              out.className = "mapbake";
              out.alt = "";
              out.decoding = "async";
              const done = () => {
                c.width = c.height = 0;
                if (innerWidth < 860)
                  for (const k in cache)
                    if (k !== key) {
                      URL.revokeObjectURL(cache[k].src);
                      delete cache[k];
                    }
                cache[key] = out;
                if (
                  (document.documentElement.dataset.theme === "dark") ===
                  dark
                )
                  show(out);
              };
              if (!b) {
                cache[key] = c;
                if (
                  (document.documentElement.dataset.theme === "dark") ===
                  dark
                )
                  show(c);
                return;
              }
              out.onload = done;
              out.onerror = () => {
                mapArt.style.visibility = "";
              };
              out.src = URL.createObjectURL(b);
            },
            "image/webp",
            0.9,
          );
        };
        img.onerror = () => {
          mapArt.style.visibility = "";
        };
        img.src = URL.createObjectURL(
          new Blob([svgFor(dark)], { type: "image/svg+xml" }),
        );
      };
      let baked = false;
      const bakeLater = () => {
        baked = true;
        (window.requestIdleCallback || ((f) => setTimeout(f, 60)))(bake, {
          timeout: 1500,
        });
      };
      setTimeout(bakeLater, 4200);
      addEventListener("themechange", () => {
        if (baked) bake();
      });
    })();
    const layer = (id, html, z) => {
      const el = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      el.id = id;
      el.setAttribute("class", "maplayer");
      el.setAttribute("viewBox", `0 0 ${MW} ${MH}`);
      el.setAttribute("aria-hidden", "true");
      if (z) el.style.zIndex = z;
      el.innerHTML = html;
      world3.insertBefore(el, meTip);
      return el;
    };
    layer("routeArt", rtH);
    layer("lmArt", lmH);
    const sp = document.createElement("div");
    sp.className = "spot2";
    sp.id = "spot";
    $("#jPin").insertBefore(sp, $("#jFade"));
    world3.style.width = MW + "px";
    world3.style.height = MH + "px";
    spot = $("#spot");
    carve = $("#carve");
    casing = $("#casing");
    ghost = $("#ghostPath");
    pathLen = carve.getTotalLength();
    [carve, casing].forEach((p) => {
      p.style.strokeDasharray = pathLen;
      p.style.strokeDashoffset = pathLen;
    });
    {
      const STEP = 16,
        pts = [];
      for (let l = 0; l <= pathLen; l += STEP)
        pts.push(carve.getPointAtLength(l)); // the route is sampled once and shared by every stop
      stopL = STOPS.map((st) => {
        let bi = 0,
          bd = 1e12;
        pts.forEach((q, i) => {
          const dd = (q.x - st.at[0]) ** 2 + (q.y - st.at[1]) ** 2;
          if (dd < bd) {
            bd = dd;
            bi = i;
          }
        });
        let best = bi * STEP;
        bd = 1e12;
        for (
          let l = Math.max(0, best - STEP);
          l <= Math.min(pathLen, best + STEP);
          l += 2
        ) {
          const q = carve.getPointAtLength(l),
            dd = (q.x - st.at[0]) ** 2 + (q.y - st.at[1]) ** 2;
          if (dd < bd) {
            bd = dd;
            best = l;
          }
        }
        return best;
      });
    }
    const pinShape = (c) =>
      `<svg viewBox="0 0 54 66"><path d="M27 64C27 64 4 40 4 25a23 23 0 0 1 46 0c0 15-23 39-23 39z" fill="${c}" stroke="#fff" stroke-width="3"/></svg>`;
    STOPS.forEach((st, i) => {
      const m = document.createElement("button");
      m.className = "mk";
      m.type = "button";
      m.style.setProperty("--c", st.c);
      m.style.left = st.at[0] + "px";
      m.style.top = st.at[1] + "px";
      m.setAttribute("aria-label", `Go to ${st.when}: ${st.name}`);
      m.innerHTML = `<span class="halo"></span><span class="dot"></span><span class="pinhead">${pinShape(st.c)}${st.logo ? `<img class="lg" src="${img(st.logo)}" alt="">` : `<span class="ic"><svg viewBox="0 0 24 24">${ICONS[st.icon]}</svg></span>`}</span><span class="nm">${st.name}</span>`;
      m.addEventListener("click", () => {
        if (!dragMoved) walkTo(i);
      });
      world3.insertBefore(m, meTip);
      jmarks.push(m);
      st.pois.forEach(([x, y, ic, tip, url, col]) => {
        const p = document.createElement(url ? "a" : "button");
        p.className = "poi" + (url ? " link" : "");
        p.style.setProperty("--c", col || st.c);
        p.style.left = st.at[0] + x + "px";
        p.style.top = st.at[1] + y + "px";
        p.dataset.stop = i;
        if (url) {
          p.href = url;
          p.target = "_blank";
          p.rel = "noopener";
          p.innerHTML = `<svg viewBox="0 0 24 24">${ICONS[ic]}</svg>${tip} ↗`;
        } else {
          p.type = "button";
          p.setAttribute("aria-label", tip);
          p.innerHTML = `<svg viewBox="0 0 24 24">${ICONS[ic]}</svg><span class="tip">${tip}</span>`;
          p.addEventListener("click", (e) => {
            e.stopPropagation();
            if (dragMoved) return;
            const on = !p.classList.contains("tipon");
            pois.forEach((q) => q.classList.remove("tipon"));
            p.classList.toggle("tipon", on);
          });
        }
        world3.insertBefore(p, meTip);
        pois.push(p);
      });
    });
  })();
  const lms = STOPS.map((_, i) => $("#lm" + i)),
    rips = STOPS.map((_, i) => $("#rip" + i)),
    found = STOPS.map(() => false);
  // timeline
  const jtlDots = $("#jtlDots"),
    jtlYr = $("#jtlYr");
  const tlBtns = STOPS.map((st, i) => {
    const li = document.createElement("li");
    const b = document.createElement("button");
    b.type = "button";
    b.style.setProperty("--c", st.c);
    b.setAttribute("aria-label", `${st.when}, ${st.name}`);
    b.title = `${st.when} · ${st.name}`;
    b.addEventListener("click", () => walkTo(i));
    li.appendChild(b);
    jtlDots.appendChild(li);
    return b;
  });
  // polaroids
  const photoHTML = (st, [src, cap]) =>
    src
      ? `<img src="${img(src)}" alt="${cap}" loading="lazy">`
      : `<svg viewBox="0 0 24 24">${ICONS.camera}</svg>`;
  function showPols(i) {
    if (polFor === i) return;
    polFor = i;
    polsEl.classList.remove("in");
    clearTimeout(showPols.t);
    if (i < 0) {
      showPols.t = setTimeout(() => (polsEl.innerHTML = ""), 400);
      return;
    }
    const st = STOPS[i],
      left = false;
    showPols.t = setTimeout(() => {
      polsEl.style.left = st.at[0] + "px";
      polsEl.style.top = st.at[1] - st.lift + 20 + "px";
      const spots = left
        ? [
            [-470, -20, 6],
            [-330, 30, -8],
            [-190, -30, 4],
            [-60, 40, -5],
          ]
        : mobile
          ? [
              [-190, 10, -8],
              [-150, 50, 4],
              [-110, 0, 9],
              [-70, 40, -5],
            ]
          : [
              [235, 20, -7],
              [360, -40, 4],
              [485, 30, 9],
              [610, -30, -5],
            ];
      if (left && st.photos.length < 4) spots.shift();
      polsEl.innerHTML = st.photos
        .map(
          (ph, k) =>
            `<button class="pol" type="button" style="--k:${k};--x:${spots[k][0]}px;--y:${spots[k][1]}px;--r:${spots[k][2]}deg;--g:${grad(st.c)}" data-i="${k}" aria-label="Open photo: ${ph[1]}"><span class="ph${ph[0] ? "" : " empty"}">${photoHTML(st, ph)}</span><span>${ph[1]}</span></button>`,
        )
        .join("");
      requestAnimationFrame(() =>
        requestAnimationFrame(() => polsEl.classList.add("in")),
      );
    }, 280);
  }
  polsEl.addEventListener("click", (e) => {
    const b = e.target.closest(".pol");
    if (b && polFor >= 0) openLB(polFor, +b.dataset.i);
  });
  // photo viewer
  const lb = $("#lb"),
    lbTrack = $("#lbTrack"),
    lbCount = $("#lbCount");
  let lbN = 0;
  function openLB(i, start, alt) {
    const st = alt || STOPS[i];
    lbN = st.photos.length;
    lb.style.setProperty("--g", grad(st.c));
    $("#lbWhen").textContent = `${st.when} · ${st.place}`;
    $("#lbTitle").textContent = st.title;
    lbTrack.innerHTML = st.photos
      .map(
        ([src, cap], n) =>
          `<figure class="lb-slide" style="margin:0"><div class="frame" style="--rot:${[-1.6, 1.2, -0.8][n % 3]}deg">${src ? `<img src="${img(src)}" alt="${cap}">` : `<div class="empty"><svg viewBox="0 0 24 24">${ICONS.camera}</svg>Photo coming soon</div>`}<figcaption>${cap}</figcaption></div></figure>`,
      )
      .join("");
    lb.classList.add("open");
    lenis && lenis.stop();
    document.documentElement.style.overflow = "hidden";
    requestAnimationFrame(() => {
      lbTrack.scrollLeft = start * lbTrack.clientWidth;
      lbCount.textContent = `${start + 1} / ${lbN}`;
      $("#lbX").focus({ preventScroll: true });
    });
  }
  function closeLB() {
    if (!lb.classList.contains("open")) return;
    lb.classList.remove("open");
    document.documentElement.style.overflow = "";
    lenis && lenis.start();
  }
  const lbGo = (d) =>
    lbTrack.scrollBy({
      left: d * lbTrack.clientWidth,
      behavior: reduce ? "auto" : "smooth",
    });
  lbTrack.addEventListener(
    "scroll",
    () => {
      lbCount.textContent = `${Math.round(lbTrack.scrollLeft / Math.max(1, lbTrack.clientWidth)) + 1} / ${lbN}`;
    },
    { passive: true },
  );
  $("#lbPrev").addEventListener("click", () => lbGo(-1));
  $("#lbNext").addEventListener("click", () => lbGo(1));
  $("#lbX").addEventListener("click", closeLB);
  lb.addEventListener("click", (e) => {
    if (
      e.target === lb ||
      e.target.classList.contains("lb-slide") ||
      e.target === lbTrack
    )
      closeLB();
  });
  addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLB();
    if (e.key === "ArrowRight") lbGo(1);
    if (e.key === "ArrowLeft") lbGo(-1);
  });
  // the card
  const CASE_OF = {
    [CS + "eazydiner"]: "coupon",
    [CS + "requests"]: "requests",
    traum: "traum",
  };
  function cardHTML(i) {
    const st = STOPS[i];
    const tile = st.logo
      ? `<span class="tile"><img src="${img(st.logo)}" alt="${st.name} logo"></span>`
      : `<span class="tile"><svg viewBox="0 0 24 24">${ICONS[st.icon]}</svg></span>`;
    return `<div class="jc-top">${tile}<p><b>${st.name}</b>${st.when} · ${st.place}</p><em>${String(i + 1).padStart(2, "0")} / ${String(N).padStart(2, "0")}</em></div>
      <div class="jc-bd"><h3>${st.title}</h3><p class="txt">${st.txt}</p><button type="button" class="jc-more" aria-expanded="false">Read more</button>
      ${st.share ? `<div class="jc-share"><a href="${IG}" target="_blank" rel="noopener"><i style="background:linear-gradient(45deg,#F58529,#DD2A7B,#8134AF)"><svg viewBox="0 0 24 24">${ICONS.ig}</svg></i><div>@jamesknowswhy<span>Design, building and career on Instagram</span></div><em>↗</em></a><a href="${LI}" target="_blank" rel="noopener"><i style="background:#0A66C2"><svg viewBox="0 0 24 24">${ICONS.in}</svg></i><div>James Chugh<span>Work and lessons on LinkedIn</span></div><em>↗</em></a></div>` : ""}
      ${st.stats ? `<ul class="jc-stats">${st.stats.map(([b, t]) => `<li><b>${b}</b><span>${t}</span></li>`).join("")}</ul>` : ""}
      ${st.photos && st.photos.length ? `<div class="jc-gal"><p>Gallery</p><div style="--n:${st.photos.length}">${st.photos.map(([src, cap], k) => `<button type="button" class="jc-ph" data-lb="${k}" aria-label="Open photo: ${cap}" style="--r:${[-3, 2, -1.5][k % 3]}deg"><span class="ph${src ? "" : " empty"}">${src ? `<img src="${img(src)}" alt="" loading="lazy">` : `<svg viewBox="0 0 24 24">${ICONS.camera}</svg>`}</span><small>${cap}</small></button>`).join("")}</div></div>` : ""}
      ${st.work ? `<div class="jc-act">${CASE_OF[st.work] ? `<button type="button" class="cbtn" data-case="${CASE_OF[st.work]}">View case study<svg viewBox="0 0 24 24">${ICONS.arrowR}</svg></button>` : `<a class="cbtn" href="${st.work}" target="_blank" rel="noopener">View work<svg viewBox="0 0 24 24">${ICONS.arrowR}</svg></a>`}</div>` : ""}</div>`;
  }
  function showCard(i) {
    if (lastCard === i) return;
    const first = lastCard < 0;
    lastCard = i;
    jcard.classList.toggle("in", i >= 0);
    if (i < 0) return;
    jcard.style.setProperty("--c", STOPS[i].c);
    if (jCar) {
      clearTimeout(showCard.t);
      jcIn.innerHTML = cardHTML(i);
      jcard.scrollTop = 0;
      jcard.classList.remove("open", "swap");
      return;
    }
    jcard.classList.add("swap");
    clearTimeout(showCard.t);
    showCard.t = setTimeout(
      () => {
        jcIn.innerHTML = cardHTML(i);
        jcard.scrollTop = 0;
        jcard.classList.remove("swap");
      },
      first ? 0 : 260,
    );
  }
  jcard.addEventListener("click", (e) => {
    const oc = e.target.closest("[data-case]");
    if (oc) {
      openCaseAt(oc.dataset.case, oc);
      return;
    }
    const mo = e.target.closest(".jc-more");
    if (mo) {
      const o = jcard.classList.toggle("open");
      mo.setAttribute("aria-expanded", o);
      mo.textContent = o ? "Show less" : "Read more";
      if (!o) jcard.scrollTop = 0;
      return;
    }
    const s = e.target.closest("[data-step]");
    if (s) walkTo(+s.dataset.step);
    const p = e.target.closest("[data-photos]");
    if (p) openLB(+p.dataset.photos, 0);
    const g = e.target.closest("[data-lb]");
    if (g && lastCard >= 0) openLB(lastCard, +g.dataset.lb);
  });
  // map controls
  let uz = 1,
    pan = { x: 0, y: 0 },
    dragMoved = false,
    drag = null,
    lastActive = -2;
  $("#mapIn").addEventListener(
    "click",
    () => (uz = clamp(uz * 1.3, 0.55, 2.4)),
  );
  $("#mapOut").addEventListener(
    "click",
    () => (uz = clamp(uz / 1.3, 0.55, 2.4)),
  );
  $("#mapRe").addEventListener("click", () => {
    uz = 1;
    pan.x = 0;
    pan.y = 0;
  });
  mapview.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.target.closest(".poi, .mk, .pol"))
      return;
    drag = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y };
    dragMoved = false;
    mapview.classList.add("drag");
  });
  addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) dragMoved = true;
    pan.x = drag.px + dx;
    pan.y = drag.py + dy;
  });
  addEventListener("pointerup", () => {
    if (drag) {
      drag = null;
      mapview.classList.remove("drag");
      setTimeout(() => (dragMoved = false), 0);
    }
  });
  mapview.addEventListener("click", (e) => {
    if (!e.target.closest(".poi"))
      pois.forEach((q) => q.classList.remove("tipon"));
  });
  function layoutJourney() {
    jCar = vw <= 1100;
    journey.classList.toggle("jcm", jCar);
    $(".j-how").textContent = jCar
      ? "Tap through them, or swipe the map."
      : "Scroll to walk the path.";
    jTrack.style.height = jCar ? "" : DONE.j ? "100vh" : N * 84 + 200 + "vh";
    jTop = top(jTrack);
    jRange = Math.max(1, jTrack.offsetHeight - vh);
    headB = jHead.offsetTop + jHead.offsetHeight;
    jFade.style.setProperty("--hb", headB + "px");
  }
  const PH = { hold: 0.012, zoom: 0.115, walk: 0.91 };
  function phase(p) {
    if (p < PH.hold) return { pos: -1, k: 0, out: 0 };
    if (p < PH.zoom) {
      const k = ss((p - PH.hold) / (PH.zoom - PH.hold));
      return { pos: -1 + k, k, out: 0 };
    }
    if (p < PH.walk) {
      const t = ((p - PH.zoom) / (PH.walk - PH.zoom)) * (N - 1),
        i = Math.min(N - 2, Math.floor(t)),
        f = t - i;
      return {
        pos: i + f - (0.55 * Math.sin(2 * Math.PI * f)) / (2 * Math.PI),
        k: 1,
        out: 0,
      };
    }
    return { pos: N - 1, k: 1, out: ss(clamp((p - PH.walk) / 0.07)) };
  }
  const lenAt = (pos) => {
    if (pos <= 0) return pos < -0.999 ? 0 : stopL[0] * (1 + pos);
    const i = Math.min(N - 2, Math.floor(pos)),
      f = pos - i;
    return stopL[i] + (stopL[i + 1] - stopL[i]) * f;
  };
  const cam3 = { x: 0, y: 0, s: 0, ok: false };
  const cardW = () => (mobile ? 0 : Math.min(26 * 16, vw - 32) + 44);
  function viewFor(cx, cy, s) {
    const L = cardW(),
      fx = mobile ? vw * 0.5 : L + (vw - L) * 0.36,
      fy = mobile ? vh * 0.33 : vh * 0.58;
    return { x: fx - cx * s, y: fy - cy * s, s };
  }
  let headB = 240;
  function overview() {
    const t = headB + 10,
      b = mobile ? 70 : 90,
      s = Math.min((vw - 48) / MW, (vh - t - b) / MH) * (mobile ? 1.12 : 1);
    return { x: (vw - MW * s) / 2, y: t + (vh - t - b - MH * s) / 2, s };
  }
  const tg = (el, c, on) => {
    on = !!on;
    if (el.classList.contains(c) !== on) el.classList.toggle(c, on);
  }; // touch the class list only when something changes
  // with the pointer over a stop's card, the wheel scrolls the card while it still has text to show; at its top or bottom the map takes over again
  {
    const jc = $("#jcard");
    jc.addEventListener(
      "wheel",
      (e) => {
        const can =
          jc.scrollHeight > jc.clientHeight + 2 &&
          (e.deltaY > 0
            ? jc.scrollTop + jc.clientHeight < jc.scrollHeight - 1
            : jc.scrollTop > 0);
        if (can) jc.setAttribute("data-lenis-prevent", "");
        else jc.removeAttribute("data-lenis-prevent");
        jc.style.overscrollBehavior = can ? "contain" : "auto";
      },
      { passive: true, capture: true },
    );
  }
  function frameJourney(dt, y) {
    if (jCar) {
      const ke = reduce ? 1 : 1 - Math.exp(-dt * (jdrag ? 22 : 4.6));
      jpos += (jposT - jpos) * ke;
      if (Math.abs(jposT - jpos) < 0.0005) jpos = jposT;
    }
    const p = jCar ? (jpos <= -0.999 ? 0 : 0.5) : clamp((y - jTop) / jRange),
      ph = jCar
        ? jpos < 0
          ? { pos: jpos, k: ss(jpos + 1), out: 0 }
          : { pos: jpos, k: 1, out: 0 }
        : phase(p);
    const L = lenAt(Math.max(ph.pos, 0)),
      tip = carve.getPointAtLength(Math.max(0.01, L));
    const O = overview(),
      Z = (mobile ? 0.5 : jCar ? 0.52 : clamp(vw / 3000, 0.44, 0.6)) * uz;
    const dip = 0;
    const F = viewFor(tip.x, tip.y, Z * (1 - dip));
    const k = ph.out ? 1 - ph.out : ph.k;
    const hk = ss(clamp(k * 1.6));
    jHead.style.opacity = (1 - hk).toFixed(3);
    jHead.style.transform = `translate3d(0, ${(-hk * 40).toFixed(1)}px, 0)`;
    jFade.style.opacity = (1 - ss(k)).toFixed(3);
    tg(world3, "far", k < 0.5);
    tg(journey, "jfar", k < 0.5);
    tg(journey, "jstart", ph.pos <= -0.995 && !ph.out);
    const T = {
      x: O.x + (F.x - O.x) * k + pan.x,
      y: O.y + (F.y - O.y) * k + pan.y,
      s: O.s + (F.s - O.s) * k,
    };
    if (!cam3.ok) Object.assign(cam3, T, { ok: true });
    const e = reduce ? 1 : 1 - Math.exp(-dt * 6);
    cam3.x += (T.x - cam3.x) * e;
    cam3.y += (T.y - cam3.y) * e;
    cam3.s += (T.s - cam3.s) * e;
    world3.style.transform = `translate3d(${cam3.x.toFixed(1)}px, ${cam3.y.toFixed(1)}px, 0) scale(${cam3.s.toFixed(4)})`;
    const inv = Math.round(clamp(1 / cam3.s, 0.55, 3) * 20) / 20;
    if (inv !== frameJourney.inv) {
      frameJourney.inv = inv;
      world3.style.setProperty("--inv", inv.toFixed(3));
    }
    // phones: the route jumps straight to the next stop instead of repainting on every frame of the glide
    const carved =
      jCar && mobile
        ? jposT < 0
          ? 0
          : lenAt(jposT)
        : ph.pos < 0
          ? stopL[0] * clamp(ph.pos + 1)
          : L;
    const q = mobile ? 14 : 4,
      off = (Math.round((pathLen - carved) / q) * q).toFixed(0);
    if (off !== frameJourney.off) {
      frameJourney.off = off;
      carve.style.strokeDashoffset = off;
      casing.style.strokeDashoffset = off;
    }
    const go = (1 - ph.k * 0.8 + ph.out * 0.8).toFixed(2);
    if (go !== frameJourney.go) {
      frameJourney.go = go;
      ghost.style.opacity = go;
    }
    const settled =
      ph.k > 0.95 && !ph.out && Math.abs(ph.pos - Math.round(ph.pos)) < 0.06;
    const active = ph.pos < -0.35 || ph.out > 0.3 ? -1 : Math.round(ph.pos);
    if (active !== lastActive) {
      lastActive = active;
      pan.x = 0;
      pan.y = 0;
      pois.forEach((q) => q.classList.remove("tipon"));
    }
    lms.forEach((g, i) => {
      const reached = ph.pos >= i - 0.08 && ph.k > 0.5 && ph.out < 0.3;
      tg(g, "seen", reached);
      tg(g, "all", ph.k < 0.5 || ph.out > 0.3);
      tg(g, "act", i === Math.round(ph.pos) && ph.k > 0.9 && ph.out < 0.3);
      if (reached && !found[i]) {
        found[i] = true;
        rips[i].classList.remove("go");
        void rips[i].getBBox();
        rips[i].classList.add("go");
      }
      if (!reached && ph.pos < i - 0.5) found[i] = false;
    });
    jmarks.forEach((m, i) => {
      const seen = ph.k < 0.5 || ph.out > 0.3 || ph.pos >= i - 0.08;
      tg(m, "seen", seen);
      tg(m, "on", i === active);
      tg(m, "dim", ph.k > 0.5 && !ph.out && ph.pos < i - 0.08);
    });
    pois.forEach((q) => {
      tg(q, "seen", ph.pos >= +q.dataset.stop - 0.08 && ph.k > 0.9 && !ph.out);
      tg(q, "here", +q.dataset.stop === active);
    });
    tg(world3, "focus", active >= 0);
    if (active >= 0) {
      const a = STOPS[active].at,
        e2 = reduce ? 1 : clamp(dt * 3.5);
      spotC.x += (a[0] + 190 - spotC.x) * e2;
      spotC.y += (a[1] - 120 - spotC.y) * e2;
    }
    if (active >= 0) {
      const sx = (cam3.x + spotC.x * cam3.s).toFixed(0),
        sy = (cam3.y + spotC.y * cam3.s).toFixed(0),
        sr = (900 * cam3.s).toFixed(0),
        key = sx + "," + sy + "," + sr;
      if (key !== frameJourney.sp) {
        frameJourney.sp = key;
        spot.style.setProperty("--sx", sx + "px");
        spot.style.setProperty("--sy", sy + "px");
        spot.style.setProperty("--sr", sr + "px");
      }
    }
    tg(spot, "on", active >= 0 && ph.k > 0.9);
    showPols(-1);
    meTip.style.opacity = ph.pos > -0.5 && ph.out < 0.5 ? 1 : 0;
    {
      const mt = `translate3d(${tip.x.toFixed(1)}px, ${tip.y.toFixed(1)}px, 0) translate(-50%, -50%) scale(var(--inv, 1))`;
      if (mt !== frameJourney.mt) {
        frameJourney.mt = mt;
        meTip.style.transform = mt;
      }
    }
    const ahead = carve.getPointAtLength(Math.min(pathLen, L + 40)),
      want =
        ph.pos < 0 || ph.out
          ? 0
          : (Math.atan2(ahead.x - tip.x, -(ahead.y - tip.y)) * 180) / Math.PI;
    let dh = ((want - heading + 540) % 360) - 180;
    heading += dh * (reduce ? 1 : clamp(dt * 4));
    needle.style.transform = `rotate(${heading.toFixed(1)}deg)`;
    meTip.style.setProperty("--hd", heading.toFixed(1) + "deg");
    tg(compass, "in", p > 0.005 && p < 0.999);
    tlBtns.forEach((b, i) => {
      tg(b, "on", i === active);
      tg(b, "done", ph.pos >= i - 0.08 && ph.k > 0.5);
    });
    {
      const yt =
        active >= 0
          ? `${STOPS[active].when} · ${STOPS[active].place}`
          : "2021 → now";
      if (yt !== frameJourney.yt) {
        frameJourney.yt = yt;
        jtlYr.textContent = yt;
      }
    } // a text write every frame would re-layout the whole page every frame
    showCard(active);
    if (jCar) {
      const f = ph.pos < 0 ? 0 : ph.pos - Math.round(ph.pos),
        dx = (-f * 150).toFixed(1),
        da = Math.max(0, 1 - Math.abs(f) * 2.1).toFixed(3);
      if (dx !== frameJourney.dx || da !== frameJourney.da) {
        frameJourney.dx = dx;
        frameJourney.da = da;
        jcIn.style.transform = `translate3d(${dx}px, 0, 0)`;
        jcIn.style.opacity = da;
      }
    }
    tg(journey, "over", !jCar && ph.out > 0.6);
  }
  const stopP = (i) =>
    i < 0
      ? 0
      : PH.zoom +
        (Math.min(N - 1.001, i + 0.1) / (N - 1)) * (PH.walk - PH.zoom);
  function carTo(i) {
    if (jIdx < 0 && i >= 0 && Math.abs(Y() - jTop) > 20) goTo(jTop, 1);
    jIdx = clamp(i, -1, N - 1);
    jposT = jIdx;
    $("#jcPrev").disabled = jIdx < 0;
    $("#jcCount").textContent = jIdx < 0 ? "" : `${jIdx + 1} / ${N}`;
    $("#jcNext").innerHTML =
      jIdx < 0
        ? 'Start the journey <span aria-hidden="true">→</span>'
        : jIdx === N - 1
          ? 'See my work <span aria-hidden="true">↓</span>'
          : 'Next stop <span aria-hidden="true">→</span>';
    journey.classList.toggle("started", jIdx >= 0);
  }
  $("#jtlView").addEventListener("click", () => {
    if (jCar) {
      carTo(0);
      goTo(jTop);
    } else walkTo(0);
  });
  $("#jcPrev").addEventListener("click", () => carTo(jIdx - 1));
  $("#jcNext").addEventListener("click", () => {
    if (jIdx === N - 1) goTo(top($("#work")));
    else carTo(jIdx + 1);
  });
  // swipe between stops: the map and card follow the finger, then glide to the next stop or spring back
  let sw = null,
    swEat = false;
  const jPinEl = $("#jPin");
  jPinEl.addEventListener("pointerdown", (e) => {
    if (
      !jCar ||
      e.pointerType === "mouse" ||
      e.target.closest(".jcar, .mapctl, a, .jtl")
    )
      return;
    sw = {
      x: e.clientX,
      y: e.clientY,
      t: performance.now(),
      ax: null,
      base: jIdx,
      vx: 0,
      lx: e.clientX,
      lt: performance.now(),
    };
  });
  jPinEl.addEventListener("pointermove", (e) => {
    if (!sw) return;
    const dx = e.clientX - sw.x,
      dy = e.clientY - sw.y;
    if (!sw.ax) {
      if (Math.hypot(dx, dy) < 8) return;
      sw.ax = Math.abs(dx) > Math.abs(dy) * 1.15 ? "x" : "y";
      if (sw.ax === "x") {
        jdrag = true;
        try {
          jPinEl.setPointerCapture(e.pointerId);
        } catch (_) {}
      }
    }
    if (sw.ax !== "x") return;
    const now = performance.now();
    sw.vx =
      sw.vx * 0.6 + ((e.clientX - sw.lx) / Math.max(1, now - sw.lt)) * 0.4;
    sw.lx = e.clientX;
    sw.lt = now;
    let t = sw.base - dx / Math.min(vw * 0.75, 520);
    const lo = Math.max(-1, sw.base - 1),
      hi = Math.min(N - 1, sw.base + 1);
    if (t < lo) t = lo - (lo - t) * 0.25;
    if (t > hi) t = hi + (t - hi) * 0.25;
    jposT = t;
  });
  const swEnd = (e) => {
    if (!sw) return;
    const s0 = sw;
    sw = null;
    if (s0.ax !== "x") return;
    jdrag = false;
    swEat = true;
    setTimeout(() => (swEat = false), 50);
    const dx = e.clientX - s0.x,
      far = Math.abs(dx) > Math.min(vw * 0.16, 90),
      fast = Math.abs(s0.vx) > 0.35;
    const go = far || fast ? (dx < 0 ? 1 : -1) : 0,
      to = clamp(s0.base + go, -1, N - 1);
    if (to === -1 && s0.base === 0) carTo(0);
    else carTo(to);
  };
  jPinEl.addEventListener("pointerup", swEnd);
  jPinEl.addEventListener("pointercancel", swEnd);
  jPinEl.addEventListener(
    "click",
    (e) => {
      if (swEat) {
        e.stopPropagation();
        e.preventDefault();
      }
    },
    true,
  );
  function reopenJourney() {
    if (!DONE.j) return;
    DONE.j = 0;
    delete HW.j;
    const y = Y();
    layout();
    if (Y() !== y) {
      lenis
        ? lenis.scrollTo(y, { immediate: true, force: true })
        : scrollTo(0, y);
    }
  }
  function walkTo(i) {
    reopenJourney();
    if (jCar) {
      carTo(i);
      if (Math.abs(Y() - jTop) > vh * 0.5) goTo(jTop);
      return;
    }
    i = clamp(i, 0, N - 1);
    const t = Math.min(N - 1.001, i + 0.1),
      p = PH.zoom + (t / (N - 1)) * (PH.walk - PH.zoom);
    goTo(jTop + (i === 0 ? PH.zoom + 0.01 : p) * jRange, 2.2);
  }

  /* =========================================================
     4 · WORK (the box)
     ========================================================= */
  const box3 = $("#box3"),
    boxFit = $("#boxFit"),
    boxStage = $("#boxStage"),
    boxTrack = $("#boxTrack"),
    boxCap = $("#boxCap"),
    csEl = $("#cs");
  const BW = 660,
    BD = 260,
    BH = 96,
    CW = 224,
    CH = 304,
    VIEW_Z = 30,
    VIEW_X = 57;
  const face = (cls, w, h, x, y, z, rot, html = "") => {
    const el = document.createElement("div");
    el.className = "f " + cls;
    el.style.width = w + "px";
    el.style.height = h + "px";
    el.style.left = x - w / 2 + "px";
    el.style.top = y - h + "px";
    el.style.transform = `translate3d(0,0,${z}px) ${rot}`;
    el.innerHTML = html;
    box3.appendChild(el);
    return el;
  };
  face("wall-i", BW, BH, BW / 2, 0, 0, "rotateX(-90deg)");
  face("wall-i", BD, BH, 0, BD / 2, 0, "rotateZ(90deg) rotateX(-90deg)");
  const lid = face("box-lid", BW, BD, BW / 2, 0, BH, "rotateX(-180deg)");
  const SUNK = -(CH - BH + 40);
  // the back of a card, shown on hover: the numbers it moved, or for unshipped work what changed and the targets
  const wkBack = (w) => {
    const res = (w.res || []).slice(0, 2);
    if (!res.length && !w.wins) return "";
    const body = res.length
      ? `<ul class="wb-n">${res.map(([b, t]) => `<li><b>${b}</b><span>${t}</span></li>`).join("")}</ul>`
      : `<ul class="wb-l">${w.wins.map((t) => `<li><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>${t}</li>`).join("")}</ul><div class="wb-g">${w.goals.map(([b, t]) => `<span><b>${b}</b>${t}</span>`).join("")}</div><small class="wb-t">Targets, launching soon</small>`;
    return `<div class="wk-bk" aria-hidden="true"><p class="wb-k">${res.length ? "The numbers" : "What changed"}</p>${body}<span class="wb-go">Open case study →</span></div>`;
  };
  const wks = WORK.map((w, i) => {
    const x = 108 + i * ((BW - 216) / (WORK.length - 1));
    const el = document.createElement("button");
    el.className = "wk" + (w.cls ? " " + w.cls : "");
    el.type = "button";
    el.style.setProperty("--bg", w.bg);
    el.style.setProperty("--glow", w.glow);
    el.style.setProperty("--c", w.c);
    el.style.left = x - CW / 2 + "px";
    el.style.top = BD / 2 - CH + "px";
    el.setAttribute("aria-label", `${w.name}, open case study`);
    const [kind, main, sub] = w.face;
    el.innerHTML = `<div class="wk-top">${w.logo ? `<img class="wk-logo" src="${img(w.logo)}" alt="">` : `<span class="wk-ic"><svg viewBox="0 0 24 24">${ICONS[w.icon]}</svg></span>`}<span class="wk-tag">${String(i + 1).padStart(2, "0")}</span></div>
      <div><p class="wk-hand" style="margin:0 0 8px">${w.name}</p><div class="wk-${kind}">${main}</div><p class="wk-sub" style="margin-bottom:0">${sub}</p></div>${wkBack(w)}`;
    box3.appendChild(el);
    return { el, w, i, x, z: SUNK };
  });
  face("wall-o", BD, BH, BW, BD / 2, 0, "rotateZ(-90deg) rotateX(-90deg)");
  face(
    "wall-o",
    BW,
    BH,
    BW / 2,
    BD,
    0,
    "rotateX(-90deg)",
    '<span class="brand">Things I designed</span>',
  );
  const stand = (z) =>
    `translate3d(0px, 0px, ${z}px) rotateZ(-90deg) rotateX(-90deg) rotateY(0deg)`;
  const faced = (k) =>
    `translate3d(${(BW / 2 - k.x).toFixed(1)}px, ${BD * 0.95}px, 210px) rotateZ(${-VIEW_Z}deg) rotateX(${-VIEW_X}deg) rotateY(0deg)`;
  // a card sunk into the box is clipped at the box floor, so nothing ever pokes out underneath
  const rim = (k, z) => {
    k.el.style.clipPath =
      z < 0
        ? `inset(${z <= SUNK ? 0 : -90}px -90px ${-z}px -90px)`
        : k.el.style.clipPath
          ? "inset(-90px -90px 0px -90px)"
          : "";
  };
  wks.forEach((k) => {
    k.el.style.transform = stand(k.z);
    rim(k, k.z);
  });
  let boxOpen = false,
    picked = null,
    hoverK = null,
    boxS = 1;
  const BOX_TOP = [
    ["+41%", "payment success, EazyDiner"],
    ["16 → 35%", "hotels replying, MakeMyTrip"],
    ["400+", "LastLook downloads"],
  ];
  const boxInfo = document.createElement("div");
  boxInfo.className = "box-info";
  boxStage.appendChild(boxInfo);
  boxInfo.innerHTML = `<ol class="bi-list">${WORK.map((w, i) => `<li><button type="button" data-k="${i}" style="--c:${w.c}"><b>${String(i + 1).padStart(2, "0")}</b><em>${w.name}</em><span>${w.co}</span></button></li>`).join("")}</ol>`;
  {
    const sh = $("#work .sec-head");
    sh.classList.add("bi-head");
    boxInfo.prepend(sh);
  }
  boxInfo.addEventListener("pointerover", (e) => {
    const b = e.target.closest("[data-k]");
    if (!b || picked || !boxOpen) return;
    const k = wks[+b.dataset.k];
    if (hoverK !== k) {
      hoverK && hoverK.leave();
      k.enter();
    }
  });
  boxInfo.addEventListener("click", (e) => {
    const b = e.target.closest("[data-k]");
    if (b) pick(wks[+b.dataset.k]);
  });
  function setCap(k) {
    boxInfo.style.setProperty("--c", k ? k.w.c : "var(--coral)");
    $$("[data-k]", boxInfo).forEach((b) =>
      b.classList.toggle("on", k && +b.dataset.k === k.i),
    );
  }

  function openBox() {
    if (boxOpen) return;
    boxOpen = true;
    boxStage.classList.add("opened");
    lid.style.transform = `translate3d(0,0,${BH}px) rotateX(-72deg)`;
    wks.forEach((k, i) =>
      setTimeout(
        () => {
          if (picked !== k) {
            k.z = 0;
            k.el.style.transition =
              "transform 1.2s cubic-bezier(.2, .9, .25, 1), clip-path 1.2s cubic-bezier(.2, .9, .25, 1), box-shadow .5s, filter .5s";
            k.el.style.transform = stand(0);
            rim(k, 0);
            setTimeout(() => {
              if (k.z === 0) k.el.style.clipPath = "";
            }, 1300);
          }
        },
        800 + i * 130,
      ),
    );
  }
  wks.forEach((k) => {
    const enter = () => {
      if (picked || !boxOpen) return;
      hoverK = k;
      k.el.classList.add("hover");
      k.el.style.transform = stand(70);
      rim(k, 70);
      setCap(k);
    };
    const leave = () => {
      if (picked) return;
      k.el.classList.remove("hover");
      k.el.style.transform = stand(k.z);
      rim(k, k.z);
      if (hoverK === k) {
        hoverK = null;
        setCap(null);
      }
    };
    k.enter = enter;
    k.leave = leave;
    k.el.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse" && hoverK !== k) {
        hoverK && hoverK.leave();
        enter();
      }
    });
    k.el.addEventListener("focus", enter);
    k.el.addEventListener("blur", leave);
    k.el.addEventListener("click", () => pick(k));
  });
  // hover stays on a card until the pointer reaches another card or leaves the box, so a lifted card never flickers
  boxStage.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || !hoverK || picked) return;
    if (!e.target.closest("#box3, .box-info")) hoverK.leave();
  });
  boxStage.addEventListener("pointerleave", () => {
    if (hoverK && !picked) hoverK.leave();
  });
  // the box is measured once (lid open, cards lifted), then centred and scaled into the gap between the heading and the project list
  let boxExt = null,
    boxSW = 0,
    boxCur = 0,
    boxPos = "";
  function boxMeasure() {
    const parts = [...box3.children].filter(
        (e) => !e.classList.contains("box-shadow"),
      ),
      saved = parts.map((e) => [e.style.transition, e.style.transform]);
    const fitT = boxFit.style.transform,
      b3T = box3.style.transform;
    boxFit.style.transform = "none";
    box3.style.transform = "";
    parts.forEach((e) => {
      e.style.transition = "none";
      if (e === lid)
        e.style.transform = `translate3d(0,0,${BH}px) rotateX(-72deg)`;
      else if (e.classList.contains("wk")) e.style.transform = stand(70);
    });
    const o = boxFit.getBoundingClientRect();
    let l = 1e9,
      t = 1e9,
      r = -1e9,
      b = -1e9;
    parts.forEach((e) => {
      const q = e.getBoundingClientRect();
      l = Math.min(l, q.left);
      t = Math.min(t, q.top);
      r = Math.max(r, q.right);
      b = Math.max(b, q.bottom);
    });
    parts.forEach((e, i) => {
      e.style.transform = saved[i][1];
    });
    void box3.offsetWidth;
    parts.forEach((e, i) => {
      e.style.transition = saved[i][0];
    });
    boxFit.style.transform = fitT;
    box3.style.transform = b3T;
    boxExt = { l: l - o.left, t: t - o.top, w: r - l, h: b - t };
  }
  function boxZone() {
    const st = boxStage.getBoundingClientRect(),
      vis = (el) =>
        el &&
        el.offsetParent !== null &&
        getComputedStyle(el).display !== "none";
    const hd = $(".bi-head", boxInfo);
    let top =
      (hd ? hd.getBoundingClientRect().bottom - st.top : 0) +
      (mobile ? 18 : 28);
    const list = $(".bi-list", boxInfo),
      bot =
        (vis(list) ? list.getBoundingClientRect().top : st.bottom) -
        st.top -
        (mobile ? 10 : 18);
    return { x: 16, y: top, w: st.width - 32, h: Math.max(120, bot - top) };
  }
  // the box spins into view with the scroll, then follows the pointer a little; it settles square whenever a card is picked
  const bRot = { x: VIEW_X, z: VIEW_Z, ok: false },
    bPtr = { x: 0, y: 0, tx: 0, ty: 0 };
  boxStage.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse") return;
      bPtr.tx = (e.clientX / vw) * 2 - 1;
      bPtr.ty = (e.clientY / vh) * 2 - 1;
    },
    { passive: true },
  );
  boxStage.addEventListener("pointerleave", () => {
    bPtr.tx = 0;
    bPtr.ty = 0;
  });
  function boxSpin(dt, q) {
    const settle = picked || reduce,
      e = 1;
    const pe = 1 - Math.exp(-dt * 3);
    bPtr.x += (bPtr.tx - bPtr.x) * pe;
    bPtr.y += (bPtr.ty - bPtr.y) * pe;
    const tilt = settle || !boxOpen ? 0 : 1;
    const tx = VIEW_X - bPtr.y * 2.5 * tilt,
      tz = VIEW_Z + bPtr.x * 4.5 * tilt;
    const k =
      !bRot.ok || !dt || reduce ? 1 : 1 - Math.exp(-dt * (picked ? 12 : 6));
    bRot.ok = true;
    bRot.x += (tx - bRot.x) * k;
    bRot.z += (tz - bRot.z) * k;
    const t = `rotateX(${bRot.x.toFixed(2)}deg) rotateZ(${bRot.z.toFixed(2)}deg)`;
    if (t !== boxSpin.t) {
      boxSpin.t = t;
      box3.style.transform = t;
    }
  }
  function boxScale(dt) {
    {
      const r0 = boxTrack.getBoundingClientRect();
      boxSpin(dt || 0, clamp((vh - r0.top) / r0.height));
    }
    if (picked) return boxS;
    if (!boxExt) boxMeasure();
    const z = boxZone(),
      fit = Math.min(z.w / boxExt.w, z.h / boxExt.h, mobile ? 1.1 : 1.15);
    const r = boxTrack.getBoundingClientRect(),
      q = clamp((vh - r.top) / r.height),
      want = mobile ? fit : fit * (0.5 + 0.5 * ss(clamp(q / 0.42)));
    boxCur =
      !boxCur || !dt || reduce
        ? want
        : boxCur + (want - boxCur) * (1 - Math.exp(-dt * 7));
    const x = z.x + z.w / 2 - boxCur * (boxExt.l + boxExt.w / 2),
      y = z.y + z.h / 2 - boxCur * (boxExt.t + boxExt.h / 2),
      pos = x.toFixed(1) + "," + y.toFixed(1);
    if (pos !== boxPos) {
      boxPos = pos;
      boxFit.style.left = x.toFixed(1) + "px";
      boxFit.style.top = y.toFixed(1) + "px";
    }
    if (Math.abs(boxCur - boxSW) > 0.0004) {
      boxSW = boxCur;
      boxS = boxCur;
      boxFit.style.transform = `scale(${boxCur.toFixed(4)})`;
    }
    return boxS;
  }
  const pickEase = "cubic-bezier(.55, 0, .15, 1)";
  function pick(k) {
    if (picked || !boxOpen) return;
    picked = k;
    k.el.classList.remove("hover");
    const from = k.el.style.transform,
      to = faced(k);
    k.el.style.transition = "none";
    const a = k.el.animate(
      [
        { transform: from },
        { transform: stand(CH + 60), offset: 0.38 },
        { transform: to },
      ],
      { duration: reduce ? 1 : 1500, easing: pickEase, fill: "forwards" },
    );
    a.onfinish = () => {
      k.el.style.transform = to;
      a.cancel();
      setTimeout(() => expand(k), 160);
    };
  }
  // Case study modules loaded via js/case-studies/*.js
  const CS_MOD = () => window.JC_CASE_STUDIES || {};
  const edHTML = (...args) => CS_MOD().edHTML(...args);
  const initED = (...args) => CS_MOD().initED(...args);
  const edCleanup = (...args) => CS_MOD().edCleanup(...args);
  const mmHTML = (...args) => CS_MOD().mmHTML(...args);
  const initMM = (...args) => CS_MOD().initMM(...args);
  const mmCleanup = (...args) => CS_MOD().mmCleanup(...args);
  const swHTML = (...args) => CS_MOD().swHTML(...args);
  const initSW = (...args) => CS_MOD().initSW(...args);
  const swCleanup = (...args) => CS_MOD().swCleanup(...args);
  const tfHTML = (...args) => CS_MOD().tfHTML(...args);
  const initTF = (...args) => CS_MOD().initTF(...args);
  const tfCleanup = (...args) => CS_MOD().tfCleanup(...args);
  const soonHTML = (...args) => CS_MOD().soonHTML(...args);
  const initSoon = (...args) => CS_MOD().initSoon(...args);
  const soonCleanup = (...args) => CS_MOD().soonCleanup(...args);
  const SOON = new Proxy({}, { get: (t, p) => (CS_MOD().SOON || {})[p] });
  // the case-study top bar: a round back button on the left; the story's name and the Day/Night switch on the right
  const CS_NAME = {
    coupon: "The Coupon Hunter",
    requests: "Special Requests",
    swipr: "Swipr.AI",
    traum: "The Visibility Score",
    lastlook: "LastLook",
    campusx: "CampusX",
  };
  function csBar(w) {
    const bar = $(".cs-bar", csEl);
    if (!bar) return;
    const close = $("#csClose", bar);
    if (close) {
      close.setAttribute("aria-label", "Back");
      close.innerHTML =
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
    }
    [...bar.children].forEach((c) => {
      if (c !== close && !c.classList.contains("c3-prog"))
        c.classList.add("cs-old");
    });
    const r = document.createElement("div");
    r.className = "cs-right";
    r.innerHTML = `<span class="cs-ttl">${CS_NAME[w.id] || w.name}</span><button type="button" class="cs-theme" aria-label="Switch theme"><span class="ct-i"><svg class="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg><svg class="moon" viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg></span><span class="ct-l"><span class="ct-n">Night</span><span class="ct-d">Day</span></span></button>`;
    bar.appendChild(r);
    if (!$(".cs-prog", csEl)) {
      const pg = document.createElement("div");
      pg.className = "cs-prog";
      pg.innerHTML = "<i></i>";
      csEl.prepend(pg);
    }
    $(".cs-prog", csEl).style.setProperty("--pc", w.c || "var(--coral)");
    csBar.p = 0;
    csBar.y = 0;
    // the page grows as sections load, so only let the bar slide back when you scroll up
    if (!csBar.sc)
      csEl.addEventListener(
        "scroll",
        (csBar.sc = () => {
          const pg = $(".cs-prog i", csEl);
          if (!pg) return;
          const y = csEl.scrollTop,
            max = Math.max(1, csEl.scrollHeight - csEl.clientHeight),
            raw = y >= max - 2 ? 1 : y / max;
          csBar.p = y < csBar.y - 1 || y < 2 ? raw : Math.max(csBar.p, raw);
          csBar.y = y;
          pg.style.transform = `scaleX(${csBar.p.toFixed(4)})`;
        }),
        { passive: true },
      );
    $(".cs-theme", r).addEventListener("click", () => {
      const t = $("#themeBtn");
      if (t) t.click();
    });
  }
  function csHTML(w) {
    if (w.id === "coupon") return edHTML(w);
    if (w.id === "requests") return mmHTML(w);
    if (w.id === "swipr") return swHTML(w);
    if (SOON[w.id]) return soonHTML(w);
    if (w.id === "traum") return tfHTML(w);
    const i = WORK.indexOf(w);
    return `<div class="cs-bar"><button class="cs-close" id="csClose" type="button"><span class="ar" aria-hidden="true">←</span>Back to the box</button><a class="cs-full" href="${w.cs}" target="_blank" rel="noopener">${w.csLabel || "Full case study"} ↗</a></div>
      <header class="cs-hero cs-in"><span class="k"><i><svg viewBox="0 0 24 24">${ICONS[w.icon]}</svg></i>${String(i + 1).padStart(2, "0")} · ${w.co}</span><h2>${w.name}</h2><p class="pitch">${w.pitch}</p>
        <ul class="cs-meta">${w.meta.map(([b, t]) => `<li><b>${b}</b>${t}</li>`).join("")}</ul></header>
      ${w.shots.length ? `<div class="cs-shots cs-in">${w.shots.map((k) => `<img src="${img(k)}" alt="" loading="lazy">`).join("")}</div>` : ""}
      <div class="cs-body cs-in"><div>
        <section class="cs-sec"><h3>The problem</h3><p>${w.problem}</p></section>
        <section class="cs-sec"><h3>What I did</h3><ol>${w.did.map((t) => `<li>${t}</li>`).join("")}</ol></section>
        ${w.res.length ? `<section class="cs-sec"><h3>What changed</h3><ul class="cs-res">${w.res.map(([b, t]) => `<li><b>${b}</b><span>${t}</span></li>`).join("")}</ul></section>` : ""}
        <section class="cs-sec"><h3>Want more?</h3><div class="cs-end"><a href="${w.cs}" target="_blank" rel="noopener">${w.csLabel || "Read the full case study"} ↗</a><button type="button" data-close>Back to the box</button></div></section>
        ${fbHTML(w.name, ["The problem", "What I did", "The results"])}
      </div></div>`;
  }
  const rectClip = (r) =>
    `inset(${r.top.toFixed(1)}px ${(innerWidth - r.right).toFixed(1)}px ${(innerHeight - r.bottom).toFixed(1)}px ${r.left.toFixed(1)}px round 18px)`;
  function pick(k) {
    if (picked || !boxOpen) return;
    picked = k;
    k.el.classList.remove("hover");
    k.el.classList.add("out");
    const sc = boxScale();
    // 1: lift straight out of the box
    k.el.style.transform = stand(CH + 40);
    setTimeout(
      () => {
        // 2: turn to face you, in front of the box
        const lift = 190;
        k.el.style.transform = `translate3d(${(BW / 2 - k.x).toFixed(1)}px, ${BD * 0.9}px, ${lift}px) rotateZ(${-VIEW_Z}deg) rotateX(${-VIEW_X}deg) rotateY(0deg)`;
        setTimeout(() => expand(k), 1450);
      },
      reduce ? 0 : 520,
    );
  }
  function expand(k) {
    const r = k.el.getBoundingClientRect();
    csEl.style.setProperty("--t", k.w.t);
    csEl.style.setProperty("--c", k.w.c);
    csEl.innerHTML = csHTML(k.w);
    csEl.scrollTop = 0;
    csEl.classList.toggle("ed", k.w.id === "coupon");
    csEl.classList.toggle("mm", k.w.id === "requests");
    csEl.classList.toggle("sw", k.w.id === "swipr");
    csEl.classList.toggle("tf", k.w.id === "traum" && !SOON.traum);
    if (k.w.id === "coupon") initED();
    if (k.w.id === "requests") initMM();
    if (k.w.id === "swipr") initSW();
    if (k.w.id === "traum" && !SOON.traum) initTF();
    csEl.classList.toggle("soon", !!SOON[k.w.id]);
    if (SOON[k.w.id]) initSoon(k.w);
    phCar(csEl);
    csBar(k.w);
    csEl.style.transition = "none";
    csEl.style.clipPath = rectClip(r);
    csEl.classList.add("open");
    // a flat copy of the card grows with the page, then melts into it
    const g = k.el.cloneNode(true);
    g.classList.add("wk-ghost");
    g.classList.remove("hover");
    g.removeAttribute("aria-label");
    Object.assign(g.style, {
      left: r.left + "px",
      top: r.top + "px",
      width: r.width + "px",
      height: r.height + "px",
      opacity: 1,
    });
    document.body.appendChild(g);
    csEl.offsetWidth;
    k.el.style.opacity = 0;
    csEl.style.transition = "clip-path .9s cubic-bezier(.7, 0, .2, 1)";
    csEl.style.clipPath = "inset(0px 0px 0px 0px round 0px)";
    const ga = g.animate(
      [
        {
          left: r.left + "px",
          top: r.top + "px",
          width: r.width + "px",
          height: r.height + "px",
          borderRadius: "24px",
          opacity: 1,
        },
        {
          left: "0px",
          top: "0px",
          width: innerWidth + "px",
          height: innerHeight + "px",
          borderRadius: "0px",
          opacity: 1,
          offset: 0.6,
        },
        {
          left: "0px",
          top: "0px",
          width: innerWidth + "px",
          height: innerHeight + "px",
          borderRadius: "0px",
          opacity: 0,
        },
      ],
      {
        duration: reduce ? 1 : 1300,
        easing: "cubic-bezier(.7, 0, .2, 1)",
        fill: "forwards",
      },
    );
    ga.onfinish = () => g.remove();
    lenis && lenis.stop();
    document.documentElement.style.overflow = "hidden";
    setRoute(k.w);
    setTimeout(() => {
      csEl.classList.add("ready");
      $("#csClose").focus({ preventScroll: true });
    }, 520);
  }
  let csFrom = null;
  function openCaseAt(id, from) {
    const k = wks.find((x) => x.w.id === id);
    if (!k || picked) return;
    picked = k;
    csFrom = from;
    const r = from.getBoundingClientRect();
    setRoute(k.w);
    csEl.style.setProperty("--t", k.w.t);
    csEl.style.setProperty("--c", k.w.c);
    csEl.innerHTML = csHTML(k.w);
    csEl.scrollTop = 0;
    csEl.classList.toggle("ed", k.w.id === "coupon");
    csEl.classList.toggle("mm", k.w.id === "requests");
    csEl.classList.toggle("sw", k.w.id === "swipr");
    csEl.classList.toggle("tf", k.w.id === "traum" && !SOON.traum);
    if (k.w.id === "coupon") initED();
    if (k.w.id === "requests") initMM();
    if (k.w.id === "swipr") initSW();
    if (k.w.id === "traum" && !SOON.traum) initTF();
    csEl.classList.toggle("soon", !!SOON[k.w.id]);
    if (SOON[k.w.id]) initSoon(k.w);
    phCar(csEl);
    csBar(k.w);
    csEl.style.transition = "none";
    csEl.style.clipPath = rectClip(r);
    csEl.classList.add("open");
    csEl.offsetWidth;
    csEl.style.transition = "clip-path .9s cubic-bezier(.7, 0, .2, 1)";
    csEl.style.clipPath = "inset(0px 0px 0px 0px round 0px)";
    lenis && lenis.stop();
    document.documentElement.style.overflow = "hidden";
    setTimeout(() => {
      csEl.classList.add("ready");
      $("#csClose").focus({ preventScroll: true });
    }, 520);
  }
  function closeCase() {
    if (!picked) return;
    const k = picked;
    setRoute(null, "replace");
    if (csFrom) {
      const from = csFrom;
      csFrom = null;
      csEl.classList.remove("ready");
      const r = from.getBoundingClientRect();
      csEl.style.transition = "clip-path .7s cubic-bezier(.7, 0, .2, 1)";
      csEl.style.clipPath = rectClip(r);
      setTimeout(() => {
        csEl.classList.remove("open", "ed", "mm", "sw", "tf", "soon");
        csEl.innerHTML = "";
        edCleanup();
        document.documentElement.style.overflow = "";
        lenis && lenis.start();
        wks.forEach((w) => {
          if (w.el.style.opacity === "0") {
            w.el.style.opacity = 1;
            w.el.style.transform = stand(boxOpen ? 0 : w.z);
          }
        });
        picked = null;
        setCap(null);
        from.focus({ preventScroll: true });
      }, 720);
      return;
    }
    csEl.classList.remove("ready");
    const r = k.el.getBoundingClientRect();
    csEl.style.transition = "clip-path .75s cubic-bezier(.7, 0, .2, 1)";
    csEl.style.clipPath = rectClip(r);
    setTimeout(() => {
      k.el.style.opacity = 1;
      csEl.classList.remove("open", "ed", "mm", "sw", "tf", "soon");
      csEl.innerHTML = "";
      edCleanup();
      document.documentElement.style.overflow = "";
      lenis && lenis.start();
      const a = k.el.animate(
        [
          { transform: faced(k) },
          { transform: stand(CH + 60), offset: 0.55 },
          { transform: stand(0) },
        ],
        { duration: reduce ? 1 : 1400, easing: pickEase, fill: "forwards" },
      );
      a.onfinish = () => {
        k.el.style.transform = stand(0);
        rim(k, 0);
        k.z = 0;
        a.cancel();
        k.el.style.transition = "";
        picked = null;
        setCap(null);
        k.el.focus({ preventScroll: true });
      };
    }, 760);
  }
  // jump straight from one case study to another, without going back to the box
  function switchCase(id) {
    const k = wks.find((x) => x.w.id === id);
    if (!k || !picked || k === picked) return;
    edCleanup();
    picked.el.style.opacity = 1;
    picked.el.style.transform = stand(0);
    rim(picked, 0);
    picked.z = 0;
    picked = k;
    k.el.style.transform = faced(k);
    k.el.style.opacity = 0;
    setRoute(k.w, "replace");
    csEl.style.setProperty("--t", k.w.t);
    csEl.style.setProperty("--c", k.w.c);
    csEl.innerHTML = csHTML(k.w);
    csEl.scrollTop = 0;
    csEl.classList.toggle("ed", k.w.id === "coupon");
    csEl.classList.toggle("mm", k.w.id === "requests");
    csEl.classList.toggle("sw", k.w.id === "swipr");
    csEl.classList.toggle("tf", k.w.id === "traum" && !SOON.traum);
    if (k.w.id === "coupon") initED();
    if (k.w.id === "requests") initMM();
    if (k.w.id === "swipr") initSW();
    if (k.w.id === "traum" && !SOON.traum) initTF();
    csEl.classList.toggle("soon", !!SOON[k.w.id]);
    if (SOON[k.w.id]) initSoon(k.w);
    phCar(csEl);
    csBar(k.w);
    $("#csClose").focus({ preventScroll: true });
  }
  /* ---------- addresses: every case study and section gets its own link and tab title ---------- */
  const SITE = "James Chugh";
  const CS_SLUG = {
    coupon: "eazydiner",
    requests: "makemytrip",
    swipr: "swipr",
    traum: "traum",
    lastlook: "lastlook",
    campusx: "campusx",
  };
  const SEC_PATH = {
    journey: ["journey", "The journey"],
    work: ["work", "Work"],
    life: ["about", "About me"],
    hello: ["contact", "Say hi"],
  };
  const ROUTED =
    location.protocol.startsWith("http") &&
    /(^|\.)jameschugh\.com$|\.vercel\.app$|^localhost$|^127\./.test(
      location.hostname,
    );
  const HOME_TITLE = SITE;
  const csTitle = (w) =>
    `${CS_NAME[w.id] || w.name} · ${w.co.split(" · ")[0]} | ${SITE}`;
  const idFromPath = () => {
    const m = location.pathname.match(/^\/work\/([a-z0-9-]+)\/?$/);
    if (!m) return null;
    return Object.keys(CS_SLUG).find((k) => CS_SLUG[k] === m[1]) || null;
  };
  const setRoute = (w, how = "push") => {
    document.title = w ? csTitle(w) : HOME_TITLE;
    if (!ROUTED) return;
    const path = w ? `/work/${CS_SLUG[w.id]}` : "/";
    if (location.pathname === path) return;
    try {
      history[how === "push" ? "pushState" : "replaceState"](
        { cs: w ? w.id : null },
        "",
        path + (w ? "" : location.search),
      );
    } catch (_) {}
  };
  // a still point in the middle of the screen for links that open a case study directly
  const csAnchor = () => {
    let a = document.getElementById("csAnchor");
    if (!a) {
      a = document.createElement("i");
      a.id = "csAnchor";
      a.setAttribute("aria-hidden", "true");
      Object.assign(a.style, {
        position: "fixed",
        left: "50%",
        top: "50%",
        width: "2px",
        height: "2px",
        pointerEvents: "none",
      });
      document.body.appendChild(a);
    }
    return a;
  };
  addEventListener("popstate", () => {
    const id = idFromPath();
    if (id) {
      if (!picked) openCaseAt(id, csAnchor());
      else if (picked.w.id !== id) switchCase(id);
      document.title = csTitle(wks.find((x) => x.w.id === id).w);
    } else {
      if (picked) closeCase();
      document.title = HOME_TITLE;
    }
  });
  // sections: /journey, /work, /about, /contact
  $$("[data-go]").forEach((a) =>
    a.addEventListener("click", () => {
      const sp = SEC_PATH[a.dataset.go];
      document.title = sp ? `${sp[1]} | ${SITE}` : HOME_TITLE;
      if (ROUTED) {
        try {
          history.replaceState(null, "", sp ? "/" + sp[0] : "/");
        } catch (_) {}
      }
    }),
  );
  if (ROUTED)
    addEventListener("load", () =>
      setTimeout(() => {
        const id = idFromPath();
        if (id) {
          openCaseAt(id, csAnchor());
          document.title = csTitle(wks.find((x) => x.w.id === id).w);
          return;
        }
        const sec = Object.keys(SEC_PATH).find(
          (k) => location.pathname.replace(/\/$/, "") === "/" + SEC_PATH[k][0],
        );
        if (sec) {
          const el = sec === "work" ? $("#boxTrack") : $("#" + sec);
          if (el) {
            goTo(top(el) + (sec === "journey" ? 4 : 0));
            document.title = `${SEC_PATH[sec][1]} | ${SITE}`;
          }
        }
      }, 350),
    );
  csEl.addEventListener("click", (e) => {
    if (e.target.closest("#csClose, [data-close]")) closeCase();
    const sw = e.target.closest("[data-switch]");
    if (sw) switchCase(sw.dataset.switch);
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && picked) closeCase();
  });
  function frameWork(dt) {
    boxScale(dt);
    boxInfo.classList.toggle(
      "in",
      boxStage.getBoundingClientRect().top < vh * 0.2,
    );
    if (
      !boxOpen &&
      boxStage.getBoundingClientRect().top < vh * (mobile ? 0.6 : 0.3)
    )
      openBox();
  }

  /* =========================================================
     4b · BRAND & WEB
     ========================================================= */
  const SITES = [
    {
      name: "8x careers",
      url: "lifeat8x.vercel.app",
      href: "https://lifeat8x.vercel.app/",
      img: "8x",
      kind: "Careers · Website",
      dy: 14,
      r: 1.2,
      st: '<span class="stk pill" style="left:-16px;top:-18px;transform:rotate(-6deg)">new ↗</span>',
    },
    {
      name: "The Date Crew",
      url: "datecrew-indol.vercel.app",
      href: "https://datecrew-indol.vercel.app/",
      img: "datecrew-2",
      kind: "Matchmaking · Prototype",
      dy: -10,
      r: -1.1,
      st: '<span class="stk tape" style="left:34%;top:-14px;transform:rotate(-4deg)"></span>',
    },
    {
      name: "SolaStays",
      url: "solastays.com",
      href: "https://solastays.com/",
      img: "sola",
      kind: "Hospitality · Website",
      dy: -18,
      r: -1.5,
      st: '<span class="stk tape" style="left:40%;top:-14px"></span>',
    },
    {
      name: "SundayHotels",
      url: "booksundays.com",
      href: "https://booksundays.com/",
      img: "sundays",
      kind: "Hotels · Website",
      dy: 22,
      r: 1.2,
      st: '<span class="stk pill" style="right:-18px;top:-18px;transform:rotate(-6deg)">live ↗</span>',
    },
    {
      name: "O2 Events",
      url: "o2events.in",
      href: "https://www.o2events.in/",
      img: "o2",
      kind: "Weddings · Website",
      dy: -6,
      r: -1,
      st: '<span class="stk round" style="--sc:#C9A24B;left:-24px;top:-26px;transform:rotate(-10deg)">made<br>with ♥</span>',
    },
    {
      name: "Sundrift at 6",
      url: "sundrift.in",
      href: "https://sundrift-kappa.vercel.app/",
      img: "sundrift",
      kind: "Hospitality · Website",
      dy: 26,
      r: 1.6,
      st: '<span class="stk tape" style="right:18%;top:-14px;transform:rotate(6deg);background:rgba(159,211,255,.85)"></span>',
    },
    {
      name: "Prodyt",
      url: "prodyt.com",
      href: "https://www.prodyt.com/",
      img: "prodyt",
      kind: "SaaS · Website",
      dy: -12,
      r: -1.2,
      st: '<span class="stk pill" style="right:-18px;top:-18px;transform:rotate(6deg)">new ↗</span>',
    },
  ];
  const brandSec = $("#brand"),
    brandRow = $("#brandRow"),
    brandProg = $("#brandProg");
  brandRow.innerHTML = SITES.map(
    (x) =>
      `<a class="site" href="${x.href}" target="_blank" rel="noopener" style="--dy:${x.dy}px;--r:${x.r}deg">${x.st}<div class="win"><div class="chrome"><i></i><i></i><i></i><span>${x.url}</span></div><div class="page"><img src="v2/b/${x.img}.webp" alt="${x.name} website home page" loading="lazy"></div></div><div class="cap"><b>${x.name}</b><span>${x.kind} · visit ↗</span></div></a>`,
  ).join("");
  let bTop = 0,
    bRange = 1,
    bShift = 0;
  let bManual = false;
  function layoutBrand() {
    bManual = true;
    brandSec.classList.toggle("manual", bManual);
    if (bManual) {
      brandSec.style.height = "";
      brandRow.style.transform = "";
      bTop = top(brandSec);
      bRange = 1;
      bShift = 0;
      return;
    }
    bShift = Math.max(0, brandRow.scrollWidth - vw);
    brandSec.style.height = vh + bShift * 1.1 + "px";
    bTop = top(brandSec);
    bRange = Math.max(1, brandSec.offsetHeight - vh);
  }
  const bcur = { x: 0 };
  const bStep = (d) => {
    const c = brandRow.querySelector(".site");
    brandRow.scrollBy({
      left: d * (c ? c.offsetWidth + 40 : vw * 0.6),
      behavior: reduce ? "auto" : "smooth",
    });
  };
  $("#bPrev").addEventListener("click", () => bStep(-1));
  $("#bNext").addEventListener("click", () => bStep(1));
  const bEnds = () => {
    $("#bPrev").disabled = brandRow.scrollLeft < 8;
    $("#bNext").disabled =
      brandRow.scrollLeft > brandRow.scrollWidth - brandRow.clientWidth - 8;
  };
  brandRow.addEventListener("scroll", bEnds, { passive: true });
  setTimeout(bEnds, 500);
  let bAuto = 0,
    bStop = false;
  ["pointerdown", "wheel", "touchstart"].forEach((ev) =>
    brandRow.addEventListener(
      ev,
      () => {
        bStop = true;
        clearInterval(bAuto);
      },
      { passive: true },
    ),
  );
  [$("#bPrev"), $("#bNext")].forEach((b) =>
    b.addEventListener("click", () => {
      bStop = true;
      clearInterval(bAuto);
    }),
  );
  new IntersectionObserver(
    (es, o) =>
      es.forEach((e) => {
        if (!e.isIntersecting || bStop || reduce) return;
        o.disconnect();
        setTimeout(() => {
          if (bStop) return;
          bAuto = setInterval(() => {
            if (
              bStop ||
              brandRow.scrollLeft >
                brandRow.scrollWidth - brandRow.clientWidth - 8
            ) {
              clearInterval(bAuto);
              if (!bStop)
                setTimeout(
                  () => brandRow.scrollTo({ left: 0, behavior: "smooth" }),
                  1400,
                );
              return;
            }
            bStep(1);
          }, 2200);
        }, 900);
      }),
    { threshold: 0.45 },
  ).observe(brandRow);
  function frameBrand(dt, y) {
    if (bManual) return;
    const q = clamp((y - bTop) / bRange);
    const k = reduce ? 1 : 1 - Math.exp(-dt * 8);
    bcur.x += (-q * bShift - bcur.x) * k;
    brandRow.style.transform = `translate3d(${bcur.x.toFixed(1)}px, 0, 0)`;
    brandProg.style.setProperty("--p", (q * 100).toFixed(1) + "%");
  }

  /* =========================================================
     5 · HOW I WORK
     ========================================================= */
  /* =========================================================
     5 · MY STACK (a gift that opens on scroll)
     ========================================================= */
  const TOOL_ROLE = {
    Claude: "Think",
    Vercel: "Ship",
    Antigravity: "Build",
    Supabase: "Build",
    Figma: "Design",
    ProtoPie: "Prototype",
    Xcode: "Build",
    Notion: "Plan",
    "Apple Music": "Focus",
    "Premiere Pro": "Edit",
    "After Effects": "Motion",
    "Microsoft Teams": "Collaborate",
    Canva: "Create",
    ChatGPT: "Think",
    Vowen: "Dictate",
    Gmail: "Connect",
    ElevenLabs: "Voice",
  };
  const TOOLS = [
    {
      n: "Claude",
      bg: "#D97757",
      how: "My thinking partner. I use it to pressure-test flows, write UX copy and build faster.",
      icon: '<svg viewBox="0 0 24 24"><path fill="#fff" d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"/></svg>',
    },
    {
      n: "Vercel",
      bg: "#0B0B0B",
      how: "Where my side projects go live. Push, preview, share the link.",
      icon: '<svg viewBox="0 0 24 24"><path fill="#fff" transform="translate(3.6 4) scale(.7)" d="m12 1.608 12 20.784H0Z"/></svg>',
    },
    {
      n: "Antigravity",
      bg: "#FFFFFF",
      how: "Agent-first coding. I hand it the busywork and review what comes back.",
      icon: '<svg viewBox="0 0 24 24"><defs><linearGradient id="agG" x1="0" x2="1"><stop offset="0" stop-color="#4285F4"/><stop offset=".38" stop-color="#EA4335"/><stop offset=".68" stop-color="#FBBC05"/><stop offset="1" stop-color="#34A853"/></linearGradient></defs><path d="M4 19.5C6 12 8 4.5 12 4.5s6 7.5 8 15" fill="none" stroke="url(#agG)" stroke-width="3.4" stroke-linecap="round"/></svg>',
    },
    {
      n: "Supabase",
      bg: "#1C1C1C",
      how: "The backend behind my builds: auth, database and storage, no server to babysit.",
      icon: '<svg viewBox="0 0 24 24"><path fill="#3ECF8E" d="M11.9 1.036c-.015-.986-1.26-1.41-1.874-.637L.764 12.05C-.33 13.427.65 15.455 2.409 15.455h9.579l.113 7.51c.014.985 1.259 1.408 1.873.636l9.262-11.653c1.093-1.375.113-3.403-1.645-3.403h-9.642z"/></svg>',
    },
    {
      n: "Figma",
      bg: "#1E1E1E",
      how: "Where every screen starts: flows, systems and the messy explorations in between.",
      icon: '<svg viewBox="0 0 24 24"><path fill="#F24E1E" d="M8.5 2H12v6.67H8.5a3.33 3.33 0 0 1 0-6.67z"/><path fill="#FF7262" d="M12 2h3.5a3.33 3.33 0 0 1 0 6.67H12z"/><path fill="#A259FF" d="M8.5 8.67H12v6.66H8.5a3.33 3.33 0 0 1 0-6.66z"/><circle fill="#1ABCFE" cx="15.5" cy="12" r="3.33"/><path fill="#0ACF83" d="M8.5 15.33H12v3.34a3.33 3.33 0 1 1-3.5-3.34z"/></svg>',
    },
    {
      n: "ProtoPie",
      bg: "linear-gradient(145deg, #FF5FA8, #8B3DFF)",
      how: "Prototypes that feel real, with real logic, so user tests aren’t guesswork.",
      icon: '<svg viewBox="0 0 24 24"><path fill="#fff" d="M11 13V4a9 9 0 1 0 9 9z"/><path fill="#fff" opacity=".7" d="M13 11V2.2A9 9 0 0 1 21.8 11z"/></svg>',
    },
    {
      n: "Xcode",
      bg: "linear-gradient(160deg, #3AA0FF, #0A5BD6)",
      how: "Where LastLook came to life. SwiftUI, simulators and a lot of builds.",
      icon: '<svg viewBox="0 0 24 24"><path fill="#fff" d="M19.06 5.3327c.4517-.1936.7744-.2581 1.097-.1936.5163.1291.7744.5163.968.7098.1936.3872.9034.7744 1.2261.8389.2581.0645.7098-.6453 1.0325-1.2906.3227-.5808.5163-1.3552.4517-1.5488-.0645-.1936-.968-.5808-1.1616-.5808-.1291 0-.3872.1291-.8389.0645-.4517-.0645-.9034-.5808-1.1616-.968-.4517-.6453-1.097-1.0325-1.6778-1.3552-.6453-.3227-1.3552-.5163-2.065-.6453-1.0325-.2581-2.065-.4517-3.0975-.3227-.5808.0645-1.2906.1291-1.8069.3227-.0645 0-.1936.1936-.0645.1936s.5808.0645.5808.0645-.5807.1292-.5807.2583c0 .1291.0645.1291.1291.1291.0645 0 1.4842-.0645 2.065 0 .6453.1291 1.3552.4517 1.8069 1.2261.7744 1.4197.4517 2.7749.2581 3.2266-.968 2.1295-8.6472 15.2294-9.0344 16.1328-.3873.9034-.5163 1.4842.5807 2.065s1.6778.3227 2.0005-.0645c.3872-.5163 7.0339-17.1654 9.2925-18.2624zm-3.6138 8.7117h1.5488c1.0325 0 1.2261.5163 1.2261.7098.0645.5163-.1936 1.1616-1.2261 1.1616h-.968l.7744 1.2906c.4517.7744.2581 1.1616 0 1.4197-.3872.3872-1.2261.3872-1.6778-.4517l-.9034-1.5488c-.6453 1.4197-1.2906 2.9684-2.065 4.7753h4.0009c1.9359 0 3.5492-1.6133 3.5492-3.5492V6.5588c-.0645-.1291-.1936-.0645-.2581 0-.3872.4517-1.4842 2.0004-4.001 7.4856zm-9.8087 8.0019h-.3227c-2.3231 0-4.1945-1.8714-4.1945-4.1945V7.0105c0-2.3231 1.8714-4.1945 4.1945-4.1945h9.3571c-.1936-.1936-.968-.5163-1.7423-.4517-.3227 0-.968.1291-1.3552-.1291-.3872-.3227-.3227-.5163-.9034-.5163H4.9277c-2.6458 0-4.7753 2.1295-4.7753 4.7753v11.7447c0 2.6458 2.1295 4.7753 4.4527 4.7108.6452 0 .8388-.5162 1.0324-.9034zM20.4152 6.9459v10.9058c0 2.3231-1.8714 4.1945-4.1945 4.1945H11.897s-.3872 1.0325.8389 1.0325h3.8719c2.6458 0 4.7753-2.1295 4.7753-4.7753V8.8173c.0646-.9034-.7098-1.4842-.9679-1.8714zm-18.5851.0646v10.8413c0 1.9359 1.6133 3.5492 3.5492 3.5492h.5808c0-.0645.7744-1.4197 2.4522-4.2591.1936-.3872.4517-.7744.7098-1.2261H4.4114c-.5808 0-.9034-.3872-.968-.7098-.1291-.5163.1936-1.1616.9034-1.1616h2.3877l3.033-5.2916s-.7098-1.2906-.9034-1.6133c-.2582-.4517-.1291-.9034.129-1.1615.3872-.3872 1.0325-.5808 1.6778.4517l.2581.3872.2581-.3872c.5808-.8389.968-.7744 1.2906-.7098.5163.1291.8389.7098.3872 1.6133L8.864 14.0444h1.3552c.4517-.7744.9034-1.5488 1.3552-2.3877-.0645-.3227-.1291-.7098-.0645-1.0325.0645-.5163.3227-.968.6453-1.3552l.3872.6453c1.2261-2.1295 2.1295-3.9364 2.3877-4.6463.1291-.3872.3227-1.1616.1291-1.8069H5.3794c-2.0005.0001-3.5493 1.6134-3.5493 3.5494zM4.605 17.7872c0-.0645.7744-1.4197.7744-1.4197 1.2261-.3227 1.8069.4517 1.8714.5163 0 0-.8389 1.4842-1.097 1.7423s-.5808.3227-.9034.2581c-.5164-.129-.839-.6453-.6454-1.097z"/></svg>',
    },
    {
      n: "Notion",
      bg: "#FFFFFF",
      how: "Research notes, PRDs and the running list of ideas I’ll get to someday.",
      icon: '<svg viewBox="0 0 24 24"><path fill="#111" d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z"/></svg>',
    },
    {
      n: "Apple Music",
      bg: "linear-gradient(160deg, #FF6B84, #FA233B)",
      how: "Always on. Deep work doesn’t happen in silence for me.",
      icon: '<svg viewBox="0 0 24 24"><path fill="#fff" d="M23.994 6.124a9.23 9.23 0 00-.24-2.19c-.317-1.31-1.062-2.31-2.18-3.043a5.022 5.022 0 00-1.877-.726 10.496 10.496 0 00-1.564-.15c-.04-.003-.083-.01-.124-.013H5.986c-.152.01-.303.017-.455.026-.747.043-1.49.123-2.193.4-1.336.53-2.3 1.452-2.865 2.78-.192.448-.292.925-.363 1.408-.056.392-.088.785-.1 1.18 0 .032-.007.062-.01.093v12.223c.01.14.017.283.027.424.05.815.154 1.624.497 2.373.65 1.42 1.738 2.353 3.234 2.801.42.127.856.187 1.293.228.555.053 1.11.06 1.667.06h11.03a12.5 12.5 0 001.57-.1c.822-.106 1.596-.35 2.295-.81a5.046 5.046 0 001.88-2.207c.186-.42.293-.87.37-1.324.113-.675.138-1.358.137-2.04-.002-3.8 0-7.595-.003-11.393zm-6.423 3.99v5.712c0 .417-.058.827-.244 1.206-.29.59-.76.962-1.388 1.14-.35.1-.706.157-1.07.173-.95.045-1.773-.6-1.943-1.536a1.88 1.88 0 011.038-2.022c.323-.16.67-.25 1.018-.324.378-.082.758-.153 1.134-.24.274-.063.457-.23.51-.516a.904.904 0 00.02-.193c0-1.815 0-3.63-.002-5.443a.725.725 0 00-.026-.185c-.04-.15-.15-.243-.304-.234-.16.01-.318.035-.475.066-.76.15-1.52.303-2.28.456l-2.325.47-1.374.278c-.016.003-.032.01-.048.013-.277.077-.377.203-.39.49-.002.042 0 .086 0 .13-.002 2.602 0 5.204-.003 7.805 0 .42-.047.836-.215 1.227-.278.64-.77 1.04-1.434 1.233-.35.1-.71.16-1.075.172-.96.036-1.755-.6-1.92-1.544-.14-.812.23-1.685 1.154-2.075.357-.15.73-.232 1.108-.31.287-.06.575-.116.86-.177.383-.083.583-.323.6-.714v-.15c0-2.96 0-5.922.002-8.882 0-.123.013-.25.042-.37.07-.285.273-.448.546-.518.255-.066.515-.112.774-.165.733-.15 1.466-.296 2.2-.444l2.27-.46c.67-.134 1.34-.27 2.01-.403.22-.043.442-.088.663-.106.31-.025.523.17.554.482.008.073.012.148.012.223.002 1.91.002 3.822 0 5.732z"/></svg>',
    },
    {
      n: "Premiere Pro",
      bg: "#00005B",
      how: "Cutting reels and build-in-public videos, one jump cut at a time.",
      icon: '<svg viewBox="0 0 24 24"><text x="12" y="16.6" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="700" font-size="12.5" letter-spacing="-.3" fill="#9999FF">Pr</text></svg>',
    },
    {
      n: "After Effects",
      bg: "#00005B",
      how: "Motion studies and micro-interactions, so devs see exactly how it should feel.",
      icon: '<svg viewBox="0 0 24 24"><text x="12" y="16.6" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="700" font-size="12.5" letter-spacing="-.3" fill="#D291FF">Ae</text></svg>',
    },
    {
      n: "Microsoft Teams",
      bg: "linear-gradient(160deg, #7B83EB, #4B53BC)",
      how: "Standups, design reviews and handoff calls with PMs and devs, plus the threads that keep decisions in one place.",
      icon: '<svg viewBox="0 0 24 24"><path fill="#fff" d="M20.625 8.127q-.55 0-1.025-.205-.475-.205-.832-.563-.358-.357-.563-.832Q18 6.053 18 5.502q0-.54.205-1.02t.563-.837q.357-.358.832-.563.474-.205 1.025-.205.54 0 1.02.205t.837.563q.358.357.563.837.205.48.205 1.02 0 .55-.205 1.025-.205.475-.563.832-.357.358-.837.563-.48.205-1.02.205zm0-3.75q-.469 0-.797.328-.328.328-.328.797 0 .469.328.797.328.328.797.328.469 0 .797-.328.328-.328.328-.797 0-.469-.328-.797-.328-.328-.797-.328zM24 10.002v5.578q0 .774-.293 1.46-.293.685-.803 1.194-.51.51-1.195.803-.686.293-1.459.293-.445 0-.908-.105-.463-.106-.85-.329-.293.95-.855 1.729-.563.78-1.319 1.336-.756.557-1.67.861-.914.305-1.898.305-1.148 0-2.162-.398-1.014-.399-1.805-1.102-.79-.703-1.312-1.664t-.674-2.086h-5.8q-.411 0-.704-.293T0 16.881V6.873q0-.41.293-.703t.703-.293h8.59q-.34-.715-.34-1.5 0-.727.275-1.365.276-.639.75-1.114.475-.474 1.114-.75.638-.275 1.365-.275t1.365.275q.639.276 1.114.75.474.475.75 1.114.275.638.275 1.365t-.275 1.365q-.276.639-.75 1.113-.475.475-1.114.75-.638.276-1.365.276-.188 0-.375-.024-.188-.023-.375-.058v1.078h10.875q.469 0 .797.328.328.328.328.797zM12.75 2.373q-.41 0-.78.158-.368.158-.638.434-.27.275-.428.639-.158.363-.158.773 0 .41.158.78.159.368.428.638.27.27.639.428.369.158.779.158.41 0 .773-.158.364-.159.64-.428.274-.27.433-.639.158-.369.158-.779 0-.41-.158-.773-.159-.364-.434-.64-.275-.275-.639-.433-.363-.158-.773-.158zM6.937 9.814h2.25V7.94H2.814v1.875h2.25v6h1.875zm10.313 7.313v-6.75H12v6.504q0 .41-.293.703t-.703.293H8.309q.152.809.556 1.5.405.691.985 1.19.58.497 1.318.779.738.281 1.582.281.926 0 1.746-.352.82-.351 1.436-.966.615-.616.966-1.43.352-.815.352-1.752zm5.25-1.547v-5.203h-3.75v6.855q.305.305.691.452.387.146.809.146.469 0 .879-.176.41-.175.715-.48.304-.305.48-.715t.176-.879Z"/></svg>',
    },
    {
      n: "Canva",
      bg: "linear-gradient(135deg, #00C4CC, #7D2AE8)",
      how: "Quick social posts, thumbnails and carousels for my content, when opening Figma would be overkill.",
      icon: '<svg viewBox="0 0 24 24"><path fill="#fff" d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zM6.962 7.68c.754 0 1.337.549 1.405 1.2.069.583-.171 1.097-.822 1.406-.343.171-.48.172-.549.069-.034-.069 0-.137.069-.206.617-.514.617-.926.548-1.508-.034-.378-.308-.618-.583-.618-1.2 0-2.914 2.674-2.674 4.629.103.754.549 1.646 1.509 1.646.308 0 .65-.103.96-.24.5-.264.799-.47 1.097-.8-.073-.885.704-2.046 1.851-2.046.515 0 .926.205.96.583.068.514-.377.582-.514.582s-.378-.034-.378-.17c-.034-.138.309-.07.275-.378-.035-.206-.24-.274-.446-.274-.72 0-1.131.994-1.029 1.611.035.275.172.549.447.549.205 0 .514-.31.617-.755.068-.308.343-.514.583-.514.102 0 .17.034.205.171v.138c-.034.137-.137.548-.102.651 0 .069.034.171.17.171.092 0 .436-.18.777-.459.117-.59.253-1.298.253-1.357.034-.24.137-.48.617-.48.103 0 .171.034.205.171v.138l-.136.617c.445-.583 1.097-.994 1.508-.994.172 0 .309.102.309.274 0 .103 0 .274-.069.446-.137.377-.309.96-.412 1.474 0 .137.035.274.207.274.171 0 .685-.206 1.096-.754l.007-.004c-.002-.068-.007-.134-.007-.202 0-.411.035-.754.104-.994.068-.274.411-.514.617-.514.103 0 .205.069.205.171 0 .035 0 .103-.034.137-.137.446-.24.857-.24 1.269 0 .24.034.582.102.788 0 .034.035.069.07.069.068 0 .548-.445.89-1.028-.308-.206-.48-.549-.48-.96 0-.72.446-1.097.858-1.097.343 0 .617.24.617.72 0 .308-.103.65-.274.96h.102a.77.77 0 0 0 .584-.24.293.293 0 0 1 .134-.117c.335-.425.83-.74 1.41-.74.48 0 .924.205.959.582.068.515-.378.618-.515.618l-.002-.002c-.138 0-.377-.035-.377-.172 0-.137.309-.068.274-.376-.034-.206-.24-.275-.446-.275-.686 0-1.13.891-1.028 1.611.034.275.171.583.445.583.206 0 .515-.308.652-.754.068-.274.343-.514.583-.514.103 0 .17.034.205.171 0 .069 0 .206-.137.652-.17.308-.171.48-.137.617.034.274.171.48.309.583.034.034.068.102.068.102 0 .069-.034.138-.137.138-.034 0-.068 0-.103-.035-.514-.205-.72-.548-.789-.891-.205.24-.445.377-.72.377-.445 0-.89-.411-.96-.926a1.609 1.609 0 0 1 .075-.649c-.203.13-.422.203-.623.203h-.17c-.447.652-.927 1.098-1.27 1.303a.896.896 0 0 1-.377.104c-.068 0-.171-.035-.205-.104-.095-.152-.156-.392-.193-.667-.481.527-1.145.805-1.453.805-.343 0-.548-.206-.582-.55v-.376c.102-.754.377-1.2.377-1.337a.074.074 0 0 0-.069-.07c-.24 0-1.028.824-1.166 1.373l-.103.445c-.068.309-.377.515-.582.515-.103 0-.172-.035-.206-.172v-.137l.046-.233c-.435.31-.87.508-1.075.508-.308 0-.48-.172-.514-.412-.206.274-.445.412-.754.412-.352 0-.696-.24-.862-.593-.244.275-.523.553-.852.764-.48.309-1.028.549-1.68.549-.582 0-1.097-.309-1.371-.583-.412-.377-.651-.96-.686-1.509-.205-1.68.823-3.84 2.4-4.8.378-.205.755-.343 1.132-.343zm9.77 3.291c-.104 0-.172.172-.172.343 0 .274.137.583.309.755a1.74 1.74 0 0 0 .102-.583c0-.343-.137-.515-.24-.515z"/></svg>',
    },
    {
      n: "ChatGPT",
      bg: "#0B0B0B",
      how: "Brainstorming, quick research and rewriting copy. My second brain for first drafts.",
      icon: '<svg viewBox="0 0 24 24"><path fill="#fff" d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"/></svg>',
    },
    {
      n: "Vowen",
      bg: "linear-gradient(160deg, #FF8A5B, #E4402A)",
      how: "Voice dictation on my Mac. I talk through ideas and notes, and it types them into any app, even offline.",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 11v2"/></svg>',
    },
    {
      n: "Gmail",
      bg: "#FFFFFF",
      how: "Where recruiters, collaborators and clients reach me, and where every handoff gets a paper trail.",
      icon: '<svg viewBox="0 0 24 24"><path fill="#4285F4" d="M2 6.5v11A1.5 1.5 0 0 0 3.5 19H6V10l-4-3.5z"/><path fill="#34A853" d="M18 19h2.5a1.5 1.5 0 0 0 1.5-1.5v-11L18 10z"/><path fill="#FBBC04" d="M18 5.5V10l4-3.5V5.2c0-1.3-1.5-2-2.5-1.2z"/><path fill="#EA4335" d="M6 10V5.5l6 4.5 6-4.5V10l-6 4.5z"/><path fill="#C5221F" d="M2 5.2v1.3L6 10V5.5L4.5 4C3.5 3.2 2 3.9 2 5.2z"/></svg>',
    },
    {
      n: "ElevenLabs",
      bg: "#0B0B0B",
      how: "AI voiceovers for my reels and app demos, when I need a clean voice track fast.",
      icon: '<svg viewBox="0 0 24 24"><path fill="#fff" d="M4.6035 0v24h4.9317V0zm9.8613 0v24h4.9317V0z"/></svg>',
    },
  ];
  const giftStageEl = $("#giftStage"),
    beam = $("#beam"),
    stackTrack = $("#stackTrack"),
    stackHead = $("#stackHead"),
    gift = $("#gift"),
    lidG = $("#lid"),
    gGlow = $("#gGlowEl"),
    burst = $("#burst"),
    ring = $("#ring"),
    toolTip = $("#toolTip"),
    giftCap = $("#giftCap"),
    confetti = $("#confetti");
  let stTop = 0,
    stRange = 1,
    RX = 420,
    RY = 250,
    tipFor = -1;
  if (!hoverable) $("#giftCapV").textContent = "Tap";
  // two rows of an arc that rises out of the box: a wide back row and a tighter front row
  const MOUTH = -70;
  const BUNCH = [
    [5, 6, 5, 1],
    [4, 5, 4, 3, 1],
  ].map((rows) =>
    rows.flatMap((n, r) =>
      Array.from({ length: n }, (_, k) => [r, k - (n - 1) / 2]),
    ),
  );
  let BS = 104,
    BCY = -380;
  // an organic cloud of balloons (a sunflower spread inside an ellipse), all tied back to the box
  // the tools land in a neat, glassy grid above the box, like a home screen
  let TS = 1,
    BRX = 0,
    BRY = 0,
    COLS = 6,
    PX = 104,
    PY = 106,
    GTOP = -420,
    GIFT_LIFT = 0;
  const toolPos = (i) => {
    const n = TOOLS.length,
      rows = Math.ceil(n / COLS),
      r = Math.floor(i / COLS),
      inRow = r < rows - 1 ? COLS : n - COLS * (rows - 1),
      c = i % COLS;
    return [(c - (inRow - 1) / 2) * PX, GTOP + r * PY + PY / 2];
  };
  const toolPosOld = (i) => {
    if (mobile) {
      const row = i < 4 ? 0 : i < 8 ? 1 : 2,
        inRow = row < 2 ? 4 : TOOLS.length - 8,
        k = row < 2 ? i % 4 : i - 8;
      return [
        (k - (inRow - 1) / 2) * Math.min(86, vw * 0.22),
        -210 - (2 - row) * 100,
      ];
    }
    const a = ((188 + (164 * i) / (TOOLS.length - 1)) * Math.PI) / 180;
    return [Math.cos(a) * RX, MOUTH + Math.sin(a) * RY];
  };
  const toolEls = TOOLS.map((t, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "tool";
    b.style.setProperty("--bg", t.bg);
    b.style.setProperty("--i", i);
    b.setAttribute("aria-label", `${t.n}: ${t.how}`);
    b.innerHTML = `<span class="ti">${t.icon}</span><span class="tn">${t.n.replace("Microsoft ", "")}</span>`;
    b.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse") showTip(i);
    });
    b.addEventListener("pointerleave", (e) => {
      if (e.pointerType === "mouse") showTip(-1);
    });
    b.addEventListener("focus", () => showTip(i));
    b.addEventListener("blur", () => showTip(-1));
    b.addEventListener("click", () => showTip(tipFor === i ? -1 : i));
    ring.appendChild(b);
    return b;
  });
  Array.from({ length: 14 }, (_, k) => {
    const el = document.createElement("i");
    el.style.cssText = `--x0:${((k * 37) % 120) - 60}px;--x1:${((k * 71) % 260) - 130}px;--d:${(-k * 0.41).toFixed(2)}s;--s:${(0.4 + ((k * 29) % 10) / 14).toFixed(2)}`;
    confetti.appendChild(el);
  });
  const strSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  strSvg.setAttribute("class", "strings");
  strSvg.setAttribute("aria-hidden", "true");
  ring.before(strSvg);
  const strings = TOOLS.map(() => {
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    strSvg.appendChild(p);
    return p;
  });
  function showTip(i) {
    tipFor = i;
    toolEls.forEach((b, k) => b.classList.toggle("on", k === i));
    ring.classList.toggle("hov", i >= 0);
    if (i < 0 || !toolEls[i].classList.contains("set")) {
      toolTip.classList.remove("in");
      giftCap.classList.remove("hide");
      ring.classList.toggle("hov", false);
      return;
    }
    const t = TOOLS[i];
    $("#ttN").textContent = t.n;
    $("#ttP").textContent = t.how;
    $("#ttC").textContent = TOOL_ROLE[t.n] || "";
    $("#ttI").innerHTML = t.icon;
    toolTip.style.setProperty("--bg", t.bg);
    // sit right next to the hovered icon: outside edge first, flip inward if there's no room
    const [px, py] = toolPos(i),
      w = mobile ? 220 : 300,
      gap = mobile ? 40 : 58;
    let tx,
      ty = py;
    if (mobile) {
      tx = clamp(px, -vw / 2 + w / 2 + 12, vw / 2 - w / 2 - 12);
      ty = py < GTOP + PY ? py + gap + 60 : py - gap - 56;
    } else {
      const out = px >= 0 ? 1 : -1;
      tx = px + out * (gap + w / 2);
      if (Math.abs(tx) + w / 2 > vw / 2 - 16) tx = px - out * (gap + w / 2);
    }
    toolTip.style.left = tx.toFixed(0) + "px";
    toolTip.style.top = ty.toFixed(0) + "px";
    toolTip.classList.add("in");
    giftCap.classList.add("hide");
  }
  let giftTap = false,
    giftQ = 0,
    giftGo = false;
  const giftBtn = document.createElement("button");
  giftBtn.type = "button";
  giftBtn.className = "gift-tap";
  giftBtn.innerHTML = "<i></i>Tap to unwrap";
  $("#giftStage").parentElement.appendChild(giftBtn);
  const unwrap = () => {
    if (giftTap && !giftGo) {
      giftGo = true;
      giftBtn.classList.add("gone");
    }
  };
  giftBtn.addEventListener("click", unwrap);
  $("#giftStage").addEventListener("click", unwrap);
  function layoutStack() {
    giftTap = true;
    $("#stack").classList.toggle("tap", giftTap);
    stTop = top(stackTrack);
    stRange = Math.max(1, stackTrack.offsetHeight - vh);
    RX = mobile ? vw * 0.44 : Math.min(vw * 0.42, 620);
    RY = mobile ? Math.min(vh * 0.46, 380) : Math.min(vh * 0.58, 480);
    COLS = mobile ? (vh < 720 ? 6 : 5) : 9;
    PX = mobile ? Math.min(74, (vw - 24) / COLS) : Math.min(112, (vw - 80) / 9);
    PY = mobile ? 84 : 116;
    BS = 1;
    BRX = (COLS * PX) / 2;
    // heading, icon rows and gift stack as one tight group: the gift sits right under the last row of icons
    const pinBox = $("#giftStage").parentElement.getBoundingClientRect(),
      headB = stackHead.getBoundingClientRect().bottom - pinBox.top;
    const giftTop = mobile ? 125 : 170,
      gapTop = mobile ? 18 : 30,
      gapMid = mobile ? 24 : 44,
      rows = Math.ceil(TOOLS.length / COLS);
    // short screens: tighten and shrink the icon grid so it always sits fully above the gift
    const room =
        pinBox.height -
        (mobile ? 120 : 150) -
        (headB + gapTop + gapMid + giftTop),
      basePY = PY;
    if (rows * PY > room) PY = Math.max(mobile ? 42 : 62, room / rows);
    TS = Math.min(1, PY / basePY);
    PX = Math.max(PX * TS, Math.min(PX, (vw - 24) / COLS) * TS);
    const gridH = rows * PY;
    const stageY = Math.min(
      pinBox.height - (mobile ? 120 : 150),
      headB + gapTop + gridH + gapMid + giftTop,
    );
    $("#giftStage").style.top = stageY + "px";
    GTOP = headB + gapTop - stageY;
    GIFT_LIFT = Math.max(0, stageY - (headB + gapTop + giftTop));
  }
  function frameStack(y) {
    // the unwrap plays on its own clock: about seven unhurried seconds, eased at both ends
    if (giftTap && giftGo) {
      if (!giftGo.t) giftGo = { t: performance.now() };
      const u = reduce ? 1 : Math.min(1, (performance.now() - giftGo.t) / 7000);
      giftQ = u < 1 ? 0.5 - 0.5 * Math.cos(Math.PI * u) : 1;
    }
    if (giftTap && !giftGo) {
      const gb = gift.getBoundingClientRect(),
        pb = giftBtn.parentElement.getBoundingClientRect();
      if (gb.height)
        giftBtn.style.top = (gb.bottom - pb.top + 18).toFixed(0) + "px";
    }
    const q = giftTap ? giftQ : clamp((y - stTop) / stRange),
      now = performance.now() / 1000;
    const rise = ss(range(q, 0, 0.05)),
      shake = range(q, 0.03, 0.17),
      open = ss(range(q, 0.16, 0.25)),
      drop = ss(range(q, 0.14, 0.28));
    giftStageEl.style.transform = `translate3d(0, ${(-(1 - drop) * GIFT_LIFT).toFixed(1)}px, 0)`;
    const amp = reduce ? 0 : shake * (1 - open) * 3.5,
      rot = Math.sin(now * 23) * amp,
      hop = Math.abs(Math.sin(now * 11.5)) * amp * 1.4;
    gift.style.transform = `translate3d(0, ${((1 - rise) * vh * 0.08 - hop).toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${(0.9 + 0.1 * rise).toFixed(3)})`;
    lidG.style.transform = `translate(${(open * 90).toFixed(1)}px, ${(-open * 150 + Math.sin(open * Math.PI) * -40 + ss(range(q, 0.25, 0.38)) * 110).toFixed(1)}px) rotate(${(open * 28).toFixed(1)}deg)`;
    gGlow.setAttribute("opacity", open.toFixed(3));
    burst.style.opacity = (open * 0.95).toFixed(3);
    burst.style.scale = (0.55 + 0.45 * open).toFixed(3);
    $("#giftStage").classList.toggle("open", open > 0.6);
    beam.style.opacity = (open * 0.8).toFixed(3);
    const hk = 0;
    stackHead.style.opacity = (1 - hk).toFixed(3);
    stackHead.style.transform = `translate3d(0, ${(-hk * 40).toFixed(1)}px, 0)`;
    giftCap.style.opacity = 0;
    toolEls.forEach((el, i) => {
      const s0 = 0.27 + i * 0.028,
        f = ss(range(q, s0, s0 + 0.11)),
        [tx, ty] = toolPos(i);
      const cx = tx * 0.25,
        cy = ty - 60,
        sx = 0,
        sy = MOUTH,
        u = 1 - f;
      const x = u * u * sx + 2 * u * f * cx + f * f * tx,
        yy = u * u * sy + 2 * u * f * cy + f * f * ty;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${yy.toFixed(1)}px, 0) scale(${((0.2 + 0.8 * f) * TS).toFixed(3)}) rotate(${(u * (tx < 0 ? -40 : 40)).toFixed(1)}deg)`;
      el.style.opacity = f > 0 ? Math.min(1, f * 5).toFixed(2) : 0;
      el.style.pointerEvents = f > 0.98 ? "" : "none";
      const set = f > 0.98;
      if (el.classList.contains("set") !== set) {
        el.classList.toggle("set", set);
        if (!set && tipFor === i) showTip(-1);
      }
    });
  }

  const procLine = $("#procLine"),
    procFg = $("#procFg"),
    procBg = $("#procBg");
  let pNodes = [],
    pLen = 0,
    pTop = 0;
  PROC.forEach(([b, s, c], i) => {
    const n = document.createElement("div");
    n.className = "pnode" + (i % 2 ? " up" : "");
    n.style.setProperty("--c", c);
    n.innerHTML = `<span class="dot"></span><b>${b}</b><span>${s}</span>`;
    procLine.appendChild(n);
    pNodes.push(n);
  });
  function layoutProc() {
    pTop = top(procLine);
    if (mobile) return;
    const w = procLine.clientWidth,
      h = procLine.clientHeight,
      mid = h * 0.5,
      amp = h * 0.16,
      n = PROC.length;
    const pts = PROC.map((_, i) => [
      w * (0.04 + (0.92 * i) / (n - 1)),
      mid + (i % 2 ? -amp : amp),
    ]);
    let d = `M 0 ${mid}`;
    let prev = [0, mid];
    pts.forEach((p) => {
      const mx = (prev[0] + p[0]) / 2;
      d += ` C ${mx} ${prev[1]}, ${mx} ${p[1]}, ${p[0]} ${p[1]}`;
      prev = p;
    });
    d += ` C ${w} ${prev[1]}, ${w} ${mid}, ${w + 20} ${mid}`;
    procBg.setAttribute("d", d);
    procFg.setAttribute("d", d);
    $("#procSvg").setAttribute("viewBox", `0 0 ${w} ${h}`);
    pLen = procFg.getTotalLength();
    procFg.style.strokeDasharray = pLen;
    procFg.style.strokeDashoffset = pLen;
    pNodes.forEach((nd, i) => {
      nd.style.left = pts[i][0] + "px";
      nd.style.top = pts[i][1] - 13 + "px";
      if (i % 2) nd.style.top = pts[i][1] + 13 + "px";
    });
  }
  function frameProc(y) {
    const q = clamp(
      (y + vh * 0.8 - pTop) / (procLine.offsetHeight + vh * 0.35),
    );
    if (!mobile && pLen)
      procFg.style.strokeDashoffset = (pLen * (1 - q)).toFixed(1);
    pNodes.forEach((n, i) =>
      n.classList.toggle(
        "in",
        mobile
          ? n.getBoundingClientRect().top < vh * 0.85
          : q > (i + 0.3) / PROC.length,
      ),
    );
  }

  /* ---------- highlights that paint as they enter ---------- */
  const lateHl = [
    "#journeyHl",
    "#workHl",
    "#brandHl",
    "#stackHl",
    "#llHl",
    "#procHl",
    "#notesHl",
    "#lifeHl",
  ].map((s) => $(s));
  const helloRq = $("#helloRq");
  helloRq.style.animation = "none";
  const cloudsFoot = $$("#cloudsFoot img"),
    cloudsFootEl = $("#cloudsFoot");
  let dockY = 0;
  const dock = $(".bar .nav");
  const navLinks = $$(".bar .nav a[data-go]"),
    navInd = $("#navInd");
  let navOn = null,
    navTops = [];
  function frameMisc(y) {
    if (!navTops.length)
      navTops = navLinks.map((a) => top($("#" + a.dataset.go)));
    let cur = null;
    navLinks.forEach((a, k) => {
      if (a.offsetParent && navTops[k] <= y + vh * 0.5) cur = a;
    });
    if (y < vh * 0.5)
      cur = navLinks.find((a) => a.dataset.go === "top") || null;
    if (navOn && navOn === cur && navInd.offsetWidth !== navOn.offsetWidth) {
      navInd.style.width = navOn.offsetWidth + "px";
      navInd.style.transform = `translateX(${navOn.offsetLeft}px)`;
    }
    if (cur !== navOn) {
      navOn = cur;
      navLinks.forEach((a) => a.classList.toggle("on", a === cur));
      navInd.classList.toggle("on", !!cur);
      if (cur) {
        navInd.style.width = cur.offsetWidth + "px";
        navInd.style.transform = `translateX(${cur.offsetLeft}px)`;
      }
    }
    const inMap = y > jTop - vh * 0.4 && y < jTop + jRange + vh * 0.3,
      bx = boxTrack.getBoundingClientRect(),
      pinned =
        (bx.top < vh * 0.3 && bx.bottom > vh * 0.7) ||
        (y > stTop - vh * 0.2 && y < stTop + stRange) ||
        (y > rvTop - vh * 0.2 && y < rvTop + rvRange) ||
        (y > bTop - vh * 0.2 && y < bTop + bRange);
    if (y > dockY + 3 && y > vh * 0.5) {
      if (dock.dataset.dn !== "1") dock.dataset.dn = 1;
    } else if (y < dockY - 3 && dock.dataset.dn) dock.dataset.dn = "";
    if (dock.classList.contains("away")) dock.classList.remove("away");
    dockY = y; // the nav always stays on screen
    lateHl.forEach((h) => {
      if (
        !h.classList.contains("on") &&
        h.getBoundingClientRect().top < vh * 0.78
      )
        h.classList.add("on");
    });
    const hr = helloRq.getBoundingClientRect();
    if (hr.top < vh * 0.8 && !helloRq.dataset.done) {
      helloRq.dataset.done = 1;
      helloRq.classList.add("painted");
    }
    const fr = cloudsFootEl.getBoundingClientRect(),
      fq = clamp(1 - fr.top / vh),
      fk = fq.toFixed(3);
    if (fk !== frameMisc.fk) {
      frameMisc.fk = fk;
      cloudsFoot.forEach(
        (im) =>
          (im.style.transform =
            `translate3d(0, ${(-fq * vh * +im.dataset.sp).toFixed(1)}px, 0)` +
            (im.dataset.f ? " scaleX(-1)" : "")),
      );
    }
  }
  const st = document.createElement("style");
  st.textContent =
    "#helloRq::before{animation:none}#helloRq.painted::before{animation:paint 1s var(--ease) .1s forwards}";
  document.head.appendChild(st);

  /* ---------- copy email ---------- */
  $("#copy").addEventListener("click", (e) => {
    const b = e.currentTarget,
      text = $("#mailText").textContent;
    const done = () => {
      b.classList.add("ok");
      b.title = "Copied";
      setTimeout(() => {
        b.classList.remove("ok");
        b.title = "Copy email";
      }, 1800);
    };
    try {
      navigator.clipboard.writeText(text).then(done, () => selectMail());
    } catch (_) {
      selectMail();
    }
  });
  function selectMail() {
    const r = document.createRange();
    r.selectNodeContents($("#mailText"));
    const s = getSelection();
    s.removeAllRanges();
    s.addRange(r);
  }

  /* ---------- LastLook: a line that reveals itself ---------- */
  const llRevTrack = $("#llRevTrack"),
    llRevEl = $("#llRev");
  let llTop = 0,
    llRange = 1,
    rvTop = 0,
    rvRange = 1,
    llLit = -1;
  const llWords = [];
  (function split(node) {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const f = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((tok) => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) {
            f.appendChild(document.createTextNode(tok));
            return;
          }
          const w = document.createElement("span");
          w.className = "w";
          w.textContent = tok;
          llWords.push(w);
          f.appendChild(w);
        });
        n.replaceWith(f);
      } else if (n.classList && n.classList.contains("w")) llWords.push(n);
      else split(n);
    });
  })(llRevEl);
  const llMarks = $$(".hl", llRevEl).map((el) => ({
    el,
    last: llWords.indexOf($$(".w", el).pop()),
  }));
  function layoutLL() {
    const sec = $("#lastlook");
    llTop = top(sec);
    llRange = Math.max(1, sec.offsetHeight - vh);
    rvTop = top(llRevTrack);
    rvRange = Math.max(1, llRevTrack.offsetHeight - vh);
  }
  const llRoles = $("#llRoles");
  function frameLL(y) {
    if (
      !llRoles.classList.contains("in") &&
      llRoles.getBoundingClientRect().top < vh * 0.82
    )
      llRoles.classList.add("in");
    const p = playIn(llRevEl, "ll", 2600),
      lit = tour.llLit != null ? tour.llLit : p * llWords.length * 1.05;
    if (Math.abs(lit - llLit) < 0.05) return;
    llLit = lit;
    const b1 = DIMW();
    llWords.forEach((w, i) => {
      w.style.opacity = (b1 + (1 - b1) * clamp(lit - i)).toFixed(3);
    });
    llMarks.forEach((m) => m.el.classList.toggle("on", lit >= m.last + 1));
  }

  const lookEyes = $$("#llRev .oo s");
  addEventListener(
    "pointermove",
    (e) => {
      const r = llRevEl.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      lookEyes.forEach((b) => {
        const p = b.parentElement.getBoundingClientRect(),
          dx = e.clientX - (p.left + p.width / 2),
          dy = e.clientY - (p.top + p.height / 2),
          a = Math.atan2(dy, dx),
          m = Math.min(1, Math.hypot(dx, dy) / 260) * p.width * 0.2;
        b.style.setProperty("--ex", (Math.cos(a) * m).toFixed(1) + "px");
        b.style.setProperty("--ey", (Math.sin(a) * m * 1.2).toFixed(1) + "px");
      });
    },
    { passive: true },
  );

  /* ---------- the notes wall ---------- */
  const NOTE_COLORS = [
    "#FFE98A",
    "#FFD1C4",
    "#CFE7FF",
    "#D9CCFF",
    "#C9EBD2",
    "#FFE0B8",
  ];
  const esc = (t) =>
    String(t == null ? "" : t).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const hashStr = (str) => {
    let h = 2166136261;
    for (const ch of String(str)) {
      h ^= ch.charCodeAt(0);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  };
  function avatarSVG(seed) {
    let a = hashStr(seed || "x");
    const r = () => (
      (a =
        Math.imul(a ^ (a >>> 15), 2246822507) ^
        Math.imul(a ^ (a >>> 13), 3266489909)),
      (a >>> 0) / 4294967296
    );
    const bg = [
        "#FFD23F",
        "#9FD3FF",
        "#FFB4A0",
        "#BDEBC0",
        "#D9CCFF",
        "#FFC98A",
      ][Math.floor(r() * 6)],
      skin = ["#F6D2B4", "#E4AE84", "#C98B62", "#8D5A3B", "#FBE3CF"][
        Math.floor(r() * 5)
      ];
    const hairC = [
        "#1B1B1F",
        "#5A3A22",
        "#A0703F",
        "#E0B35A",
        "#C44A2C",
        "#6B7A99",
      ][Math.floor(r() * 6)],
      hs = Math.floor(r() * 4),
      ey = r() > 0.5,
      mouth = Math.floor(r() * 3);
    const hair = [
      `<path d="M18 30c0-10 6-17 14-17s14 7 14 17c-4-5-9-7-14-7s-10 2-14 7z" fill="${hairC}"/>`,
      `<path d="M17 32c-1-12 6-20 15-20s16 8 15 20l-3-6c-6 1-18 1-24 0z" fill="${hairC}"/><path d="M17 32c0 8 1 16 3 20h-4c-2-6-2-14 1-20zM47 32c0 8-1 16-3 20h4c2-6 2-14-1-20z" fill="${hairC}"/>`,
      `<path d="M19 26c2-8 8-12 13-12s11 4 13 12H19z" fill="${hairC}"/><path d="M17 26h30v4H17z" fill="${hairC}"/>`,
      `<circle cx="32" cy="13" r="6" fill="${hairC}"/><path d="M19 29c1-9 7-14 13-14s12 5 13 14c-5-3-8-4-13-4s-8 1-13 4z" fill="${hairC}"/>`,
    ][hs];
    const eyes = ey
      ? '<circle cx="27" cy="33" r="2.2" fill="#1B1B1F"/><circle cx="37" cy="33" r="2.2" fill="#1B1B1F"/>'
      : '<path d="M24.5 33.5q2.5-2.5 5 0M34.5 33.5q2.5-2.5 5 0" stroke="#1B1B1F" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
    const m = [
      '<path d="M28 40q4 4 8 0" stroke="#1B1B1F" stroke-width="1.8" fill="none" stroke-linecap="round"/>',
      '<ellipse cx="32" cy="41" rx="3.2" ry="2.4" fill="#1B1B1F"/>',
      '<path d="M27 40q5 5 10 0z" fill="#fff" stroke="#1B1B1F" stroke-width="1.4" stroke-linejoin="round"/>',
    ][mouth];
    return `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="${bg}"/><path d="M14 64c2-11 9-16 18-16s16 5 18 16z" fill="${["#13233A", "#FF6B4A", "#2A7BD1", "#2E9E6B", "#7B5CD6"][Math.floor(r() * 5)]}"/><rect x="28" y="42" width="8" height="8" fill="${skin}"/><ellipse cx="32" cy="33" rx="13" ry="14" fill="${skin}"/>${hair}${eyes}<circle cx="24" cy="38" r="2.4" fill="#FF8A7A" opacity=".45"/><circle cx="40" cy="38" r="2.4" fill="#FF8A7A" opacity=".45"/>${m}</svg>`;
  }
  const safePhoto = (p) =>
    typeof p === "string" &&
    (/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(p) ||
      /^v2\/[a-z0-9/_-]+\.webp$/.test(p))
      ? p
      : "";
  const faceHTML = (n) => {
    const p = safePhoto(n.photo);
    return p ? `<img src="${p}" alt="">` : avatarSVG(n.avatar || n.name);
  };
  const fmtDate = (t) => {
    try {
      return new Date(t).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
      });
    } catch (_) {
      return "";
    }
  };
  const nwRows = [$("#nwRow1"), $("#nwRow2")];
  let wallNotes = [],
    localNotes = [],
    freshId = null;
  try {
    localNotes = JSON.parse(localStorage.getItem("jc-notes") || "[]").filter(
      (n) => n && n.note,
    );
  } catch (_) {}
  // company logos come from Simple Icons (free, open source), loaded only when someone types a company
  const SI = "https://cdn.jsdelivr.net/npm/simple-icons@13";
  const coSlug = (t) =>
    String(t)
      .replace(/\+/g, "plus")
      .replace(/^\./, "dot-")
      .replace(/\./g, "dot")
      .replace(/&/g, "and")
      .replace(/ß/g, "ss")
      .replace(/[łŀ]/g, "l")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
  const okBrand = (b) =>
    b && /^[a-z0-9]{1,60}$/.test(b.s) && /^[0-9A-Fa-f]{6}$/.test(b.h)
      ? { s: b.s, h: b.h }
      : null;
  const logoHTML = (name, b, cls = "co") => {
    b = okBrand(b);
    const ch = esc((String(name).trim()[0] || "?").toUpperCase());
    return b
      ? `<i class="${cls}" style="--bh:#${b.h}"><img src="${SI}/icons/${b.s}.svg" alt="" loading="lazy" onerror="this.replaceWith(document.createTextNode('${ch}'))"></i>`
      : `<i class="${cls} mono">${ch}</i>`;
  };
  const workHTML = (n) => {
    const co = String(n.company || "").trim(),
      ro = String(n.role || "").trim();
    if (!co && !ro) return "";
    return `<small class="nw-work">${co ? logoHTML(co, n.brand) : ""}<span>${esc(ro)}${ro && co ? " · " : ""}${co ? `<em>${esc(co)}</em>` : ""}</span></small>`;
  };
  // keep the wall readable: no keyboard mashing, no one-word or number-only notes (the server applies the same rules)
  const KROWS = [
    "qwertyuiop",
    "asdfghjkl",
    "zxcvbnm",
    "poiuytrewq",
    "lkjhgfdsa",
    "mnbvcxz",
  ];
  const junkWord = (w) => {
    const L = w.replace(/[^A-Za-z]/g, "");
    if (L.length >= 4 && KROWS.some((r) => r.includes(L.toLowerCase())))
      return true;
    if (L.length < 6) return false;
    let flips = 0;
    for (let i = 1; i < L.length; i++)
      if (
        (L[i] === L[i].toUpperCase()) !==
        (L[i - 1] === L[i - 1].toUpperCase())
      )
        flips++;
    const vowels = (L.match(/[aeiouy]/gi) || []).length / L.length,
      run = Math.max(0, ...(L.match(/[^aeiou]+/gi) || []).map((r) => r.length));
    return (
      (flips >= 4 && L.length >= 8) ||
      (vowels < 0.25 && run >= 7 && L.length >= 8)
    );
  };
  const junkText = (t) =>
    String(t || "")
      .split(/\s+/)
      .some(junkWord);
  // a note has to read like something a person meant: not interjections ("uh uh ah ah"), not the same words over and over, and with a couple of real words in it
  const FILLER = new Set([
    "uh",
    "uhh",
    "uhm",
    "um",
    "umm",
    "ah",
    "aah",
    "ahh",
    "oh",
    "ohh",
    "eh",
    "hm",
    "hmm",
    "hmmm",
    "mm",
    "mmm",
    "huh",
    "ha",
    "haha",
    "hahaha",
    "hehe",
    "heh",
    "lol",
    "lmao",
    "blah",
    "bla",
    "la",
    "na",
    "nah",
    "ya",
    "yay",
    "woo",
    "yeah",
    "yep",
    "nope",
    "test",
    "testing",
    "asdf",
    "abc",
    "xyz",
    "zzz",
    "ok",
    "okay",
    "hi",
    "hey",
    "hello",
    "wow",
    "yo",
  ]);
  const FAKE_NAME =
    /^(test(ing|er|user)?\d*|asdf\w*|qwerty\w*|admin|user\d*|abc|xyz|demo|sample|fake|null|none|na|n\/a|name|anonymous|anon|xxx+|aaa+|hello|hi|hey|me|no ?one|nobody|someone|god)$/i;
  const fakeName = (v) => FAKE_NAME.test(String(v || "").trim());
  function nonsense(t) {
    const w =
        String(t || "")
          .toLowerCase()
          .match(/[\p{L}\p{M}']+/gu) || [],
      n = w.length;
    if (n < 2 || new Set(w).size < 2) return true;
    const uniq = new Set(w).size,
      fill = w.filter((x) => FILLER.has(x) || /^(.)\1+$/.test(x)).length;
    const cnt = {};
    w.forEach((x) => {
      cnt[x] = (cnt[x] || 0) + 1;
    });
    if (fill / n >= 0.5) return true; // uh uh ah ah
    const stutter = w.filter(
      (x) =>
        /(\p{L}{2,3})\1/u.test(x.replace(/(\p{L})\1+/gu, "$1")) ||
        /^(\p{L})\1$/u.test(x),
    ).length; // ththath, aa (a stretched "sooo" is fine)
    if (stutter >= 2 || (n >= 3 && stutter / n >= 0.25)) return true;
    if (n >= 4 && uniq / n < 0.6) return true; // the same few words again and again
    if (
      Math.max(...Object.values(cnt)) >= 3 &&
      Math.max(...Object.values(cnt)) / n >= 0.3
    )
      return true;
    if (n >= 4) {
      const bg = {};
      for (let i = 0; i < n - 1; i++) {
        const k = w[i] + " " + w[i + 1];
        bg[k] = (bg[k] || 0) + 1;
      }
      if (Math.max(...Object.values(bg)) >= 2 && uniq / n < 0.75) return true;
    }
    return (
      w.filter(
        (x) =>
          x.length >= 3 &&
          !FILLER.has(x) &&
          (/[aeiouy]/.test(x) || !/[a-z]/.test(x)),
      ).length < 2
    ); // at least two real words
  }

  // (same rules as the server) an email has to look like a real person's: proper shape, a real-looking name and domain, no throwaway or placeholder services, no common typos
  const FAKE_DOMAINS = [
    "example.com",
    "example.org",
    "example.net",
    "test.com",
    "test.test",
    "test.in",
    "fake.com",
    "fakemail.com",
    "noemail.com",
    "none.com",
    "abc.com",
    "asdf.com",
    "xyz.com",
    "domain.com",
    "email.test",
    "mailinator.com",
    "guerrillamail.com",
    "guerrillamail.net",
    "sharklasers.com",
    "10minutemail.com",
    "tempmail.com",
    "temp-mail.org",
    "tempmail.net",
    "yopmail.com",
    "trashmail.com",
    "throwawaymail.com",
    "getnada.com",
    "maildrop.cc",
    "dispostable.com",
    "fakeinbox.com",
    "mailnesia.com",
    "mintemail.com",
    "moakt.com",
    "emailondeck.com",
    "spamgourmet.com",
    "mohmal.com",
    "burnermail.io",
  ];
  const TYPO_DOMAINS = [
    "gmial.com",
    "gamil.com",
    "gmai.com",
    "gmail.co",
    "gmail.cm",
    "gmaill.com",
    "gmal.com",
    "gnail.com",
    "gmail.con",
    "hotmial.com",
    "hotmal.com",
    "yaho.com",
    "yahooo.com",
    "yahoo.co",
    "outlok.com",
    "outlook.co",
  ];
  const FAKE_LOCALS = [
    "test",
    "testing",
    "fake",
    "asdf",
    "qwerty",
    "abc",
    "abcd",
    "xyz",
    "noreply",
    "no-reply",
    "nobody",
    "none",
    "null",
    "email",
    "example",
    "user",
    "admin",
    "name",
    "sample",
    "demo",
    "spam",
    "trash",
  ];
  function emailOk(e) {
    e = String(e || "")
      .trim()
      .toLowerCase();
    const m =
      /^([a-z0-9][a-z0-9._%+-]{0,63})@((?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24})$/.exec(
        e,
      );
    if (!m || e.length > 120) return false;
    const [, local, domain] = m;
    if (/\.\.|\.$|^\./.test(local) || /[._%+-]{2,}/.test(local)) return false;
    if (FAKE_DOMAINS.includes(domain) || TYPO_DOMAINS.includes(domain))
      return false;
    if (FAKE_LOCALS.includes(local.replace(/[0-9._-]+$/, ""))) return false;
    if ((local.match(/[a-z]/g) || []).length < 2) return false; // 12345@…, a@…
    if (/^(.)\1{3,}/.test(local) || /(.)\1{4,}/.test(local)) return false;
    if (/lihwak/.test(e) || /(.)\1{3,}/.test(domain)) return false;
    if (
      domain
        .split(".")
        .slice(0, -1)
        .some(
          (p) =>
            p.length >= 6 &&
            (p.match(/[aeiou]/g) || []).length / p.length < 0.2,
        )
    )
      return false; // aaaaa@, hellooooo@
    if (
      junkText(local.replace(/[0-9._%+-]+/g, " ")) ||
      domain
        .split(".")
        .slice(0, -1)
        .some((p) => junkWord(p))
    )
      return false; // keyboard mashing
    return true;
  }

  const noteShort = (t) => {
    t = String(t || "").trim();
    return (
      t.length < 8 || t.split(/\s+/).filter((w) => /\p{L}/u.test(w)).length < 2
    );
  };
  // notes taken down by hand (the server hides the same ones)
  const NOTE_BLOCK = [
    "lihwak",
    "testing the functionality and and validation",
    "ai slop",
    "uh uh",
    "this isss a aa hit",
    "fufufafa",
  ];
  const NOTE_HIDE = new Set(["269cd466-01aa-4799-8fd2-332bbde695b7"]);
  const noteBlocked = (n) => {
    if (n.id && NOTE_HIDE.has(n.id)) return true;
    const t = [n.note, n.name, n.company, n.role].join(" ").toLowerCase();
    return NOTE_BLOCK.some((w) => t.includes(w));
  };
  // one Tamil note on the wall, shown in English (the original was cut off at the 200-character limit)
  const NOTE_EN = [
    [
      "படைப்பாற்றல், நேர்த்தியான",
      "This portfolio is the finest expression of creativity, elegant design and meticulous craftsmanship. Its unique artistry and flawless creation are beautifully reflected in it.",
    ],
  ];
  const noteEn = (n) => {
    const t = String(n.note || "").replace(/^["“\s]+/, ""),
      hit = NOTE_EN.find(([k]) => t.startsWith(k));
    return hit ? { ...n, note: hit[1] } : n;
  };
  const noteOk = (n) =>
    !noteBlocked(n) &&
    !noteShort(n.note) &&
    !nonsense(n.note) &&
    !fakeName(n.name) &&
    !(n.company && fakeName(n.company)) &&
    !(n.role && fakeName(n.role)) &&
    /\p{L}/u.test(String(n.name || "")) &&
    ![n.note, n.name, n.company, n.role].some(junkText);
  function noteCard(n, k) {
    if (n.ghost)
      return `<button type="button" class="nw-card nw-ghost" data-open style="--r:${k % 2 ? 1.5 : -1.5}deg"><div><p>Your note could be here.</p><span>Write one ↗</span></div></button>`;
    const c = n._c || NOTE_COLORS[hashStr(n.id || n.name) % NOTE_COLORS.length];
    return `<figure class="nw-card${n.id === freshId ? " fresh" : ""}" data-read tabindex="0" role="button" aria-label="Read the note from ${esc(n.name)}" style="--nc:${c};--r:${((hashStr(n.id || n.name) % 7) - 3) * 0.8}deg;margin:0"><p>${esc(n.note)}</p><figcaption class="nw-by"><span class="av">${faceHTML(n)}</span><span><b>${esc(n.name)}</b>${workHTML(n) || `<small>${n.local ? "Saved on this device" : esc(fmtDate(n.at))}</small>`}</span></figcaption></figure>`;
  }
  function renderWall() {
    const seen = new Set(),
      all = [...localNotes.map((n) => ({ ...n, local: true })), ...wallNotes]
        .filter((n) => {
          const key = n.id;
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        })
        .filter(noteOk)
        .map(noteEn)
        .sort((a, b) => (b.at || 0) - (a.at || 0));
    window.__wallAll = () => all;
    const list = all.slice(0, 40);
    while (list.length < 10) list.push({ ghost: true });
    const rows = [[], []];
    list.forEach((n, i) => rows[i % 2].push(n));
    // there is always a blank note to write on, first in the top row and halfway along the bottom one
    if (!rows[0].some((n) => n.ghost)) rows[0].unshift({ ghost: true });
    if (!rows[1].some((n) => n.ghost))
      rows[1].splice(Math.ceil(rows[1].length / 2), 0, { ghost: true });
    // colours: each note keeps a colour from its id, nudged so no two neighbours match (the row loops, so the last also differs from the first)
    rows.forEach((row) => {
      const L = NOTE_COLORS.length;
      let prev = -1;
      row.forEach((n, i) => {
        if (n.ghost) {
          prev = -1;
          return;
        }
        let c = hashStr(n.id || n.name) % L;
        if (c === prev) c = (c + 1) % L;
        n._ci = c;
        n._c = NOTE_COLORS[c];
        prev = c;
      });
      const ns = row.filter((n) => !n.ghost),
        f = ns[0],
        l = ns[ns.length - 1];
      if (ns.length > 2 && f._ci === l._ci) {
        l._ci = (l._ci + 1) % L;
        if (l._ci === ns[ns.length - 2]._ci) l._ci = (l._ci + 1) % L;
        l._c = NOTE_COLORS[l._ci];
      }
    });
    rows.forEach((r, k) => {
      const html = r.map((n, i) => noteCard(n, i + k)).join("");
      nwRows[k].innerHTML = html + html;
      nwRows[k].style.setProperty("--dur", Math.max(40, r.length * 11) + "s");
    });
    requestAnimationFrame(() =>
      $$(".nw-card[data-read] > p", $("#notes")).forEach((p) =>
        p.parentNode.classList.toggle(
          "clip",
          p.scrollHeight > p.clientHeight + 2,
        ),
      ),
    );
    $$(".nw-track > .nw-card", $("#notes")).forEach((c, i) => {
      if (
        i >= 0 &&
        c.closest(".nw-track") &&
        [...c.parentNode.children].indexOf(c) >=
          c.parentNode.children.length / 2
      )
        c.setAttribute("aria-hidden", "true");
    });
  }
  renderWall();
  // shared storage: the artifact's database when this viewer may write, otherwise this device only
  let noteDb = null,
    noteUid = null,
    noteCanWrite = false;
  (async () => {
    if (!(window.claude && window.claude.use)) return;
    const [db, user] = await Promise.all([
      window.claude.use("db"),
      window.claude.use("user"),
    ]);
    if (!db) return;
    noteDb = db;
    try {
      noteUid = user ? await user.id() : null;
      const cw = user ? await user.can("data.write") : null;
      noteCanWrite = !!noteUid && cw !== false;
    } catch (_) {}
    db.collection("notes")
      .orderBy("at", "desc")
      .limit(60)
      .onSnapshot(
        (snap) => {
          wallNotes = snap.docs
            .map((d) => ({ id: d.id, ...d.data() }))
            .filter((n) => n && typeof n.note === "string");
          renderWall();
        },
        () => {},
      );
  })();
  // on the live site: the shared wall lives at /api/notes, so every browser and device sees the same notes
  let noteApi = false;
  const loadWall = async () => {
    try {
      const r = await fetch("/api/notes", { cache: "no-store" });
      if (!r.ok) return;
      const d = await r.json();
      if (!d || !Array.isArray(d.notes)) return;
      noteApi = true;
      wallNotes = d.notes.filter((n) => n && typeof n.note === "string");
      renderWall();
    } catch (_) {}
  };
  if (
    !(window.claude && window.claude.use) &&
    location.protocol.startsWith("http")
  ) {
    loadWall();
    setInterval(() => {
      if (!document.hidden) loadWall();
    }, 30000);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) loadWall();
    });
  }
  // the form

  /* ---------- book a free call: who you are and what you need, then pick a slot ---------- */
  const BK_URL = "https://calendly.com/jameschughh/30min";
  const BK_SVC = [
    "Personal branding",
    "Website",
    "App building",
    "Automated job outreach workflow",
    "UX consultation",
    "UX audit",
  ];
  let bkEl = null,
    bkLast = null;
  const bkClose = () => {
    if (!bkEl) return;
    bkEl.classList.remove("open");
    bkEl.setAttribute("aria-hidden", "true");
    const f = $(".bk-cal", bkEl);
    if (f) f.remove();
    if (bkLast) bkLast.focus();
  };
  const bkBuild = () => {
    bkEl = document.createElement("div");
    bkEl.className = "nw-modal bk-modal";
    bkEl.setAttribute("role", "dialog");
    bkEl.setAttribute("aria-modal", "true");
    bkEl.setAttribute("aria-labelledby", "bkTitle");
    bkEl.dataset.lenisPrevent = "";
    bkEl.innerHTML = `<form class="nw-sheet bk-sheet" novalidate>
      <button class="nw-x" type="button" data-bk-x aria-label="Close">&times;</button>
      <div class="bk-step1">
        <p class="nw-k">Free 30-minute call</p>
        <h3 id="bkTitle">Let’s talk about your project.</h3>
        <p class="bk-lead">This call is about <b>your website, brand or product</b>. It isn’t a mentorship or learning session.</p>
        <div class="nw-two">
          <label class="nw-f"><span>Company name</span><input name="co" maxlength="60" autocomplete="organization" required></label>
          <label class="nw-f"><span>Your designation</span><input name="role" maxlength="60" autocomplete="organization-title" required></label>
        </div>
        <div class="nw-f"><span>What are you looking for? <em>pick any</em></span><div class="bk-svc" role="group" aria-label="Services">${BK_SVC.map((t) => `<button type="button" aria-pressed="false">${t}</button>`).join("")}</div></div>
        <p class="nw-err" role="alert"></p>
        <button class="nw-go" type="submit">Next: pick a time →</button>
      </div>
      <div class="bk-step2"><button type="button" class="bk-back">← Back</button><div class="bk-slot"></div><a class="bk-out" target="_blank" rel="noopener">Calendar not loading? Open it in a new tab ↗</a></div>
    </form>`;
    document.body.appendChild(bkEl);
    const f = $("form", bkEl),
      err = $(".nw-err", bkEl);
    bkEl.addEventListener("click", (e) => {
      if (e.target === bkEl || e.target.closest("[data-bk-x]")) bkClose();
    });
    $$(".bk-svc button", bkEl).forEach((b) =>
      b.addEventListener("click", () => {
        b.setAttribute(
          "aria-pressed",
          b.getAttribute("aria-pressed") !== "true",
        );
        err.textContent = "";
      }),
    );
    $(".bk-back", bkEl).addEventListener("click", () => {
      bkEl.classList.remove("cal");
      const fr = $(".bk-cal", bkEl);
      if (fr) fr.remove();
    });
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const co = f.co.value.trim(),
        role = f.role.value.trim(),
        svc = $$('.bk-svc button[aria-pressed="true"]', bkEl).map(
          (b) => b.textContent,
        );
      if (!co) {
        err.textContent = "Add your company name.";
        f.co.focus();
        return;
      }
      if (!role) {
        err.textContent = "Add your designation.";
        f.role.focus();
        return;
      }
      if (!svc.length) {
        err.textContent = "Pick at least one service.";
        return;
      }
      err.textContent = "";
      const brief = `${co} · ${role} · ${svc.join(", ")}`;
      if (noteDb && noteUid && noteCanWrite) {
        try {
          noteDb
            .collection("feedback/" + noteUid + "/items")
            .add({
              cs: "Call request",
              parts: svc,
              text: brief,
              name: role,
              email: "",
              company: co,
              at: Date.now(),
            });
        } catch (_) {}
      }
      const q = new URLSearchParams({ a1: brief, hide_gdpr_banner: "1" });
      const url = `${BK_URL}?${q}`;
      $(".bk-out", bkEl).href = url;
      const fr = document.createElement("iframe");
      fr.className = "bk-cal";
      fr.title = "Pick a time on Calendly";
      fr.src = `${url}&embed_type=Inline&embed_domain=${encodeURIComponent(location.hostname || "jameschugh.com")}`;
      $(".bk-slot", bkEl).replaceChildren(fr);
      bkEl.classList.add("cal");
      window.__sfx && window.__sfx("bell");
      $(".nw-sheet", bkEl).scrollTop = 0;
    });
    addEventListener("keydown", (e) => {
      if (e.key === "Escape" && bkEl.classList.contains("open")) bkClose();
    });
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-book]");
    if (!a) return;
    e.preventDefault();
    bkLast = a;
    if (!bkEl) bkBuild();
    bkEl.classList.remove("cal");
    bkEl.classList.add("open");
    bkEl.setAttribute("aria-hidden", "false");
    setTimeout(() => $('input[name="co"]', bkEl).focus(), 60);
  });

  /* ---------- featured on Wall of Portfolios: confetti, shimmer and the pop-up ---------- */
  (() => {
    const badge = $("#wopBadge");
    if (!badge) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // confetti: one small canvas, gone when the last piece lands
    const confetti = (x, y, n = 90) => {
      if (still) return;
      const cv = document.createElement("canvas");
      cv.className = "wop-cv";
      const dpr = Math.min(2, devicePixelRatio || 1);
      cv.width = innerWidth * dpr;
      cv.height = innerHeight * dpr;
      document.body.appendChild(cv);
      const g = cv.getContext("2d");
      g.scale(dpr, dpr);
      const C = [
        "#6EA8FF",
        "#FF6B4A",
        "#2F7FD8",
        "#4F9E4A",
        "#B7A2FF",
        "#FFFFFF",
        "#C9D6E2",
      ];
      const P = Array.from({ length: n }, () => {
        const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.3,
          v = 5 + Math.random() * 9;
        return {
          x,
          y,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - 2,
          w: 5 + Math.random() * 6,
          h: 3 + Math.random() * 4,
          r: Math.random() * 6,
          vr: (Math.random() - 0.5) * 0.45,
          c: C[(Math.random() * C.length) | 0],
          round: Math.random() < 0.25,
          life: 0,
          max: 110 + Math.random() * 70,
        };
      });
      const step = () => {
        g.clearRect(0, 0, innerWidth, innerHeight);
        let alive = 0;
        for (const p of P) {
          p.life++;
          if (p.life > p.max) continue;
          alive++;
          p.vy += 0.26;
          p.vx *= 0.985;
          p.vy *= 0.985;
          p.x += p.vx;
          p.y += p.vy;
          p.r += p.vr;
          g.globalAlpha = Math.min(1, (p.max - p.life) / 30);
          g.fillStyle = p.c;
          g.save();
          g.translate(p.x, p.y);
          g.rotate(p.r);
          if (p.round) {
            g.beginPath();
            g.arc(0, 0, p.w / 2.4, 0, 6.3);
            g.fill();
          } else g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          g.restore();
        }
        if (alive) requestAnimationFrame(step);
        else cv.remove();
      };
      requestAnimationFrame(step);
    };
    // beside the visitors counter on laptops (left of it, or of the music pill / Night button when they're alone); under the Night button on phones
    const tb = $("#themeBtn"),
      np = $("#np"),
      vc = $("#vc"),
      GAP = 16;
    const place = () => {
      if (!tb) return;
      const c = getComputedStyle(tb),
        tbRight = parseFloat(c.right) || 0,
        tbTop = parseFloat(c.top) || 0,
        phone = innerWidth < 860;
      {
        let edge = tbRight + tb.offsetWidth;
        if (np && !np.hidden && np.offsetWidth) edge += GAP + np.offsetWidth;
        if (
          !phone &&
          vc &&
          vc.classList.contains("in") &&
          !vc.classList.contains("away") &&
          vc.offsetWidth
        )
          edge += GAP + vc.offsetWidth; // the badge keeps a steady gap: left of the count while it shows, sliding right into its place once the count is gone
        badge.style.right = Math.round(edge + GAP) + "px";
        badge.style.top =
          Math.round(tbTop + (tb.offsetHeight - badge.offsetHeight) / 2) + "px";
      }
      if (!badge.classList.contains("ready")) badge.classList.add("ready");
    };
    const away = () => {
      if (scrollY > 40 && badge.classList.contains("new"))
        badge.classList.remove("new");
    }; // the "I got featured!" note belongs to the landing view only
    addEventListener("resize", () => {
      place();
      away();
    });
    addEventListener("scroll", away, { passive: true });
    addEventListener("themechange", () => setTimeout(place, 60));
    away();
    if (document.fonts) document.fonts.ready.then(place);
    if (window.ResizeObserver) {
      const ro = new ResizeObserver(place);
      [vc, np, tb, badge].forEach((el) => el && ro.observe(el));
    }
    [vc, np].forEach(
      (el) =>
        el &&
        new MutationObserver(place).observe(el, {
          attributes: true,
          attributeFilter: ["hidden", "class"],
        }),
    );
    place();
    setTimeout(place, 400);
    const mid = (el) => {
      const r = el.getBoundingClientRect();
      return [r.left + r.width / 2, r.top + r.height / 2];
    };
    // first visit: the badge gets a ring, a hint and one burst of confetti
    let seen = false;
    try {
      seen = !!localStorage.getItem("jc-wop-seen");
    } catch (_) {}
    const fire = () => {
      const cs = $("#cs");
      if (
        document.documentElement.classList.contains("touring") ||
        document.hidden ||
        scrollY > 4 ||
        (cs && cs.classList.contains("open")) ||
        getComputedStyle(badge).visibility === "hidden"
      )
        return;
      badge.classList.add("new");
      confetti(...mid(badge), 80);
      try {
        localStorage.setItem("jc-wop-seen", "1");
      } catch (_) {}
      setTimeout(() => badge.classList.remove("new"), 14000);
    };
    // never at the same time as the tour note: if that note is up, this waits for it to go
    if (!seen)
      setTimeout(() => {
        if ($(".tr-coach"))
          addEventListener("jc-coach-done", fire, { once: true });
        else fire();
      }, 3200);
    // the pop-up
    let m = null,
      last = null;
    const build = () => {
      m = document.createElement("div");
      m.className = "wop-modal";
      m.setAttribute("role", "dialog");
      m.setAttribute("aria-modal", "true");
      m.setAttribute("aria-labelledby", "wopT");
      m.dataset.lenisPrevent = "";
      m.innerHTML = `<button type="button" class="wop-x" aria-label="Close">&times;</button>
        <div class="wop-card"><div class="wop-tilt"><img class="wop-pill" src="v2/wop/featured-pill.webp" alt="Silver badge: Featured on Wall of Portfolios. Welcome to the wall. Keep growing and inspiring." draggable="false"><i class="wop-glint" aria-hidden="true"></i></div></div>
        <p class="wop-cap" id="wopT">Featured on <b>Wall of Portfolios</b></p>
        <p class="wop-sub">Only 30% of the portfolios they receive make it to the Wall.</p>
        <a class="wop-link" href="https://www.wallofportfolios.in/portfolios/james-chughh/" target="_blank" rel="noopener">See my page on Wall of Portfolios ↗</a>`;
      document.body.appendChild(m);
      m.addEventListener("click", (e) => {
        if (e.target === m || e.target.closest(".wop-x")) close();
      });
      m.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch") return;
        const r = $(".wop-card", m).getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / innerWidth,
          dy = (e.clientY - (r.top + r.height / 2)) / innerHeight;
        const t = $(".wop-tilt", m);
        t.style.setProperty("--ry", (dx * 36).toFixed(1) + "deg");
        t.style.setProperty("--rx", (-dy * 28).toFixed(1) + "deg");
      });
      m.addEventListener("pointerleave", () => {
        const t = $(".wop-tilt", m);
        t.style.setProperty("--ry", "0deg");
        t.style.setProperty("--rx", "0deg");
      });
      addEventListener("keydown", (e) => {
        if (e.key === "Escape" && m.classList.contains("open")) close();
      });
    };
    const open = () => {
      if (!m) build();
      last = document.activeElement;
      badge.classList.remove("new");
      try {
        localStorage.setItem("jc-wop-seen", "1");
      } catch (_) {}
      document.documentElement.style.overflow = "hidden";
      lenis && lenis.stop();
      m.classList.add("open");
      m.setAttribute("aria-hidden", "false");
      setTimeout(() => $(".wop-x", m).focus({ preventScroll: true }), 80);
      setTimeout(() => confetti(innerWidth / 2, innerHeight * 0.42, 110), 450);
    };
    const close = () => {
      if (!m) return;
      m.classList.remove("open");
      m.setAttribute("aria-hidden", "true");
      document.documentElement.style.overflow = "";
      lenis && lenis.start();
      if (last && last.focus) last.focus({ preventScroll: true });
    };
    badge.addEventListener("click", (e) => {
      e.stopPropagation();
      open();
    });
  })();
  const nwModal = $("#nwModal"),
    nwForm = $("#nwForm"),
    nwAv = $("#nwAv"),
    nwErr = $("#nwErr"),
    nwFine = $("#nwFine");
  document.body.appendChild(nwModal); // lifted out of the section so no stacking context can clip it
  let nwSeed = Math.random().toString(36).slice(2, 9),
    nwPhoto = "";
  const drawAv = () => {
    nwAv.innerHTML = nwPhoto
      ? `<img src="${nwPhoto}" alt="">`
      : avatarSVG(nwSeed);
    $("#nwClear").hidden = !nwPhoto;
  };
  function openNotes() {
    $("#nwDone").hidden = true;
    nwForm.classList.remove("done");
    drawAv();
    nwErr.textContent = "";
    nwFine.textContent =
      noteCanWrite || noteApi
        ? "Your email stays private. Your name, photo and note go up on the wall."
        : "Your email stays private. On this preview your note is saved on this device.";
    nwModal.classList.add("open");
    lenis && lenis.stop();
    document.documentElement.style.overflow = "hidden";
    setTimeout(() => $("#nwName").focus(), 200);
  }
  function closeNotes() {
    nwModal.classList.remove("open");
    lenis && lenis.start();
    document.documentElement.style.overflow = "";
    $("#nwOpen").focus({ preventScroll: true });
  }
  $("#nwOpen").addEventListener("click", openNotes);
  $("#notes").addEventListener("click", (e) => {
    if (e.target.closest("[data-open]")) openNotes();
    const c = e.target.closest("[data-read]");
    if (c) readNote(c);
  });
  $("#notes").addEventListener("keydown", (e) => {
    const c = e.target.closest("[data-read]");
    if (c && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      readNote(c);
    }
  });
  // tap a note to read all of it: the same card, bigger and never cut off
  const nwRead = document.createElement("div");
  nwRead.className = "nw-read";
  nwRead.setAttribute("role", "dialog");
  nwRead.setAttribute("aria-modal", "true");
  nwRead.setAttribute("aria-label", "Note");
  document.body.appendChild(nwRead);
  let readFrom = null;
  function readNote(c) {
    readFrom = c;
    nwRead.innerHTML = `<div class="nw-rd" style="${c.getAttribute("style").replace(/margin:0/, "")}">${c.innerHTML}<button type="button" class="nw-rd-x" aria-label="Close">&times;</button></div>`;
    nwRead.classList.add("open");
    lenis && lenis.stop();
    $(".nw-rd-x", nwRead).focus({ preventScroll: true });
  }
  function closeRead() {
    if (!nwRead.classList.contains("open")) return;
    nwRead.classList.remove("open");
    lenis && lenis.start();
    readFrom && readFrom.focus({ preventScroll: true });
  }
  nwRead.addEventListener("click", (e) => {
    if (e.target === nwRead || e.target.closest(".nw-rd-x")) closeRead();
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeRead();
  });

  // view all notes: every note at once, pinned in a grid, scrolling on as you go
  (() => {
    const btn = $("#nwView");
    if (!btn) return;
    const m = document.createElement("div");
    m.className = "nw-all";
    m.setAttribute("role", "dialog");
    m.setAttribute("aria-modal", "true");
    m.setAttribute("aria-labelledby", "nwAllT");
    m.setAttribute("aria-hidden", "true");
    m.dataset.lenisPrevent = "";
    m.innerHTML =
      '<div class="nw-all-h"><div><h3 id="nwAllT">The wall</h3><small id="nwAllN"></small></div><button type="button" class="nw-all-x" aria-label="Close">&times;</button></div><div class="nw-all-body"><div class="nw-all-grid"></div><div class="nw-all-more"></div></div>';
    document.body.appendChild(m);
    const body = $(".nw-all-body", m),
      grid = $(".nw-all-grid", m),
      more = $(".nw-all-more", m),
      CH = 24;
    let list = [],
      shown = 0,
      io = null;
    const fill = () => {
      const cols = Math.max(
          1,
          getComputedStyle(grid).gridTemplateColumns.split(" ").length,
        ),
        L = NOTE_COLORS.length;
      const part = list.slice(shown, shown + CH);
      grid.insertAdjacentHTML(
        "beforeend",
        part
          .map((n, j) => {
            const i = shown + j;
            return noteCard(
              { ...n, _c: NOTE_COLORS[(i + Math.floor(i / cols)) % L] },
              i,
            );
          })
          .join(""),
      );
      shown += part.length;
      $$(".nw-card[data-read] > p", grid).forEach((p) =>
        p.parentNode.classList.toggle(
          "clip",
          p.scrollHeight > p.clientHeight + 2,
        ),
      );
    };
    let last = null;
    const open = () => {
      list = window.__wallAll ? window.__wallAll() : [];
      grid.innerHTML = "";
      shown = 0;
      $("#nwAllN").textContent =
        list.length + (list.length === 1 ? " note" : " notes") + " pinned";
      fill();
      body.scrollTop = 0;
      last = document.activeElement;
      m.classList.add("open");
      m.setAttribute("aria-hidden", "false");
      lenis && lenis.stop();
      document.documentElement.style.overflow = "hidden";
      setTimeout(() => $(".nw-all-x", m).focus({ preventScroll: true }), 80);
      if (window.IntersectionObserver) {
        io = new IntersectionObserver(
          (es) => {
            if (es[0].isIntersecting && shown < list.length) fill();
          },
          { root: body, rootMargin: "400px" },
        );
        io.observe(more);
      }
    };
    const close = () => {
      if (!m.classList.contains("open")) return;
      m.classList.remove("open");
      m.setAttribute("aria-hidden", "true");
      io && io.disconnect();
      lenis && lenis.start();
      document.documentElement.style.overflow = "";
      last && last.focus && last.focus({ preventScroll: true });
    };
    btn.addEventListener("click", open);
    m.addEventListener("click", (e) => {
      if (e.target.closest(".nw-all-x")) {
        close();
        return;
      }
      const c = e.target.closest("[data-read]");
      if (c) {
        readNote(c);
        return;
      }
      if (!e.target.closest(".nw-card, .nw-all-h")) close();
    });
    m.addEventListener("keydown", (e) => {
      const c = e.target.closest("[data-read]");
      if (c && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        readNote(c);
      }
    });
    addEventListener(
      "keydown",
      (e) => {
        if (e.key === "Escape" && !nwRead.classList.contains("open")) close();
      },
      true,
    );
  })();
  $("#nwClose").addEventListener("click", closeNotes);
  $("#nwHome").addEventListener("click", () => {
    closeNotes();
    if (lenis) lenis.scrollTo(0, { duration: reduce ? 0 : 1.6 });
    else scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });
  nwModal.addEventListener("click", (e) => {
    if (e.target === nwModal) closeNotes();
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nwModal.classList.contains("open")) closeNotes();
  });
  $("#nwShuffle").addEventListener("click", () => {
    nwPhoto = "";
    nwSeed = Math.random().toString(36).slice(2, 9);
    drawAv();
  });
  $("#nwClear").addEventListener("click", () => {
    nwPhoto = "";
    $("#nwPhoto").value = "";
    drawAv();
  });
  $("#nwNote").addEventListener("input", (e) => {
    $("#nwCount").textContent = `${e.target.value.length} / 200`;
  });
  // where do you work: suggestions with logos, exact matches pick up the brand automatically
  const nwCo = $("#nwCo"),
    nwSug = $("#nwSug"),
    nwLg = $("#nwLg");
  let coList = null,
    coLoading = null,
    coBrand = null,
    sugAt = -1,
    sugItems = [];
  const loadCo = () =>
    coLoading ||
    (coLoading = fetch(`${SI}/_data/simple-icons.json`)
      .then((r) => r.json())
      .then((d) => {
        coList = (d.icons || d).map((x) => ({
          t: x.title,
          s: x.slug || coSlug(x.title),
          h: x.hex,
          a: [].concat((x.aliases && x.aliases.aka) || []),
        }));
      })
      .catch(() => {
        coList = [];
      }));
  function setBrand(b) {
    coBrand = b;
    nwLg.innerHTML = b
      ? logoHTML(b.t, b, "co").replace(/^<i class="co"/, '<i class="co"')
      : "";
    nwLg.classList.toggle("on", !!b);
    nwCo.parentElement.classList.toggle("has", !!b);
  }
  function closeSug() {
    nwSug.hidden = true;
    nwCo.setAttribute("aria-expanded", "false");
    sugAt = -1;
  }
  function showSug() {
    const q = nwCo.value.trim().toLowerCase();
    if (!coList || q.length < 1) {
      closeSug();
      return;
    }
    const starts = [],
      has = [];
    for (const x of coList) {
      const t = x.t.toLowerCase();
      if (t.startsWith(q) || x.a.some((a) => a.toLowerCase().startsWith(q)))
        starts.push(x);
      else if (q.length > 2 && t.includes(q)) has.push(x);
      if (starts.length > 6) break;
    }
    sugItems = [...starts, ...has].slice(0, 6);
    sugAt = -1;
    if (!sugItems.length) {
      closeSug();
      return;
    }
    nwSug.innerHTML = sugItems
      .map(
        (x, i) =>
          `<li role="option" id="nwSug${i}" data-i="${i}">${logoHTML(x.t, x)}<span>${esc(x.t)}</span></li>`,
      )
      .join("");
    nwSug.hidden = false;
    nwCo.setAttribute("aria-expanded", "true");
  }
  function pickSug(i) {
    const x = sugItems[i];
    if (!x) return;
    nwCo.value = x.t;
    setBrand(x);
    closeSug();
    $("#nwRole").focus();
  }
  nwCo.addEventListener("focus", () => {
    loadCo().then(() => {
      if (document.activeElement === nwCo) showSug();
    });
  });
  nwCo.addEventListener("input", () => {
    const v = nwCo.value.trim().toLowerCase();
    const exact = coList && coList.find((x) => x.t.toLowerCase() === v);
    setBrand(exact || null);
    if (coList) showSug();
    else loadCo().then(showSug);
  });
  nwCo.addEventListener("keydown", (e) => {
    if (nwSug.hidden) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      sugAt =
        (sugAt + (e.key === "ArrowDown" ? 1 : -1) + sugItems.length) %
        sugItems.length;
      $$("li", nwSug).forEach((li, i) =>
        li.classList.toggle("on", i === sugAt),
      );
      nwCo.setAttribute("aria-activedescendant", "nwSug" + sugAt);
    } else if (e.key === "Enter" && sugAt >= 0) {
      e.preventDefault();
      pickSug(sugAt);
    } else if (e.key === "Escape") {
      e.stopPropagation();
      closeSug();
    }
  });
  nwSug.addEventListener("mousedown", (e) => {
    const li = e.target.closest("li");
    if (li) {
      e.preventDefault();
      pickSug(+li.dataset.i);
    }
  });
  nwCo.addEventListener("blur", () => setTimeout(closeSug, 120));
  $("#nwPhoto").addEventListener("change", (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f || !/^image\//.test(f.type)) return;
    const url = URL.createObjectURL(f),
      im = new Image();
    im.onload = () => {
      const S = 160,
        cv = document.createElement("canvas");
      cv.width = cv.height = S;
      const g = cv.getContext("2d"),
        m = Math.min(im.width, im.height);
      g.drawImage(
        im,
        (im.width - m) / 2,
        (im.height - m) / 2,
        m,
        m,
        0,
        0,
        S,
        S,
      );
      nwPhoto = cv.toDataURL("image/jpeg", 0.82);
      URL.revokeObjectURL(url);
      drawAv();
    };
    im.onerror = () => {
      URL.revokeObjectURL(url);
      nwErr.textContent = "That image didn’t load. Try another one.";
    };
    im.src = url;
  });
  nwForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = $("#nwName").value.trim(),
      email = $("#nwEmail").value.trim(),
      note = $("#nwNote").value.trim();
    if (!name) {
      nwErr.textContent = "Add your name.";
      $("#nwName").focus();
      return;
    }
    if (!emailOk(email)) {
      nwErr.textContent =
        "That doesn’t look like a real email. Use your own address.";
      $("#nwEmail").focus();
      return;
    }
    if (!note) {
      nwErr.textContent = "Write a little something.";
      $("#nwNote").focus();
      return;
    }
    if (fakeName(name)) {
      nwErr.textContent = "Use your real name.";
      $("#nwName").focus();
      return;
    }
    if (fakeName($("#nwCo").value) || fakeName($("#nwRole").value)) {
      nwErr.textContent =
        "Add your real company and role, or leave them empty.";
      $("#nwCo").focus();
      return;
    }
    if (nonsense(note)) {
      nwErr.textContent =
        "That doesn’t read like a real note. Say something specific about the work.";
      $("#nwNote").focus();
      return;
    }
    if (noteShort(note)) {
      nwErr.textContent = "Write a little more, at least a couple of words.";
      $("#nwNote").focus();
      return;
    }
    if (
      junkText(note) ||
      junkText(name) ||
      junkText($("#nwCo").value) ||
      junkText($("#nwRole").value)
    ) {
      nwErr.textContent = "That doesn’t look like real words. Try again?";
      $("#nwNote").focus();
      return;
    }
    const go = $("#nwGo");
    go.disabled = true;
    nwErr.textContent = "";
    const company = $("#nwCo").value.trim().slice(0, 40),
      role = $("#nwRole").value.trim().slice(0, 40);
    // no logo picked? still try to recognise the company by name, alias or its Simple Icons slug
    if (company && !coBrand) {
      await loadCo();
      const q = company.toLowerCase(),
        qs = coSlug(company);
      coBrand =
        (coList || []).find(
          (x) =>
            x.t.toLowerCase() === q ||
            x.s === qs ||
            x.a.some((a) => a.toLowerCase() === q),
        ) || null;
      if (!coBrand) {
        const hit = (coList || []).filter((x) =>
          x.t.toLowerCase().startsWith(q),
        );
        if (q.length > 2 && hit.length === 1) coBrand = hit[0];
      }
    }
    const brand = okBrand(coBrand);
    const body = {
      name: name.slice(0, 40),
      note: note.slice(0, 200),
      photo: nwPhoto,
      avatar: nwSeed,
      at: Date.now(),
      ...(company && { company }),
      ...(role && { role }),
      ...(company && brand && { brand }),
    };
    let saved = false;
    if (noteDb && noteCanWrite) {
      try {
        await noteDb.doc("notes/" + noteUid).set(body);
        try {
          await noteDb
            .doc("contacts/" + noteUid)
            .set({ name: body.name, email, at: body.at });
        } catch (_) {}
        freshId = noteUid;
        saved = true;
      } catch (err) {
        if (err && err.code === "quota_exceeded") {
          nwErr.textContent = "The wall is full right now. Try again later.";
          go.disabled = false;
          return;
        }
        noteCanWrite = false;
      }
    }
    if (!saved && noteApi) {
      try {
        const r = await fetch("/api/notes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...body, email }),
        });
        if (r.status === 429) {
          nwErr.textContent =
            "You’ve pinned a few already. Try again in an hour.";
          go.disabled = false;
          return;
        }
        if (r.status === 400) {
          const eb = await r.json().catch(() => ({}));
          nwErr.textContent =
            eb.error === "email"
              ? "That doesn’t look like a real email. Use your own address."
              : "That doesn’t look like a real note. Try again?";
          go.disabled = false;
          return;
        }
        if (r.ok) {
          const d = await r.json();
          if (d && d.note) {
            wallNotes = [
              d.note,
              ...wallNotes.filter((n) => n.id !== d.note.id),
            ];
            freshId = d.note.id;
            saved = true;
          }
        }
      } catch (_) {}
      // the live wall is there but this note didn't make it: say so, rather than pinning it only in this browser
      if (!saved) {
        nwErr.textContent = "Couldn’t pin it right now. Try again in a minute.";
        go.disabled = false;
        return;
      }
    }
    if (!saved) {
      const id = "local-" + body.at;
      localNotes = [{ id, ...body }, ...localNotes].slice(0, 5);
      freshId = id;
      try {
        localStorage.setItem("jc-notes", JSON.stringify(localNotes));
      } catch (_) {}
    }
    renderWall();
    go.disabled = false;
    nwForm.reset();
    setBrand(null);
    nwPhoto = "";
    $("#nwCount").textContent = "0 / 200";
    window.__sfx && window.__sfx("pin");
    $("#nwDoneT").textContent = "Pinned, " + name.split(/\s+/)[0] + ".";
    nwForm.classList.add("done");
    $("#nwDone").hidden = false;
    setTimeout(
      () => $(".nw-follow", nwForm).focus({ preventScroll: true }),
      120,
    );
  });

  /* ---------- sound effects (small clips from ElevenLabs, loaded after the first tap) ---------- */
  (() => {
    const NAMES = {
        click: 1,
        hover: 0.35,
        close: 0.6,
        pin: 0.6,
        bell: 0.55,
        toggle: 0.65,
      },
      WAV = { click: 1, hover: 1, close: 1, toggle: 1 };
    let ctx = null,
      master = null,
      bufs = {},
      loading = false,
      last = {},
      muted = false;
    try {
      muted = localStorage.getItem("jc-sfx") === "0";
    } catch (_) {}
    const btn = $("#sfxBtn");
    const paint = () => {
      if (!btn) return;
      btn.setAttribute("aria-pressed", String(!muted));
      btn.setAttribute(
        "aria-label",
        muted ? "Sound effects off" : "Sound effects on",
      );
    };
    const load = () => {
      if (loading) return;
      loading = true;
      try {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        master = ctx.createGain();
        master.gain.value = 1;
        master.connect(ctx.destination);
      } catch (_) {
        return;
      }
      Object.keys(NAMES).forEach((n) =>
        fetch(`v2/sfx/${n}.${WAV[n] ? "wav" : "mp3"}`)
          .then((r) => r.arrayBuffer())
          .then((b) => new Promise((ok, no) => ctx.decodeAudioData(b, ok, no)))
          .then((buf) => {
            bufs[n] = buf;
          })
          .catch(() => {}),
      );
    };
    const play = (n, opts = {}) => {
      if (muted || document.hidden || !ctx || !bufs[n]) return;
      const now = performance.now(),
        gap = n === "hover" ? 130 : 45;
      if (last[n] && now - last[n] < gap) return;
      last[n] = now;
      if (ctx.state === "suspended") ctx.resume();
      const src = ctx.createBufferSource(),
        g = ctx.createGain();
      src.buffer = bufs[n];
      src.playbackRate.value =
        n === "click" || n === "hover" ? 0.97 + Math.random() * 0.06 : 1;
      g.gain.value = (NAMES[n] || 0.5) * (opts.v || 1);
      src.connect(g);
      g.connect(master);
      src.start();
    };
    window.__sfx = play;
    const unlock = () => {
      load();
      if (ctx && ctx.state === "suspended") ctx.resume();
    };
    addEventListener("pointerdown", unlock, {
      capture: true,
      once: false,
      passive: true,
    });
    addEventListener("keydown", unlock, { capture: true, passive: true });
    if (btn)
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        muted = !muted;
        try {
          localStorage.setItem("jc-sfx", muted ? "0" : "1");
        } catch (_) {}
        paint();
        if (!muted) {
          unlock();
          setTimeout(() => play("click"), 60);
        }
      });
    paint();
    const CLOSE =
      ".cs-close, .nw-x, .nw-rd-x, .wop-x, .nw-all-x, #s-x, .sheet .x, .bk-x";
    const TAP = 'a, button, summary, [role="button"], label[for]';
    document.addEventListener(
      "click",
      (e) => {
        const t = e.target;
        if (!t.closest || t.closest("#sfxBtn, [data-nosound]")) return;
        if (t.closest(CLOSE)) play("close");
        else if (t.closest(".theme-btn")) play("toggle");
        else if (t.closest(TAP)) play("click");
      },
      true,
    );
    // hovering the portfolio: map pins and the cards in the box
    let lastEl = null;
    document.addEventListener(
      "pointerover",
      (e) => {
        if (e.pointerType !== "mouse") return;
        const el =
          e.target.closest && e.target.closest(".pin:not(.ph-pin), .wk");
        if (el && el !== lastEl) play("hover");
        lastEl = el || null;
      },
      true,
    );
  })();

  /* ---------- custom cursor (mouse only) ---------- */
  (() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const root = document.documentElement,
      still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ball = document.createElement("div");
    ball.className = "cc-ball off";
    ball.setAttribute("aria-hidden", "true");
    ball.appendChild(document.createElement("i"));
    const word = document.createElement("b");
    ball.appendChild(word);
    document.body.appendChild(ball);
    const CLICK =
      'a, button, summary, select, label, [role="button"], [data-read], [data-open], [data-case], .pin, .hot, .wk';
    const TEXT = 'input, textarea, select, [contenteditable="true"], iframe';
    // a short word on the few big targets where it isn't obvious what a click does (checked once per element, never while moving)
    const WORDS = [
      [
        ".cs-close, .nw-x, .nw-rd-x, .wop-x, .nw-all-x, #s-x, .sheet .x, .bk-x",
        "Close",
      ],
      ["#jcNext", "Next"],
      ["#jcPrev", "Prev"],
      [".nw-card[data-read]", "Read"],
      [".nw-ghost, #nwOpen", "Write"],
      [".pin, .ph-pin", "Open"],
      ["[data-case], .wk, .jc-more, #nwView", "View"],
      [".sticky", "Drag"],
      [".theme-btn", "Theme"],
      ["a[data-book]", "Book"],
    ];
    let x = 0,
      y = 0,
      rx = 0,
      ry = 0,
      on = false,
      raf = 0;
    const loop = () => {
      rx += (x - rx) * (still ? 1 : 0.28);
      ry += (y - ry) * (still ? 1 : 0.28);
      ball.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf =
        Math.abs(x - rx) + Math.abs(y - ry) > 0.2
          ? requestAnimationFrame(loop)
          : 0;
    };
    const show = (v) => ball.classList.toggle("off", !v);
    addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "mouse") return;
        x = e.clientX;
        y = e.clientY;
        if (!on) {
          on = true;
          rx = x;
          ry = y;
          root.classList.add("cc");
          show(true);
        }
        if (!raf) raf = requestAnimationFrame(loop);
      },
      { passive: true },
    );
    document.addEventListener(
      "pointerover",
      (e) => {
        if (!on || e.pointerType !== "mouse") return;
        const t = e.target;
        if (t.closest && t.closest(TEXT)) {
          show(false);
          return;
        }
        show(true);
        let hit = t.closest && WORDS.find(([q]) => t.closest(q));
        let txt = hit ? hit[1] : "";
        if (!hit && t.closest) {
          const b = t.closest("button, a");
          if (b) {
            const lab = (
              b.getAttribute("aria-label") ||
              b.textContent ||
              ""
            ).trim();
            if (/^(next|continue)/i.test(lab)) txt = "Next";
            else if (/^(prev|back|previous)/i.test(lab)) txt = "Prev";
          }
          if (txt) hit = true;
        }
        word.textContent = txt;
        ball.classList.toggle("lbl", !!hit);
        ball.classList.toggle(
          "link",
          !hit && !!(t.closest && t.closest(CLICK)),
        );
      },
      true,
    );
    document.addEventListener(
      "pointerdown",
      (e) => {
        if (e.pointerType === "mouse") ball.classList.add("down");
      },
      true,
    );
    addEventListener("pointerup", () => ball.classList.remove("down"), true);
    root.addEventListener("mouseleave", () => show(false));
    root.addEventListener("mouseenter", () => on && show(true));
  })();

  /* ---------- browsers without text-wrap: pretty: glue the last two words of each line of copy ---------- */
  if (!(window.CSS && CSS.supports && CSS.supports("text-wrap", "pretty"))) {
    const glue = (root) =>
      root
        .querySelectorAll(
          "p, li, figcaption, blockquote, small, h1, h2, h3, h4, h5",
        )
        .forEach((el) => {
          const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
          let last = null;
          for (let n; (n = w.nextNode()); ) if (n.textContent.trim()) last = n;
          if (last && /\S \S+\s*$/.test(last.textContent))
            last.textContent = last.textContent.replace(
              / (\S+\s*)$/,
              "\u00A0$1",
            );
        });
    glue(document);
    new MutationObserver((ms) =>
      ms.forEach((m) =>
        m.addedNodes.forEach((n) => n.nodeType === 1 && glue(n)),
      ),
    ).observe(document.body, { childList: true, subtree: true });
  }

  /* ---------- visitors: counted once per browser ---------- */
  (() => {
    const el = document.getElementById("vc");
    if (
      !el ||
      !location.protocol.startsWith("http") ||
      (window.claude && window.claude.use)
    )
      return;
    const MIN = 1;
    let counted = false;
    try {
      counted = !!localStorage.getItem("jc-counted");
    } catch (_) {}
    let show = (n) => {
      if (!(n >= MIN)) return;
      const b = el.querySelector("b"),
        t0 = performance.now(),
        D = reduce ? 0 : 1200;
      el.classList.add("in");
      const tick = (now) => {
        const k = D ? Math.min(1, (now - t0) / D) : 1,
          e = 1 - Math.pow(1 - k, 3);
        const v = Math.round(n * e);
        b.textContent =
          innerWidth < 860 && v >= 1000
            ? (Math.floor(v / 100) / 10).toFixed(1).replace(/\.0$/, "") + "k"
            : v.toLocaleString("en-IN");
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    // sits just left of the theme button (and of the music pill while it's showing), centred on the same row
    const tb = document.getElementById("themeBtn"),
      np = document.getElementById("np");
    const GAP = 16;
    const place = () => {
      if (innerWidth < 860) {
        el.style.height = el.style.right = el.style.top = "";
        el.classList.remove("tight");
        return;
      } // phones: a pill just above the nav (CSS)
      const c = getComputedStyle(tb);
      let edge = parseFloat(c.right) + tb.offsetWidth; // resting layout, not mid-animation
      if (np && !np.hidden && np.offsetWidth) {
        np.style.right = Math.round(edge + GAP) + "px";
        edge += GAP + np.offsetWidth;
      }
      el.style.height = tb.offsetHeight + "px";
      el.style.right = Math.round(edge + GAP) + "px";
      el.style.top = c.top;
      // if it would run into the avatar on the left, show just the number
      const logo = document.querySelector(".bar .logo"),
        lr =
          logo && logo.offsetWidth ? logo.getBoundingClientRect().right + 8 : 0;
      el.classList.remove("tight");
      if (lr && el.getBoundingClientRect().left < lr) el.classList.add("tight");
    };
    addEventListener("resize", place);
    addEventListener("themechange", () => setTimeout(place, 50));
    // the count is for the landing view only: gone on phones at the first scroll, on laptops once the hero is behind you
    const hero = document.getElementById("top");
    const away = () => {
      const want =
        innerWidth < 860
          ? scrollY > 24
          : !!hero && hero.getBoundingClientRect().bottom < innerHeight * 0.85;
      if (want !== el.classList.contains("away"))
        el.classList.toggle("away", want);
    };
    addEventListener("scroll", away, { passive: true });
    addEventListener("resize", away);
    away();
    if (np)
      new MutationObserver(place).observe(np, {
        attributes: true,
        attributeFilter: ["hidden", "class"],
      });
    if (document.fonts) document.fonts.ready.then(place);
    const show0 = show;
    show = (n) => {
      place();
      show0(n);
    };
    setTimeout(async () => {
      try {
        const r = await fetch("/api/visits", {
          method: counted ? "GET" : "POST",
          cache: "no-store",
        });
        if (!r.ok) return;
        const d = await r.json();
        if (!counted)
          try {
            localStorage.setItem("jc-counted", "1");
          } catch (_) {}
        show(d && d.count);
      } catch (_) {}
    }, 1800);
  })();

  /* ---------- birds around the heading: a loose flock that wanders, flaps and glides ---------- */
  (() => {
    const box = $("#skyBirds"),
      copy = $("#heroCopy");
    if (!box || reduce) return;
    const B = Array.from({ length: mobile ? 1 : 2 }, (_, i) => {
      const el = document.createElement("div");
      el.className = "sb";
      const sz = (mobile ? 18 : 22) + Math.random() * 14;
      el.style.width = sz + "px";
      el.style.setProperty(
        "--fl",
        (0.32 + Math.random() * 0.26).toFixed(2) + "s",
      );
      el.innerHTML =
        '<svg viewBox="0 0 24 12"><path class="w" d="M1 7Q6 1 12 7Q18 1 23 7"/></svg>';
      box.appendChild(el);
      return {
        el,
        x: Math.random() * vw * 0.6,
        y: vh * (0.05 + Math.random() * 0.3),
        a: Math.random() * Math.PI * 2,
        v: 34 + Math.random() * 26,
        t: Math.random() * 10,
        g: 0,
      };
    });
    let last = performance.now();
    (function fly(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (Y() < vh && !box.parentElement.classList.contains("still")) {
        const r = copy.getBoundingClientRect(),
          L = Math.max(0, r.left - 60),
          R = Math.min(vw, r.right + vw * 0.12),
          T = Math.max(20, r.top - vh * 0.14),
          Bo = Math.min(vh * 0.62, r.bottom + vh * 0.06);
        const cx = B.reduce((s, b) => s + b.x, 0) / B.length,
          cy = B.reduce((s, b) => s + b.y, 0) / B.length;
        B.forEach((b) => {
          b.t += dt;
          let tx = Math.cos(b.a),
            ty = Math.sin(b.a);
          b.a +=
            (Math.sin(b.t * 0.7 + b.v) * 0.9 + Math.sin(b.t * 1.9) * 0.4) * dt;
          const want = (dx, dy) => {
            const da = Math.atan2(dy, dx) - b.a;
            b.a += Math.atan2(Math.sin(da), Math.cos(da)) * dt * 1.4;
          };
          if (b.x < L || b.x > R || b.y < T || b.y > Bo)
            want((L + R) / 2 - b.x, (T + Bo) / 2 - b.y);
          else if (Math.hypot(cx - b.x, cy - b.y) > 90)
            want(cx - b.x, cy - b.y);
          if (b.g > 0) b.g -= dt;
          else if (Math.random() < dt * 0.4) b.g = 1.6 + Math.random() * 2;
          const sp = b.v * (b.g > 0 ? 0.85 : 1);
          b.x += Math.cos(b.a) * sp * dt;
          b.y += Math.sin(b.a) * sp * dt * 0.55;
          b.el.classList.toggle("glide", b.g > 0);
          const flip = Math.cos(b.a) < 0 ? -1 : 1,
            tilt = Math.sin(b.a) * 14 * flip;
          b.el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0) scaleX(${flip}) rotate(${tilt.toFixed(1)}deg)`;
        });
      }
      requestAnimationFrame(fly);
    })(last);
  })();

  /* ---------- music on the hill: soft generative lo-fi, made live in the browser ---------- */
  (() => {
    const radio = $("#radio"),
      pinR = $("#radioPin"),
      lbl = $(".rpl", pinR);
    if (!radio || !pinR) return;
    let played = false,
      ac = null,
      out = null,
      bus = null,
      drums = null,
      on = false,
      timer = 0,
      nextBeat = 0,
      beat = 0,
      stopT = 0,
      crackle = null,
      noise = null;
    const BPM = 78,
      SPB = 60 / BPM,
      SW = 0.6;
    const CH = [
        [50, 53, 57, 60, 64],
        [43, 53, 57, 59, 64],
        [48, 52, 55, 59, 62],
        [45, 52, 55, 60, 64],
      ],
      ROOT = [38, 31, 36, 33];
    const PENT = [69, 72, 74, 76, 79, 81, 84];
    const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
    function build() {
      const AC = window.AudioContext || window.webkitAudioContext;
      try {
        ac = new AC({ latencyHint: "playback" });
      } catch (_) {
        ac = new AC();
      }
      out = ac.createGain();
      out.gain.value = 0;
      const tape = ac.createBiquadFilter();
      tape.type = "lowpass";
      tape.frequency.value = 3400;
      tape.Q.value = 0.3;
      const verb = ac.createConvolver(),
        len = ac.sampleRate * 1.6,
        ir = ac.createBuffer(2, len, ac.sampleRate);
      for (let c = 0; c < 2; c++) {
        const d = ir.getChannelData(c);
        for (let i = 0; i < len; i++)
          d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
      }
      verb.buffer = ir;
      const wet = ac.createGain();
      wet.gain.value = 0.28;
      bus = ac.createGain();
      bus.connect(tape);
      bus.connect(verb);
      verb.connect(wet);
      wet.connect(tape);
      drums = ac.createGain();
      drums.gain.value = 0.9;
      drums.connect(tape);
      tape.connect(out);
      out.connect(ac.destination);
      noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      const nd = noise.getChannelData(0);
      for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    }
    // a soft electric piano: sine with a touch of FM and a slow warble
    function keys(m, t, dur, vol) {
      const o = ac.createOscillator(),
        mo = ac.createOscillator(),
        mg = ac.createGain(),
        g = ac.createGain(),
        trem = ac.createOscillator(),
        tg = ac.createGain();
      o.frequency.value = hz(m);
      mo.frequency.value = hz(m) * 2;
      mg.gain.value = hz(m) * 0.35;
      mo.connect(mg);
      mg.connect(o.frequency);
      trem.frequency.value = 4.2;
      tg.gain.value = vol * 0.18;
      trem.connect(tg);
      tg.connect(g.gain);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.012);
      g.gain.exponentialRampToValueAtTime(vol * 0.45, t + 0.9);
      g.gain.linearRampToValueAtTime(0, t + dur);
      o.connect(g);
      g.connect(bus);
      [o, mo, trem].forEach((x) => {
        x.start(t);
        x.stop(t + dur + 0.05);
      });
    }
    function bass(m, t, dur) {
      const o = ac.createOscillator(),
        g = ac.createGain(),
        f = ac.createBiquadFilter();
      o.type = "triangle";
      o.frequency.value = hz(m);
      f.type = "lowpass";
      f.frequency.value = 420;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.2, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.08, t + dur * 0.8);
      g.gain.linearRampToValueAtTime(0, t + dur);
      o.connect(f);
      f.connect(g);
      g.connect(bus);
      o.start(t);
      o.stop(t + dur + 0.05);
    }
    function bell(m, t) {
      const o = ac.createOscillator(),
        g = ac.createGain();
      o.frequency.value = hz(m);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.04, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 2.4);
      o.connect(g);
      g.connect(bus);
      o.start(t);
      o.stop(t + 2.5);
    }
    function kick(t) {
      const o = ac.createOscillator(),
        g = ac.createGain();
      o.frequency.setValueAtTime(110, t);
      o.frequency.exponentialRampToValueAtTime(42, t + 0.14);
      g.gain.setValueAtTime(0.55, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
      o.connect(g);
      g.connect(drums);
      o.start(t);
      o.stop(t + 0.4);
    }
    function hit(
      t,
      { f = 1800, type = "bandpass", q = 0.8, vol = 0.2, dec = 0.18 } = {},
    ) {
      const n = ac.createBufferSource(),
        fl = ac.createBiquadFilter(),
        g = ac.createGain();
      n.buffer = noise;
      fl.type = type;
      fl.frequency.value = f;
      fl.Q.value = q;
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dec);
      n.connect(fl);
      fl.connect(g);
      g.connect(drums);
      n.start(t, Math.random() * 0.5);
      n.stop(t + dec + 0.02);
    }
    function snare(t) {
      hit(t, { f: 1700, q: 0.7, vol: 0.22, dec: 0.22 });
      const o = ac.createOscillator(),
        g = ac.createGain();
      o.frequency.value = 185;
      g.gain.setValueAtTime(0.08, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
      o.connect(g);
      g.connect(drums);
      o.start(t);
      o.stop(t + 0.12);
    }
    function schedule() {
      if (nextBeat < ac.currentTime + 0.05) nextBeat = ac.currentTime + 0.08;
      while (nextBeat < ac.currentTime + 2.5) {
        const t = nextBeat,
          bi = beat % 4,
          bar = Math.floor(beat / 4),
          c = bar % 4,
          ch = CH[c];
        if (bi === 0) {
          ch.forEach((m, i) => keys(m, t + i * 0.012, SPB * 3.6, 0.05));
          bass(ROOT[c], t, SPB * 1.4);
        }
        if (bi === 2) {
          if (Math.random() < 0.7)
            ch.slice(1).forEach((m, i) =>
              keys(m, t + SPB * SW + i * 0.01, SPB * 1.2, 0.032),
            );
          bass(ROOT[c] + 7, t + SPB * SW, SPB * 0.9);
        }
        if (bi === 0 || (bi === 2 && Math.random() < 0.5)) kick(t);
        if (bi === 1 && Math.random() < 0.35) kick(t + SPB * SW);
        if (bi === 1 || bi === 3) snare(t + 0.012);
        hit(t, { f: 7800, type: "highpass", q: 0.4, vol: 0.07, dec: 0.05 });
        hit(t + SPB * SW, {
          f: 7800,
          type: "highpass",
          q: 0.4,
          vol: Math.random() < 0.5 ? 0.035 : 0.055,
          dec: 0.04,
        });
        if (Math.random() < 0.3)
          bell(
            PENT[Math.floor(Math.random() * PENT.length)],
            t + (Math.random() < 0.5 ? 0 : SPB * SW),
          );
        nextBeat += SPB;
        beat++;
      }
    }
    function start() {
      if (!ac) build();
      if (ac.state === "suspended") ac.resume();
      clearTimeout(stopT);
      on = true;
      played = true;
      nextBeat = Math.max(nextBeat, ac.currentTime + 0.1);
      const now = ac.currentTime;
      out.gain.cancelScheduledValues(now);
      out.gain.setValueAtTime(out.gain.value, now);
      out.gain.linearRampToValueAtTime(0.6, now + 2);
      schedule();
      clearInterval(timer);
      timer = setInterval(schedule, 300);
      ui();
    }
    function stop() {
      on = false;
      const now = ac.currentTime;
      out.gain.cancelScheduledValues(now);
      out.gain.setValueAtTime(out.gain.value, now);
      out.gain.linearRampToValueAtTime(0, now + 1.4);
      stopT = setTimeout(() => {
        clearInterval(timer);
        ac.suspend();
        nextBeat = 0;
      }, 1500);
      ui();
    }
    function ui() {
      radio.classList.toggle("on", on);
      pinR.classList.toggle("on", on);
      pinR.setAttribute("aria-pressed", on);
      lbl.textContent = on ? "Now playing" : "Play some music";
    }
    const toggle = (e) => {
      e && e.stopPropagation();
      on ? stop() : start();
    };
    ui();
    pinR.addEventListener("click", toggle);
    radio.addEventListener("click", toggle);
  })();

  /* ---------- take a tour: a narrated fly-in, voiced by Jaclyn (ElevenLabs), with a soft pad made live in the browser ---------- */
  (() => {
    const btn = $("#np");
    if (!btn) return;
    document.body.appendChild(btn); // out of the top bar's layer, so it can sit above everything
    const AC = window.AudioContext || window.webkitAudioContext;
    // the script. Times are seconds from the start of the tour; each line's words are timed to the voice
    const V = [
      ["v2/tour/v1.mp3", 1.4],
      ["v2/tour/v2.mp3", 8.3],
      ["v2/tour/v3.mp3", 13.9],
    ];
    const ENV = {
      f0: "06LX>52ED;01FIAF?65BMH?300000SXXWF6;NM92351CFHKECF>02;24JOJ?977>>8731232000000000000006XXXE4;IH9CRO@<=3?@>;=<910000",
      f1: "00;WX>0FXX4;HMVR?96?LD2=FMUK<FPK3JVNLE4BEFD602DK19L108XX@444;9GMB9540000000011000000000JX>000@BB=CXUJLLNJ;44502105KJEA5GO@7KA00<A@:53GVXFAHROC<:@?98400064201101000000007?N<NHC@UUHVN;7=CQJ62UXXXXSC997183AFB88889:BLPNGHPIVIGD604?FNXXXK@=GG5=5>IA59<?4000WRXVD==3000000200000",
      f2: "0005RXVSQD587A>TM9RS7:::40012300>XXXXRC06<43301:RL3006B7>;8:73000000000026<JB=209XXPKFTK103XXXIAA;FTHD02<<6A;<30020000000049;D;648DGNSQPI34SMIMHB5CA?;;66000000000001XWOJFE=45405<H3=OD0?UUSW;BC>A@<800000",
      f3: "00CWK;A=IF;;PSRS8XX:3000003IE3103A??870025000000000000000000R;09;<WXXO00IRC@B@<;BXXS79D>50?D079@8JI90APH;?:722330000000000000000<E@:?=311DJD:OM?522EQ3@97500000000000000",
      f4: "000007WUPB?TP5101FXT0030=GC@=500000000200000000L=:6>0BXXAXJ704>JD045;6534>B602A@5000001FUPQOEDA40<==;533000004LPB<XXXU<033JVRK;4:AA<;=<AKIC>7000B31000XXVB=01004>AC>==988400000000004MXUH05120000050000",
      f5: "0019:OXXSOB08:KN40FXS80J=FXSMGDA;E<07<5:41100000000008XE<>AF@900001@QPPNK=<ENJVROONH;000DPKFRLB?300975001310000000000000000=RXX405WQ=07XJHIFGG:398F?2FJ0RXXG6=KAMWC015:=02<BA420000=KJOUKC?>;<;80000000016<XSID015DE3020GQ900GK@55113@A=36655300000",
      h0: "00000=NPLHEDCA=9300007XWM1001008>MKA<:30002100000000",
      h1: "04NW?2XXQ33EG:67U345>UXUD4<OQF1101=943004XRH@948LMLJKNK@4012000100LXVVMAXXXW?021111208SOJC74805:BOC40268>>52?ROH;8:74002000000000000>ENEJG675144239=JC<FB1265XXRKB2010000MXTD;:;93300000200000",
      h2: "000EXT=190PU>66UXHQXXHN98=FF8G?FOMJFGLMLJC?QVRLPE?:9024528664100000017XXQA==;7000000000:RO?0000JXU:823OX=811JSM?889877777NXWKD3ETKBC?;59DEB<1;<075E@=:0000000000000",
      j0: "08OXWQJA;?;9920000005;XX?6AE<<<:8TNJCFJLEAOTM=7G=0ANVWOA264:;?==>=:1000000000000000786XXXUPJC9:81210@XXKD=60021100000000003O@55688:XVAHD9848KBHD@?EJNKHD944430003;;C66IPK<@<<8:8000000",
      j1: "00<SE<:<8NXLBJJ<661RFFHEB=BQXUFA<4677500007<@U<09@XEWXXXWP9;649DXXUSG=9AJJE?59CCDBB@??CD8204NO986?BGGHFF76B10<UW;HQL<2021ACC505:>CQMIDBDJ<8E?8867XXXSKG@=<:;:500000AXI8GH2ADOSK<C17DNNHE847::6@GNNMGA?;4023200000",
      j2: "0DWICFNVRLSO>VWRP?DKKLLKG@:300002=B:MKNNH6IE1210MXPGB4433;<7KXTN324A22ILA83=8295DSQDG>810065200000000000000PQ71343XXXXNLCFEB5444000000000EXXXM0000:XXF=00210JRXEBRPI@LJ70>A572211XX9047<?<;840000000007@EA>4455433DI<0?GD?96:CEEHG@025=MJD@60029<><810000000",
      j3: "016PO0?X@XXI68Q@8132XXM:005GD93>NIIKJ==QJ1255FPKB79<7003364132JNOLB687UXXMHR<6<BG9787EH>46??>BOMI30:3EQW34017XXPNPJCQTRLF007A??@439RXP<=65<8666500000",
      j4: "009WV8@EFR@?OV:104XSKF<80@XUOHIA<;67883000000000046LUC82PXQMJHEB7994XK;HM9LJ<65:DA<7411:EGPQKGD20<@OXPRXXKKC<34730000",
      j5: "00HXT140GUXV22XNC8XWIA>4DCJEED@7000000<DKUOIBPNKD874?=XOBNSB09000EGDCILRMUUD554?>211278=GB<=;401331110000000000=@GXX>?O=404KD5302XXXKF431200JTIPXR40420002OSMRCJIFA;6;NSN>45465@?500AJI@4000042000000",
      j6: "5<HXXXPG876A;00268:XXT2901SPH58D;9XV@<00066413100000=QWXF00000WXU?:9EOP?LTLE844BXXJ220000CXXO2;OG?9BA?400000000000000:<>>HXXTQLILL=<16P>9ACHG?22GFE?DDC>3000008DGE76613>E<;7IGC=8BE74MC;25RK;5=DB=789300FMB0333CJHI7BDE@8:3>?A=757=GROM<;951051100000",
      j7: "04MM<;;WXRFXNNLFD@D@910597QH72XXS400FXXTTOLIE=A<8;600000000<P?8XXUN9NC7;000OXX70BHLD0>F@;7888O1:68>>845300NU<<8PA6@A;8BHEA??;998;10DF76658GWXP:17E>7?D:3047:8;=A?=850000",
      j8: "00LXJ8>B5315TXLTWQIMLHB3=61004;9LB0?XWN17AEG81406MHA?6>9?LH?=9000531000007EXXXR><1000:D>=6400:34100000FO756FXXQ<44423PPF32CB66?BEPUE0101059;::@;:910000",
      j9: "003QO>B?KG;<<BXXVO<0;0000NFFXXSPXG58HKCB<6000000000009PXO4<<NB82138G70KTWTRTR?76:01DTQP>67FJ<7306@FB<620124000000",
      l0: "02:M;;;<XXXXRQK=666;C8696310008XWPC310CXI0>@OA6888:D=40FVQOH700000059>AIH>310500GE<@=52013HOD@:9841210010000",
      l1: "045LE0;W>UB06:202XI51:FJECI?68=B;110005LCA?<92000020000000000000000000EXXXNLJE<?M?LE8AQTX<HWB8=26XOKMFF30303XH308EL63107<==9641@QVQ8789FOROG81002;COK;9600920000:F853>PTNLFGE@HVXO27CKG902D;8CFINFDBB<:100000000000000:=N66F9XXUB4GRRRG300000001DXXXXB90030CQOO950074210000",
      l2: "015@LKA7=GGNLLI20000WXQ;437CDE@;?:LIE=;80039910000000000000TXXKB<56GONLJHFD>4003EA40:RLKKJB7FFEEDCA=610007PXXMIIKMJA54437500BOH7775334<HR;NX>8=GC:EWXXVTNJVXX:2005A0ERIEC<01@>C@=B50000034VXWXBMB6DI>4>895400002OXXOFC;3137@:4:@H;09220;<C767:818500000",
      l3: "017QX<0=XXXJ07SX>SQ:;56>A=XW308CGGIE:06;D3200PQ9:9CKPO4SK6?DFACDFCQXHC600FE9::;<<JQSSPMGFKI::65;9HKC00FONJF<>PXXK0:=D5@HDAHKKBA8=7223500000",
      l4: "04CRMWXXXXXVQPLFB>:2003LTG4COG7310005SSROSXC>C?HF667DG800:9;OJ>08NKPUAAXXS9J?FHE63AG@100CUNC;8620010000000001:H932007GC=XX:HL?25<HC;34540;=9TVK8227<:>>DC?950000000",
      l5: "008WXA;000XXVD=XXNKF@4<5>7:3000055XXSM@5BG3@KSWNBCK64GTPRPH567<:47AFOUTQNJ9@MH>320?IXP=1OOD>87=E901:DHFEC5>CHDECGHK=210000",
      o0: "06W600VXVN?00120GD;3>NMEGXE<700>6;<74430000000000000BXX>7BF>4F6LXOHFFGKG5HXXS00>D26;@EB@?75661501?LMHA?35?>::99786100000",
      o1: "035SS>318@3RT<NIB6067GRXH=>@<;;3342000CVWWTL86<==BJ;2400RXE008HQB32IXXXXO?100F;886==74535QXXVQICJKECCE<4CC4338B=0AURNEAB=;<810000",
      o2: "00=UD><HI;248AVXXHBTI;9212SXB156FIIFFCA:46455=FH7168CHP29;A533333=ACB>>B?>;:72000012000000001386@XXRNL?7777679600000885?BNXXVSE@MNPQPONKGB61?E028L:>XXWXXWWWXT?55441208EE@:977=??<503>BA<7094500000000UVBRXNADMQOJ<113157767?TXXOGE8367;8989EHBC=<;;67600000",
      o3: "000NX8679GVQLE899IE=NG3HINN<25536GMNB33:PNC004MQ?6021101330000030DO7CCMTXXXXWN;33203000000000000CWSN67:0=GIKJMPXMICEC?=3220000CP2XXTSG300008LXC202DE=8<;@>;99323310000",
      o4b: "007UXC9;8DXXH>>DRTNLJK<00005XXXXQAHLILJFA:4432290:VI6BQ310CWXTK<HC7;=G?8B<8DPFG10>ICB>D:30311000015IIN7553000007C=JEAO@000<URNLNL@3000025;<QMD><HXVA135007B221<VWSJA>9000010000",
      o5b: "00:JE;;OB0:A:@OVHEB99:9730000000000000000:EHXF:IQOXXR=000OXK9<;;IWV=1JL?AAKXRD00BA>2:??=AEC@?;60000000000",
      v1: "0056QXXV41>LE8884<F7GKC=7<PWXVTRD5KB83049EPM?7673000400000000000000001JXXH46DH90046WR>1004BDHJJ;41<I?3000=B?<3000002>KMLKKA76;?2OXXA0DKC4:SX?03=89<>>304CHNOCDF?71000000",
      v2: "2>QXW40<F?UH7285CH35IKEDDC?7000000018A??>><32234630458DKQ5007610SXXXWOJIKLJKF422330000",
      v3: "5:<XXM6>809=F>07@E<@;FONC72008NGH>::9989996000000000000000PXX:0GNJ7264VXRD310BC5<DGJ=03;@1:<0359:EF<EA537:>7EIA6000007;>@@@A=;8969700000000000000003AC210;@BKXXWNKLLLI?3357874200000F<;LJW832L7@CEE62:@JNOK9001D>2=RNHEB69322EIPPOQPMH:01100000000000QX;OXT@001039XXXFA:411110000000033XXF8BA1H<XXXUFF?=71100000000?Q=>DOXXWOJEBA=8600000014J=200CQQJ;G<49?<4@8=DA716;::::700000",
      w0: "00BO642OVSLHLE49XXXXNKJFC?;500000000;;SG02LSSGMNH3066IPF?00310JH<;CD74DI=49=50210@JSXO>?9:;710000000000000HKVXQC?XXLKWHFGC=82000000348JXRG41755313CDI823VXXXXT?00;730AIIKJIHG@106GJWIGC:9AF<<@OE35UTNG1@D?<92242000",
    }; // her loudness, 30 times a second, for every line
    let VE = null;
    const amp = (T) => {
      VE = VE || V.map(([u, at]) => [at, ENV[u.split("/").pop().slice(0, -4)]]);
      for (const [at, e] of VE) {
        if (!e) continue;
        const i = Math.floor((T - at) * 30);
        if (i >= 0 && i < e.length) return (e.charCodeAt(i) - 48) / 40;
      }
      return 0;
    };
    const CARDS = [
      {
        pos: "mid",
        out: 7.6,
        lines: [
          ["big", [[1.42, 3.3, "Welcome to the world of *James.*"]]],
          [
            "sub",
            [
              [3.64, 5.06, "I’m his personal assistant,"],
              [5.23, 6.76, "and I’ll be taking you through it."],
            ],
          ],
        ],
      },
      {
        pos: "mid",
        out: 11.3,
        lines: [
          [
            "big",
            [
              [8.3, 9.23, "Get comfortable,"],
              [9.37, 11, "and let’s fly in."],
            ],
          ],
        ],
      },
      ,
      ,
      ,
    ];
    // captions are always one line: a sentence is cut at its commas and full stops into short lines, each timed to its share of her voice
    const cut1 = (t0, d, text) => {
      const parts = text
          .match(/[^,.!?]+[,.!?]*/g)
          .map((x) => x.trim())
          .filter(Boolean),
        out = [];
      parts.forEach((x) => {
        const l = out[out.length - 1];
        if (l && !/[.!?]$/.test(l) && (l + " " + x).length <= 44)
          out[out.length - 1] = l + " " + x;
        else out.push(x);
      });
      const L = out.reduce((a, x) => a + x.length + 4, 0),
        sp = d * 0.96;
      let c = 0;
      return out.map((x) => {
        const a = t0 + (sp * c) / L;
        c += x.length + 4;
        return [a, t0 + (sp * c) / L, x];
      });
    };
    const say = (pos, cls, t0, d, text) => {
      const ls = cut1(t0, d, text);
      ls.forEach(([a, b, x], i) =>
        CARDS.push({
          pos,
          out: i < ls.length - 1 ? ls[i + 1][0] - 0.4 : b + 0.4,
          lines: [[cls, [[a, b, x]]]],
        }),
      );
    };
    say(
      "low",
      "lo",
      13.9,
      12.07,
      "This is his valley. Every place in it is a part of his story. His college, the companies he has designed for, and that’s James, on the terrace, with Olive, his golden retriever.",
    );
    const SPOTS = [
      [18.8, "nsut"],
      [19.86, "mmt"],
      [20.5, "eazydiner"],
      [21.15, "oyo"],
      [22.06, "me"],
      [26.6, null],
    ];
    // section 2 · the journey: a soft cut to the map, which walks stop to stop while she tells it
    const JL = [
      [
        6.11,
        [
          [0.0, 0.46, "Now,"],
          [0.46, 3.47, "let me show you how he got here."],
          [3.47, 4.57, "Nine stops,"],
          [4.57, 5.85, "from 2021 to now."],
        ],
      ],
      [
        7.0,
        [
          [0.0, 0.81, "In 2021,"],
          [0.81, 4.51, "he cleared JEE and joined NSUT in Delhi,"],
          [4.51, 6.76, "for mechanical engineering."],
        ],
      ],
      [
        8.44,
        [
          [0.0, 0.94, "A year later,"],
          [0.94, 3.57, "he and a friend tried to build an app."],
          [3.57, 4.31, "It failed,"],
          [4.31, 6.59, "but that’s where he opened Figma,"],
          [6.59, 8.14, "and never really closed it."],
        ],
      ],
      [
        4.99,
        [
          [0.0, 2.44, "He taught himself design at night,"],
          [2.44, 4.81, "and got an internship at IIT Delhi."],
        ],
      ],
      [
        3.97,
        [
          [0.0, 1.72, "At Hindustan Times,"],
          [1.72, 3.78, "design became a real job."],
        ],
      ],
      [
        6.61,
        [
          [0.0, 1.15, "At EazyDiner,"],
          [1.15, 4.29, "he learned to look beyond the screen."],
          [4.29, 6.43, "Payment success went up 41%."],
        ],
      ],
      [
        8.2,
        [
          [0.0, 1.34, "Then MakeMyTrip,"],
          [1.34, 3.64, "where everything got bigger."],
          [3.64, 5.14, "Millions of users,"],
          [5.14, 7.99, "and tiny decisions that mattered a lot."],
        ],
      ],
      [
        5.64,
        [
          [0.0, 0.58, "And now,"],
          [0.58, 1.42, "he’s at OYO,"],
          [
            1.42,
            5.43,
            "designing everything between booking a room and walking into it.",
          ],
        ],
      ],
      [
        5.07,
        [
          [0.0, 0.84, "On the side,"],
          [0.84, 2.27, "he built his own app,"],
          [2.27, 2.92, "LastLook,"],
          [2.92, 4.87, "and launched it on the App Store."],
        ],
      ],
      [
        3.79,
        [
          [0.0, 1.77, "And he shares all of it,"],
          [1.77, 3.55, "on Instagram and LinkedIn."],
        ],
      ],
    ];
    const CUT = 27.4,
      JK = [[CUT, -1]]; // [time, stop on the map]; -1 is the whole map
    let jt = 28.6;
    JL.forEach(([d, segs], i) => {
      if (i) {
        const pos = i - 1,
          prev = JK[JK.length - 1][1];
        JK.push(
          [jt - (i === 1 ? 1.4 : 1), prev],
          [jt + (i === 1 ? 1.2 : 0.9), pos],
        );
      }
      V.push(["v2/tour/j" + i + ".mp3", jt]);
      say(
        "map",
        "jm",
        jt + segs[0][0],
        segs[segs.length - 1][1] - segs[0][0],
        segs.map((x) => x[2]).join(" "),
      );
      jt += d + (i ? 1.1 : 1.6);
    });
    // from EazyDiner to the very end, every line she says is a shot: a framed view that drifts slowly while she speaks,
    // an optional spotlight on the thing she is talking about, and a soft dissolve whenever the next shot is somewhere else
    const S3 = jt + 0.2,
      SHOTS = [];
    const shot = (where, file, d, text, key, o0, o1, spot, gap = 1.3) => {
      SHOTS.push({ where, file, t: jt, d, key, o0, o1, spot });
      V.push(["v2/tour/" + file + ".mp3", jt]);
      say("csx", "jm", jt, d, text);
      jt += d + gap;
    };
    jt = S3 + 1.6;
    // 3 · EazyDiner, told as her favourite story about him
    shot(
      "cs",
      "f0",
      3.84,
      "This is one of my favourite stories about him. EazyDiner.",
      "The story",
      0,
      220,
    );
    shot(
      "cs",
      "f1",
      9.04,
      "People came to EazyDiner for the discounts. But paying felt like a treasure hunt. Too many coupons, and no idea which one was best.",
      "The drop-off",
      0,
      1500,
    );
    shot(
      "cs",
      "f2",
      6.72,
      "So he didn’t start in Figma. He started by listening, to real diners, and to the data.",
      "Listening",
      -60,
      120,
    );
    shot(
      "cs",
      "f3",
      5.6,
      "And he noticed something. The problem wasn’t the coupons. It was confidence.",
      "The twist",
      -120,
      30,
    );
    shot(
      "cs",
      "f4",
      6.64,
      "So he flipped it. Instead of making people search, the app now just shows the best deal, first.",
      "The twist",
      640,
      800,
    );
    shot(
      "cs",
      "f5",
      8.08,
      "More people paid. And he still carries the lesson. Good design is about how people feel, not just what they see.",
      "Results",
      -100,
      380,
      null,
      1.6,
    );
    // 4 · LastLook, back out on the page
    const S4 = jt - 0.4;
    jt = S4 + 2.6;
    shot(
      "pg",
      "l0",
      3.6,
      "And then, there’s the thing he built just for himself.",
      "#lastlook",
      -40,
      10,
      "#lastlook h2",
    );
    shot(
      "pg",
      "l1",
      8.88,
      "He kept forgetting his things. So he made an app that gives you one last look, before you walk out the door. He called it LastLook.",
      "#lastlook",
      10,
      70,
      "#llRev",
    );
    shot(
      "pg",
      "l2",
      8.24,
      "He wore every hat. Founder, designer, brand, and even the iOS developer, writing it himself in Xcode.",
      "#llRoles",
      -330,
      -300,
      [
        [0, "#llRoles ol"],
        [1.8, "#llRoles li:nth-child(1)"],
        [2.6, "#llRoles li:nth-child(2)"],
        [3.45, "#llRoles li:nth-child(3)"],
        [4.3, "#llRoles li:nth-child(4)"],
      ],
    );
    shot(
      "pg",
      "l3",
      4.64,
      "He built it in public, and more than half a million people watched along.",
      ".ll-stats",
      -380,
      -360,
      [
        [0, "#llRoles li:nth-child(6)"],
        [2, ".ll-stats li:nth-child(3)"],
      ],
    );
    shot(
      "pg",
      "l4",
      5.44,
      "Today, over four hundred people have it on their phones, and ten of them pay for it.",
      ".ll-stats",
      -360,
      -340,
      [
        [0, ".ll-stats li:nth-child(1)"],
        [3.45, ".ll-stats li:nth-child(2)"],
      ],
    );
    shot(
      "pg",
      "l5",
      4.08,
      "Not bad, for a mechanical engineer who Googled his way here.",
      ".ll-stats",
      -340,
      -330,
      null,
      1.6,
    );
    // 5 · off the clock: the James she knows
    shot(
      "pg",
      "o0",
      4,
      "But that’s the work. Let me tell you about the James I know.",
      "#life",
      -40,
      0,
    );
    shot(
      "pg",
      "o1",
      4.32,
      "He’s twenty-three, and he splits his life between Delhi and Dubai.",
      "#life",
      0,
      40,
      "#life h2 + p",
    );
    shot(
      "pg",
      "o2",
      8.4,
      "When he’s not in Figma, he’s making noise. Drums, piano, guitar, and music, always way too loud.",
      "#life",
      340,
      380,
      "#life .item.about",
    );
    shot(
      "pg",
      "o3",
      5.52,
      "The gym is his reset button, and he asks “but why” about everything.",
      "#life",
      380,
      410,
      'img[alt*="gym"]',
    );
    shot(
      "pg",
      "o4b",
      5.84,
      "His roommate, Olive, is a golden retriever. And honestly, he runs the flat.",
      "#life",
      410,
      430,
      'img[alt^="Olive"]',
    );
    shot(
      "pg",
      "o5b",
      3.52,
      "And the drums? He calls them his happy noise.",
      "#life",
      430,
      440,
      'img[alt*="drum kit"]',
      1.6,
    );
    // 6 · the wall
    shot(
      "pg",
      "w0",
      7.04,
      "Before you go, people leave notes for him on this wall. Say hi, share some feedback, or tell him what you’re building.",
      "#notes",
      -40,
      40,
      null,
      1.6,
    );
    // 7 · the end
    shot("pg", "h0", 1.76, "So, that’s James.", "#hello", -60, -40, null, 0.8);
    shot(
      "pg",
      "h1",
      6.32,
      "He’s open to projects with founders, startups and personal brands. And he replies fast.",
      "#hello",
      -40,
      0,
      "#hello h2 + p",
      1,
    );
    shot(
      "pg",
      "h2",
      5.44,
      "Thank you for letting me show you around. Now, let’s make something nobody rage quits.",
      "#hello",
      0,
      40,
      "#hello h2",
    );
    const END = jt - 0.6;
    const chY = (k, o) => {
      let e = csE.querySelector(`[data-ch="${k}"]`),
        y = o;
      if (!e) return 0;
      while (e && e !== csE) {
        y += e.offsetTop;
        e = e.offsetParent;
      }
      return y;
    }; // offsets, not screen positions: pinned chapters would lie
    const pgY = (q, o) => {
      const e = $(q);
      return e ? top(e) + o : 0;
    };
    const cont = (A, B) =>
      A.where === B.where && A.key === B.key && Math.abs(A.o1 - B.o0) < 60; // the next shot just carries on from this one
    const shotAt = (T) => {
      let i = 0;
      while (i < SHOTS.length - 1 && T >= SHOTS[i + 1].t - 0.2) i++;
      const A = SHOTS[i],
        B = SHOTS[i + 1],
        tEnd = B ? B.t - 0.2 : A.t + A.d + 1.5,
        u = clamp((T - (A.t - 0.2)) / (tEnd - (A.t - 0.2))),
        e = 0.5 - Math.cos(Math.PI * u) / 2;
      let dip = 0;
      if (B && B.where === A.where && !cont(A, B))
        dip = Math.max(0, Math.sin(Math.PI * clamp((T - (B.t - 0.8)) / 1.2)));
      const P =
        i && SHOTS[i - 1].where === A.where && !cont(SHOTS[i - 1], A)
          ? Math.max(0, Math.sin(Math.PI * clamp((T - (A.t - 0.8)) / 1.2)))
          : 0;
      return {
        A,
        o: A.o0 + (A.o1 - A.o0) * e,
        dip: Math.max(dip, P),
        spot: A.spot
          ? sm(A.t + 0.1, A.t + 0.9, T) * (1 - sm(tEnd - 0.6, tEnd - 0.1, T))
          : 0,
      };
    };
    const posAt = (T) => {
      for (let i = 1; i < JK.length; i++)
        if (T < JK[i][0]) {
          const [t0, p0] = JK[i - 1],
            [t1, p1] = JK[i];
          return p0 + (p1 - p0) * sm(t0, t1, T);
        }
      return JK[JK.length - 1][1];
    };
    const sm = (a, b, x) => {
      const t = clamp((x - a) / (b - a));
      return t * t * (3 - 2 * t);
    };
    const eo = (t) => 1 - Math.pow(1 - clamp(t), 3);

    let ac = null,
      master,
      mus,
      wind,
      padIn,
      bufs = null,
      loading = null,
      srcs = [],
      padT = 0,
      nextChord = 0,
      ci = 0;
    let useAc = false,
      root = null,
      cv = null,
      st = 0,
      raf = 0,
      last = 0,
      travel = 0,
      cards = [],
      spotI = -1,
      spot = null,
      on = false,
      paused = false,
      perfT = 0;
    const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);

    function audio() {
      if (ac || !AC) return ac;
      try {
        ac = new AC({ latencyHint: "playback" });
      } catch (_) {
        try {
          ac = new AC();
        } catch (__) {
          return null;
        }
      }
      master = ac.createGain();
      master.gain.value = 0.95;
      master.connect(ac.destination);
      // the pad: soft detuned chords through a dark filter and a long, airy room
      const lp = ac.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 1500;
      lp.Q.value = 0.2;
      const verb = ac.createConvolver(),
        len = ac.sampleRate * 4,
        ir = ac.createBuffer(2, len, ac.sampleRate);
      for (let c = 0; c < 2; c++) {
        const d = ir.getChannelData(c);
        for (let i = 0; i < len; i++)
          d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
      }
      verb.buffer = ir;
      const wet = ac.createGain(),
        dry = ac.createGain();
      wet.gain.value = 0.55;
      dry.gain.value = 0.5;
      padIn = ac.createGain();
      mus = ac.createGain();
      mus.gain.value = 0;
      padIn.connect(lp);
      lp.connect(dry);
      lp.connect(verb);
      verb.connect(wet);
      dry.connect(mus);
      wet.connect(mus);
      mus.connect(master);
      // air: filtered noise, steady (it never rises), only while we are in the clouds
      const nb = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate),
        nd = nb.getChannelData(0);
      let b = 0;
      for (let i = 0; i < nd.length; i++) {
        b = (b + 0.02 * (Math.random() * 2 - 1)) / 1.02;
        nd[i] = b * 3.5;
      }
      const ns = ac.createBufferSource();
      ns.buffer = nb;
      ns.loop = true;
      const bp = ac.createBiquadFilter();
      bp.type = "lowpass";
      bp.frequency.value = 700;
      wind = ac.createGain();
      wind.gain.value = 0;
      ns.connect(bp);
      bp.connect(wind);
      wind.connect(master);
      ns.start();
      return ac;
    }
    // the opening lines are waited for; the rest arrive while she is already talking
    let org = [innerWidth - 200, 40],
      orb = null,
      orbEl = null,
      hazeEl = null,
      rings = [],
      mistEl = null,
      endSky = false,
      bufP = [],
      run = 0,
      jumped = false,
      cutEl = null,
      dimEl = null,
      spEl = null,
      scoreBuf = null,
      nextScore = 0,
      inCase = false,
      closed4 = false,
      lock4 = false,
      csY = -1,
      pgS = -1,
      posS = NaN;
    const jPinEl = $("#jPin"),
      csE = $("#cs");
    const dec = (u) =>
      fetch(u)
        .then((r) => r.arrayBuffer())
        .then((a) => new Promise((ok, no) => ac.decodeAudioData(a, ok, no)))
        .catch(() => null);
    let musP = null; // the score: an ElevenLabs piece, loaded alongside her first lines and started the moment it is ready
    let voices = [],
      rate = 1,
      tNow = 0,
      lastReal = 0,
      started = false,
      camEl = null,
      cam2 = null,
      spS = null,
      doneSwell = false;
    const mkVoices = () => {
      if (!voices.length)
        voices = V.map(([u, at]) => {
          const a = new Audio();
          a.preload = "auto";
          a.src = u;
          return { a, at, on: false };
        });
    };
    const stopVoices = () =>
      voices.forEach((v) => {
        v.on = false;
        try {
          v.a.pause();
        } catch (_) {}
      });
    function voiceTick(T) {
      voices.forEach((v) => {
        const d = v.a.duration || 30,
          inside = T >= v.at && T < v.at + d - 0.04;
        if (inside && !paused) {
          if (!v.on) {
            v.on = true;
            try {
              v.a.currentTime = Math.max(0, T - v.at);
            } catch (_) {}
          } else if (Math.abs(v.a.currentTime - (T - v.at)) > 0.4) {
            try {
              v.a.currentTime = T - v.at;
            } catch (_) {}
          } // stay in step with the pictures
          if (v.a.playbackRate !== rate) v.a.playbackRate = rate;
          if (v.a.paused && !v.a.ended) v.a.play().catch(() => {});
        } else if (v.on) {
          if (!inside) v.on = false;
          if (!v.a.paused) v.a.pause();
        }
      });
    }
    const load = () =>
      loading ||
      (loading =
        (mkVoices(),
        audio() && (musP = dec("v2/tour/score.mp3")),
        new Promise((ok) => {
          const a = voices[0].a;
          if (a.readyState >= 3) return ok();
          a.addEventListener("canplaythrough", ok, { once: true });
          setTimeout(ok, 3500);
        })));
    ["pointerenter", "focus", "touchstart"].forEach((ev) =>
      btn.addEventListener(ev, () => load(), { passive: true, once: true }),
    );

    const CH = [
      [50, 57, 61, 64, 69],
      [47, 54, 57, 62, 66],
      [43, 50, 54, 59, 62],
      [45, 52, 57, 61, 64],
    ]; // D, Bm, G, A, all with soft added notes
    const BELL = [74, 76, 78, 81, 83, 86];
    function chord(notes, t, dur) {
      notes.forEach((m, i) =>
        [-6, 6].forEach((dt) => {
          const o = ac.createOscillator(),
            gg = ac.createGain();
          o.type = i ? "triangle" : "sine";
          o.frequency.value = hz(m);
          o.detune.value = dt;
          const v = i ? 0.016 : 0.03;
          gg.gain.setValueAtTime(0, t);
          gg.gain.linearRampToValueAtTime(v, t + 2.8);
          gg.gain.setValueAtTime(v, t + dur);
          gg.gain.linearRampToValueAtTime(0, t + dur + 3.2);
          o.connect(gg);
          gg.connect(padIn);
          o.start(t);
          o.stop(t + dur + 3.4);
        }),
      );
    }
    function bell(m, t) {
      const o = ac.createOscillator(),
        gg = ac.createGain();
      o.frequency.value = hz(m);
      gg.gain.setValueAtTime(0, t);
      gg.gain.linearRampToValueAtTime(0.014, t + 0.02);
      gg.gain.exponentialRampToValueAtTime(0.0004, t + 3.5);
      o.connect(gg);
      gg.connect(padIn);
      o.start(t);
      o.stop(t + 3.6);
    }
    function pad() {
      if (nextChord < ac.currentTime) nextChord = ac.currentTime + 0.05;
      while (nextChord < ac.currentTime + 3) {
        chord(CH[ci % 4], nextChord, 6.2);
        for (let k = 0; k < 3; k++)
          if (Math.random() < 0.5)
            bell(
              BELL[Math.floor(Math.random() * BELL.length)],
              nextChord + 1.2 + k * 2.1 + Math.random() * 0.4,
            );
        nextChord += 7;
        ci++;
      }
    }
    // one play of the score, faded in and out on its own gain, so plays can overlap and hand over without a seam
    const LOOP_END = 176.4,
      XF = 8;
    function scoreAt(at, first) {
      const s = ac.createBufferSource(),
        g = ac.createGain();
      s.buffer = scoreBuf;
      s.connect(g);
      g.connect(mus);
      g.gain.setValueAtTime(0, at);
      g.gain.linearRampToValueAtTime(1, at + (first ? 2.5 : XF));
      g.gain.setValueAtTime(1, at + LOOP_END - XF);
      g.gain.linearRampToValueAtTime(0, at + LOOP_END);
      s.start(at);
      s.stop(at + LOOP_END + 0.1);
      srcs.push(s);
      nextScore = at + LOOP_END - XF;
    }
    const ramp = (p, v, at, dur) => {
      p.cancelScheduledValues(at);
      p.setValueAtTime(p.value, at);
      p.linearRampToValueAtTime(v, at + dur);
    };

    // the clouds: the same painted cloud that floats in the valley's sky, cut into a few shapes and flown past in 3D
    const CLOUD = new Image();
    CLOUD.decoding = "async";
    CLOUD.src = "v2/h/cloud_s.webp";
    let ctx = null,
      shapes = null,
      puffs = [],
      dpr = 1,
      flew = false;
    const rnd = (a, b) => a + Math.random() * (b - a);
    function cut() {
      const W = CLOUD.naturalWidth,
        H = CLOUD.naturalHeight;
      const mk = (sx, sy, sw, sh, flip, soft) => {
        const c = document.createElement("canvas");
        c.width = Math.round(sw);
        c.height = Math.round(sh);
        const x = c.getContext("2d");
        if (flip) {
          x.translate(c.width, 0);
          x.scale(-1, 1);
        }
        x.drawImage(CLOUD, sx, sy, sw, sh, 0, 0, c.width, c.height);
        // feather every shape to an oval, so no edge of the picture ever shows, however close it flies
        x.setTransform(
          c.width / 2,
          0,
          0,
          c.height / 2,
          c.width / 2,
          c.height * 0.54,
        );
        x.globalCompositeOperation = "destination-in";
        const g = x.createRadialGradient(0, 0, 0, 0, 0, 1);
        g.addColorStop(0, "#000");
        g.addColorStop(soft ? 0.55 : 0.7, "#000");
        g.addColorStop(0.98, "rgba(0,0,0,0)");
        x.fillStyle = g;
        x.fillRect(-1.2, -1.3, 2.4, 2.6);
        return c;
      };
      // the whole cloud, its mirror, and two of its puffs on their own (feathered, so no edge ever shows)
      shapes = [
        mk(0, 0, W, H),
        mk(0, 0, W, H, true),
        mk(0, H * 0.32, W * 0.52, H * 0.68, false, true),
        mk(W * 0.5, H * 0.22, W * 0.5, H * 0.78, true, true),
      ];
    }
    function spawn(P, far, centre, wide) {
      const ang = rnd(0, Math.PI * 2),
        r = centre ? rnd(0, 0.4) : rnd(wide ? 1.35 : 0.95, 2.6);
      P.x = Math.cos(ang) * r * 1.7;
      P.y = Math.sin(ang) * r * 0.62 + 0.3;
      P.z = far ? rnd(6, 8) : rnd(0.9, 8);
      P.fog = !centre && Math.random() < 0.1;
      P.s = Math.floor(Math.random() * 4);
      P.k = P.fog ? rnd(2.2, 3.4) : rnd(0.8, 1.6);
      P.d = rnd(-0.025, 0.025);
      P.dead = false;
      return P;
    }
    // a soft sheet of mist, for the air between the clouds
    const FOG = (() => {
      const c = document.createElement("canvas");
      c.width = 512;
      c.height = 256;
      const x = c.getContext("2d");
      x.setTransform(256, 0, 0, 128, 256, 128);
      const g = x.createRadialGradient(0, 0, 0, 0, 0, 1);
      g.addColorStop(0, "rgba(255,255,255,.75)");
      g.addColorStop(0.5, "rgba(255,255,255,.35)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      x.fillStyle = g;
      x.fillRect(-1, -1, 2, 2);
      return c;
    })();
    function glInit() {
      ctx = cv.getContext("2d");
      puffs = Array.from({ length: 20 }, () => spawn({}, false, false, true));
      flew = false;
      if (CLOUD.complete && CLOUD.naturalWidth) cut();
      else CLOUD.onload = cut;
    }
    function sizeCv() {
      dpr = Math.min(devicePixelRatio || 1, 1.5);
      const w = Math.round(innerWidth * dpr),
        h = Math.round(innerHeight * dpr);
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
      }
    }
    function drawSky(T, speed, dT, sky, alpha) {
      const W = cv.width,
        H = cv.height;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, W, H);
      // a golden-hour sky, so the colours already match the valley we are about to land in
      if (sky > 0.001) {
        const g = ctx.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, "#3D70C4");
        g.addColorStop(0.28, "#6A98DA");
        g.addColorStop(0.56, "#A9C6EC");
        g.addColorStop(0.8, "#EBDCCB");
        g.addColorStop(1, "#F4C9A0");
        ctx.globalAlpha = sky;
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
        const sg = ctx.createRadialGradient(
          W * 0.55,
          H * 0.92,
          0,
          W * 0.55,
          H * 0.92,
          H * 0.8,
        );
        sg.addColorStop(0, "rgba(255,222,170,.38)");
        sg.addColorStop(1, "rgba(255,214,150,0)");
        ctx.fillStyle = sg;
        ctx.fillRect(0, 0, W, H);
        const su = sm(8.2, 9.9, T) * (T < 16 ? 1 : 0);
        if (su > 0.001) {
          const sn = ctx.createRadialGradient(
            W * 0.5,
            H * 0.17,
            0,
            W * 0.5,
            H * 0.17,
            H * 0.46,
          );
          sn.addColorStop(0, `rgba(255,240,206,${(0.62 * su).toFixed(3)})`);
          sn.addColorStop(0.35, `rgba(255,214,160,${(0.22 * su).toFixed(3)})`);
          sn.addColorStop(1, "rgba(255,214,160,0)");
          ctx.fillStyle = sn;
          ctx.fillRect(0, 0, W, H);
        }
      }
      if (!shapes || alpha <= 0.001) return;
      // on "let's fly in", a line of clouds waits dead ahead, so we really go through them
      if (!flew && T > 7.7) {
        flew = true;
        puffs
          .filter((P) => !P.fog && P.z > 5.5)
          .slice(0, 6)
          .forEach((P, i) => {
            spawn(P, false, true);
            P.fog = false;
            P.k = rnd(1.3, 1.8);
            P.z = 6.4 + i * 0.32;
          });
      } // once the welcome has faded: they start far off and faint, and grow as we speed up
      const F = H * 0.95,
        cx = W / 2 + Math.sin(T * 0.09) * W * 0.012,
        cy = H * 0.5 + Math.sin(T * 0.07 + 1) * H * 0.008;
      puffs.forEach((P) => {
        if (P.dead) return;
        P.z -= speed * dT;
        P.x += P.d * dT;
        if (P.z < 0.22) {
          if (T < 11.8) spawn(P, true, false, true);
          else P.dead = true;
        }
      });
      puffs
        .filter((P) => !P.dead)
        .sort((p, q) => q.z - p.z)
        .forEach((P) => {
          const sh = P.fog ? FOG : shapes[P.s],
            w = ((P.k * F) / P.z) * 1.1,
            h = (w * sh.height) / sh.width;
          const a =
            alpha *
            sm(8, 5.6, P.z) *
            sm(0.22, 0.9, P.z) *
            (P.fog ? 0.32 : 0.97);
          if (a < 0.004 || w > W * 12) return;
          ctx.globalAlpha = a;
          ctx.drawImage(
            sh,
            cx + (P.x / P.z) * F - w / 2,
            cy + (P.y / P.z) * F - h * 0.6,
            w,
            h,
          );
        });
      // low sun: the undersides of the clouds near the horizon pick up a little warmth
      ctx.globalCompositeOperation = "source-atop";
      ctx.globalAlpha = 1;
      const wg = ctx.createLinearGradient(0, H * 0.35, 0, H);
      wg.addColorStop(0, "rgba(255,190,130,0)");
      wg.addColorStop(1, "rgba(255,190,130,.14)");
      ctx.fillStyle = wg;
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "source-over";
    }

    // captions: every word arrives with its own breath, timed to the voice
    const words = (txt, s, e) => {
      const ws = txt.split(" "),
        L = txt.length;
      let c = 0;
      return ws
        .map((w) => {
          const at = s + (e - s) * (c / L) - 0.06;
          c += w.length + 1;
          const it = /^\*.*\*$/.test(w);
          return `<span class="tr-w" data-t="${at.toFixed(2)}">${it ? `<em>${w.slice(1, -1)}</em>` : w}</span>`;
        })
        .join(" ");
    };
    function mkCard(C) {
      const el = document.createElement("div");
      el.className = "tr-cap " + C.pos;
      el.innerHTML = C.lines
        .map(
          ([cls, segs]) =>
            `<p class="tr-l ${cls}">${segs.map(([s, e, t]) => words(t, s, e)).join(" ")}</p>`,
        )
        .join("");
      root.insertBefore(el, $(".tr-ctl", root));
      const ws = [];
      $$(".tr-l", el).forEach((l, li) => {
        const t0 = C.lines[li][1][0][0] - 0.12;
        $$(".tr-w", l).forEach((w, i) => ws.push([w, t0 + i * 0.03]));
      });
      return { el, C, ws, out: false };
    }
    const clock = () => tNow;

    function build() {
      root = document.createElement("div");
      root.className = "tr";
      root.setAttribute("role", "dialog");
      root.setAttribute("aria-label", "A guided tour of James’s portfolio");
      root.innerHTML = `<canvas class="tr-sky" aria-hidden="true"></canvas><div class="tr-mist" aria-hidden="true"></div><div class="tr-veil" aria-hidden="true"></div><div class="tr-vig" aria-hidden="true"></div><div class="tr-low" aria-hidden="true"></div><div class="tr-cut" aria-hidden="true"></div><div class="tr-spot" aria-hidden="true"></div><div class="tr-dim" aria-hidden="true"></div><div class="tr-haze" aria-hidden="true"></div><div class="tr-orb" aria-hidden="true"><u></u><b></b><b></b><i></i></div>
        <div class="tr-ctl"><button type="button" class="tr-pp" aria-label="Pause"><svg class="pa" viewBox="0 0 14 14"><rect x="2.5" y="1.5" width="3.2" height="11" rx="1"/><rect x="8.3" y="1.5" width="3.2" height="11" rx="1"/></svg><svg class="pl" viewBox="0 0 14 14"><path d="M3.5 1.8v10.4c0 .6.7 1 1.2.7l8-5.2a.8.8 0 0 0 0-1.4l-8-5.2c-.5-.3-1.2.1-1.2.7z"/></svg></button><button type="button" class="tr-rate" aria-label="Playback speed">1×</button><span class="tr-bar" role="slider" aria-label="Jump to a part of the tour" tabindex="-1"><i></i></span><button type="button" class="tr-skip" aria-label="Skip to the next part"><svg viewBox="0 0 14 14"><path d="M2 2.2v9.6c0 .5.6.8 1 .5L9 7.6a.7.7 0 0 0 0-1.2L3 1.7c-.4-.3-1 0-1 .5z"/><rect x="10" y="2" width="2.2" height="10" rx="1"/></svg></button><button type="button" class="tr-x">End tour</button></div>
        <div class="tr-end"><p>Thanks for taking the tour.</p><span class="tr-s">Let’s make something nobody rage quits.</span><div><a class="go" href="mailto:hello@jameschugh.com">Say hi</a><button type="button" class="tr-own">Back home</button></div></div>`;
      document.body.appendChild(root);
      cutEl = $(".tr-cut", root);
      mistEl = $(".tr-mist", root);
      dimEl = $(".tr-dim", root);
      spEl = $(".tr-spot", root);
      hazeEl = $(".tr-haze", root);
      orbEl = $(".tr-orb", root);
      rings = $$("b", orbEl);
      cv = $(".tr-sky", root);
      glInit();
      sizeCv();
      $(".tr-pp", root).addEventListener("click", (e) => {
        e.stopPropagation();
        pause();
      });
      $(".tr-x", root).addEventListener("click", (e) => {
        e.stopPropagation();
        end();
      });
      $(".tr-rate", root).addEventListener("click", (e) => {
        e.stopPropagation();
        setRate(rate === 1 ? 1.5 : rate === 1.5 ? 2 : 1);
      });
      $(".tr-skip", root).addEventListener("click", (e) => {
        e.stopPropagation();
        const n = CHAPS.find((c) => c > tNow + 0.5);
        seek(n == null ? END - 0.05 : n);
      });
      const bar = $(".tr-bar", root);
      bar.innerHTML += CHAPS.slice(1)
        .map((c) => `<b style="left:${((c / END) * 100).toFixed(2)}%"></b>`)
        .join("");
      bar.addEventListener("click", (e) => {
        e.stopPropagation();
        const r = bar.getBoundingClientRect();
        seek(clamp((e.clientX - r.left) / r.width) * END);
      });
      // back home: the page returns to the top underneath the last card, then the card melts away
      $(".tr-own", root).addEventListener("click", (e) => {
        e.stopPropagation();
        end();
        goTo(0);
      });
      root.addEventListener("click", () => {
        if (on && !root.classList.contains("done")) pause();
      });
    }
    function pause() {
      if (!on) return;
      paused = !paused;
      root.classList.toggle("paused", paused);
      $(".tr-pp", root).setAttribute("aria-label", paused ? "Play" : "Pause");
      // the tour's own clock stands still while paused; the music holds too, and she picks up mid-word
      if (useAc) paused ? ac.suspend() : ac.resume();
      if (paused)
        voices.forEach((v) => {
          if (!v.a.paused) v.a.pause();
        });
    }
    function lockPage(lock) {
      if (lock) {
        unfocus && focusId && unfocus();
        setTimeout(() => on && tNow < 1 && goTo(0), scrollY > 40 ? 560 : 1150);
        lenis && lenis.stop();
        document.documentElement.style.overflow = "hidden";
        document.documentElement.classList.add("touring");
      } else {
        document.documentElement.classList.remove("touring");
        csE.style.transform = csE.style.filter = "";
        if (csE.classList.contains("open")) return;
        document.documentElement.style.overflow = "";
        lenis && lenis.start();
      }
    }
    function reset() {
      srcs.forEach((s) => {
        try {
          s.stop();
        } catch (_) {}
      });
      srcs = [];
      clearInterval(padT);
      stopVoices();
      tNow = 0;
      started = false;
      doneSwell = false;
      spS = null;
      camOff();
      cards.forEach((c) => c.el.remove());
      cards = [];
      spotI = -1;
      spot = null;
      jumped = false;
      endSky = false;
      inCase = false;
      closed4 = false;
      lock4 = false;
      nextScore = 0;
      csY = pgS = -1;
      posS = NaN;
      run++;
      stage.style.filter = "";
      delete stage.dataset.tf;
      flew = false;
      puffs.forEach((P) => spawn(P, false, false));
      $$(".pin.hov", scene).forEach((p) => p.classList.remove("hov"));
      tour.e = null;
      tour.cam = null;
      tour.lit = false;
      tour.llLit = null;
      if (root) {
        root.classList.remove("done", "paused", "low", "lite", "closing");
        root.style.opacity = "";
        root.style.clipPath = "";
        root.style.transition = "";
      }
      paused = false;
    }
    async function begin() {
      const br = ($(".np-i", btn) || btn).getBoundingClientRect(),
        fromBtn = br.width > 0;
      if (fromBtn) org = [br.left + br.width / 2, br.top + br.height / 2];
      const st = fromBtn
        ? { x: org[0], y: org[1], s: br.width / 120 }
        : orb
          ? { x: orb.x, y: orb.y, s: orb.s }
          : { x: innerWidth / 2, y: innerHeight * 0.38, s: 0.3 };
      on = true;
      lockPage(true);
      tour.e = 0;
      if (!root) build();
      root.classList.remove("closing");
      orbEl.getAnimations().forEach((a) => a.cancel());
      root.style.opacity = "";
      root.style.clipPath = "";
      root.style.transition = "";
      root.classList.add("live", "in");
      hazeEl.style.opacity = 0;
      cv.style.opacity = 0;
      mistEl.style.opacity = 0;
      orb = {
        hd: scrollY > 40 ? 0.5 : 1.3,
        from: [st.x, st.y],
        s0: st.s,
        x: st.x,
        y: st.y,
        s: st.s,
        t0: performance.now() / 1000,
        amp: 0,
        ph: 0,
        rot: 0,
        tx: innerWidth / 2 - 220,
        ty: innerHeight - 70,
        rest: true,
        op: 0,
      };
      setTimeout(() => {
        if (on) btn.hidden = true;
      }, 520);
      last = 0;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
      root.style.setProperty("--veil", 1);
      cv.style.display = "";
      // unlock every line of hers inside this click, so browsers let them play later
      mkVoices();
      voices.forEach((v) => {
        v.a.muted = true;
        const pr = v.a.play();
        pr &&
          pr
            .then(() => {
              v.a.pause();
              v.a.currentTime = 0;
              v.a.muted = false;
            })
            .catch(() => {
              v.a.muted = false;
            });
      });
      await load();
      if (!on) return;
      if (ac) {
        try {
          await ac.resume();
        } catch (_) {}
      }
      useAc = !!(ac && ac.state === "running");
      tNow = 0;
      lastReal = performance.now() / 1000;
      started = true;
      if (useAc) {
        const me = ++run;
        // the music sits low under her voice the whole way, and opens up a little once she is done
        const now = ac.currentTime,
          m = mus.gain;
        m.cancelScheduledValues(now);
        m.setValueAtTime(m.value, now);
        m.linearRampToValueAtTime(0.17, now + 3);
        musP &&
          musP.then((b) => {
            if (!b || me !== run || !on) return;
            scoreBuf = b;
            scoreAt(ac.currentTime + 0.05, true);
          });
      }
      last = 0;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    }
    function end() {
      if (!on) return;
      on = false;
      cancelAnimationFrame(raf);
      root.classList.remove("live");
      root.classList.add("closing");
      rings.forEach((r) => {
        r.style.opacity = 0;
      });
      const tf = orbEl.style.transform;
      orbEl.animate(
        [
          {
            transform: tf,
            opacity: +orbEl.style.opacity || 0,
            filter: "blur(0px)",
          },
          { transform: tf + " scale(.82)", opacity: 0, filter: "blur(6px)" },
        ],
        {
          duration: 900,
          easing: "cubic-bezier(.4, 0, .2, 1)",
          fill: "forwards",
        },
      );
      if (ac) {
        ramp(mus.gain, 0, ac.currentTime, 1.2);
        ramp(wind.gain, 0, ac.currentTime, 0.6);
      }
      srcs.forEach((s) => {
        try {
          s.stop(ac.currentTime + 0.05);
        } catch (_) {}
      });
      stopVoices();
      camOff();
      // the camera eases home on its own
      stage.style.filter = "";
      jPinEl.style.transform = jPinEl.style.filter = "";
      if (jumped) uz = 1;
      tour.cam = null;
      tour.lit = false;
      tour.e = null;
      tour.back = true;
      tour.llLit = null;
      $$(".pin.hov", scene).forEach((p) => p.classList.remove("hov"));
      lockPage(false);
      setTimeout(() => {
        if (on) return;
        btn.hidden = false;
        btn.classList.add("arrive");
        btn.focus({ preventScroll: true });
        setTimeout(() => btn.classList.remove("arrive"), 900);
      }, 500); // the button comes back as the tour melts away
      setTimeout(() => {
        if (on) return;
        reset();
        clearInterval(padT);
        root.remove();
        root = null;
        orb = null;
        ctx = null;
        ac && ac.suspend();
      }, 1250);
    }
    // the orb: her voice, made visible. It lifts out of the button, speaks in the middle of the screen,
    // rises into the sun as we fly in, then rides beside every line she says and finally drifts home.
    const eio = (u) =>
      u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
    function orbTick(T, dt) {
      if (!orb || !orbEl) return;
      const W = innerWidth,
        H = innerHeight,
        C = [W / 2, H * 0.38],
        k = (r) => 1 - Math.exp(-dt * r);
      const a = started && !paused ? amp(T) : 0;
      orb.amp += (a - orb.amp) * k(a > orb.amp ? 22 : 7);
      let x,
        y,
        s,
        op = 1,
        b = 0;
      if (T < 13.4 || !started) {
        const q = sm(7.6, 10.2, T);
        x = C[0];
        y = C[1] + (H * 0.17 - C[1]) * q;
        s = 1 + q * 1.8;
        b = q * 30;
        op = 1 - sm(8.6, 10.2, T);
        const g = clamp((performance.now() / 1000 - orb.t0) / 1.5);
        if (g < 1) {
          const u = eio(g),
            P0 = orb.from,
            P1 = [P0[0] + (x - P0[0]) * 0.2, P0[1] + (y - P0[1]) * 0.95],
            v = 1 - u; // a soft arc out of the button
          x = v * v * P0[0] + 2 * v * u * P1[0] + u * u * x;
          y = v * v * P0[1] + 2 * v * u * P1[1] + u * u * y;
          s = orb.s0 + (s - orb.s0) * eio(clamp(g * 1.12 - 0.06));
        } else s *= 1 + Math.sin((performance.now() / 1000) * 1.25) * 0.01;
        orb.x = x;
        orb.y = y;
        orb.s = s;
        orb.rest = op < 0.02;
      } else {
        if (T < END - 0.3) {
          // small, beside the line she is saying
          // one fixed place at the start of the line; it is only there while there are words on screen
          const c = cards.find(
              (c) => c.C.pos !== "mid" && !c.out && T >= c.ws[0][1] - 0.1,
            ),
            l = c && $(".tr-l", c.el).getBoundingClientRect();
          orb.tx = Math.min(72, Math.max(24, W * 0.05)) + 10;
          if (l && l.height) orb.ty = l.top + l.height / 2;
          else if (!orb.ty0) orb.ty = H - 70;
          orb.ty0 = 1;
          const near = CARDS.some(
            (C) =>
              C.pos !== "mid" &&
              T >= C.lines[0][1][0][0] - 0.35 &&
              T <= C.out + 0.3,
          ); // short breaths between lines keep it steady; it only leaves in a real pause
          orb.op =
            (orb.op || 0) + ((near ? 1 : 0) - (orb.op || 0)) * k(near ? 6 : 5);
          s = 0.16;
          op = orb.op;
        } else {
          const h = $(".tr-end p", root),
            r = h && h.getBoundingClientRect();
          orb.tx = W / 2;
          orb.ty = r && r.height ? r.top - 44 : H / 2 - 120;
          s = 0.42;
          orb.slow = true;
        } // the end: it floats up and rests just above the last words
        if (orb.rest) {
          orb.x = orb.tx;
          orb.y = orb.ty;
          orb.s = s;
          orb.rest = false;
        }
        const kr = orb.slow ? 2.2 : 4.5;
        orb.slow = false;
        orb.x += (orb.tx - orb.x) * k(kr);
        orb.y += (orb.ty - orb.y) * k(kr);
        orb.s += (s - orb.s) * k(kr * 0.9);
        x = orb.x;
        y = orb.y;
        s = orb.s;
      }
      // she speaks: it swells a little, its light turns, and soft rings spread from it, all only while she talks
      orb.ph = (orb.ph + dt * (0.35 + orb.amp * 1.1)) % 1;
      orb.rot += dt * orb.amp * 150;
      const sc = s * (1 + orb.amp * (s < 0.5 ? 0.32 : 0.12));
      orbEl.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
      orbEl.style.opacity = op.toFixed(3);
      orbEl.style.filter = b > 0.4 ? `blur(${(b / sc).toFixed(1)}px)` : "";
      orbEl.style.setProperty("--rot", orb.rot.toFixed(1) + "deg");
      orbEl.style.setProperty("--glow", (0.5 + orb.amp * 0.5).toFixed(3));
      rings.forEach((r, i) => {
        const p = (orb.ph + i * 0.5) % 1;
        r.style.transform = `scale(${(1 + p * 0.75).toFixed(3)})`;
        r.style.opacity = (
          (1 - p) *
          Math.min(1, orb.amp * 1.6) *
          0.6 *
          (s > 0.5 ? 1 : 0)
        ).toFixed(3);
      });
    }
    function camFor(id) {
      if (!id || mobile) return { x: baseX, y: baseY, s: 1 };
      const sp = SPOT[id],
        s = 1.15;
      return clampCam({
        x: vw * 0.5 - s * sp[0] * SW,
        y: vh * 0.44 - s * sp[1] * SH,
        s,
      });
    }
    // chapters, for skipping and for the marks on the progress line
    const tOf = (f) => (SHOTS.find((x) => x.file === f) || { t: END }).t;
    const CHAPS = [
      0,
      13.3,
      CUT - 0.8,
      S3 - 0.6,
      S4 - 0.6,
      tOf("o0") - 1,
      tOf("w0") - 1,
      tOf("h0") - 1,
    ];
    function camOff() {
      if (camEl) {
        camEl.style.transform =
          camEl.style.transformOrigin =
          camEl.style.willChange =
            "";
        camEl = null;
      }
    }
    function seek(t) {
      t = clamp(t, 0, END - 0.05);
      stopVoices();
      cards.forEach((c) => c.el.remove());
      cards = [];
      spotI = -1;
      spS = null;
      camOff();
      const csOpen = csE.classList.contains("open");
      if (csOpen && (t < S3 + 0.7 || t >= S4 + 0.4)) {
        closeCase();
        setTimeout(() => {
          if (on) {
            lenis && lenis.stop();
            document.documentElement.style.overflow = "hidden";
          }
        }, 800);
      }
      inCase = csOpen && t >= S3 + 0.7 && t < S4 + 0.4;
      closed4 = t >= S4 + 0.4;
      lock4 = false;
      if (t < CUT) {
        jumped = false;
        goTo(0);
        uz = 1;
      } else if (t < S3 + 0.7) jumped = jumped && true;
      if (t < 7.7) {
        flew = false;
        puffs.forEach((P) => spawn(P, false, false, true));
      }
      if (t < END) {
        endSky = false;
        doneSwell = false;
        root.classList.remove("done");
      }
      tour.llLit = null;
      tNow = t;
      last = t;
      paused && pause();
    }
    const setRate = (r) => {
      rate = r;
      voices.forEach((v) => {
        v.a.playbackRate = r;
      });
      const b = root && $(".tr-rate", root);
      if (b) b.textContent = (r === 1.5 ? "1.5" : r) + "×";
    };
    function tick() {
      raf = requestAnimationFrame(tick);
      const now = performance.now() / 1000;
      // the flight through the clouds runs 0.7s quicker: between her lines the clock eases up to ~1.9x and back (2.5s of story in 1.8s)
      const fw =
        tNow > 11.3 && tNow < 13.8
          ? 1 + 0.929 * Math.pow(Math.sin((Math.PI * (tNow - 11.3)) / 2.5), 2)
          : 1;
      if (started && !paused) tNow += Math.min(0.1, now - lastReal) * rate * fw;
      lastReal = now;
      const T = clock(),
        dT = Math.max(0, Math.min(0.1, T - last));
      last = T;
      if (started) voiceTick(T);
      if (useAc && wind)
        wind.gain.setTargetAtTime(
          paused ? 0 : 0.1 * Math.min(1, T / 2.5) * (1 - sm(10.6, 14, T)),
          ac.currentTime,
          0.15,
        );
      // the beginning and the end are wrapped in mist: everything soft and white, then the sky clears
      orbTick(T, Math.min(0.1, now - (tick.rl || now)));
      tick.rl = now;
      // the page stays soft and dim behind her until "get comfortable", then the sky opens up through it
      const hz = eio(clamp((now - orb.t0) / orb.hd)) * (1 - sm(8.5, 9.9, T));
      hazeEl.style.opacity = hz.toFixed(3);
      root.classList.toggle("hazy", hz > 0.001);
      const mist =
        sm(END - 0.5, END + 0.7, T) * (1 - sm(END + 1.3, END + 3.6, T));
      mistEl.style.opacity = mist.toFixed(3);
      cv.style.filter = mist > 0.01 ? `blur(${(mist * 16).toFixed(1)}px)` : "";
      // fly: a slow drift while she says hello, then we pick up speed on "let's fly in" and ease out over the valley
      const speed =
          0.035 +
          2.5 * sm(8.8, 10.8, T) * (1 - sm(11.4, 15.4, T)) +
          0.3 * sm(11.4, 15.4, T),
        sky = 1 - sm(10.4, 12.5, T),
        alpha = 1 - sm(12.4, 14.2, T);
      // the valley comes up out of the mist: soft and bright at first, sharpening as the last clouds slide past
      if (T > 10 && T < 13.8) {
        const m = 1 - sm(10.6, 13.4, T);
        stage.style.filter = `blur(${(m * 14).toFixed(1)}px) brightness(${(1 + m * 0.22).toFixed(3)})`;
        stage.dataset.tf = 1;
      } else if (stage.dataset.tf) {
        stage.style.filter = "";
        delete stage.dataset.tf;
      }
      // the end: the sky we started in fades back in behind the last card, so the story closes where it began
      const endA = sm(END - 0.2, END + 1.8, T);
      if (endA > 0.001 && !endSky) {
        endSky = true;
        flew = true;
        puffs.forEach((P) => spawn(P, false, false, true));
        cv.style.display = "";
      }
      const skyIn = Math.max(sm(7.2, 9.2, T), endA);
      cv.style.opacity = skyIn.toFixed(3);
      if ((alpha > 0.001 && skyIn > 0.001) || endA > 0.001) {
        if (cv.style.display === "none") cv.style.display = "";
        sizeCv();
        drawSky(
          T,
          endA > 0.001 ? 0.05 : speed,
          dT,
          Math.max(sky, endA),
          Math.max(alpha, endA),
        );
      } else if (cv.style.display !== "none") cv.style.display = "none";
      root.style.setProperty("--veil", (1 - sm(11, 13, T)).toFixed(3));
      // the valley: we come out of the clouds still moving, glide a little way in, and settle back once she is done
      if (T < CUT) {
        const pu = sm(26, CUT, T);
        tour.e = T < 10.4 ? 0 : 0.5 * eo((T - 10.4) / 6.2) + 1.1 * pu * pu;
        if (T > 26) {
          stage.style.filter = `blur(${(pu * 12).toFixed(1)}px) brightness(${(1 + pu * 0.35).toFixed(3)})`;
          stage.dataset.tf = 1;
        }
      }
      root.classList.toggle("low", T > 13.4 && T < END + 0.2);
      root.classList.toggle("lite", T > CUT);
      // section 2: a soft cut to the journey, then the map walks from stop to stop as she tells it
      cutEl.style.opacity = Math.max(
        sm(26.4, CUT, T) * (1 - sm(CUT + 0.15, CUT + 1.6, T)),
        sm(S3 - 0.3, S3 + 0.7, T) * (1 - sm(S3 + 0.9, S3 + 2.3, T)),
        sm(S4 - 0.3, S4 + 0.6, T) * (1 - sm(S4 + 1.6, S4 + 3, T)),
      ).toFixed(3);
      let dip = 0,
        so = 0;
      const sh = T > S3 + 0.7 ? shotAt(T) : null;
      if (T > S3 + 0.7 && T < S4 + 0.6) {
        if (!inCase && typeof openCaseAt === "function") {
          inCase = true;
          uz = 1;
          openCaseAt("coupon", jPinEl);
        }
        if (sh.A.where === "cs") {
          csE.scrollTop = chY(sh.A.key, sh.o);
          dip = sh.dip;
        }
        const q = 1 - eo((T - S3 - 0.7) / 1.8);
        csE.style.transform =
          q > 0.002 ? `scale(${(1 + q * 0.06).toFixed(4)})` : "";
      }
      // the case study closes behind the haze and we land on the page again
      if (T > S4 + 0.6 && !closed4) {
        closed4 = true;
        csE.style.transform = "";
        if (csE.classList.contains("open") && typeof closeCase === "function")
          closeCase();
      }
      if (T > S4 + 1.4 && T < END + 1 && sh) {
        if (!lock4) {
          lock4 = true;
          lenis && lenis.stop();
          document.documentElement.style.overflow = "hidden";
        }
        if (sh.A.where === "pg") {
          goTo(pgY(sh.A.key, sh.o));
          dip = sh.dip;
        } else {
          const F = SHOTS.find((x) => x.where === "pg");
          goTo(pgY(F.key, F.o0));
        }
      }
      // a spotlight on whatever she is talking about: a soft, feathered oval that floats from one thing to the next
      let spTarget = null;
      if (sh && sh.A.spot && sh.spot > 0.002) {
        const sp = sh.A.spot,
          q = Array.isArray(sp)
            ? sp.filter(([dt]) => T >= sh.A.t + dt - 0.1).pop()[1]
            : sp;
        const e = $(q);
        spTarget = e && (e.closest("figure") || e);
        if (spTarget) {
          const r = spTarget.getBoundingClientRect(),
            tg = {
              x: r.left + r.width / 2,
              y: r.top + r.height / 2,
              rx: r.width * 0.8 + 110,
              ry: r.height * 0.9 + 100,
            };
          if (!spS || +spEl.style.opacity < 0.02) spS = { ...tg };
          const k = 1 - Math.exp(-dT * 2.6);
          for (const n in tg) spS[n] += (tg[n] - spS[n]) * k;
          spEl.style.setProperty("--sx", spS.x.toFixed(1) + "px");
          spEl.style.setProperty("--sy", spS.y.toFixed(1) + "px");
          spEl.style.setProperty("--rx", spS.rx.toFixed(1) + "px");
          spEl.style.setProperty("--ry", spS.ry.toFixed(1) + "px");
          so = sh.spot;
        }
      }
      // a camera over the page: a slow push in, leaning toward whatever she is talking about, never more than a few percent
      let camSec = null,
        camRoot = null;
      if (sh && sh.A.where === "pg" && T > S4 + 1.4 && T < END) {
        const k0 = $(sh.A.key);
        camSec = k0 && (k0.closest("section") || k0);
      } else if (sh && sh.A.where === "cs" && T > S3 + 0.9 && T < S4 + 0.3) {
        camSec = csE.querySelector(`[data-ch="${sh.A.key}"]`);
        camRoot = csE;
      }
      if (camEl && camEl !== camSec) camOff();
      if (camSec) {
        if (camEl !== camSec) {
          camEl = camSec;
          cam2 = { s: 1, ox: NaN, oy: NaN };
          camEl.style.willChange = "transform";
        }
        const offs = (el) => {
          let x = 0,
            y = 0;
          while (el && el !== camRoot && el !== document.body) {
            x += el.offsetLeft;
            y += el.offsetTop;
            el = el.offsetParent;
          }
          return { x, y };
        };
        const so2 = offs(camEl),
          sy = camRoot ? csE.scrollTop : window.scrollY;
        let tx = vw / 2 - so2.x,
          ty = sy + vh * 0.46 - so2.y,
          ts = 1.035;
        if (spTarget && spTarget.offsetParent) {
          const o = offs(spTarget);
          tx = o.x + spTarget.offsetWidth / 2 - so2.x;
          ty = o.y + spTarget.offsetHeight / 2 - so2.y;
          ts = 1.085;
        }
        const k = 1 - Math.exp(-dT * 1.5);
        if (isNaN(cam2.ox)) {
          cam2.ox = tx;
          cam2.oy = ty;
        }
        cam2.s += (ts - cam2.s) * k;
        cam2.ox += (tx - cam2.ox) * k;
        cam2.oy += (ty - cam2.oy) * k;
        camEl.style.transformOrigin = `${cam2.ox.toFixed(1)}px ${cam2.oy.toFixed(1)}px`;
        camEl.style.transform = `scale(${cam2.s.toFixed(4)})`;
      }
      // LastLook's own line reads itself out as she says it
      if (sh && sh.A.file === "l0") tour.llLit = 0;
      else if (sh && sh.A.file === "l1")
        tour.llLit =
          llWords.length * 1.05 * clamp((T - sh.A.t - 0.1) / (sh.A.d - 1.4));
      else if (tour.llLit != null && sh && /^l[2-5]$/.test(sh.A.file))
        tour.llLit = 1e3;
      spEl.style.opacity = (so * (1 - dip)).toFixed(3);
      dimEl.style.opacity = (dip * 0.96).toFixed(3);
      // the score never runs out: before it ends, the next play fades in underneath
      if (
        useAc &&
        scoreBuf &&
        ac.state === "running" &&
        ac.currentTime > nextScore - 0.2
      )
        scoreAt(nextScore);

      if (T > CUT && T < CUT + 2.2) {
        const q = 1 - eo((T - CUT) / 2.1);
        jPinEl.style.transform = `scale(${(1 + q * 0.16).toFixed(4)})`;
        jPinEl.style.filter = q > 0.01 ? `blur(${(q * 10).toFixed(1)}px)` : "";
        jPinEl.dataset.tf = 1;
      } else if (jPinEl.dataset.tf) {
        jPinEl.style.transform = jPinEl.style.filter = "";
        delete jPinEl.dataset.tf;
      }
      if (T >= CUT && T < S3 + 0.7) {
        if (!jumped) {
          jumped = true;
          tour.e = null;
          stage.style.filter = "";
          delete stage.dataset.tf;
          uz = 1.5;
          tour.back = true;
          tour.cam = null;
          tour.lit = false;
          $$(".pin.hov", scene).forEach((p) => p.classList.remove("hov"));
          goTo(top(journey));
        }
        const pt = posAt(T);
        posS = Number.isNaN(posS)
          ? pt
          : posS + (pt - posS) * (1 - Math.exp(-dT * 3.2));
        const pos = posS;
        if (jCar) jposT = pos;
        else
          goTo(
            jTop +
              jRange *
                (pos < 0
                  ? PH.hold + (pos + 1) * (PH.zoom - PH.hold)
                  : PH.zoom + (pos / (N - 1)) * (PH.walk - PH.zoom)),
          );
      }
      // the spotlight walks from place to place as she names them
      let si = -1;
      SPOTS.forEach(([t], i) => {
        if (T >= t) si = i;
      });
      if (si !== spotI) {
        spotI = si;
        const id = si < 0 ? null : SPOTS[si][1];
        $$(".pin.hov", scene).forEach((p) => p.classList.remove("hov"));
        if (id) {
          const p = $(`.pin[data-id="${id}"]`, scene);
          p && p.classList.add("hov");
        }
        tour.lit = !!id;
        spot = id;
      }
      const tgt = spot
        ? SPOT[spot].map((v, i) => (i > 1 ? v * 1.35 : v))
        : null; // a softer, wider pool of light than a click gives
      if (tgt) {
        if (!tour.spot) tour.spot = tgt.slice();
        const k = 1 - Math.exp(-dT * 5);
        tour.spot = tour.spot.map((v, i) => v + (tgt[i] - v) * k);
      }
      if (T < CUT) {
        tour.cam = T > 13.9 ? camFor(spot) : null;
        tour.rate = 0.9;
      }
      // captions
      CARDS.forEach((C, i) => {
        const t0 = C.lines[0][1][0][0];
        if (T > t0 - 0.3 && T < C.out + 1.2 && !cards.some((c) => c.C === C))
          cards.push(mkCard(C));
      });
      cards = cards.filter((c) => {
        c.ws.forEach(([w, t]) => {
          if (T >= t && !w.classList.contains("on")) w.classList.add("on");
        });
        if (T >= c.C.out && !c.out) {
          c.out = true;
          c.el.classList.add("out");
        }
        if (T > c.C.out + 1.2) {
          c.el.remove();
          return false;
        }
        return true;
      });
      $(".tr-bar i", root).style.transform =
        `scaleX(${clamp(T / END).toFixed(4)})`;
      if (T >= END && !root.classList.contains("done")) {
        root.classList.add("done");
        tour.cam = null;
        tour.lit = false;
        camOff();
        if (useAc && !doneSwell) {
          doneSwell = true;
          ramp(mus.gain, 0.3, ac.currentTime, 2);
        }
      }
    }
    addEventListener("keydown", (e) => {
      if (
        !on ||
        (e.key === " " && e.target.closest && e.target.closest(".tr button"))
      )
        return;
      if (e.key === "Escape") {
        e.preventDefault();
        end();
      } else if (e.key === " " && !root.classList.contains("done")) {
        e.preventDefault();
        pause();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        const n = CHAPS.find((c) => c > tNow + 0.5);
        seek(n == null ? END - 0.05 : n);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        const p = CHAPS.filter((c) => c < tNow - 1.5).pop();
        seek(p || 0);
      }
    });
    addEventListener("resize", () => {
      if (root && cv) sizeCv();
    });
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (on) return;
      load();
      begin();
    });
    // first visit: a quiet note under the button, shown once
    (() => {
      let seen = false;
      try {
        seen = !!localStorage.getItem("jc-tour-seen");
      } catch (_) {}
      if (seen || innerWidth < 860 || matchMedia("(pointer: coarse)").matches)
        return;
      const mark = () => {
        try {
          localStorage.setItem("jc-tour-seen", "1");
        } catch (_) {}
      };
      setTimeout(() => {
        if (on || btn.hidden) return;
        const r = btn.getBoundingClientRect(),
          c = document.createElement("div");
        c.className = "tr-coach";
        c.setAttribute("role", "note");
        c.innerHTML =
          '<b>New: take the tour</b><span>Four minutes, narrated. Sound on.</span><button type="button" aria-label="Dismiss">×</button>';
        c.style.top = r.bottom + 14 + "px";
        document.body.appendChild(c);
        {
          const cw = c.offsetWidth,
            mid = r.left + r.width / 2,
            rt = Math.max(
              12,
              Math.min(innerWidth - 12 - cw, innerWidth - mid - cw / 2),
            );
          c.style.right = rt + "px";
          c.style.setProperty("--ax", Math.round(innerWidth - rt - mid) + "px");
        } // centred under the button, pointer in the middle
        btn.classList.add("glow");
        requestAnimationFrame(() =>
          requestAnimationFrame(() => c.classList.add("in")),
        );
        let gone = false;
        const bye = () => {
          if (gone) return;
          gone = true;
          setTimeout(() => dispatchEvent(new Event("jc-coach-done")), 700);
          c.classList.remove("in");
          btn.classList.remove("glow");
          setTimeout(() => c.remove(), 600);
          mark();
        };
        $("button", c).addEventListener("click", bye);
        btn.addEventListener("click", bye, { once: true });
        setTimeout(bye, 6500);
      }, 2800);
    })();
    // its width follows its label; the case-study bar reads it so the gap beside it stays exact
    const npw = () =>
      document.documentElement.style.setProperty(
        "--npw",
        btn.offsetWidth + "px",
      );
    if (window.ResizeObserver) new ResizeObserver(npw).observe(btn);
    npw();
  })();

  /* ---------- keycaps: they work on your keyboard too ---------- */
  const keysMat = $("#keysMat");
  addEventListener("keydown", (e) => {
    if (
      e.metaKey ||
      e.ctrlKey ||
      e.altKey ||
      /input|textarea/i.test(document.activeElement.tagName)
    )
      return;
    const r = keysMat.getBoundingClientRect();
    if (r.bottom < 0 || r.top > vh) return;
    const k = $(`.key[data-k="${e.key.toLowerCase()}"]`, keysMat);
    if (!k) return;
    k.classList.add("down");
    setTimeout(() => {
      k.classList.remove("down");
      k.target
        ? window.open(k.href, "_blank", "noopener")
        : (location.href = k.href);
    }, 170);
  });

  /* ---------- nav ---------- */
  $$("[data-go]").forEach((a) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      unfocus();
      const id = a.dataset.go;
      goTo(
        id === "top"
          ? 0
          : id === "work"
            ? top($("#boxTrack"))
            : top($("#" + id)) + (id === "journey" ? 4 : 0),
      );
    }),
  );

  /* ---------- loop ---------- */
  function layout() {
    vw = innerWidth;
    vh = innerHeight;
    mobile = vw < 860;
    navTops = [];
    navOn = undefined;
    layoutValley();
    layoutStory();
    layoutJourney();
    layoutBrand();
    layoutStack();
    layoutLL();
    layoutProc();
    boxScale();
  }
  let last = performance.now();
  // fold a finished scene down to one screen, keeping what's on screen exactly where it is
  function fold(k, el, ref, extra) {
    if (DONE[k] || el.getBoundingClientRect().bottom > vh + 2) return;
    const y = Y(),
      before = top(ref);
    el.style.height = "100vh";
    el.style.height = "100svh";
    if (extra) extra();
    DONE[k] = 1;
    const delta = before - top(ref);
    if (lenis) lenis.scrollTo(y - delta, { immediate: true, force: true });
    else scrollTo(0, y - delta);
    layout();
  }
  function frame(t) {
    const dt = Math.min(0.05, (t - last) / 1000);
    last = t;
    if (lenis) lenis.raf(t);
    let y = Y();
    fold("v", valley, $("#journey"), () => {
      story.style.marginTop = "0px";
    });
    fold("s", story, $("#journey"));
    if (!jCar) fold("j", jTrack, $("#work"));
    if (boxOpen) fold("box", boxTrack, $("#brand"));
    if (!giftTap) fold("st", stackTrack, $("#process"));
    fold("ll", llRevTrack, llRoles);
    y = Y();
    if (y < vTop + vRange + vh) frameValley(dt, DONE.v ? 0 : y);
    if (y > sTop - vh && y < sTop + sRange + vh)
      frameStory(DONE.s ? 1e9 : held("s", y, sTop - vh));
    if (y > jTop - vh && y < jTop + jRange + vh) frameJourney(dt, y);
    if (y > jTop + jRange - vh) frameWork(dt);
    if (y > bTop - vh && y < bTop + bRange + vh)
      frameBrand(dt, held("b", y, bTop - vh));
    if (y > stTop - vh && y < stTop + Math.max(stRange, vh) + vh)
      frameStack(DONE.st ? 1e9 : held("st", y, stTop - vh));
    if (y > llTop - vh && y < llTop + llRange + vh)
      frameLL(DONE.ll ? 1e9 : held("ll", y, llTop - vh));
    if (y > pTop - vh * 1.2) frameProc(held("p", y, pTop - vh * 1.2));
    frameMisc(y);
    requestAnimationFrame(frame);
  }
  let lt = 0;
  const ro = new ResizeObserver(() => {
    cancelAnimationFrame(lt);
    lt = requestAnimationFrame(layout);
  });
  ro.observe(document.body);
  addEventListener("load", layout);
  document.fonts && document.fonts.ready.then(layout);
  layout();
  requestAnimationFrame(frame);
})();
