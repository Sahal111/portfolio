import { useEffect, useRef, useState } from "react";
import { profile, skills, categories, marquee, github } from "./data";
import "./index.css";

/* ---------- hooks & helpers ---------- */

function useInView(threshold = 0.25) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen];
}

const NAV = [
  ["home", "Home"],
  ["about", "About"],
  ["skills", "Skills"],
  ...categories.map((c) => [c.id, c.title]),
  ["contact", "Contact"],
];

/* ---------- text & motion primitives ---------- */

function Reveal({
  delay = 0,
  from = "up",
  className = "",
  as: Tag = "div",
  children,
}) {
  const [ref, seen] = useInView(0.15);
  return (
    <Tag
      ref={ref}
      className={`reveal ${from} ${seen ? "in" : ""} ${className}`}
      style={{ "--d": `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

function Letters({ text, base = 0 }) {
  const [ref, seen] = useInView(0.3);
  return (
    <span
      ref={ref}
      className={`letters ${seen ? "in" : ""}`}
      style={{ "--b": `${base}ms` }}
      aria-label={text}
    >
      {[...text].map((c, i) => (
        <span key={i} aria-hidden="true" style={{ "--i": i }}>
          {c === " " ? " " : c}
        </span>
      ))}
    </span>
  );
}

function Script({ children, delay = 500 }) {
  const [ref, seen] = useInView(0.3);
  return (
    <span
      ref={ref}
      className={`script ${seen ? "in" : ""}`}
      style={{ "--d": `${delay}ms` }}
    >
      <span>{children}</span>
    </span>
  );
}

function Title({ main, script, align = "left" }) {
  return (
    <h2 className={`title ${align}`}>
      <Letters text={main.toUpperCase()} />
      <Script>{script}</Script>
    </h2>
  );
}

function Tilt({ className = "", max = 8, children }) {
  const ref = useRef(null);
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(900px) rotateY(${x * max}deg) rotateX(${-y * max}deg)`;
    ref.current.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
    ref.current.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  };
  return (
    <div
      ref={ref}
      className={`tilt ${className}`}
      onMouseMove={move}
      onMouseLeave={() => (ref.current.style.transform = "")}
    >
      {children}
    </div>
  );
}

function Magnetic({ children, ...rest }) {
  const ref = useRef(null);
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    const dx = (e.clientX - r.left - r.width / 2) * 0.3;
    const dy = (e.clientY - r.top - r.height / 2) * 0.4;
    ref.current.style.transform = `translate(${dx}px, ${dy}px)`;
  };
  return (
    <button
      ref={ref}
      className="pill magnetic"
      onMouseMove={move}
      onMouseLeave={() => (ref.current.style.transform = "")}
      {...rest}
    >
      {children}
    </button>
  );
}

function CountUp({ to, suffix = "+" }) {
  const [ref, seen] = useInView(0.5);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    let raf;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / 1400, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to]);
  return (
    <b ref={ref}>
      {n}
      {suffix}
    </b>
  );
}

function Typewriter({ text }) {
  const [ref, seen] = useInView(0.4);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const id = setInterval(
      () => setN((v) => (v >= text.length ? (clearInterval(id), v) : v + 1)),
      22,
    );
    return () => clearInterval(id);
  }, [seen, text]);
  return (
    <p ref={ref} className="bio">
      {text.slice(0, n)}
      <span className="ghost">{text.slice(n)}</span>
    </p>
  );
}

/* ---------- doodles & icons ---------- */

const DOODLES = {
  squiggle: (
    <svg viewBox="0 0 60 30">
      <path
        d="M3 20 C10 2 16 2 22 15 S36 28 42 12 S54 4 57 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  ),
  star: (
    <svg viewBox="0 0 24 24">
      <path
        d="M12 1 L14.5 9.5 L23 12 L14.5 14.5 L12 23 L9.5 14.5 L1 12 L9.5 9.5 Z"
        fill="currentColor"
      />
    </svg>
  ),
  arrow: (
    <svg viewBox="0 0 70 70">
      <path
        d="M5 5 C45 0 65 30 42 58"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeDasharray="2 8"
        strokeLinecap="round"
      />
      <path
        d="M32 52 L42 60 L49 49"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  pen: (
    <svg viewBox="0 0 30 40">
      <path
        d="M15 2 L25 18 L20 36 H10 L5 18 Z M15 18 V26 M15 2 V12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx="15" cy="15" r="2.5" fill="currentColor" />
    </svg>
  ),
};

function Doodle({
  kind,
  color = "accent",
  size = 56,
  rot = 0,
  delay = 0,
  style,
}) {
  return (
    <span
      className={`doodle ${color}`}
      style={{
        width: size,
        "--r": `${rot}deg`,
        animationDelay: `${delay}s`,
        ...style,
      }}
      aria-hidden="true"
    >
      {DOODLES[kind]}
    </span>
  );
}

function SoftIcon({ k, className = "", style }) {
  const t = skills.tools.find((x) => x.k === k);
  return (
    <div
      className={`soft ${className}`}
      style={{ "--c": t.c, "--bg": t.bg, ...style }}
    >
      {k}
    </div>
  );
}

function Header() {
  return (
    <div className="hdr">
      <b>{profile.name}</b>
      <span>Portfolio</span>
    </div>
  );
}

/* ---------- global effects ---------- */

function Loader() {
  const [gone, setGone] = useState(false);
  if (gone) return null;
  return (
    <div
      className="loader"
      onAnimationEnd={(e) => e.animationName === "curtain" && setGone(true)}
    >
      <span>PORTFOLIO</span>
      <i />
    </div>
  );
}

function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  useEffect(() => {
    if (matchMedia("(pointer: coarse)").matches) return;
    let x = 0,
      y = 0,
      rx = 0,
      ry = 0,
      raf;
    const move = (e) => {
      document.documentElement.classList.add("has-cursor");
      x = e.clientX;
      y = e.clientY;
      dot.current.style.transform = `translate(${x}px, ${y}px)`;
      ring.current.classList.toggle(
        "big",
        !!e.target.closest?.("a, button, .tile"),
      );
    };
    const loop = () => {
      rx += (x - rx) * 0.15;
      ry += (y - ry) * 0.15;
      ring.current.style.transform = `translate(${rx}px, ${ry}px)`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener("mousemove", move);
    loop();
    return () => {
      removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);
  return (
    <>
      <div ref={ring} className="cursor-ring" />
      <div ref={dot} className="cursor-dot" />
    </>
  );
}

function ScrollUI() {
  const bar = useRef(null);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const f = () => {
      const h = document.documentElement;
      bar.current.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight || 1)})`;
    };
    addEventListener("scroll", f, { passive: true });
    f();
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    NAV.forEach(([id]) => io.observe(document.getElementById(id)));
    return () => {
      removeEventListener("scroll", f);
      io.disconnect();
    };
  }, []);
  return (
    <>
      <div ref={bar} className="progress" />
      <nav className="dots" aria-label="Navigasi section">
        {NAV.map(([id, label]) => (
          <a
            key={id}
            href={`#${id}`}
            className={active === id ? "on" : ""}
            aria-label={label}
          >
            <span>{label}</span>
          </a>
        ))}
      </nav>
    </>
  );
}

function Marquee({ rev = false }) {
  return (
    <div className={`marquee ${rev ? "rev" : ""}`} aria-hidden="true">
      <div className="track">
        {[0, 1].map((k) => (
          <div key={k}>
            {[...marquee, ...marquee].map((t, i) => (
              <span key={i}>
                {t}
                <Doodle kind="star" color="ink" size={22} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- sections ---------- */

function Hero() {
  const ref = useRef(null);
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", (e.clientX - r.left) / r.width - 0.5);
    ref.current.style.setProperty("--my", (e.clientY - r.top) / r.height - 0.5);
  };
  const icon = (k, left, top, z, rot) => (
    <div className="depth" style={{ left, top, "--z": z }}>
      <SoftIcon k={k} className="float" style={{ "--r": `${rot}deg` }} />
    </div>
  );
  return (
    <section id="home" className="sec hero" ref={ref} onMouseMove={move}>
      <Header />
      <div className="hero-sub">
        <span>Graphic Designer Portfolio</span>
        <span>{profile.name}</span>
      </div>
      <h1 className="hero-title">
        <Letters text="PORTFOLIO" base={1000} />
        <Script delay={1900}>Graphic Design</Script>
      </h1>
      {icon("Pr", "14%", "16%", 40, -8)}
      {icon("Ps", "78%", "12%", -50, 10)}
      {icon("Ai", "6%", "78%", 60, -12)}
      {icon("Id", "86%", "72%", -35, 8)}
      <div className="depth" style={{ left: "30%", top: "76%", "--z": 70 }}>
        <Doodle kind="pen" color="white" size={46} rot={-18} />
      </div>
      <Doodle
        kind="squiggle"
        size={70}
        rot={-20}
        style={{ left: "4%", top: "52%" }}
      />
      <Doodle
        kind="squiggle"
        size={60}
        rot={25}
        style={{ right: "8%", top: "38%" }}
        delay={1}
      />
      <Doodle
        kind="star"
        size={30}
        style={{ left: "50%", top: "14%" }}
        delay={0.5}
      />
      <div className="scroll-cue">
        <i /> scroll
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="sec about">
      <Header />
      <div className="about-grid">
        <div>
          <Title main="Hello I'm" script={profile.name} />
          <Typewriter text={profile.bio1} />
          <Reveal delay={200}>
            <p className="bio">{profile.bio2}</p>
          </Reveal>
          <div className="stats">
            {profile.stats.map((s) => (
              <div key={s.l} className="stat">
                <CountUp to={s.n} />
                <span>{s.l}</span>
              </div>
            ))}
          </div>
        </div>
        <Reveal from="right" className="photo-wrap">
          <Tilt className="photo" max={12}>
            {profile.photo ? (
              <img
                src={profile.photo}
                alt={profile.name}
                className="photo-img"
              />
            ) : (
              <Silhouette />
            )}
          </Tilt>
          <Doodle
            kind="arrow"
            color="white"
            size={80}
            rot={0}
            style={{ left: "-70px", top: "10%" }}
          />
          <Doodle
            kind="pen"
            size={48}
            rot={-12}
            style={{ left: "-10px", bottom: "-10px" }}
            delay={0.7}
          />
          <Doodle
            kind="squiggle"
            size={64}
            rot={20}
            style={{ right: "-10px", top: "6%" }}
            delay={1.2}
          />
        </Reveal>
      </div>
    </section>
  );
}

function Silhouette() {
  return (
    <svg
      viewBox="0 0 300 380"
      className="photo-svg"
      role="img"
      aria-label="Placeholder foto"
    >
      <defs>
        <g id="sil">
          <path d="M30 380 C30 280 85 245 150 245 C215 245 270 280 270 380 Z" />
          <circle cx="150" cy="140" r="82" />
        </g>
      </defs>
      <use
        href="#sil"
        fill="#fff"
        stroke="#fff"
        strokeWidth="16"
        strokeLinejoin="round"
      />
      <use href="#sil" fill="#222" />
      <text
        x="150"
        y="330"
        textAnchor="middle"
        fill="#F5A623"
        fontFamily="Poppins"
        fontWeight="600"
        fontSize="16"
        letterSpacing="3"
      >
        FOTO KAMU
      </text>
    </svg>
  );
}

function SkillBar({ name, v, delay }) {
  const [ref, seen] = useInView(0.4);
  return (
    <li ref={ref} className="bar">
      <div>
        <span>{name}</span>
        <CountUp to={v} suffix="%" />
      </div>
      <i>
        <u
          style={{
            transform: `scaleX(${seen ? v / 100 : 0})`,
            transitionDelay: `${delay}ms`,
          }}
        />
      </i>
    </li>
  );
}

const RING = 2 * Math.PI * 34;

function ToolRing({ t, delay }) {
  const [ref, seen] = useInView(0.4);
  return (
    <div ref={ref} className="tool-wrap">
      <div className="tool">
        <svg viewBox="0 0 80 80" className="ring" aria-hidden="true">
          <circle cx="40" cy="40" r="34" className="ring-bg" />
          <circle
            cx="40"
            cy="40"
            r="34"
            className="ring-fg"
            style={{
              stroke: t.c,
              strokeDasharray: RING,
              strokeDashoffset: seen ? RING * (1 - t.v / 100) : RING,
              transitionDelay: `${delay}ms`,
            }}
          />
        </svg>
        <SoftIcon k={t.k} className="big" />
      </div>
      <span className="tool-n">
        {t.n} · {t.v}%
      </span>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills" className="sec skills">
      <Header />
      <Title main="Skills & Tools" script={profile.name} align="center" />
      <Tilt className="paper" max={6}>
        <div>
          <h3>Designing Skills</h3>
          <ul className="bars">
            {skills.list.map((s, i) => (
              <SkillBar key={s.n} name={s.n} v={s.v} delay={i * 160} />
            ))}
          </ul>
        </div>
        <div>
          <h3>Softwares</h3>
          <div className="tools">
            {skills.tools.map((t, i) => (
              <ToolRing key={t.k} t={t} delay={i * 200} />
            ))}
          </div>
        </div>
      </Tilt>
      <Doodle
        kind="squiggle"
        size={70}
        rot={-15}
        style={{ right: "5%", top: "14%" }}
      />
      <Doodle
        kind="squiggle"
        size={60}
        rot={160}
        style={{ left: "4%", bottom: "10%" }}
        delay={1}
      />
    </section>
  );
}

const PALETTE = 6;

function useRepos() {
  const [repos, setRepos] = useState(null)
  useEffect(() => {
    fetch(`https://api.github.com/users/${github.user}/repos?per_page=100`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((all) =>
        setRepos(
          all
            .filter((r) => !r.fork && !github.exclude.includes(r.name))
            .sort(
              (a, b) =>
                b.stargazers_count - a.stargazers_count ||
                new Date(b.pushed_at) - new Date(a.pushed_at),
            )
            .slice(0, github.max)
            .map((r) => ({
              t: r.name.replace(/[_-]/g, " "),
              href: r.html_url,
              lang: r.language || "",
              desc: r.description || "",
              src: `https://opengraph.githubassets.com/1/${github.user}/${r.name}`,
            })),
        ),
      )
      .catch(() => {}); // gagal/limit: tetap pakai placeholder
  }, [])
  return repos
}

function Tile({ tile, ci, i, onOpen }) {
  const [ref, seen] = useInView(0.1);
  const p = (i * 2 + ci) % PALETTE;
    const [bad, setBad] = useState(false);
    const showImg = tile.src && !bad;
    const Tag = tile.href ? "a" : "button";
  const act = tile.href
    ? { href: tile.href, target: "_blank", rel: "noreferrer" }
    : { onClick: () => onOpen({ ...tile, p, n: i + 1 }) };
  return (
    <Tag
      ref={ref}
      className={`tile ${tile.s} ${seen ? "in" : ""}`}
      style={{ "--d": `${i * 80}ms` }}
      aria-label={`Buka ${tile.t}`}
      title={tile.desc}
      {...act}
    >
      {showImg ? (
        <>
          <img
            src={tile.src}
            alt={tile.t}
            loading="lazy"
            onError={() => setBad(true)}
          />
          {tile.href && (
            <span className="cap">
              {tile.t}
              {tile.lang && <em> · {tile.lang}</em>}
            </span>
          )}
        </>
      ) : (
        <div className={`ph p${p}`}>
          <span className="ph-n">{String(i + 1).padStart(2, "0")}</span>
          <span className="ph-t">
            {tile.t}
            {tile.lang && <em> · {tile.lang}</em>}
          </span>
        </div>
      )}
    </Tag>
  );
}

function Gallery({ cat, ci, onOpen }) {
  const align = ci % 2 ? "right" : "left";
  return (
    <section id={cat.id} className="sec gallery">
      <Header />
      <Title main={cat.title} script={cat.script} align={align} />
      <div className="collage">
        {cat.tiles.map((t, i) => (
          <Tile key={t.t} tile={t} ci={ci} i={i} onOpen={onOpen} />
        ))}
      </div>
      <Doodle
        kind="squiggle"
        size={64}
        rot={ci % 2 ? -20 : 20}
        style={{ [ci % 2 ? "left" : "right"]: "3%", top: "12%" }}
      />
      <Doodle
        kind="star"
        size={26}
        style={{ [ci % 2 ? "right" : "left"]: "4%", bottom: "8%" }}
        delay={0.8}
      />
    </section>
  );
}

function Lightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const k = (e) => e.key === "Escape" && onClose();
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [item, onClose]);
  if (!item) return null;
  return (
    <div className="lb" onClick={onClose} role="dialog" aria-modal="true">
      <div className="lb-in" onClick={(e) => e.stopPropagation()}>
        {item.src ? (
          <img src={item.src} alt={item.t} />
        ) : (
          <div className={`ph big p${item.p}`}>
            <span className="ph-n">{String(item.n).padStart(2, "0")}</span>
            <span className="ph-t">{item.t}</span>
          </div>
        )}
        <button className="lb-x" onClick={onClose} aria-label="Tutup">
          ✕
        </button>
      </div>
    </div>
  );
}

const TORN = (() => {
  let d = "M0 60";
  for (let x = 0; x <= 1200; x += 15) {
    const r = (Math.sin(x * 12.9898) * 43758.5453) % 1;
    d += ` L${x} ${8 + Math.abs(r) * 30}`;
  }
  return `${d} L1200 120 L0 120 Z`;
})();

const Ico = {
  phone: (
    <path d="M6 3h4l2 5-2.5 1.5a11 11 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z" />
  ),
  ig: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".6" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </>
  ),
};

function Contact() {
  const [bits, setBits] = useState([]);
  const burst = () => {
    setBits(
      Array.from({ length: 32 }, (_, i) => ({
        id: i,
        dx: (Math.random() - 0.5) * 520,
        dy: -Math.random() * 300 - 40,
        r: Math.random() * 720 - 360,
        c: ["#F5A623", "#fff", "#ffd27a"][i % 3],
      })),
    );
    setTimeout(() => setBits([]), 1300);
  };
  const links = [
    ["phone", `tel:${profile.phone.replace(/[^+\d]/g, "")}`, profile.phone],
    ["ig", `https://instagram.com/${profile.ig.replace("@", "")}`, profile.ig],
    ["mail", `mailto:${profile.email}`, profile.email],
  ];
  return (
    <section id="contact" className="sec thanks">
      <Header />
      <h2 className="thanks-title">
        <Letters text="THANK YOU" />
        <Script delay={900}>For Attention</Script>
      </h2>
      <div className="burst-wrap">
        <Magnetic onClick={burst}>CONTACT</Magnetic>
        {bits.map((b) => (
          <i
            key={b.id}
            className="bit"
            style={{
              "--dx": `${b.dx}px`,
              "--dy": `${b.dy}px`,
              "--rot": `${b.r}deg`,
              background: b.c,
            }}
          />
        ))}
      </div>
      <div className="torn">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d={TORN} fill="#ededed" />
        </svg>
        <div className="contacts">
          {links.map(([k, href, label]) => (
            <a
              key={k}
              href={href}
              target={k === "ig" ? "_blank" : undefined}
              rel="noreferrer"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {Ico[k]}
              </svg>
              {label}
            </a>
          ))}
        </div>
      </div>
      <Doodle
        kind="squiggle"
        size={70}
        rot={20}
        style={{ right: "4%", top: "24%" }}
      />
      <Doodle
        kind="squiggle"
        size={60}
        rot={-20}
        style={{ left: "3%", top: "40%" }}
        delay={1}
      />
    </section>
  );
}

/* ---------- app ---------- */

export default function App() {
  const [open, setOpen] = useState(null);
  const repos = useRepos();
  return (
    <>
      <Loader />
      <Cursor />
      <ScrollUI />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        {categories.map((c, ci) => (
          <Gallery
            key={c.id}
            cat={repos && c.id === "project" ? { ...c, tiles: repos } : c}
            ci={ci}
            onOpen={setOpen}
          />
        ))}
        <Marquee rev />
        <Contact />
      </main>
      <Lightbox item={open} onClose={() => setOpen(null)} />
    </>
  );
}
