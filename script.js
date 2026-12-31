/* Mahaveer Dental Clinic — interactions & motion (vanilla JS, no libraries) */

/* ===== Clinic details: edit here ===== */
const CLINIC = {
  name: "Mahaveer Dental Clinic",
  nameKn: "ಮಹಾವೀರ್ ಡೆಂಟಲ್ ಕ್ಲಿನಿಕ್",
  phoneDisplay: "076765 07538",
  phoneIntl: "+917676507538",
  whatsapp: "917676507538",
  address: "1043, 1st Floor, 1st Main, Dr Rajkumar Rd, 4th Block, Rajajinagar, Bengaluru, Karnataka 560010",
  mapQuery: "Mahaveer Dental Clinic, Dr Rajkumar Rd, 4th Block, Rajajinagar, Bengaluru 560010",
  rating: 4.9,
  reviews: 117,
  // Known so far: split shift, closes 2 PM and reopens 4 PM (seen on a Thursday).
  // TODO: get the full weekly timings from the clinic and fill `hours` below
  // (24h, Asia/Kolkata, null = closed). Example:
  //   hours: { Mon: [["10:00","14:00"],["16:00","20:30"]], ..., Sun: null },
  // While `hours` is null the site shows the split shift and a "call to confirm" note.
  hours: null,
  splitShift: { closes: "2 PM", reopens: "4 PM" },
  doctors: [
    { name: "Dr. Binali Mehta", qualifications: "TODO: to be added" },
    { name: "Dr. Bhavya", qualifications: "TODO: to be added" },
  ],
};

(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const lerp = (a, b, t) => a + (b - a) * t;

  /* ----- Links from config ----- */
  const wa = (text) => `https://wa.me/${CLINIC.whatsapp}${text ? "?text=" + encodeURIComponent(text) : ""}`;
  const mapsSearch = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(CLINIC.mapQuery);
  $$("[data-tel]").forEach((a) => (a.href = "tel:" + CLINIC.phoneIntl));
  $$("[data-wa]").forEach((a) => (a.href = wa("Hi, I'd like to book an appointment at " + CLINIC.name + ".")));
  $$("[data-reviews]").forEach((a) => (a.href = mapsSearch));
  $$("[data-directions]").forEach((a) => (a.href = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(CLINIC.mapQuery)));

  /* ----- Lazy map ----- */
  const mapFrame = $("[data-map]");
  if (mapFrame) {
    const src = "https://www.google.com/maps?q=" + encodeURIComponent(CLINIC.mapQuery) + "&output=embed";
    const mo = new IntersectionObserver((e) => {
      if (e[0].isIntersecting) { mapFrame.src = src; mo.disconnect(); }
    }, { rootMargin: "400px" });
    mo.observe(mapFrame);
  }

  /* ----- Hours + live open/closed status (Asia/Kolkata) ----- */
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const fmt = (t) => {
    let [h, m] = t.split(":").map(Number);
    const ap = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return m ? `${h}:${String(m).padStart(2, "0")} ${ap}` : `${h} ${ap}`;
  };
  const nowIST = () => {
    const p = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
    const get = (t) => p.find((x) => x.type === t).value;
    return { day: get("weekday"), mins: (+get("hour") % 24) * 60 + +get("minute") };
  };
  const toMin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const table = $("[data-hours]");
  const { day, mins } = nowIST();
  let status;
  if (CLINIC.hours) {
    if (table) {
      table.innerHTML = days.slice(1).concat("Sun").map((d) => {
        const s = CLINIC.hours[d];
        const txt = s ? s.map(([a, b]) => `${fmt(a)} – ${fmt(b)}`).join(", ") : "Closed";
        return `<tr class="${d === day ? "today" : ""}"><td>${d}${d === day ? " (today)" : ""}</td><td>${txt}</td></tr>`;
      }).join("");
    }
    status = (() => {
      const s = CLINIC.hours[day];
      if (!s) return { cls: "closed", txt: "Closed today" };
      for (const [a, b] of s) if (mins >= toMin(a) && mins < toMin(b)) return { cls: "open", txt: `Open now · closes ${fmt(b)}` };
      const next = s.find(([a]) => toMin(a) > mins);
      return next ? { cls: "closed", txt: `Closed now · opens ${fmt(next[0])}` } : { cls: "closed", txt: "Closed for today" };
    })();
  } else {
    const { closes, reopens } = CLINIC.splitShift;
    if (table) table.innerHTML = `<tr><td>Morning session</td><td>until ${closes}</td></tr><tr><td>Lunch break</td><td>${closes} – ${reopens}</td></tr><tr><td>Evening session</td><td>from ${reopens}</td></tr>`;
    const inBreak = mins >= 14 * 60 && mins < 16 * 60;
    status = inBreak ? { cls: "closed", txt: `On lunch break · reopens ${reopens}` } : { cls: "", txt: `Closes ${closes} · reopens ${reopens}` };
  }
  $$("[data-status]").forEach((el) => { el.textContent = status.txt; if (status.cls) el.classList.add(status.cls); });

  /* ----- Loader ----- */
  const loader = $(".loader");
  const startPage = () => { $(".split")?.classList.add("in"); };
  if (loader) {
    if (reduce || sessionStorage.getItem("mdc-seen")) {
      loader.classList.add("done");
      startPage();
    } else {
      sessionStorage.setItem("mdc-seen", "1");
      setTimeout(() => loader.classList.add("out"), 1050);
      setTimeout(() => { loader.classList.add("done"); }, 2050);
      setTimeout(startPage, 1500);
    }
  } else startPage();

  /* ----- Split headline into masked words ----- */
  $$(".split").forEach((el) => {
    const words = el.textContent.trim().split(/\s+/);
    el.setAttribute("aria-label", el.textContent.trim());
    el.innerHTML = words.map((w, i) => `<span class="w" aria-hidden="true"><span style="transition-delay:${i * 0.07}s">${w}</span></span>`).join(" ");
  });

  /* ----- Scroll reveals with stagger ----- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      io.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el) => {
    const sibs = $$(":scope > .reveal", el.parentElement);
    el.style.setProperty("--d", Math.min(sibs.indexOf(el), 6) * 0.08 + "s");
    io.observe(el);
  });

  /* ----- Count-up numbers ----- */
  const countIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target, to = +el.dataset.to, dec = +(el.dataset.dec || 0);
      countIO.unobserve(el);
      if (reduce) { el.textContent = to.toFixed(dec); return; }
      const t0 = performance.now(), dur = 1600;
      const step = (t) => {
        const k = Math.min((t - t0) / dur, 1), ease = 1 - Math.pow(1 - k, 4);
        el.textContent = (to * ease).toFixed(dec);
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.6 });
  $$(".count").forEach((el) => countIO.observe(el));

  /* ----- Header, progress bar, journey line ----- */
  const header = $(".header"), bar = $(".progress span"), journey = $(".journey"), line = $(".journey-line line");
  let ticking = false;
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    header.classList.toggle("scrolled", y > 30);
    bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    if (journey && line) {
      const r = journey.getBoundingClientRect();
      const k = Math.min(Math.max((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.3), 0), 1);
      line.style.setProperty("--dash", 1000 - k * 1000);
    }
    ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* ----- Mobile menu ----- */
  const burger = $(".burger"), menu = $("#mobile-menu");
  const setMenu = (open) => {
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
  };
  burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
  $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) setMenu(false); });

  /* ----- Smooth anchors with header offset ----- */
  $$('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    if (id.length < 2) return;
    const t = document.querySelector(id);
    if (!t) return;
    e.preventDefault();
    scrollTo({ top: t.getBoundingClientRect().top + scrollY - 70, behavior: reduce ? "auto" : "smooth" });
  }));

  if (reduce) return; // everything below is decorative motion

  /* ----- Custom cursor ----- */
  if (finePointer) {
    const dot = $(".cursor-dot"), ring = $(".cursor-ring");
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    addEventListener("mousemove", (e) => { mx = e.clientX; my = e.clientY; document.body.classList.add("has-cursor"); }, { passive: true });
    document.addEventListener("mouseleave", () => document.body.classList.remove("has-cursor"));
    const loop = () => {
      rx = lerp(rx, mx, 0.18); ry = lerp(ry, my, 0.18);
      dot.style.transform = `translate(${mx}px,${my}px)`;
      ring.style.transform = `translate(${rx}px,${ry}px)`;
      requestAnimationFrame(loop);
    };
    loop();
    $$("a,button,summary,input,select,textarea").forEach((el) => {
      el.addEventListener("mouseenter", () => ring.classList.add("hover"));
      el.addEventListener("mouseleave", () => ring.classList.remove("hover"));
    });

    /* Magnetic buttons */
    $$(".magnetic").forEach((b) => {
      b.addEventListener("mousemove", (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      });
      b.addEventListener("mouseleave", () => { b.style.transition = "transform .5s cubic-bezier(.2,.7,.1,1)"; b.style.transform = ""; setTimeout(() => (b.style.transition = ""), 500); });
    });

    /* Spotlight cards + 3D lift */
    $$(".spot").forEach((c) => {
      c.addEventListener("mousemove", (e) => {
        const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
        c.style.setProperty("--mx", x + "px"); c.style.setProperty("--my", y + "px");
        c.style.transform = `translateY(-6px) rotateX(${(y / r.height - 0.5) * -6}deg) rotateY(${(x / r.width - 0.5) * 6}deg)`;
      });
      c.addEventListener("mouseleave", () => (c.style.transform = ""));
    });
    $$(".tilt-card").forEach((c) => {
      c.addEventListener("mousemove", (e) => {
        const r = c.getBoundingClientRect();
        c.style.transform = `perspective(900px) rotateX(${((e.clientY - r.top) / r.height - 0.5) * -5}deg) rotateY(${((e.clientX - r.left) / r.width - 0.5) * 5}deg)`;
      });
      c.addEventListener("mouseleave", () => (c.style.transform = ""));
    });
  }

  /* ----- Hero orb tilt toward pointer ----- */
  const orb = $(".tilt"), hero = $(".hero");
  let tx = 0, ty = 0, cx = 0, cy = 0, heroVisible = true;
  hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
  }, { passive: true });
  hero.addEventListener("pointerleave", () => { tx = ty = 0; });

  /* ----- Particle field ----- */
  const canvas = $(".particles"), ctx = canvas.getContext("2d");
  let W = 0, H = 0, dpr = Math.min(devicePixelRatio || 1, 2), pts = [], px = -999, py = -999;
  const resize = () => {
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = innerWidth < 700 ? 50 : 110;
    pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25, r: Math.random() * 1.8 + 0.6 }));
  };
  resize();
  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(resize, 200); });
  hero.addEventListener("pointermove", (e) => { const r = canvas.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; }, { passive: true });
  hero.addEventListener("pointerleave", () => { px = py = -999; });
  new IntersectionObserver((e) => { heroVisible = e[0].isIntersecting; }).observe(hero);

  const frame = () => {
    if (heroVisible && !document.hidden) {
      cx = lerp(cx, tx, 0.06); cy = lerp(cy, ty, 0.06);
      orb.style.transform = `rotateY(${cx * 12}deg) rotateX(${-cy * 10}deg) translate3d(${cx * 10}px,${cy * 10}px,0)`;
      ctx.clearRect(0, 0, W, H);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        const dx = p.x - px, dy = p.y - py, d = Math.hypot(dx, dy);
        if (d < 120) {
          p.x += dx / d * 0.6; p.y += dy / d * 0.6;
          ctx.strokeStyle = `rgba(14,124,123,${(1 - d / 120) * 0.35})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(px, py); ctx.stroke();
        }
        ctx.fillStyle = "rgba(14,124,123,.35)";
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
    }
    requestAnimationFrame(frame);
  };
  frame();
})();

/* ----- Booking form → WhatsApp (works regardless of motion settings) ----- */
(() => {
  const form = document.getElementById("book-form");
  if (!form) return;
  const note = form.querySelector(".form-note");
  const date = form.elements.date;
  const today = new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10);
  date.min = today;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;
    [form.elements.name, form.elements.phone, date].forEach((f) => {
      const bad = !f.value.trim() || (f.name === "phone" && f.value.replace(/\D/g, "").length < 10);
      f.classList.toggle("invalid", bad);
      if (bad) ok = false;
    });
    if (!ok) { note.textContent = "Please fill in your name, a 10-digit phone number and a date."; return; }
    const f = form.elements;
    const d = new Date(f.date.value + "T00:00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
    const msg = [
      `Hello ${CLINIC.name}, I'd like to book an appointment.`,
      ``,
      `Name: ${f.name.value.trim()}`,
      `Phone: ${f.phone.value.trim()}`,
      `Preferred date: ${d}`,
      `Preferred time: ${f.slot.value}`,
      `Treatment: ${f.treatment.value}`,
      f.message.value.trim() ? `Note: ${f.message.value.trim()}` : "",
    ].filter((l, i, a) => l || a[i - 1] !== "").join("\n").trim();
    note.textContent = "Opening WhatsApp with your request…";
    window.open(`https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  });
})();
