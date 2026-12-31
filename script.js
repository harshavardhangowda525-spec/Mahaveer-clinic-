/* Mahaveer Dental Clinic — interactions (vanilla JS, no libraries) */

/* ===== Clinic details: edit here ===== */
const CLINIC = {
  name: "Mahaveer Dental Clinic",
  phoneIntl: "+917676507538",
  whatsapp: "917676507538",
  mapQuery: "Mahaveer Dental Clinic, Dr Rajkumar Rd, 4th Block, Rajajinagar, Bengaluru 560010",
  // Known so far: closes 2 PM, reopens 4 PM (seen on a Thursday).
  // TODO: get the full weekly timings from the clinic and fill `hours`
  // (24h, Asia/Kolkata, null = closed day), e.g.
  //   hours: { Mon: [["10:00","14:00"],["16:00","20:30"]], ..., Sun: null }
  hours: null,
  breakStart: "14:00",
  breakEnd: "16:00",
};

(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;

  /* Links */
  const waText = "Hello, I'd like to book an appointment at " + CLINIC.name + ".";
  $$("[data-tel]").forEach((a) => (a.href = "tel:" + CLINIC.phoneIntl));
  $$("[data-wa]").forEach((a) => (a.href = `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(waText)}`));
  $$("[data-reviews]").forEach((a) => (a.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(CLINIC.mapQuery)));
  $$("[data-directions]").forEach((a) => (a.href = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(CLINIC.mapQuery)));

  /* Lazy map */
  const map = $("[data-map]");
  if (map) {
    const mo = new IntersectionObserver((e) => {
      if (e[0].isIntersecting) { map.src = "https://www.google.com/maps?q=" + encodeURIComponent(CLINIC.mapQuery) + "&output=embed"; mo.disconnect(); }
    }, { rootMargin: "500px" });
    mo.observe(map);
  }

  /* Timings and status, in India time */
  const fmt = (t) => { let [h, m] = t.split(":").map(Number); const ap = h >= 12 ? "PM" : "AM"; h = h % 12 || 12; return m ? `${h}:${String(m).padStart(2, "0")} ${ap}` : `${h} ${ap}`; };
  const toMin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
  const get = (t) => parts.find((x) => x.type === t).value;
  const day = get("weekday"), mins = (+get("hour") % 24) * 60 + +get("minute");
  const table = $("[data-hours]");
  let status;
  if (CLINIC.hours) {
    const order = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    if (table) table.innerHTML = order.map((d) => {
      const s = CLINIC.hours[d];
      return `<tr${d === day ? ' class="today"' : ""}><td>${d}</td><td>${s ? s.map(([a, b]) => `${fmt(a)} – ${fmt(b)}`).join(", ") : "Closed"}</td></tr>`;
    }).join("");
    const s = CLINIC.hours[day];
    const open = s && s.find(([a, b]) => mins >= toMin(a) && mins < toMin(b));
    const next = s && s.find(([a]) => toMin(a) > mins);
    status = open ? ["open", `Open now · until ${fmt(open[1])}`] : next ? ["closed", `Closed now · opens ${fmt(next[0])}`] : ["closed", "Closed for today"];
  } else {
    const b1 = CLINIC.breakStart, b2 = CLINIC.breakEnd;
    if (table) table.innerHTML = `<tr><td>Morning</td><td>until ${fmt(b1)}</td></tr><tr><td>Break</td><td>${fmt(b1)} – ${fmt(b2)}</td></tr><tr><td>Evening</td><td>from ${fmt(b2)}</td></tr>`;
    status = mins >= toMin(b1) && mins < toMin(b2) ? ["closed", `On a break · back at ${fmt(b2)}`] : ["", `Closes ${fmt(b1)} · reopens ${fmt(b2)}`];
  }
  $$("[data-status]").forEach((el) => { el.textContent = status[1]; if (status[0]) el.classList.add(status[0]); });

  /* Split section titles into words for the line reveal */
  $$(".title-reveal").forEach((el) => {
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((w) => {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.append(w); return; }
            const o = document.createElement("span"); o.className = "w";
            const inner = document.createElement("span"); inner.textContent = w; inner.style.setProperty("--wi", i++);
            o.append(inner); frag.append(o);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(el);
  });

  /* Page ready: run the hero load-in */
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add("ready")));

  /* Scroll reveals */
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });
  $$(".reveal, .title-reveal").forEach((el) => {
    if (el.classList.contains("reveal")) {
      const sibs = $$(":scope > .reveal", el.parentElement);
      el.style.setProperty("--d", Math.min(sibs.indexOf(el), 6) * 0.08 + "s");
    }
    io.observe(el);
  });

  /* Count-ups */
  const cio = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    cio.unobserve(e.target);
    const el = e.target, to = +el.dataset.to, dec = +(el.dataset.dec || 0);
    if (reduce) return;
    const t0 = performance.now(), dur = 1400;
    const tick = (t) => { const k = Math.min((t - t0) / dur, 1); el.textContent = (to * (1 - Math.pow(1 - k, 3))).toFixed(dec); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: 0.7 });
  $$(".count").forEach((el) => cio.observe(el));

  /* Header: line after scroll, hide on scroll down, show on scroll up; Kannada parallax */
  const header = $(".header"), kn = $(".kn-giant");
  let lastY = scrollY, ticking = false;
  const onScroll = () => {
    const y = scrollY;
    header.classList.toggle("lined", y > 40);
    header.classList.toggle("hide", y > 400 && y > lastY && $("#menu").hidden);
    if (kn && !reduce && y < innerHeight * 1.5) kn.style.transform = `translate3d(${-y * 0.25}px,${y * 0.12}px,0)`;
    lastY = y; ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

  /* Mobile menu */
  const btn = $(".menu-btn"), menu = $("#menu");
  const setMenu = (open) => { btn.setAttribute("aria-expanded", open); btn.textContent = open ? "Close" : "Menu"; menu.hidden = !open; document.body.style.overflow = open ? "hidden" : ""; };
  btn.addEventListener("click", () => setMenu(menu.hidden));
  $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) setMenu(false); });

  /* Anchor scrolling with header offset */
  $$('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
    const id = a.getAttribute("href"); if (id.length < 2) return;
    const t = document.querySelector(id); if (!t) return;
    e.preventDefault();
    scrollTo({ top: t.getBoundingClientRect().top + scrollY - 70, behavior: reduce ? "auto" : "smooth" });
  }));

  /* Treatments: accordion rows */
  $$(".row-btn").forEach((b) => b.addEventListener("click", () => {
    const row = b.closest(".row"), open = !row.classList.contains("open");
    $$(".row.open").forEach((r) => { r.classList.remove("open"); $(".row-btn", r).setAttribute("aria-expanded", "false"); });
    row.classList.toggle("open", open); b.setAttribute("aria-expanded", open);
  }));

  /* Reviews: auto-advancing quotes with progress bars */
  const qs = $$(".q"), bars = $$(".q-bars i"), DUR = 6500;
  let qi = 0, timer;
  const show = (n) => {
    qi = (n + qs.length) % qs.length;
    qs.forEach((q, k) => q.classList.toggle("is-on", k === qi));
    bars.forEach((b, k) => { b.classList.remove("run"); b.classList.toggle("done", k < qi); });
    if (reduce) { bars[qi].classList.add("done"); return; }
    void bars[qi].offsetWidth; bars[qi].style.setProperty("--dur", DUR + "ms"); bars[qi].classList.add("run");
    clearTimeout(timer); timer = setTimeout(() => show(qi + 1), DUR);
  };
  if (qs.length) {
    $(".q-next").addEventListener("click", () => show(qi + 1));
    $(".q-prev").addEventListener("click", () => show(qi - 1));
    const band = $(".band");
    new IntersectionObserver((e) => { if (e[0].isIntersecting) show(qi); else clearTimeout(timer); }, { threshold: 0.3 }).observe(band);
  }

  /* Booking slip → WhatsApp */
  const form = $("#book-form");
  if (form) {
    const note = $(".form-note", form), date = form.elements.date;
    date.min = new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const f = form.elements;
      let ok = true;
      [f.name, f.phone, f.date].forEach((el) => {
        const bad = !el.value.trim() || (el.name === "phone" && el.value.replace(/\D/g, "").length < 10);
        el.classList.toggle("invalid", bad); if (bad) ok = false;
      });
      if (!ok) { note.textContent = "Please add your name, a 10-digit phone number and a date."; return; }
      const d = new Date(f.date.value + "T00:00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
      const lines = [
        `Hello ${CLINIC.name}, I'd like to book an appointment.`, "",
        `Name: ${f.name.value.trim()}`, `Phone: ${f.phone.value.trim()}`,
        `Date: ${d} (${f.slot.value})`, `For: ${f.treatment.value}`,
      ];
      if (f.message.value.trim()) lines.push(`Note: ${f.message.value.trim()}`);
      note.textContent = "Opening WhatsApp with your request…";
      window.open(`https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
    });
  }
})();
