import { useEffect, useRef, useState } from "react";
import { projects } from "./projectsData";

const hash = (s) => [...s].reduce((a, c) => a + c.charCodeAt(0), 0);
const pc = (x, y, k) => (
  <circle key={k} cx={x} cy={y} r="6" className="tn pcn" />
);
const dev = (x, y, k) => (
  <rect
    key={k}
    x={x - 9}
    y={y - 7}
    width="18"
    height="14"
    rx="3"
    className="tn dv"
  />
);
const ln = (a, b, k) => (
  <g key={k}>
    <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} className="tl" />
    <circle r="2.6" className="pkt">
      <animateMotion
        dur="2.8s"
        begin={`-${(hash(k) % 9) * 0.31}s`}
        repeatCount="indefinite"
        path={`M${a[0]},${a[1]} L${b[0]},${b[1]}`}
      />
    </circle>
  </g>
);

function Topo({ kind }) {
  const el = [];
  const circle = (n, rx, ry) =>
    Array.from({ length: n }, (_, i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      return [100 + Math.cos(a) * rx, 60 + Math.sin(a) * ry];
    });
  const label = (t, y = 112) => (
    <text key="t" x="100" y={y} className="tt">
      {t}
    </text>
  );
  if (kind === "star") {
    const c = [100, 60];
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3,
        q = [100 + Math.cos(a) * 62, 60 + Math.sin(a) * 42];
      el.push(ln(c, q, "l" + i), pc(q[0], q[1], "p" + i));
    }
    el.push(dev(100, 60, "c"));
  } else if (kind === "bus") {
    el.push(ln([14, 60], [186, 60], "bus"));
    [34, 70, 106, 142, 170].forEach((x, i) => {
      const y = i % 2 ? 94 : 26;
      el.push(ln([x, 60], [x, y], "l" + i), pc(x, y, "p" + i));
    });
  } else if (kind === "ring") {
    const q = circle(6, 62, 42);
    q.forEach((a, i) => el.push(ln(a, q[(i + 1) % 6], "l" + i)));
    q.forEach((a, i) => el.push(pc(a[0], a[1], "p" + i)));
  } else if (kind === "mesh") {
    const q = circle(5, 62, 44);
    q.forEach((a, i) =>
      q.forEach((b, j) => j > i && el.push(ln(a, b, `l${i}-${j}`))),
    );
    q.forEach((a, i) => el.push(pc(a[0], a[1], "p" + i)));
  } else if (kind === "tree") {
    const root = [100, 20],
      mid = [
        [55, 58],
        [145, 58],
      ],
      leaf = [
        [28, 98],
        [82, 98],
        [118, 98],
        [172, 98],
      ];
    mid.forEach((m, i) => el.push(ln(root, m, "a" + i)));
    leaf.forEach((l, i) => el.push(ln(mid[i < 2 ? 0 : 1], l, "b" + i)));
    el.push(dev(root[0], root[1], "r"));
    mid.forEach((m, i) => el.push(dev(m[0], m[1], "m" + i)));
    leaf.forEach((l, i) => el.push(pc(l[0], l[1], "p" + i)));
  } else if (kind === "hybrid") {
    const s1 = [50, 60],
      s2 = [150, 60];
    const g1 = [
        [50, 20],
        [22, 100],
        [78, 100],
      ],
      g2 = [
        [150, 20],
        [122, 100],
        [178, 100],
      ];
    el.push(ln(s1, s2, "bus"));
    g1.forEach((q, i) => el.push(ln(s1, q, "a" + i)));
    g2.forEach((q, i) => el.push(ln(s2, q, "b" + i)));
    el.push(dev(s1[0], s1[1], "s1"), dev(s2[0], s2[1], "s2"));
    [...g1, ...g2].forEach((q, i) => el.push(pc(q[0], q[1], "p" + i)));
  } else if (kind === "p2p") {
    el.push(
      ln([40, 56], [160, 56], "l"),
      pc(40, 56, "p1"),
      pc(160, 56, "p2"),
      label("POINT-TO-POINT"),
    );
  } else if (kind === "peer") {
    const q = [
      [100, 20],
      [45, 82],
      [155, 82],
    ];
    q.forEach((a, i) => el.push(ln(a, q[(i + 1) % 3], "l" + i)));
    q.forEach((a, i) => el.push(pc(a[0], a[1], "p" + i)));
    el.push(label("PEER-TO-PEER"));
  } else if (kind === "static") {
    const r = [
      [40, 60],
      [100, 60],
      [160, 60],
    ];
    el.push(
      ln([12, 60], r[0], "a"),
      ln(r[0], r[1], "b"),
      ln(r[1], r[2], "c"),
      ln(r[2], [188, 60], "d"),
      pc(10, 60, "p1"),
      pc(190, 60, "p2"),
    );
    r.forEach((q, i) => el.push(dev(q[0], q[1], "r" + i)));
    el.push(label("STATIC", 100));
  } else {
    const r = [
      [50, 30],
      [150, 30],
      [150, 90],
      [50, 90],
    ];
    r.forEach((q, i) => el.push(ln(q, r[(i + 1) % 4], "l" + i)));
    el.push(ln(r[0], r[2], "x1"), ln(r[1], r[3], "x2"));
    r.forEach((q, i) => el.push(dev(q[0], q[1], "r" + i)));
    el.push(
      <text key="t" x="100" y="64" className="tt c">
        {kind.toUpperCase()}
      </text>,
    );
  }
  return (
    <svg
      viewBox="0 0 200 120"
      role="img"
      aria-label={`${kind} topology diagram`}
    >
      {el}
    </svg>
  );
}

function Visual({ p }) {
  if (p.image)
    return (
      <div className="pv shot">
        <img src={p.image} alt={`${p.name} preview`} loading="lazy" />
      </div>
    );
  if (p.topo)
    return (
      <div className="pv topo">
        <Topo kind={p.topo} />
      </div>
    );
  return (
    <div
      className={`pv flow ${p.flow.length === 1 ? "solo" : ""}`}
      aria-hidden="true"
    >
      {p.flow.map((t, i) => (
        <span key={t} style={{ "--k": i }}>
          {t}
        </span>
      ))}
    </div>
  );
}

const Links = ({ p }) =>
  (p.repo || p.demo) && (
    <div className="plinks">
      {p.repo && (
        <a className="pill" href={p.repo} target="_blank" rel="noreferrer">
          GitHub repository
        </a>
      )}
      {p.demo && (
        <a className="pill" href={p.demo} target="_blank" rel="noreferrer">
          Live demo
        </a>
      )}
    </div>
  );

function Card({ p, i, onOpen }) {
  const ref = useRef(null);
  const move = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = ref.current.getBoundingClientRect(),
      x = (e.clientX - r.left) / r.width,
      y = (e.clientY - r.top) / r.height,
      st = ref.current.style;
    st.setProperty("--rx", `${(0.5 - y) * 8}deg`);
    st.setProperty("--ry", `${(x - 0.5) * 10}deg`);
    st.setProperty("--mx", `${x * 100}%`);
    st.setProperty("--my", `${y * 100}%`);
  };
  const leave = () => {
    ref.current.style.setProperty("--rx", "0deg");
    ref.current.style.setProperty("--ry", "0deg");
  };
  return (
    <div className="pitem rv" style={{ "--i": i }}>
      <article
        ref={ref}
        className="pcard"
        onPointerMove={move}
        onPointerLeave={leave}
      >
        <button
          className="popen"
          onClick={() => onOpen(p)}
          aria-label={`View ${p.name} details`}
        >
          <Visual p={p} />
          <span className="pno">
            {String(projects.indexOf(p) + 1).padStart(2, "0")}
          </span>
          <span className="pgo">View ↗</span>
        </button>
        <div className="pbody">
          <small>{p.type}</small>
          <h3>
            <button onClick={() => onOpen(p)}>{p.name}</button>
          </h3>
          <p>{p.summary}</p>
          <ul className="chips">
            {p.stack.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <Links p={p} />
        </div>
      </article>
    </div>
  );
}

function Detail({ p, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current.showModal();
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "");
  }, []);
  const block = (h, t) =>
    t && (
      <>
        <h4>{h}</h4>
        <p>{t}</p>
      </>
    );
  return (
    <dialog
      ref={ref}
      className="pdetail"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      <div>
        <button className="pclose" onClick={() => ref.current.close()}>
          Close
        </button>
        <Visual p={p} />
        <h3>{p.name}</h3>
        {block("Overview", p.summary)}
        {block("Purpose", p.purpose)}
        {block("Problem", p.problem)}
        {block("Solution", p.solution)}
        {p.features && (
          <>
            <h4>Key features</h4>
            <ul>
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </>
        )}
        <h4>Technology stack</h4>
        <ul className="chips">
          {p.stack.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <Links p={p} />
      </div>
    </dialog>
  );
}

function useReveal(dep) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach(
          (e) =>
            e.isIntersecting &&
            (e.target.classList.add("in"), io.unobserve(e.target)),
        ),
      { threshold: 0.15 },
    );
    document
      .querySelectorAll(".projects .rv:not(.in)")
      .forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [dep]);
}

const tabs = ["All", "Software", "Data & AI", "Networking"];

export default function Projects({ header, title }) {
  const [open, setOpen] = useState(null);
  const [tab, setTab] = useState("All");
  const [ind, setInd] = useState({ x: 0, w: 0 });
  const bar = useRef(null),
    rail = useRef(null);
  const shown = projects.filter((p) => tab === "All" || p.group === tab);
  const feat = shown.filter((p) => p.featured),
    rest = shown.filter((p) => !p.featured);
  useReveal(tab);
  useEffect(() => {
    const b = bar.current.querySelector("button.on");
    if (b) setInd({ x: b.offsetLeft, w: b.offsetWidth });
  }, [tab]);
  const go = (d) =>
    rail.current.scrollBy({
      left: d * rail.current.clientWidth * 0.7,
      behavior: "smooth",
    });
  return (
    <section id="project" className="sec projects">
      {header}
      {title}
      <div className="pwrap">
        <div className="pbar">
          <div className="pfilter" role="tablist" ref={bar}>
            <span
              className="pind"
              style={{ width: ind.w, transform: `translateX(${ind.x}px)` }}
            />
            {tabs.map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={tab === t}
                className={tab === t ? "on" : ""}
                onClick={() => setTab(t)}
              >
                {t}{" "}
                <sup>
                  {projects.filter((p) => t === "All" || p.group === t).length}
                </sup>
              </button>
            ))}
          </div>
          <p className="pcount">{shown.length} projects</p>
        </div>
        {feat.length > 0 && (
          <>
            <div className="phead rv">
              <h3 className="pgroup">Featured</h3>
              <span className="pline" />
              <div className="parrows">
                <button onClick={() => go(-1)} aria-label="Previous">
                  ←
                </button>
                <button onClick={() => go(1)} aria-label="Next">
                  →
                </button>
              </div>
            </div>
            <div className="prail" ref={rail} key={"f" + tab}>
              {feat.map((p, i) => (
                <Card key={p.name} p={p} i={i} onOpen={setOpen} />
              ))}
            </div>
          </>
        )}
        {rest.length > 0 && (
          <>
            <div className="phead rv">
              <h3 className="pgroup">
                {tab === "Networking" ? "Networking labs" : "More projects"}
              </h3>
              <span className="pline" />
            </div>
            <div className="pgrid" key={"g" + tab}>
              {rest.map((p, i) => (
                <Card key={p.name} p={p} i={i % 6} onOpen={setOpen} />
              ))}
            </div>
          </>
        )}
      </div>
      {open && <Detail p={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
