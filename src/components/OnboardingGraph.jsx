import { useState, useEffect, useRef } from "react";

const STYLE_ID = "mr-graph-v2-keyframes";
function injectKeyframes() {
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = `
    @keyframes mrg-fadeUp {
      from { opacity: 0; transform: translateY(16px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes mrg-drawLine {
      to { stroke-dashoffset: 0; }
    }
    @keyframes mrg-fillIn {
      to { opacity: 1; }
    }
    @keyframes mrg-dotPulse {
      0%, 100% { r: 4; }
      50%      { r: 6; }
    }
    @keyframes mrg-labelIn {
      from { opacity: 0; transform: translateX(6px); }
      to   { opacity: 1; transform: translateX(0); }
    }
    @keyframes mrg-countUp {
      from { opacity: 0; transform: scale(0.7); }
      to   { opacity: 1; transform: scale(1); }
    }
    @keyframes mrg-shimmer {
      0%   { transform: translateX(-100%); }
      100% { transform: translateX(200%); }
    }
  `;
  document.head.appendChild(style);
}

export default function OnboardingGraph({ onContinue }) {
  const [phase, setPhase] = useState(0);
  // phase 0 = nothing, 1 = title in, 2 = lines drawing, 3 = labels + stat

  useEffect(() => {
    injectKeyframes();
    const t1 = setTimeout(() => setPhase(1), 100);
    const t2 = setTimeout(() => setPhase(2), 600);
    const t3 = setTimeout(() => setPhase(3), 2800);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  const W = 300;
  const H = 180;
  const padL = 8;
  const padR = 8;
  const padT = 10;
  const padB = 10;

  // Grid lines (y values as % from top)
  const gridYs = [0.15, 0.45, 0.75];

  // Green: starts mid, curves up strongly
  const gStartX = padL;
  const gStartY = H * 0.55;
  const gEndX = W - padR;
  const gEndY = H * 0.08;
  const greenPath = `M${gStartX},${gStartY} C${W*0.3},${H*0.5} ${W*0.65},${H*0.15} ${gEndX},${gEndY}`;
  const greenArea = `${greenPath} L${gEndX},${H-padB} L${gStartX},${H-padB} Z`;

  // Red: starts same point, slight bump then falls
  const rEndX = W - padR;
  const rEndY = H * 0.82;
  const redPath = `M${gStartX},${gStartY} C${W*0.25},${H*0.48} ${W*0.5},${H*0.58} ${W*0.7},${H*0.68} C${W*0.82},${H*0.74} ${W*0.92},${H*0.78} ${rEndX},${rEndY}`;
  const redArea = `${redPath} L${rEndX},${H-padB} L${gStartX},${H-padB} Z`;

  const LINE_LEN = 520;

  const fadeUp = (delay, duration = 0.5) => ({
    animation: phase >= 1 ? `mrg-fadeUp ${duration}s cubic-bezier(0.22,1.2,0.36,1) ${delay}s both` : "none",
    opacity: 0,
  });

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0A0A0F",
      display: "flex",
      flexDirection: "column",
      fontFamily: "'Outfit', sans-serif",
      padding: "0 24px",
      paddingTop: 72,
      paddingBottom: 110,
    }}>

      {/* Title */}
      <div style={{ marginBottom: 6, ...fadeUp(0) }}>
        <h1 style={{
          fontSize: 30,
          fontWeight: 800,
          color: "#F0F0F5",
          margin: 0,
          lineHeight: 1.15,
          letterSpacing: "-0.03em",
        }}>
          Tracking macros<br />
          <span style={{ color: "#FF1744" }}>changes everything</span>
        </h1>
      </div>

      {/* Subtitle */}
      <p style={{
        ...fadeUp(0.1),
        color: "#666680",
        fontSize: 14,
        margin: "10px 0 0 0",
        lineHeight: 1.5,
        fontWeight: 400,
      }}>
        People who track consistently reach their goals faster — and actually keep them.
      </p>

      {/* Graph Card */}
      <div style={{
        ...fadeUp(0.2, 0.6),
        background: "#13131C",
        borderRadius: 20,
        border: "1px solid rgba(255,255,255,0.05)",
        padding: "20px 16px 16px",
        marginTop: 28,
        position: "relative",
        overflow: "hidden",
      }}>

        {/* Card shimmer on load */}
        {phase === 2 && (
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.03) 50%, transparent 60%)",
            animation: "mrg-shimmer 1.2s ease forwards",
            pointerEvents: "none",
          }} />
        )}

        {/* Legend */}
        <div style={{ display: "flex", gap: 18, marginBottom: 14 }}>
          {[
            { color: "#00E676", label: "Tracks macros" },
            { color: "#FF4444", label: "Doesn't track" },
          ].map(({ color, label }) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 24, height: 2.5, borderRadius: 2, background: color }} />
              <span style={{ fontSize: 11, color, fontFamily: "'JetBrains Mono', monospace", fontWeight: 600, letterSpacing: "0.02em" }}>
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* SVG */}
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ overflow: "visible", display: "block" }}>
          <defs>
            <linearGradient id="gGreen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00E676" stopOpacity={0.2} />
              <stop offset="100%" stopColor="#00E676" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gRed" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF4444" stopOpacity={0.12} />
              <stop offset="100%" stopColor="#FF4444" stopOpacity={0} />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {gridYs.map((pct, i) => (
            <line
              key={i}
              x1={0} y1={H * pct}
              x2={W} y2={H * pct}
              stroke="rgba(255,255,255,0.04)"
              strokeWidth={1}
              strokeDasharray="4 6"
            />
          ))}

          {/* Area fills */}
          <path
            d={greenArea}
            fill="url(#gGreen)"
            opacity={0}
            style={phase >= 2 ? { animation: "mrg-fillIn 0.8s ease 1.8s forwards" } : {}}
          />
          <path
            d={redArea}
            fill="url(#gRed)"
            opacity={0}
            style={phase >= 2 ? { animation: "mrg-fillIn 0.8s ease 1.9s forwards" } : {}}
          />

          {/* Green line */}
          <path
            d={greenPath}
            fill="none"
            stroke="#00E676"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeDasharray={LINE_LEN}
            strokeDashoffset={phase >= 2 ? 0 : LINE_LEN}
            style={{ transition: phase >= 2 ? "stroke-dashoffset 2s cubic-bezier(0.4,0,0.2,1) 0.1s" : "none" }}
          />

          {/* Red line */}
          <path
            d={redPath}
            fill="none"
            stroke="#FF4444"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeDasharray={LINE_LEN}
            strokeDashoffset={phase >= 2 ? 0 : LINE_LEN}
            style={{ transition: phase >= 2 ? "stroke-dashoffset 2s cubic-bezier(0.4,0,0.2,1) 0.2s" : "none" }}
          />

          {/* Start dot */}
          <circle
            cx={gStartX} cy={gStartY} r={3.5}
            fill="#1C1C28"
            stroke="#55556A"
            strokeWidth={1.5}
            opacity={phase >= 2 ? 1 : 0}
            style={{ transition: "opacity 0.3s ease 0.1s" }}
          />

          {/* Green end dot */}
          <circle
            cx={gEndX} cy={gEndY} r={4}
            fill="#00E676"
            opacity={phase >= 3 ? 1 : 0}
            style={{
              transition: "opacity 0.3s ease",
              animation: phase >= 3 ? "mrg-dotPulse 2s ease-in-out infinite" : "none",
            }}
          />

          {/* Red end dot */}
          <circle
            cx={rEndX} cy={rEndY} r={4}
            fill="#FF4444"
            opacity={phase >= 3 ? 1 : 0}
            style={{
              transition: "opacity 0.3s ease 0.1s",
              animation: phase >= 3 ? "mrg-dotPulse 2s ease-in-out 0.3s infinite" : "none",
            }}
          />

          {/* Green label */}
          {phase >= 3 && (
            <text
              x={gEndX - 6}
              y={gEndY - 10}
              fill="#00E676"
              fontSize={10}
              fontFamily="'JetBrains Mono', monospace"
              fontWeight={700}
              textAnchor="end"
              style={{ animation: "mrg-labelIn 0.4s cubic-bezier(0.22,1.2,0.36,1) 0.1s both" }}
            >
              MacroRanked
            </text>
          )}

          {/* Red label */}
          {phase >= 3 && (
            <text
              x={rEndX - 6}
              y={rEndY + 16}
              fill="#FF4444"
              fontSize={10}
              fontFamily="'JetBrains Mono', monospace"
              fontWeight={700}
              textAnchor="end"
              style={{ animation: "mrg-labelIn 0.4s cubic-bezier(0.22,1.2,0.36,1) 0.2s both" }}
            >
              No tracking
            </text>
          )}

          {/* X axis labels */}
          <text x={padL} y={H + 2} fill="#44445A" fontSize={9} fontFamily="'JetBrains Mono', monospace">Week 1</text>
          <text x={W - padR} y={H + 2} fill="#44445A" fontSize={9} fontFamily="'JetBrains Mono', monospace" textAnchor="end">Week 12</text>
        </svg>
      </div>

      {/* Stat pill */}
      <div style={{
        ...fadeUp(0.5),
        marginTop: 20,
        display: "flex",
        alignItems: "center",
        gap: 16,
        background: "rgba(0,230,118,0.05)",
        border: "1px solid rgba(0,230,118,0.1)",
        borderRadius: 16,
        padding: "16px 20px",
      }}>
        <div style={{
          fontSize: 36,
          fontWeight: 900,
          color: "#00E676",
          fontFamily: "'JetBrains Mono', monospace",
          letterSpacing: "-0.02em",
          lineHeight: 1,
          animation: phase >= 3 ? "mrg-countUp 0.5s cubic-bezier(0.22,1.2,0.36,1) both" : "none",
          flexShrink: 0,
        }}>
          80%
        </div>
        <p style={{
          color: "#666680",
          fontSize: 13,
          margin: 0,
          lineHeight: 1.5,
          fontWeight: 400,
        }}>
          of MacroRanked users hit their goal within <span style={{ color: "#F0F0F5", fontWeight: 600 }}>3 months</span> of consistent tracking
        </p>
      </div>

      {/* Continue button */}
      <button
        onClick={onContinue}
        style={{
          ...fadeUp(0.65),
          marginTop: "auto",
          paddingTop: 28,
          width: "100%",
          padding: "17px 0",
          borderRadius: 14,
          border: "none",
          background: "#FF1744",
          color: "#fff",
          fontSize: 16,
          fontWeight: 700,
          fontFamily: "'Outfit', sans-serif",
          cursor: "pointer",
          boxShadow: "0 0 28px rgba(255,23,68,0.3)",
          letterSpacing: "-0.01em",
        }}
        onTouchStart={e => e.currentTarget.style.transform = "scale(0.97)"}
        onTouchEnd={e => e.currentTarget.style.transform = "scale(1)"}
        onMouseDown={e => e.currentTarget.style.transform = "scale(0.97)"}
        onMouseUp={e => e.currentTarget.style.transform = "scale(1)"}
      >
        Continue
      </button>
    </div>
  );
}
