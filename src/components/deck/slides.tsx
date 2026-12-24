import { useEffect, useState } from "react";
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Mark } from "@/components/deck/mark";
import { ReturnMap } from "@/components/deck/return-map";

const STEPS = [
  "Business requests transportation.",
  "Platform finds suitable trucks.",
  "System matches compatible cargo.",
  "Transporter accepts the booking.",
  "Delivery is tracked and return cargo is identified.",
];

const MILES = ["8%", "28%", "48%", "68%", "88%"];

const BAYS = [
  { name: "Business A", share: 40, hint: "Outbound cartons" },
  { name: "Business B", share: 35, hint: "Packaged parts" },
  { name: "Business C", share: 25, hint: "Scheduled crates" },
];

const STREAMS = [
  { name: "Freight booking commission", detail: "8–12% of matched freight", width: "100%" },
  { name: "Shared-load coordination", detail: "Fee for assembling a compatible trailer", width: "72%" },
  { name: "Fleet subscriptions", detail: "Transporters who want steady matches", width: "58%" },
  { name: "Premium tracking", detail: "A closer view of the journey", width: "42%" },
  { name: "Corporate logistics contracts", detail: "Recurring volume as trust grows", width: "80%" },
];

const IMPACTS = [
  "Fewer avoidable empty journeys.",
  "Better use of truck capacity.",
  "More earning opportunities for transporters.",
  "Potentially lower transport costs.",
  "More efficient logistics.",
];

const YEARS = [
  { year: "Year 1", text: "Pilot operation." },
  { year: "Year 2", text: "Expand business and transporter network." },
  { year: "Year 3", text: "Build a wider national freight network." },
];

const CHART = [
  { name: "Commission", value: 3, tone: "var(--color-green)" },
  { name: "Other", value: 0.4, tone: "var(--color-blue)" },
  { name: "Expenses", value: 1.6, tone: "var(--color-cost)" },
  { name: "Profit", value: 1.8, tone: "var(--color-green)" },
];

function useCount(target: number, duration = 1100) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setValue(target);
      return;
    }
    let frame = 0;
    const started = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - started) / duration);
      const eased = 1 - (1 - t) ** 3;
      setValue(target * eased);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [duration, target]);
  return value;
}

function useReduceMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduce(query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);
  return reduce;
}

function money(value: number, digits = 0) {
  return `PKR ${Math.round(value).toLocaleString("en-US")}${digits ? "" : ""}`;
}

function SlideHook() {
  return (
    <section className="slide slide-hook" aria-label="The hook">
      <img
        className="bleed"
        src="/media/hero.jpg"
        alt="A freight truck travelling a Pakistani highway at night"
      />
      <div className="shade shade-hook" />
      <div className="slide-body hook-copy">
        <p className="kicker rise d1">Punjab Colleges · Dream to Reality</p>
        <h1 className="hook-title">
          <span>Loadshare</span>
          <span>360</span>
        </h1>
        <p className="tag rise d3">Don't move empty. Move smart.</p>
        <p className="ask rise d4">What if every truck could earn on its journey back?</p>
        <p className="hint rise d5">Space or arrow keys to advance</p>
      </div>
      <svg className="hook-route" viewBox="0 0 1200 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 64 C 180 64 260 18 460 28 S 780 78 1200 26" />
        <path className="hook-live" d="M0 64 C 180 64 260 18 460 28 S 780 78 1200 26" />
      </svg>
    </section>
  );
}

function SlideProblem() {
  return (
    <section className="slide slide-problem" aria-label="The problem">
      <div className="slide-body">
        <div className="problem-grid">
          <figure className="panel">
            <img src="/media/loaded.jpg" alt="Loaded truck travelling from Karachi toward Lahore" />
            <figcaption>
              <em>01</em>
              <strong>Karachi → Lahore</strong>
              <span>Carrying cargo</span>
            </figcaption>
          </figure>
          <figure className="panel">
            <img src="/media/empty.jpg" alt="The same truck returning with an empty trailer" />
            <figcaption>
              <em>02</em>
              <strong>The return</strong>
              <span>Same truck. Empty.</span>
            </figcaption>
            <div className="seek">
              <img src="/media/dock.jpg" alt="A business in Lahore searching for transport" />
              <p>Meanwhile in Lahore, a business is searching for transport toward Karachi.</p>
            </div>
          </figure>
          <div className="gap-mark" aria-hidden="true">
            <span />
          </div>
          <svg className="problem-routes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M12 58 C 34 58 46 30 78 28" />
            <path d="M78 72 C 58 64 46 46 22 40" />
          </svg>
        </div>
        <ul className="statements">
          <li>Empty trucks waste earning opportunities.</li>
          <li>Unused capacity increases transportation costs.</li>
          <li>Businesses struggle to find suitable transport.</li>
        </ul>
      </div>
    </section>
  );
}

function SlideIdea() {
  return (
    <section className="slide slide-idea" aria-label="The big idea">
      <div className="slide-body">
        <p className="kicker">The big idea</p>
        <div className="net">
          <svg className="net-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M26 22 C 34 22 36 50 41 50" />
            <path d="M26 50 H 41" />
            <path d="M26 78 C 34 78 36 50 41 50" />
            <path d="M59 50 C 66 50 68 22 74 22" />
            <path d="M59 50 H 74" />
            <path d="M59 50 C 66 50 68 78 74 78" />
            <circle className="packet" r="1.15">
              <animateMotion dur="2.6s" repeatCount="indefinite" path="M26 50 H 74" />
            </circle>
          </svg>
          <article className="node node-b1">
            <small>Business</small>
            <strong>Textile exporter</strong>
          </article>
          <article className="node node-b2">
            <small>Business</small>
            <strong>Food distributor</strong>
          </article>
          <article className="node node-b3">
            <small>Business</small>
            <strong>Parts supplier</strong>
          </article>
          <article className="node node-hub">
            <Mark />
            <strong>Loadshare 360</strong>
            <small>Demand matched to capacity</small>
          </article>
          <article className="node node-t1">
            <small>Available truck</small>
            <strong>Corridor run</strong>
          </article>
          <article className="node node-t2">
            <small>Available truck</small>
            <strong>Return leg</strong>
          </article>
          <article className="node node-t3">
            <small>Available truck</small>
            <strong>Open bay</strong>
          </article>
        </div>
        <p className="manifesto">
          <span>We don't need more trucks.</span>
          <span>We need smarter use of existing trucks.</span>
        </p>
      </div>
    </section>
  );
}

function SlideAi() {
  return (
    <section className="slide slide-ai" aria-label="Returnload AI">
      <div className="slide-body">
        <ReturnMap />
      </div>
    </section>
  );
}

function Bay({ name, share, hint, delay }: { name: string; share: number; hint: string; delay: string }) {
  const value = useCount(share, 1200);
  return (
    <article className="bay" style={{ animationDelay: delay }}>
      <div className="bay-top">
        <strong>{name}</strong>
        <em>{Math.round(value)}%</em>
      </div>
      <div className="bay-track" aria-hidden="true">
        <i style={{ ["--target" as string]: `${share}%`, animationDelay: delay }} />
      </div>
      <span>{hint}</span>
    </article>
  );
}

function SlideShare() {
  return (
    <section className="slide slide-share" aria-label="One truck, three businesses">
      <div className="slide-body">
        <div className="share">
          <figure className="truck-shot">
            <img src="/media/truck.jpg" alt="Side view of a long-haul freight truck" />
            <div className="truck-bays" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
          </figure>
          <div className="share-copy">
            <p className="kicker">Shared capacity</p>
            <h2>One truck. Three businesses.</h2>
            <div className="bays">
              {BAYS.map((bay, index) => (
                <Bay key={bay.name} {...bay} delay={`${0.15 + index * 0.18}s`} />
              ))}
            </div>
            <p className="pay">Pay for the space you need. Not the entire truck.</p>
            <p className="quiet">
              Cargo must be compatible in weight, dimensions, handling, and delivery schedule.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function SlideHow() {
  const reduce = useReduceMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setStep((current) => (current + 1) % STEPS.length), 2600);
    return () => window.clearInterval(id);
  }, [reduce]);

  return (
    <section className="slide slide-how" aria-label="How it works">
      <div className="slide-body">
        <p className="kicker">How it works</p>
        {reduce ? (
          <ol className="steps-static">
            {STEPS.map((line, index) => (
              <li key={line}>
                <em>{index + 1}</em>
                {line}
              </li>
            ))}
          </ol>
        ) : (
          <>
            <div className="step-hero" key={step}>
              <em>{String(step + 1).padStart(2, "0")}</em>
              <h2>{STEPS[step]}</h2>
            </div>
            <div className="road" aria-hidden="true">
              <div className="road-line" />
              <div className="truck-pip" style={{ left: MILES[step] }} />
              {STEPS.map((line, index) => (
                <div key={line} className={index === step ? "mile on" : "mile"} style={{ left: MILES[index] }}>
                  <i>{index + 1}</i>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function SlideModel() {
  const lakh = useCount(35.5, 1300);
  return (
    <section className="slide slide-model" aria-label="The business model">
      <div className="slide-body">
        <div className="model">
          <div className="invest">
            <p className="kicker">Startup investment</p>
            <p className="lakh">
              <small>PKR</small>
              <strong>{lakh.toFixed(1)}</strong>
              <small>lakh</small>
            </p>
            <p className="quiet">
              The company initially partners with existing truck owners instead of purchasing its own
              fleet.
            </p>
          </div>
          <ol className="streams">
            {STREAMS.map((stream) => (
              <li key={stream.name}>
                <div>
                  <strong>{stream.name}</strong>
                  <span>{stream.detail}</span>
                </div>
                <div className="stream-track" aria-hidden="true">
                  <i style={{ ["--target" as string]: stream.width }} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function SlideNumbers() {
  const shipments = useCount(300, 1000);
  const average = useCount(100000, 1200);
  const freight = useCount(30_000_000, 1400);
  const commission = useCount(3_000_000, 1300);
  const other = useCount(400_000, 1100);
  const revenue = useCount(3_400_000, 1400);
  const expenses = useCount(1_600_000, 1200);
  const profit = useCount(1_800_000, 1400);

  return (
    <section className="slide slide-numbers" aria-label="The numbers">
      <div className="slide-body">
        <div className="numbers-head">
          <div>
            <p className="kicker">Illustrative month</p>
            <h2>The numbers.</h2>
          </div>
          <p className="assume">
            {Math.round(shipments)} shipments · average freight {money(average)}
          </p>
        </div>
        <div className="compare">
          <article className="stat stat-blue">
            <strong>PKR {(freight / 1_000_000).toFixed(1)} million</strong>
            <span>Freight transaction value</span>
            <em>Not company revenue</em>
          </article>
          <article className="stat stat-green">
            <strong>PKR {(revenue / 1_000_000).toFixed(1)} million</strong>
            <span>Total company revenue</span>
            <em>What the platform keeps</em>
          </article>
        </div>
        <div className="metrics">
          <article>
            <strong>PKR {(commission / 1_000_000).toFixed(1)}M</strong>
            <span>Commission revenue</span>
          </article>
          <article>
            <strong>{money(other)}</strong>
            <span>Other revenue</span>
          </article>
          <article>
            <strong>PKR {(expenses / 1_000_000).toFixed(1)}M</strong>
            <span>Operating expenses</span>
          </article>
          <article className="profit">
            <strong>PKR {(profit / 1_000_000).toFixed(1)}M</strong>
            <span>Estimated operating profit</span>
          </article>
        </div>
        <div className="chart-row">
          <p className="quiet">Platform economics only. The PKR 30 million freight value is excluded so the chart stays readable.</p>
          <div className="chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CHART} barCategoryGap="28%">
                <XAxis
                  dataKey="name"
                  tick={{ fill: "var(--color-muted)", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 4]}
                  tick={{ fill: "var(--color-muted)", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  width={28}
                />
                <Tooltip
                  formatter={(value) => {
                    const amount = typeof value === "number" ? value : Number(value ?? 0);
                    return [`PKR ${amount.toFixed(1)} million`, "Amount"];
                  }}
                  contentStyle={{
                    background: "var(--color-navy-2)",
                    border: "1px solid var(--color-line)",
                    borderRadius: 12,
                    color: "var(--color-ink)",
                  }}
                  cursor={{ fill: "var(--color-navy-3)" }}
                />
                <Bar dataKey="value" radius={[8, 8, 0, 0]} maxBarSize={56} isAnimationActive>
                  {CHART.map((row) => (
                    <Cell key={row.name} fill={row.tone} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <p className="disclaimer">Illustrative assumptions for this pitch. Not guaranteed results.</p>
      </div>
    </section>
  );
}

function SlideImpact() {
  return (
    <section className="slide slide-impact" aria-label="Impact and future">
      <img
        className="bleed"
        src="/media/network.jpg"
        alt="Freight trucks moving across connected highways at dusk"
      />
      <div className="shade shade-impact" />
      <div className="slide-body impact-layout">
        <div>
          <p className="kicker">Intended impact</p>
          <h2>Density first. Then the map.</h2>
          <ul className="impacts">
            {IMPACTS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <ol className="years">
          {YEARS.map((item) => (
            <li key={item.year}>
              <b>{item.year}</b>
              <span>{item.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function SlideFinale() {
  return (
    <section className="slide slide-finale" aria-label="The close">
      <img
        className="bleed"
        src="/media/sunrise.jpg"
        alt="A fleet of freight trucks on a highway at sunrise"
      />
      <div className="shade shade-finale" />
      <div className="slide-body finale-copy">
        <Mark className="mark mark-finale" />
        <h2 className="finale-name">
          <span>Loadshare</span>
          <span>360</span>
        </h2>
        <p className="tag">Don't move empty. Move smart.</p>
        <p className="one-line">One truck. Multiple opportunities. Smarter transportation.</p>
        <p className="creed">
          <span>We are not building another trucking company.</span>
          <span>We are building a smarter way to move the world.</span>
        </p>
        <p className="thanks">Thank you.</p>
      </div>
    </section>
  );
}

const SLIDES = [
  SlideHook,
  SlideProblem,
  SlideIdea,
  SlideAi,
  SlideShare,
  SlideHow,
  SlideModel,
  SlideNumbers,
  SlideImpact,
  SlideFinale,
];

export function SlideView({ index, dir }: { index: number; dir: 1 | -1 }) {
  const Slide = SLIDES[index] ?? SlideHook;
  return (
    <div className={dir === 1 ? "slide-frame from-right" : "slide-frame from-left"}>
      <Slide />
    </div>
  );
}
