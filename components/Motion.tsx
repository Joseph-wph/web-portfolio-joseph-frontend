"use client";
/**
 * Motion pack — animasi untuk seluruh website (tanpa library tambahan).
 * Memasang diri ke elemen yang sudah ada lewat selector, jadi komponen lain tidak perlu diubah.
 * Pasang SEKALI di app/layout.tsx:  <Motion />
 */
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/lib/content";

// Teks pita berjalan (marquee) di bawah hero. Bebas diganti.
const MARQUEE = ["Frontend Developer", "React", "Next.js", "TypeScript", "Pixel-Perfect UI", "Responsive", "Accessible"];

// selector -> jenis animasi masuk saat di-scroll. stagger = jeda antar elemen (ms), mod = reset urutan tiap N elemen.
const RULES: { sel: string; kind: "up" | "left" | "right" | "pop" | "fade"; stagger?: number; mod?: number }[] = [
  { sel: ".sec-head p, .proj-head p, .exp-head p, .c-left p", kind: "up" },
  { sel: ".pillar", kind: "up", stagger: 130, mod: 3 },
  { sel: ".tech-card", kind: "pop", stagger: 90, mod: 4 },
  { sel: ".col.me", kind: "left" },
  { sel: ".col.other", kind: "right" },
  { sel: ".col li", kind: "left", stagger: 70, mod: 7 },
  { sel: ".seeall", kind: "fade" },
  { sel: ".pcard, .pf-card", kind: "up", stagger: 130, mod: 3 },
  { sel: ".job", kind: "left", stagger: 120, mod: 3 },
  { sel: ".job-l", kind: "pop" },
  { sel: ".stack", kind: "pop" },
  { sel: ".acc-i", kind: "up", stagger: 90, mod: 5 },
  { sel: ".c-imgs img", kind: "pop", stagger: 120, mod: 3 },
  { sel: ".c-form", kind: "right" },
  { sel: ".footer", kind: "fade" },
];
// judul & kalimat besar yang muncul kata demi kata
const WORD_SEL = ".intro p, .sec-head h2, .proj-head h2, .exp-head h2, .c-left h2";

function splitWords(el: HTMLElement) {
  if (el.dataset.split) return;
  el.dataset.split = "1";
  let i = 0;
  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((ch) => {
      if (ch.nodeType === 3) {
        const frag = document.createDocumentFragment();
        (ch.textContent || "").split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
          const w = document.createElement("span");
          w.className = "mo-w";
          w.style.setProperty("--i", String(i++));
          const s = document.createElement("span");
          s.textContent = part;
          w.appendChild(s);
          frag.appendChild(w);
        });
        ch.parentNode!.replaceChild(frag, ch);
      } else if (ch.nodeType === 1) walk(ch);
    });
  };
  walk(el);
}

export default function Motion() {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Perangkat lemah (RAM/CPU kecil) otomatis memakai mode ringan: tanpa kursor/cahaya/parallax/tilt.
    const nav = navigator as Navigator & { deviceMemory?: number };
    const lite = (navigator.hardwareConcurrency || 8) <= 4 || (nav.deviceMemory || 8) <= 4;
    if (lite) document.documentElement.classList.add("mo-lite");
    const fine = !lite && matchMedia("(hover:hover) and (pointer:fine)").matches;

    // tirai pembuka hanya sekali per sesi browser
    if (pathname === "/") {
      try {
        if (sessionStorage.getItem("mo-seen")) root.classList.add("mo-skip");
        else sessionStorage.setItem("mo-seen", "1");
      } catch {}
    }
    if (reduce) return;

    const undo: (() => void)[] = [];

    /* ---------- 1. Muncul saat scroll ---------- */
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          el.setAttribute("data-in", "");
          io.unobserve(el);
          setTimeout(() => el.style.removeProperty("--d"), 1900); // hilangkan jeda supaya hover tetap responsif
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    document.querySelectorAll<HTMLElement>(WORD_SEL).forEach((el) => {
      splitWords(el);
      el.dataset.mo = "words";
      if (!el.hasAttribute("data-in")) io.observe(el);
    });
    RULES.forEach(({ sel, kind, stagger = 0, mod = 4 }) => {
      const groups = new Map<Element | null, number>();
      document.querySelectorAll<HTMLElement>(sel).forEach((el) => {
        const p = el.parentElement;
        const k = groups.get(p) || 0;
        groups.set(p, k + 1);
        if (!el.dataset.mo) el.dataset.mo = kind;
        el.style.setProperty("--d", `${(k % mod) * stagger}ms`);
        if (!el.hasAttribute("data-in")) io.observe(el);
      });
    });
    void document.body.offsetHeight;
    undo.push(() => io.disconnect());

    /* ---------- 2. Hitung naik angka statistik ---------- */
    const introDelay = pathname === "/" && !root.classList.contains("mo-skip") ? 2400 : 500;
    const counters: number[] = [];
    document.querySelectorAll<HTMLElement>(".hero .stat b").forEach((b) => {
      const m = (b.textContent || "").match(/^(\d+)(.*)$/);
      if (!m) return;
      const end = parseInt(m[1], 10), suffix = m[2];
      b.textContent = "0" + suffix;
      counters.push(
        window.setTimeout(() => {
          const t0 = performance.now(), dur = 1700;
          const step = (t: number) => {
            const k = Math.min(1, (t - t0) / dur);
            b.textContent = Math.round(end * (1 - Math.pow(2, -10 * k))) + suffix;
            if (k < 1) requestAnimationFrame(step); else b.textContent = m[1] + suffix;
          };
          requestAnimationFrame(step);
        }, introDelay)
      );
    });
    undo.push(() => counters.forEach(clearTimeout));

    /* ---------- 3. Pita berjalan (marquee) di bawah hero ---------- */
    let mq: HTMLElement | null = null, track: HTMLElement | null = null, groupW = 0;
    const intro = document.querySelector(".intro");
    if (intro && !document.querySelector(".mo-marquee")) {
      mq = document.createElement("div");
      mq.className = "mo-marquee";
      mq.setAttribute("aria-hidden", "true");
      track = document.createElement("div");
      track.className = "mo-track";
      for (let g = 0; g < 3; g++) {
        const grp = document.createElement("div");
        grp.className = "mo-grp";
        MARQUEE.forEach((t) => { const s = document.createElement("span"); s.textContent = t; grp.appendChild(s); });
        track.appendChild(grp);
      }
      mq.appendChild(track);
      intro.parentElement!.insertBefore(mq, intro);
      const measure = () => { groupW = (track!.firstElementChild as HTMLElement).offsetWidth; };
      measure();
      window.addEventListener("resize", measure);
      document.fonts?.ready.then(measure);
      undo.push(() => { window.removeEventListener("resize", measure); mq?.remove(); });
    }

    /* ---------- 4. Pointer: kursor, parallax, tilt kartu, tombol magnet ---------- */
    let mx = innerWidth / 2, my = innerHeight / 2;
    let gx = mx, gy = my, rx = mx, ry = my, px = 0, py = 0, mqx = 0, vel = 0, lastY = scrollY;
    let tiltEl: HTMLElement | null = null, magEl: HTMLElement | null = null;
    const hero = document.querySelector<HTMLElement>(".hero");
    // Parallax ditulis langsung ke beberapa elemen (bukan lewat CSS variable) supaya browser tidak menghitung ulang style seluruh hero tiap frame.
    const layers: { el: HTMLElement; fx: number; fy: number }[] = [];
    if (fine) {
      const add = (sel: string, fx: number, fy: number) =>
        document.querySelectorAll<HTMLElement>(sel).forEach((el) => layers.push({ el, fx, fy }));
      add(".stage .big.f", 16, 10);
      add(".stage .big.d", 26, 14);
      add(".stage .portrait", -12, -8);
      add(".stage .junior", 42, 26);
      add(".stage .s1", -32, -20);
      add(".stage .s2", 36, 22);
    }
    // jeda animasi tak-berujung & loop saat bagian itu tidak terlihat
    let heroOn = true, mqOn = true;
    const vis = new IntersectionObserver((es) =>
      es.forEach((e) => {
        if (e.target === hero) { heroOn = e.isIntersecting; root.classList.toggle("hero-off", !e.isIntersecting); }
        else mqOn = e.isIntersecting;
      }));
    if (hero) vis.observe(hero);
    if (mq) vis.observe(mq);
    undo.push(() => vis.disconnect());
    // tinggi halaman di-cache (membaca scrollHeight tiap frame memaksa layout ulang)
    let maxScroll = 0, wasScrolled = false, lastP = -1;
    const calcMax = () => { maxScroll = root.scrollHeight - innerHeight; };
    calcMax();
    const ro = new ResizeObserver(calcMax);
    ro.observe(document.body);
    undo.push(() => ro.disconnect());

    const resetTilt = (el: HTMLElement | null) => {
      if (!el) return;
      el.style.removeProperty("--rx"); el.style.removeProperty("--ry");
    };
    const releaseMag = (el: HTMLElement | null) => {
      if (!el) return;
      const from = getComputedStyle(el).translate;
      el.style.translate = "";
      el.animate([{ translate: from === "none" ? "0px 0px" : from }, { translate: "0px 0px" }], { duration: 550, easing: "cubic-bezier(.34,1.56,.64,1)" });
    };

    if (fine) {
      const onMove = (e: PointerEvent) => {
        mx = e.clientX; my = e.clientY;
        root.classList.add("mo-on");
        const t = e.target as HTMLElement;
        ring.current?.classList.toggle("is-big", !!t.closest?.("a,button,input,textarea,.pcard,.pf-card"));

        const card = t.closest?.(".pcard, .pf-card") as HTMLElement | null;
        if (tiltEl && tiltEl !== card) resetTilt(tiltEl);
        if (card) {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          card.style.setProperty("--ry", `${((x - 0.5) * 9).toFixed(2)}deg`);
          card.style.setProperty("--rx", `${((0.5 - y) * 7).toFixed(2)}deg`);
          card.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
          card.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
        }
        tiltEl = card;

        const m = t.closest?.(".cta, .btn, .round") as HTMLElement | null;
        if (magEl && magEl !== m) releaseMag(magEl);
        if (m) {
          const r = m.getBoundingClientRect();
          const dx = Math.max(-10, Math.min(10, (e.clientX - (r.left + r.width / 2)) * 0.22));
          const dy = Math.max(-8, Math.min(8, (e.clientY - (r.top + r.height / 2)) * 0.22));
          m.style.translate = `${dx}px ${dy}px`;
        }
        magEl = m;
      };
      const onOut = (e: MouseEvent) => {
        if (!e.relatedTarget) { resetTilt(tiltEl); releaseMag(magEl); tiltEl = magEl = null; root.classList.remove("mo-on"); }
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("mouseout", onOut);
      undo.push(() => { window.removeEventListener("pointermove", onMove); document.removeEventListener("mouseout", onOut); });
    }

    /* ---------- 5. Satu loop animasi ---------- */
    let raf = 0;
    const tick = () => {
      const sy = scrollY;
      vel += (sy - lastY - vel) * 0.12;
      lastY = sy;
      const prog = maxScroll > 0 ? Math.round((sy / maxScroll) * 1000) / 1000 : 0;
      if (prog !== lastP) { lastP = prog; bar.current?.style.setProperty("--p", String(prog)); }
      const scrolled = sy > 40;
      if (scrolled !== wasScrolled) { wasScrolled = scrolled; root.toggleAttribute("data-scrolled", scrolled); }

      if (fine) {
        gx += (mx - gx) * 0.07; gy += (my - gy) * 0.07;
        rx += (mx - rx) * 0.22; ry += (my - ry) * 0.22;
        if (glow.current) glow.current.style.translate = `${gx.toFixed(1)}px ${gy.toFixed(1)}px`;
        if (ring.current) ring.current.style.translate = `${rx.toFixed(1)}px ${ry.toFixed(1)}px`;
        if (heroOn && layers.length) {
          const tx = (mx / innerWidth - 0.5) * 2, ty = (my / innerHeight - 0.5) * 2;
          const nx = px + (tx - px) * 0.06, ny = py + (ty - py) * 0.06;
          if (Math.abs(nx - px) > 0.0005 || Math.abs(ny - py) > 0.0005) {
            px = nx; py = ny;
            layers.forEach((l) => (l.el.style.translate = `${(px * l.fx).toFixed(1)}px ${(py * l.fy).toFixed(1)}px`));
          }
        }
      }
      if (track && groupW && mqOn) {
        mqx -= 0.7 + Math.min(14, Math.abs(vel)) * 0.45;
        if (mqx <= -groupW) mqx += groupW;
        track.style.translate = `${mqx.toFixed(1)}px 0`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    undo.push(() => cancelAnimationFrame(raf));

    return () => undo.forEach((f) => f());
  }, [pathname]);

  return (
    <>
      {pathname === "/" && (
        <div className="mo-curtain" aria-hidden="true">
          <div><b>{site.name}</b><i /></div>
        </div>
      )}
      <div className="mo-bar" ref={bar} aria-hidden="true" />
      <div className="mo-glow" ref={glow} aria-hidden="true" />
      <div className="mo-ring" ref={ring} aria-hidden="true" />
    </>
  );
}
