/* dark mode: remembered per viewer, revealed as a soft circle of night spreading from the switch */
(() => {
  const root = document.documentElement,
    btn = document.getElementById("themeBtn");
  const label = () =>
    btn.setAttribute(
      "aria-label",
      root.dataset.theme === "dark"
        ? "Switch to light mode"
        : "Switch to dark mode",
    );
  const set = (t) => {
    root.dataset.theme = t;
    label();
    try {
      localStorage.setItem("jc-theme", t);
    } catch (_) {}
    dispatchEvent(new Event("themechange"));
  };
  label();
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  btn.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    const r = btn.getBoundingClientRect(),
      x = r.left + r.width / 2,
      y = r.top + r.height / 2,
      R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    if (reduce) {
      set(next);
      return;
    }
    if (!document.startViewTransition) {
      root.classList.add("theme-fade");
      set(next);
      setTimeout(() => root.classList.remove("theme-fade"), 1000);
      return;
    }
    const vt = document.startViewTransition(() => set(next));
    vt.ready.then(() =>
      root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${R}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 1500,
          easing: "cubic-bezier(.65, 0, .35, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      ),
    );
  });
})();
// ---------- 404: room 404 doesn't exist ----------
const LOST_DOORS = [
  ["401", "Unauthorized", "🧹", "Staff only. Even I don’t have the key."],
  [
    "402",
    "Payment required",
    "🍫",
    "The minibar. ₹400 for a chocolate? I’ll pass.",
  ],
  ["403", "Forbidden", "🙈", "My first-ever wireframes. Nobody sees these."],
  [
    "405",
    "Method not allowed",
    "🧱",
    "You tried to push. It’s a pull door. Painted on a wall.",
  ],
];
function lostHTML(home) {
  const door = ([n, c, e, t], i) =>
    `<button type="button" class="lo-door" data-i="${i}" aria-label="Room ${n}, knock"><span class="lo-in"><span class="e">${e}</span><b>${n} · ${c}</b><small>${t}</small></span><span class="lo-leaf"><span class="pl">${n}</span><i class="kn"></i>${i === 2 ? '<em class="dnd">Do not<br>disturb</em>' : ""}</span></button>`;
  const lamp = '<span class="lo-lamp" aria-hidden="true"><i></i></span>';
  return `<div class="lo-top"><span class="lo-brand">James Chugh</span><button type="button" class="lo-lights" id="loLights" aria-pressed="false"><span>💡</span><b>Lights off</b></button></div>
  <header class="lo-hd"><p class="lo-k">Error 404 · Hotel Valley, 4th floor</p>
    <h1>Room <span class="lo-n"><i>4</i><i>0</i><i>4</i></span> doesn’t exist.</h1>
    <p class="lo-sub">You took a wrong turn somewhere in the valley. Knock on a few doors, or ring the bell at the desk for help.</p>
    <a class="lo-home" href="/">← Back to home</a></header>
  <div class="lo-hall" id="loHall">
    <div class="lo-row">${lamp}${door(LOST_DOORS[0], 0)}${lamp}${door(LOST_DOORS[1], 1)}${lamp}${door(LOST_DOORS[2], 2)}${lamp}
      <div class="lo-gap"><span class="lo-ghost" aria-hidden="true"></span><p class="lo-note">Room 404<br>checked out.<br><small>No forwarding address.</small></p></div>${lamp}${door(LOST_DOORS[3], 3)}${lamp}</div>
    <div class="lo-carpet" aria-hidden="true"></div>
    <div class="lo-dark" aria-hidden="true"></div>
  </div>
  <p class="lo-count" id="loCount">Doors knocked: 0 of 4</p>
  <div class="lo-desk">
    <div class="lo-boy" id="loBoy" aria-hidden="true"><i class="cap"></i><i class="face"></i><i class="body"></i></div>
    <p class="lo-say" id="loSay">Need a hand? Ring the bell.</p>
    <button type="button" class="lo-bell" id="loBell" aria-label="Ring the front desk bell"><i class="dome"></i><i class="lo-bb"></i><i class="base"></i></button>
  </div>
  ${home}`;
}
function initLost(root) {
  const $l = (s) => root.querySelector(s),
    $$l = (s) => [...root.querySelectorAll(s)];
  const hall = $l("#loHall"),
    say = $l("#loSay"),
    count = $l("#loCount"),
    boy = $l("#loBoy"),
    lights = $l("#loLights"),
    go = $l(".lo-go");
  const seen = new Set();
  let ac = null;
  const ding = () => {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const t = ac.currentTime;
      [
        [2093, 0.32],
        [3140, 0.12],
      ].forEach(([f, v]) => {
        const o = ac.createOscillator(),
          g = ac.createGain();
        o.type = "sine";
        o.frequency.value = f;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(v, t + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
        o.connect(g).connect(ac.destination);
        o.start(t);
        o.stop(t + 1.7);
      });
    } catch (_) {}
  };
  const knock = () => {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const t0 = ac.currentTime;
      [0, 0.16].forEach((d) => {
        const t = t0 + d,
          o = ac.createOscillator(),
          g = ac.createGain();
        o.type = "triangle";
        o.frequency.setValueAtTime(180, t);
        o.frequency.exponentialRampToValueAtTime(70, t + 0.08);
        g.gain.setValueAtTime(0.5, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
        o.connect(g).connect(ac.destination);
        o.start(t);
        o.stop(t + 0.14);
      });
    } catch (_) {}
  };
  $$l(".lo-door").forEach((d) =>
    d.addEventListener("click", () => {
      if (d.classList.contains("open")) {
        d.classList.remove("open");
        return;
      }
      if (d.classList.contains("knock")) return;
      d.classList.add("knock");
      knock();
      setTimeout(() => {
        d.classList.remove("knock");
        d.classList.add("open");
        seen.add(d.dataset.i);
        count.textContent =
          seen.size < 4
            ? `Doors knocked: ${seen.size} of 4`
            : "Every door tried. Room 404 really is gone.";
        if (seen.size === 4) {
          count.classList.add("all");
          say.textContent = "Told you. Ring the bell, I’ll walk you home.";
        }
      }, 420);
    }),
  );
  const lines = [
    "Ding! Coming, coming…",
    "Lost? Happens to the best of us.",
    "The valley is this way. Follow me →",
    "Okay, okay, I heard you! 😅",
  ];
  let rings = 0;
  $l("#loBell").addEventListener("click", (e) => {
    const b = e.currentTarget;
    b.classList.remove("ring");
    void b.offsetWidth;
    b.classList.add("ring");
    ding();
    say.textContent = lines[Math.min(rings, lines.length - 1)];
    rings++;
    boy.classList.add("on");
    if (rings > 1 && go) go.classList.add("glow");
  });
  // the lights: on by day, off at night (with a flashlight)
  const setDark = (on) => {
    hall.classList.toggle("off", on);
    root.classList.toggle("lo-off", on);
    lights.setAttribute("aria-pressed", on);
    lights.querySelector("b").textContent = on ? "Lights on" : "Lights off";
  };
  setDark(document.documentElement.dataset.theme === "dark");
  lights.addEventListener("click", () =>
    setDark(!hall.classList.contains("off")),
  );
  const aim = (e) => {
    const r = hall.getBoundingClientRect();
    hall.style.setProperty("--mx", e.clientX - r.left + "px");
    hall.style.setProperty("--my", e.clientY - r.top + "px");
  };
  hall.addEventListener("pointermove", aim);
  hall.addEventListener("pointerdown", aim);
}

(() => {
  const hide = () => {
    const el = document.getElementById("lost");
    if (!el) return;
    el.classList.remove("open");
    document.documentElement.style.overflow = "";
    history.replaceState(null, "", location.pathname + location.search);
  };
  const show = () => {
    let el = document.getElementById("lost");
    if (!el) {
      el = document.createElement("div");
      el.className = "lost";
      el.id = "lost";
      el.setAttribute("role", "dialog");
      el.setAttribute("aria-label", "Page not found");
      el.setAttribute("data-lenis-prevent", "");
      el.innerHTML = lostHTML(
        '<button type="button" class="lo-go">Take me home →</button>',
      );
      document.body.appendChild(el);
      initLost(el);
      el.querySelectorAll(".lo-go, .lo-home").forEach((b) =>
        b.addEventListener("click", (e) => {
          e.preventDefault();
          hide();
          scrollTo(0, 0);
        }),
      );
    }
    el.scrollTop = 0;
    document.documentElement.style.overflow = "hidden";
    requestAnimationFrame(() => el.classList.add("open"));
  };
  window.showLost = show;
  const check = () => {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h && (h === "404" || !document.getElementById(h))) show();
  };
  check();
  addEventListener("hashchange", check);
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.querySelector(".lost.open")) hide();
  });
})();
(() => {
  const r = document.documentElement;
  let on = null;
  const f = () => {
    const v = scrollY > 60;
    if (v !== on) {
      on = v;
      r.classList.toggle("scrolled", v);
    }
  };
  addEventListener("scroll", f, { passive: true });
  f();
})();
(() => {
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) =>
        e.target.classList.toggle("offscreen", !e.isIntersecting),
      ),
    { rootMargin: "120px 0px" },
  );
  document
    .querySelectorAll(
      "#top, #story, #journey, #work, #brand, #lastlook, #stack, #process, #life, #notes, #hello",
    )
    .forEach((el) => io.observe(el));
})();
