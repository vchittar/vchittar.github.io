// Architecture diagrams for the reconcile-comics write-up. Plain inline SVG, no dependencies.

const C = {
  fill: "#141414",
  stroke: "#404040",
  title: "#fafafa",
  sub: "#a3a3a3",
  muted: "#737373",
  accent: "#4ade80",
  warn: "#f59e0b",
};

type Variant = "default" | "accent" | "warn" | "solid";

function Box({
  x,
  y,
  w,
  h,
  title,
  sub = [],
  variant = "default",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string[];
  variant?: Variant;
}) {
  const stroke = variant === "accent" || variant === "solid" ? C.accent : variant === "warn" ? C.warn : C.stroke;
  const fill = variant === "solid" ? "rgba(74,222,128,0.12)" : C.fill;
  const lineH = 16;
  const blockH = 17 + sub.length * lineH;
  const top = y + (h - blockH) / 2 + 13;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={fill} stroke={stroke} strokeWidth={1.25} />
      <text x={x + w / 2} y={top} textAnchor="middle" fill={C.title} fontSize={14} fontWeight={600}>
        {title}
      </text>
      {sub.map((s, i) => (
        <text key={s} x={x + w / 2} y={top + 18 + i * lineH} textAnchor="middle" fill={C.sub} fontSize={12}>
          {s}
        </text>
      ))}
    </g>
  );
}

function Markers({ id }: { id: string }) {
  const m = (name: string, color: string) => (
    <marker
      id={`${id}-${name}`}
      viewBox="0 0 10 10"
      refX="9"
      refY="5"
      markerWidth="7"
      markerHeight="7"
      orient="auto-start-reverse"
    >
      <path d="M0,0 L10,5 L0,10 z" fill={color} />
    </marker>
  );
  return (
    <defs>
      {m("n", C.muted)}
      {m("a", C.accent)}
      {m("w", C.warn)}
    </defs>
  );
}

function Line({
  d,
  id,
  kind = "n",
  dashed = false,
  arrow = true,
}: {
  d: string;
  id: string;
  kind?: "n" | "a" | "w";
  dashed?: boolean;
  arrow?: boolean;
}) {
  const color = kind === "a" ? C.accent : kind === "w" ? C.warn : C.muted;
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={1.5}
      strokeDasharray={dashed ? "5 4" : undefined}
      markerEnd={arrow ? `url(#${id}-${kind})` : undefined}
    />
  );
}

function Label({ x, y, children, color = C.muted, anchor = "middle" }: { x: number; y: number; children: string; color?: string; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fill={color} fontSize={11.5} fontFamily="var(--font-mono), monospace">
      {children}
    </text>
  );
}

export function Figure({ caption, children }: { caption: string; children: React.ReactNode }) {
  return (
    <figure className="my-8">
      <div className="overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-950 p-4">
        <div className="min-w-[640px]">{children}</div>
      </div>
      <figcaption className="mt-3 text-center text-sm text-neutral-500">{caption}</figcaption>
    </figure>
  );
}

/** 1. Where everything runs and how the pieces talk to each other. */
export function SystemDiagram() {
  const id = "sys";
  return (
    <svg viewBox="0 0 760 520" className="h-auto w-full" role="img" aria-labelledby="sys-title">
      <title id="sys-title">
        System architecture: a self-hosted runner on the NAS runs read-only jobs and guarded tools against Komga, CLU and
        a local GCD database; reports go to GitHub, where Claude Code and I review them and approve changes.
      </title>
      <Markers id={id} />

      {/* NAS boundary */}
      <rect x={10} y={30} width={490} height={440} rx={12} fill="none" stroke="#2a2a2a" strokeDasharray="6 5" />
      <Label x={22} y={22} anchor="start" color={C.sub}>
        NAS · SELF-HOSTED
      </Label>

      <Box x={30} y={50} w={450} h={56} title="Self-hosted GitHub Actions runner" sub={["8 scheduled workflows · systemd service + watchdog"]} />
      <Line id={id} d="M137 106 V134" />
      <Line id={id} d="M372 106 V134" />

      <Box x={30} y={136} w={215} h={84} title="Read-only jobs" sub={["reconcile · audits · dashboard", "sandboxed: cannot write"]} />
      <Box x={265} y={136} w={215} h={84} variant="accent" title="Guarded tools" sub={["apply · rename · read-list repair", "run only on approved IDs"]} />

      {/* read bus */}
      <Line id={id} dashed arrow={false} d="M137 220 V245 M95 245 H520" />
      <Line id={id} dashed d="M95 245 V278" />
      <Line id={id} dashed d="M250 245 V278" />
      <Line id={id} dashed d="M410 245 V278" />
      {/* write bus */}
      <Line id={id} kind="a" arrow={false} d="M372 220 V262 H115" />
      <Line id={id} kind="a" d="M115 262 V278" />
      <Line id={id} kind="a" d="M270 262 V278" />

      <Box x={30} y={280} w={140} h={74} title="Komga" sub={["reader · reading lists", "SQLite + API"]} />
      <Box x={185} y={280} w={140} h={74} title="CLU" sub={["tracks issues", "downloads · files"]} />
      <Box x={340} y={280} w={140} h={74} title="GCD" sub={["local database", "who reprints what"]} />

      <Line id={id} d="M100 354 V388" />
      <Line id={id} d="M255 354 V388" />
      <Box x={30} y={390} w={450} h={60} title="Comic library files" sub={["CBZ archives on the NAS volume"]} />

      {/* right column */}
      <Box x={540} y={50} w={210} h={76} title="GitHub repo" sub={["reports · dashboard", "state · tests · SKILL.md"]} />
      <Line id={id} d="M480 78 H538" />
      <Label x={510} y={71}>push</Label>

      <Line id={id} d="M645 126 V168" />
      <Label x={652} y={152} anchor="start">reads</Label>

      <Box x={540} y={170} w={210} h={100} variant="accent" title="Claude Code + me" sub={["SKILL.md ground rules", "Claude researches + proposes", "I approve exact IDs"]} />
      <Line id={id} kind="a" d="M540 200 H482" />
      <Label x={511} y={193} color={C.accent}>approve</Label>

      <Line id={id} dashed d="M520 245 V355 H538" />
      <Label x={526} y={300} anchor="start">lookups</Label>
      <Box x={540} y={310} w={210} h={100} title="External metadata" sub={["ComicVine API", "Metron API", "LoCG / CBRO reading orders"]} />

      {/* legend */}
      <g transform="translate(30 498)">
        <path d="M0 0 H28" stroke={C.muted} strokeWidth={1.5} strokeDasharray="5 4" />
        <Label x={36} y={4} anchor="start">read only</Label>
        <path d="M130 0 H158" stroke={C.accent} strokeWidth={1.5} />
        <Label x={166} y={4} anchor="start" color={C.accent}>writes, only after approval</Label>
        <path d="M380 0 H408" stroke={C.muted} strokeWidth={1.5} />
        <Label x={416} y={4} anchor="start">control / data flow</Label>
      </g>
    </svg>
  );
}

/** 2. The guarded apply step: every mutation has a check before it and a rollback behind it. */
export function ApplyDiagram() {
  const id = "apply";
  const W = 160;
  const xs = [20, 210, 400, 590];
  return (
    <svg viewBox="0 0 760 340" className="h-auto w-full" role="img" aria-labelledby="apply-title">
      <title id="apply-title">
        Guarded apply: approved ID, live re-check, snapshot, mark in CLU, repoint reading lists, delete, post-check, applied.
        A failure at any mutation rolls everything back; a changed hash or the freeze flag refuses before anything is touched.
      </title>
      <Markers id={id} />

      {/* refusals */}
      <Label x={xs[0] + W / 2} y={20} color={C.warn}>FREEZE flag → refuse</Label>
      <Line id={id} kind="w" dashed arrow={false} d={`M${xs[0] + W / 2} 48 V28`} />
      <Label x={xs[1] + W / 2} y={20} color={C.warn}>hash changed → refuse</Label>
      <Line id={id} kind="w" dashed arrow={false} d={`M${xs[1] + W / 2} 48 V28`} />

      {/* row 1 */}
      <Box x={xs[0]} y={50} w={W} h={64} variant="accent" title="Approved ID" sub={["I named this exact item"]} />
      <Box x={xs[1]} y={50} w={W} h={64} title="Live re-check" sub={["sealed hashes unchanged?"]} />
      <Box x={xs[2]} y={50} w={W} h={64} title="Snapshot" sub={["reading lists + CLU state"]} />
      <Box x={xs[3]} y={50} w={W} h={64} title="Mark in CLU" sub={["never re-downloaded"]} />
      <Line id={id} d={`M${xs[0] + W} 82 H${xs[1] - 2}`} />
      <Line id={id} d={`M${xs[1] + W} 82 H${xs[2] - 2}`} />
      <Line id={id} d={`M${xs[2] + W} 82 H${xs[3] - 2}`} />
      <Line id={id} d={`M${xs[3] + W / 2} 114 V148`} />

      {/* row 2, right to left */}
      <Box x={xs[3]} y={150} w={W} h={64} title="Repoint lists" sub={["chronology preserved"]} />
      <Box x={xs[2]} y={150} w={W} h={64} title="Delete file" sub={["deleted outright"]} />
      <Box x={xs[1]} y={150} w={W} h={64} title="Post-check" sub={["verify Komga + CLU"]} />
      <Box x={xs[0]} y={150} w={W} h={64} variant="solid" title="Applied ✓" sub={["report updated + pushed"]} />
      <Line id={id} d={`M${xs[3]} 182 H${xs[2] + W + 2}`} />
      <Line id={id} d={`M${xs[2]} 182 H${xs[1] + W + 2}`} />
      <Line id={id} d={`M${xs[1]} 182 H${xs[0] + W + 2}`} />

      {/* failures */}
      <Line id={id} kind="w" dashed d={`M${xs[3] + W / 2} 214 V264`} />
      <Line id={id} kind="w" dashed d={`M${xs[2] + W / 2} 214 V264`} />
      <Line id={id} kind="w" dashed d={`M${xs[1] + W / 2} 214 V264`} />
      <Label x={xs[1] + W / 2 + 8} y={244} anchor="start" color={C.warn}>any failure</Label>
      <Box x={xs[1]} y={266} w={xs[3] + W - xs[1]} h={58} variant="warn" title="Rollback" sub={["restore the snapshot · undo the CLU mark · restore reading lists"]} />
    </svg>
  );
}

/** 3. How the project grows: every finding becomes a rule, a test and an audit check. */
export function RuleLoopDiagram() {
  const id = "loop";
  const W = 160;
  const xs = [20, 210, 400, 590];
  const steps: [string, string[]][] = [
    ["New finding", ["an incident or surprise"]],
    ["Written rule", ["dated, in SKILL.md"]],
    ["Tested code", ["guard + targeted test"]],
    ["Daily audit check", ["runs every day"]],
  ];
  return (
    <svg viewBox="0 0 760 150" className="h-auto w-full" role="img" aria-labelledby="loop-title">
      <title id="loop-title">
        The improvement loop: a new finding becomes a written rule in SKILL.md, then tested code, then a daily audit
        check, which surfaces the next finding.
      </title>
      <Markers id={id} />
      {steps.map(([t, s], i) => (
        <Box key={t} x={xs[i]} y={16} w={W} h={64} title={t} sub={s} variant={i === 1 ? "accent" : "default"} />
      ))}
      <Line id={id} d={`M${xs[0] + W} 48 H${xs[1] - 2}`} />
      <Line id={id} d={`M${xs[1] + W} 48 H${xs[2] - 2}`} />
      <Line id={id} d={`M${xs[2] + W} 48 H${xs[3] - 2}`} />
      <Line id={id} dashed d={`M${xs[3] + W / 2} 80 V118 H${xs[0] + W / 2} V82`} />
      <Label x={380} y={136}>the audit surfaces the next finding</Label>
    </svg>
  );
}
