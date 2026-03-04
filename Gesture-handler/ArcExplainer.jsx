import { useState } from "react";

const W = 320;
const H = 200;

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function QuadCurveViz({ cp, showBalls, label, fillColor, strokeColor }) {
  const x1 = 0, y1 = H - 40;
  const cx = cp[0], cy = cp[1];
  const x2 = W, y2 = H - 40;

  // Bezier point at t=0.5
  const bx = lerp(lerp(x1, cx, 0.5), lerp(cx, x2, 0.5), 0.5);
  const by = lerp(lerp(y1, cy, 0.5), lerp(cy, y2, 0.5), 0.5);

  const pathD = `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2} L ${x2} ${H} L ${x1} ${H} Z`;
  const curveOnly = `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;

  return (
    <svg width={W} height={H} style={{ background: "#1a1a2e", borderRadius: 12, display: "block" }}>
      {/* Grid */}
      {[0,40,80,120,160].map(y => (
        <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#ffffff10" strokeWidth={1} />
      ))}
      {[0,80,160,240,320].map(x => (
        <line key={x} x1={x} y1={0} x2={x} y2={H} stroke="#ffffff10" strokeWidth={1} />
      ))}

      {/* Y=0 line (top of canvas) */}
      <line x1={0} y1={0} x2={W} y2={0} stroke="#ffffff30" strokeWidth={1} strokeDasharray="4 4" />
      <text x={4} y={12} fill="#ffffff50" fontSize={10}>y = 0 (top of canvas)</text>

      {/* Filled shape */}
      <path d={pathD} fill={fillColor} opacity={0.85} />

      {/* Curve outline */}
      <path d={curveOnly} fill="none" stroke={strokeColor} strokeWidth={2.5} />

      {/* Control point helper lines */}
      {showBalls && (
        <>
          <line x1={x1} y1={y1} x2={cx} y2={cy} stroke="#facc15" strokeWidth={1} strokeDasharray="5 3" />
          <line x1={x2} y1={y2} x2={cx} y2={cy} stroke="#facc15" strokeWidth={1} strokeDasharray="5 3" />
          {/* Control point */}
          <circle cx={cx} cy={cy} r={7} fill="#facc15" />
          <text x={cx + 10} y={cy + 4} fill="#facc15" fontSize={11} fontWeight="bold">Control Point</text>
          <text x={cx + 10} y={cy + 16} fill="#facc1599" fontSize={9}>({Math.round(cx)}, {Math.round(cy)})</text>
        </>
      )}

      {/* Start / End points */}
      <circle cx={x1} cy={y1} r={5} fill="#60a5fa" />
      <text x={x1 + 6} y={y1 - 6} fill="#60a5fa" fontSize={10}>Start</text>
      <circle cx={x2} cy={y2} r={5} fill="#60a5fa" />
      <text x={x2 - 32} y={y2 - 6} fill="#60a5fa" fontSize={10}>End</text>

      {/* Peak dot */}
      <circle cx={bx} cy={by} r={4} fill="white" />
      <text x={bx - 16} y={by - 8} fill="white" fontSize={10}>Peak</text>

      {label && (
        <text x={W/2} y={H - 8} fill="white" fontSize={12} textAnchor="middle" fontWeight="bold">{label}</text>
      )}
    </svg>
  );
}

function Step({ number, title, children }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
        <div style={{
          width: 32, height: 32, borderRadius: "50%",
          background: "#E2136E", color: "white",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: "bold", fontSize: 16, flexShrink: 0
        }}>{number}</div>
        <h2 style={{ margin: 0, fontSize: 18, color: "#1a1a1a" }}>{title}</h2>
      </div>
      <div style={{ paddingLeft: 44 }}>{children}</div>
    </div>
  );
}

function Code({ children }) {
  return (
    <code style={{
      background: "#1a1a2e", color: "#facc15", padding: "2px 7px",
      borderRadius: 5, fontSize: 13, fontFamily: "monospace"
    }}>{children}</code>
  );
}

function Box({ color, children }) {
  return (
    <div style={{
      background: color || "#f0f4ff",
      borderRadius: 10, padding: "12px 16px",
      marginBottom: 12, fontSize: 14, lineHeight: 1.6
    }}>{children}</div>
  );
}

export default function ArcExplainer() {
  const [cpY, setCpY] = useState(-20);
  const [showBalls, setShowBalls] = useState(true);

  const cpX = W / 2;
  const arcH = 36;

  // bKash exact values scaled to viz
  const outerCP = [W / 2, -arcH * 0.6 * (H / 126)];
  const innerCP = [W / 2, (arcH - arcH * 0.55) * (H / 126)];

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", maxWidth: 640, margin: "0 auto", padding: 24 }}>
      <div style={{ background: "#E2136E", borderRadius: 14, padding: "16px 20px", marginBottom: 28, color: "white" }}>
        <h1 style={{ margin: 0, fontSize: 22 }}>🏹 The Arch Concept — Explained Simply</h1>
        <p style={{ margin: "6px 0 0", opacity: 0.9, fontSize: 14 }}>How SVG Q (Quadratic Bezier) curves work, step by step</p>
      </div>

      {/* STEP 1 */}
      <Step number={1} title="Think of it like a rubber band">
        <Box>
          Imagine you pin two nails on a table — one on the left, one on the right.
          You stretch a rubber band between them. It hangs <strong>straight</strong>.
          <br /><br />
          Now imagine someone <strong>pushes the middle of the rubber band</strong> upward with their finger.
          The rubber band bends into a smooth curve.
          <br /><br />
          👉 That "finger push point" is called the <strong>Control Point</strong>.
        </Box>
        <div style={{ background: "#f9f9f9", borderRadius: 10, padding: 12, fontFamily: "monospace", fontSize: 13, marginBottom: 8 }}>
          <span style={{ color: "#60a5fa" }}>Nail left</span> ──── <span style={{ color: "#facc15" }}>↑ finger push (Control Point)</span> ──── <span style={{ color: "#60a5fa" }}>Nail right</span>
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;╰────────────────╯ ← the curve
        </div>
      </Step>

      {/* STEP 2 */}
      <Step number={2} title="The SVG Q command">
        <Box>
          In SVG, this is written as:
          <br /><br />
          <Code>Q controlX controlY  endX endY</Code>
          <br /><br />
          <strong>Q</strong> = Quadratic curve<br />
          <strong>controlX, controlY</strong> = where the "finger" pulls the curve<br />
          <strong>endX, endY</strong> = where the curve ends
        </Box>
        <Box color="#fff3cd">
          🧠 The curve <strong>never actually touches the control point</strong>. It just gets pulled <em>toward</em> it — like a magnet.
        </Box>
      </Step>

      {/* STEP 3 */}
      <Step number={3} title="The coordinate system">
        <Box>
          SVG canvas works like this:
          <br /><br />
          • <Code>(0, 0)</Code> = <strong>top-left corner</strong><br />
          • X increases → going right<br />
          • Y increases ↓ going <strong>down</strong><br />
          • So <strong>negative Y = above the top of the canvas!</strong>
        </Box>
        <div style={{ background: "#1a1a2e", borderRadius: 10, padding: 14, fontFamily: "monospace", fontSize: 12, color: "white", lineHeight: 2 }}>
          <span style={{ color: "#60a5fa" }}>(0,0)</span> ───────────────── <span style={{ color: "#60a5fa" }}>(320,0)</span><br />
          &nbsp;&nbsp;│&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;← Y increases down →&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;│<br />
          &nbsp;&nbsp;│&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;│<br />
          <span style={{ color: "#60a5fa" }}>(0,200)</span> ─────────────── <span style={{ color: "#60a5fa" }}>(320,200)</span><br />
          <br />
          <span style={{ color: "#facc15" }}>↑ (160, -20) = ABOVE canvas top!</span>
        </div>
      </Step>

      {/* STEP 4 - Interactive */}
      <Step number={4} title="See it live — drag the control point">
        <Box>
          Move the slider to push the control point up or down.
          Watch how the curve changes!
        </Box>
        <div style={{ marginBottom: 12 }}>
          <label style={{ fontSize: 13, fontWeight: "bold" }}>
            Control Point Y = <span style={{ color: "#E2136E" }}>{cpY}</span>
            &nbsp;&nbsp;
            <span style={{ color: "#888", fontWeight: "normal" }}>
              {cpY < 0 ? "⬆ above canvas (strong arch)" : cpY < 80 ? "📐 gentle curve" : "⬇ droops down"}
            </span>
          </label>
          <input
            type="range" min={-80} max={160} value={cpY}
            onChange={e => setCpY(Number(e.target.value))}
            style={{ width: "100%", marginTop: 6, accentColor: "#E2136E" }}
          />
          <label style={{ fontSize: 13 }}>
            <input type="checkbox" checked={showBalls} onChange={e => setShowBalls(e.target.checked)} style={{ marginRight: 6 }} />
            Show control point & helper lines
          </label>
        </div>
        <QuadCurveViz
          cp={[cpX, cpY + 60]}
          showBalls={showBalls}
          fillColor="#E2136E"
          strokeColor="#ff88bb"
        />
        <div style={{ marginTop: 8, background: "#f0f4ff", borderRadius: 8, padding: "8px 12px", fontSize: 13, fontFamily: "monospace" }}>
          <Code>{"Q " + cpX + " " + (cpY + 60) + "  " + W + " " + (H - 40)}</Code>
        </div>
      </Step>

      {/* STEP 5 */}
      <Step number={5} title="The bKash OUTER_PATH (pink track)">
        <Box>
          This is the big pink arch at the very top. The control point is pushed
          <strong> above the canvas (negative Y)</strong> to make a wide, flat arch.
        </Box>
        <QuadCurveViz
          cp={outerCP}
          showBalls={true}
          fillColor="#f3c1d9"
          strokeColor="#E2136E"
          label="OUTER_PATH — control point ABOVE canvas"
        />
        <div style={{ marginTop: 10, background: "#1a1a2e", borderRadius: 8, padding: 12, fontSize: 12, fontFamily: "monospace", color: "white", lineHeight: 2 }}>
          <span style={{ color: "#60a5fa" }}>M 0 {126}</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;← start bottom-left<br />
          <span style={{ color: "#60a5fa" }}>L 0 {36}</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;← line up the left wall<br />
          <span style={{ color: "#facc15" }}>Q 160 -21.6  320 36</span>&nbsp;&nbsp;← curve! control is ABOVE top<br />
          <span style={{ color: "#60a5fa" }}>L 320 {126}</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;← line down the right wall<br />
          <span style={{ color: "#60a5fa" }}>Z</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;← close the shape
        </div>
      </Step>

      {/* STEP 6 */}
      <Step number={6} title="The bKash INNER_PATH (magenta button)">
        <Box>
          This sits <strong>on top</strong> of the pink arch. Its control point is
          <strong> inside</strong> the canvas (positive Y), so the arch is gentler/flatter.
          It covers the lower portion of the pink shape.
        </Box>
        <QuadCurveViz
          cp={innerCP}
          showBalls={true}
          fillColor="#E2136E"
          strokeColor="#ff3d8f"
          label="INNER_PATH — control point INSIDE canvas"
        />
        <div style={{ marginTop: 10, background: "#1a1a2e", borderRadius: 8, padding: 12, fontSize: 12, fontFamily: "monospace", color: "white", lineHeight: 2 }}>
          <span style={{ color: "#60a5fa" }}>M 0 38</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;← start slightly below arcH<br />
          <span style={{ color: "#facc15" }}>Q 160 16.2  320 38</span>&nbsp;&nbsp;&nbsp;← gentle curve, control INSIDE<br />
          <span style={{ color: "#60a5fa" }}>L 320 126</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;← right wall down<br />
          <span style={{ color: "#60a5fa" }}>L 0 126</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;← bottom edge<br />
          <span style={{ color: "#60a5fa" }}>Z</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;← close
        </div>
      </Step>

      {/* STEP 7 */}
      <Step number={7} title="Why two shapes? The layering trick">
        <Box>
          They stack on top of each other. The pink rim you see is just the part of
          OUTER_PATH that isn't covered by INNER_PATH — like putting a magenta sticker
          on top of a pink poster. No masking needed!
        </Box>
        <svg width={W} height={140} style={{ background: "#1a1a2e", borderRadius: 12, display: "block" }}>
          {/* Outer */}
          <path d={`M 0 126 L 0 36 Q 160 14 320 36 L 320 126 Z`} fill="#f3c1d9" />
          {/* Inner */}
          <path d={`M 0 42 Q 160 26 320 42 L 320 126 L 0 126 Z`} fill="#E2136E" />
          {/* Labels */}
          <text x={14} y={54} fill="#E2136E" fontSize={11} fontWeight="bold">← pink rim visible here</text>
          <text x={W/2} y={95} fill="white" fontSize={12} textAnchor="middle" fontWeight="bold">Magenta button body</text>
          <text x={W/2} y={130} fill="#ffffff80" fontSize={10} textAnchor="middle">Two shapes layered = seamless result</text>
        </svg>
      </Step>

      <div style={{ background: "#f0fdf4", borderRadius: 12, padding: 16, border: "1px solid #86efac" }}>
        <strong>✅ Summary in one sentence:</strong>
        <br /><br />
        The <Code>Q</Code> command draws a smooth curve between two points, pulled toward a control point —
        push the control point <strong>above the canvas</strong> for a tall arch,
        keep it <strong>inside</strong> for a flatter one.
        Stack two such shapes to create the bKash arc + button effect.
      </div>
    </div>
  );
}
