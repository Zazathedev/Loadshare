import { useEffect, useRef, useState } from "react";

const OUTLINE =
  "M410.1 16 L430.5 30.9 L438.6 55.5 L484 68.4 L457.4 95.3 L426.6 100.1 L384.8 92.3 L371.2 106.1 L381 134.1 L390.6 155.7 L412.9 171.5 L389.3 190 L389.8 212.8 L363 244.9 L345.7 277.4 L316.8 311 L284.8 308.5 L254.4 342.1 L272.4 356.4 L275.6 381 L291.1 397.3 L296.6 424.7 L235.8 424.6 L217.5 446 L197.2 437.9 L189 414.9 L167.7 390.5 L116.9 396.6 L72 397.2 L33.2 401.6 L43.6 364.5 L83.4 348 L81.1 333.2 L67.9 328 L67.1 299.9 L40.8 285.8 L29.7 266.5 L16 249.7 L62.2 266 L89.8 261.2 L106.3 265.3 L111.9 258.3 L131.1 261.1 L167 247.8 L167.9 220.6 L183.3 202.4 L203.9 202.5 L206.9 193.6 L228 189.4 L238.2 192.4 L248.9 183.4 L247.4 164.2 L259.1 144.8 L276.7 136.7 L265.9 115.6 L292.1 116.6 L299.7 105.1 L298.5 92.8 L312.3 79.3 L309.1 63.4 L302.6 49.9 L318.7 35.9 L348.3 29.2 L380 25.5 L394 19.6 L410.1 16 Z";

const ROUTE = "M185 409 C230 360 270 310 309 238 C348 196 368 198 388 196";

const STATUSES = [
  "SCANNING ROUTES...",
  "MATCHING AVAILABLE CARGO...",
  "CHECKING TRUCK CAPACITY...",
  "MATCH FOUND!",
] as const;

const CITIES = [
  { name: "Quetta", x: 184, y: 239 },
  { name: "Peshawar", x: 310, y: 116 },
  { name: "Islamabad", x: 352, y: 126 },
  { name: "Multan", x: 309, y: 238 },
  { name: "Hyderabad", x: 223, y: 392 },
  { name: "Gwadar", x: 56, y: 400 },
];

type Phase = "out" | "scan" | "back";

function ease(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - ((-2 * t + 2) ** 2) / 2;
}

export function ReturnMap() {
  const routeRef = useRef<SVGPathElement>(null);
  const dashRef = useRef<SVGPathElement>(null);
  const truckRef = useRef<SVGGElement>(null);
  const [phase, setPhase] = useState<Phase>("out");
  const [status, setStatus] = useState(0);

  useEffect(() => {
    const route = routeRef.current;
    const dash = dashRef.current;
    const truck = truckRef.current;
    if (!route || !dash || !truck) return;

    const len = route.getTotalLength();
    const place = (along: number, direction: 1 | -1) => {
      const dist = Math.max(0, Math.min(len, along * len));
      const pt = route.getPointAtLength(dist);
      const ahead = route.getPointAtLength(
        Math.max(0, Math.min(len, dist + direction * 8)),
      );
      const ang = (Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180) / Math.PI;
      truck.setAttribute("transform", `translate(${pt.x} ${pt.y}) rotate(${ang})`);
      dash.style.strokeDasharray = `${dist} ${len}`;
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      place(0.2, -1);
      dash.style.strokeDasharray = `${len} 0`;
      setPhase("back");
      setStatus(3);
      return;
    }

    let frame = 0;
    const started = performance.now();
    const duration = 14000;
    let prevPhase: Phase = "out";
    let prevStatus = -1;

    const tick = (now: number) => {
      const t = ((now - started) % duration) / duration;
      let along = 0;
      let nextPhase: Phase = "out";
      let nextStatus = 0;
      if (t < 0.34) {
        nextPhase = "out";
        along = ease(t / 0.34);
      } else if (t < 0.62) {
        nextPhase = "scan";
        along = 1;
        nextStatus = Math.min(3, Math.floor(((t - 0.34) / 0.28) * 4));
      } else {
        nextPhase = "back";
        along = 1 - ease((t - 0.62) / 0.38);
        nextStatus = 3;
      }
      place(along, nextPhase === "back" ? -1 : 1);
      if (nextPhase !== prevPhase) {
        prevPhase = nextPhase;
        setPhase(nextPhase);
      }
      if (nextStatus !== prevStatus) {
        prevStatus = nextStatus;
        setStatus(nextStatus);
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const tone = (index: number) => {
    if (phase === "out") return "";
    if (phase === "back") return index === 3 ? "now" : "done";
    if (index < status) return "done";
    if (index === status) return "now";
    return "";
  };

  return (
    <div className={`ai phase-${phase}`}>
      <div className="ai-map">
        <div className="scanline" aria-hidden="true" />
        <svg viewBox="0 0 500 462" className="pak-svg" role="img" aria-label="Simulated Pakistan corridor from Karachi to Lahore">
          <defs>
            <linearGradient id="land" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--color-navy-3)" />
              <stop offset="100%" stopColor="var(--color-navy)" />
            </linearGradient>
            <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="0.8" className="map-dotgrid" />
            </pattern>
          </defs>
          <rect width="500" height="462" fill="url(#dots)" />
          <path d={OUTLINE} className="land" fill="url(#land)" />
          <path d={ROUTE} className="route-ghost" />
          <path ref={routeRef} d={ROUTE} className="route-measure" />
          <path ref={dashRef} d={ROUTE} className="route-live" />
          {CITIES.map((city) => (
            <circle key={city.name} cx={city.x} cy={city.y} r="2.2" className="city-minor" />
          ))}
          <g className="city-major">
            <circle cx="185" cy="409" r="5" />
            <text x="196" y="414">
              Karachi
            </text>
          </g>
          <g className={`city-major lahore ${phase === "scan" ? "scanning" : ""}`}>
            <circle className="ring r1" cx="388" cy="196" r="12" />
            <circle className="ring r2" cx="388" cy="196" r="22" />
            <circle cx="388" cy="196" r="5" />
            <text x="312" y="182">
              Lahore
            </text>
          </g>
          <text className="sea" x="168" y="456">
            Arabian Sea
          </text>
          <g ref={truckRef} className="map-truck">
            <circle r="8" />
            <path d="M-3 0h8l3 0" />
          </g>
        </svg>
        <p className="corridor">
          {phase === "back" ? "Return load · Lahore → Karachi" : "Outbound · Karachi → Lahore"}
        </p>
      </div>
      <aside className="console">
        <p className="kicker">Returnload AI</p>
        <p className="sim-pill">Simulated platform concept</p>
        <ol className="scan-list">
          {STATUSES.map((line, index) => (
            <li key={line} className={tone(index)}>
              <i />
              {line}
            </li>
          ))}
        </ol>
        <p className="turn">Turn empty journeys into earning opportunities.</p>
      </aside>
    </div>
  );
}
