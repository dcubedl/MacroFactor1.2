import { useState, useRef, useEffect } from "react";
import { getRank, LOGO_IMAGE } from "./data/ranks";
import SplashScreen from "./components/SplashScreen";
import OnboardingGraph from "./components/OnboardingGraph";
import { MOCK_MEALS, UPLOAD_DETECT_FOODS } from "./data/mockData";
import RankBadge from "./components/RankBadge";
import AppIcon from "./components/AppIcon";
// Nav icons — SVG inline components
const NavIco = ({ type, active }) => {
  const c = active ? "var(--t1)" : "rgba(255,255,255,0.38)";
  const s = { display:"block" };
  if (type === "home") return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill={c} style={s}>
      <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
    </svg>
  );
  if (type === "nutrition") return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill={c} style={s}>
      <path d="M18.06 22.99h1.66c.84 0 1.53-.64 1.63-1.46L23 5.05h-5V1h-1.97v4.05h-4.97l.3 2.34c1.71.47 3.31 1.32 4.27 2.26 1.44 1.42 2.43 2.89 2.43 5.29v8.05zM1 21.99V21h15.03v.99c0 .55-.45 1-1.01 1H2.01c-.56 0-1.01-.45-1.01-1zm15.03-7c0-8-15.03-8-15.03 0h15.03zM1.02 17h15v2H1z"/>
    </svg>
  );
  if (type === "workouts") return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill={c} style={s}>
      <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z"/>
    </svg>
  );
  if (type === "habits") return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill={c} style={s}>
      <path d="M12 6v3l4-4-4-4v3c-4.42 0-8 3.58-8 8 0 1.57.46 3.03 1.24 4.26L6.7 14.8c-.45-.83-.7-1.79-.7-2.8 0-3.31 2.69-6 6-6zm6.76 1.74L17.3 9.2c.44.84.7 1.79.7 2.8 0 3.31-2.69 6-6 6v-3l-4 4 4 4v-3c4.42 0 8-3.58 8-8 0-1.57-.46-3.03-1.24-4.26z"/>
    </svg>
  );
  if (type === "todos") return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill={c} style={s}>
      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
    </svg>
  );
  return null;
};

// --- SVG Icon Components (no emoji) ---
const FlameIcon = ({ size = 20, color = "#FF6B35" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ display: "block", flexShrink: 0 }}>
    <path d="M13.5 0.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5 0.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z"/>
  </svg>
);

const CameraIcon = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ display: "block", flexShrink: 0 }}>
    <path d="M12 15.2A3.2 3.2 0 0 1 8.8 12 3.2 3.2 0 0 1 12 8.8 3.2 3.2 0 0 1 15.2 12 3.2 3.2 0 0 1 12 15.2M12 17a5 5 0 0 0 5-5 5 5 0 0 0-5-5 5 5 0 0 0-5 5 5 5 0 0 0 5 5M20 4h-3.17L15 2H9L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2z"/>
  </svg>
);

const PencilIcon = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ display: "block", flexShrink: 0 }}>
    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
  </svg>
);

const LightningIcon = ({ size = 16, color = "#FFD700" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ display: "block", flexShrink: 0 }}>
    <path d="M7 2v11h3v9l7-12h-4l4-8z"/>
  </svg>
);

const DumbbellIcon = ({ size = 22, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ display: "block", flexShrink: 0 }}>
    <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z"/>
  </svg>
);

const CrownIcon = ({ size = 22, color = "#FFD700" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ display: "block", flexShrink: 0 }}>
    <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z"/>
  </svg>
);

const FoodIcon = ({ size = 22, color = "var(--t3)" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ display: "block", flexShrink: 0 }}>
    <path d="M18.06 22.99h1.66c.84 0 1.53-.64 1.63-1.46L23 5.05h-5V1h-1.97v4.05h-4.97l.3 2.34c1.71.47 3.31 1.32 4.27 2.26 1.44 1.42 2.43 2.89 2.43 5.29v8.05zM1 21.99V21h15.03v.99c0 .55-.45 1-1.01 1H2.01c-.56 0-1.01-.45-1.01-1zm15.03-7c0-8-15.03-8-15.03 0h15.03zM1.02 17h15v2H1z"/>
  </svg>
);

const WarningIcon = ({ size = 22, color = "#FF6B35" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ display: "block", flexShrink: 0 }}>
    <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
  </svg>
);

const TrophyIcon = ({ size = 18, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ display: "block", flexShrink: 0 }}>
    <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94.63 1.5 1.98 2.63 3.61 2.96V19H7v2h10v-2h-4v-3.1c1.63-.33 2.98-1.46 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zm-14 3V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z"/>
  </svg>
);

const StarIcon = ({ size = 18, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ display: "block", flexShrink: 0 }}>
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
  </svg>
);

const BarChartIcon = ({ size = 18, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ display: "block", flexShrink: 0 }}>
    <path d="M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z"/>
  </svg>
);

const CalendarIcon = ({ size = 18, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ display: "block", flexShrink: 0 }}>
    <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
  </svg>
);

const CheckCircleIcon = ({ size = 18, color = "#00E676" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ display: "block", flexShrink: 0 }}>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
  </svg>
);

const ClipboardIcon = ({ size = 18, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ display: "block", flexShrink: 0 }}>
    <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1s-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
  </svg>
);

const InstagramIcon = ({ size = 18, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ display: "block", flexShrink: 0 }}>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
  </svg>
);

const ShareIcon = ({ size = 18, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ display: "block", flexShrink: 0 }}>
    <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z"/>
  </svg>
);

// UserAvatar — initials circle, ready to accept a real photoUrl later
const AVATAR_PALETTE = ["#FF6B35","#00E5FF","#B388FF","#FFD700","#00E676","#FF1744","#40C4FF","#FF9100"];
const getAvatarColor = (username) => AVATAR_PALETTE[(username.charCodeAt(0) * 3 + username.length) % AVATAR_PALETTE.length];
const getAvatarInitials = (username) => username.replace(/[^a-zA-Z]/g, "").slice(0, 2).toUpperCase() || "??";
const UserAvatar = ({ username, size = 36, photoUrl = null }) => {
  const color = getAvatarColor(username);
  if (photoUrl) return <img src={photoUrl} alt={username} style={{ width: size, height: size, borderRadius: "50%", objectFit: "cover", flexShrink: 0 }} />;
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: `${color}22`, border: `1.5px solid ${color}55`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <span style={{ fontSize: size * 0.34, fontWeight: 800, color, fontFamily: "var(--fm)", lineHeight: 1, letterSpacing: "-.02em" }}>{getAvatarInitials(username)}</span>
    </div>
  );
};

// --- Shared UI ---
const PBar = ({ value, max, color = "var(--acc)", h = 6, label, showVal = false, unit = "g" }) => {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div style={{ width: "100%" }}>
      {(label || showVal) && <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
        {label && <span style={{ color: "var(--t2)", textTransform: "uppercase", letterSpacing: ".06em", fontFamily: "var(--fm)", fontSize: 10, fontWeight: 600 }}>{label}</span>}
        {showVal && <span style={{ color: "var(--t1)", fontFamily: "var(--fm)", fontSize: 11 }}>{value}/{max}{unit}</span>}
      </div>}
      <div style={{ width: "100%", height: h, borderRadius: h, background: "rgba(255,255,255,.05)", overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${pct}%`, borderRadius: h, background: color, animation: "pf .8s ease forwards", boxShadow: `0 0 8px ${color}40` }} />
      </div>
    </div>
  );
};

const Card = ({ children, style = {}, onClick }) => (
  <div onClick={onClick} style={{ background: "var(--card)", borderRadius: 16, border: "1px solid var(--bdr)", padding: 16, cursor: onClick ? "pointer" : "default", transition: "all .2s", ...style }}
    onMouseEnter={e => { if (onClick) { e.currentTarget.style.background = "var(--cardH)"; e.currentTarget.style.borderColor = "var(--bdrL)"; } }}
    onMouseLeave={e => { if (onClick) { e.currentTarget.style.background = style.background || "var(--card)"; e.currentTarget.style.borderColor = "var(--bdr)"; } }}>
    {children}
  </div>
);

const NAV_TABS = [
  { id: "home",      l: "Home"      },
  { id: "nutrition", l: "Nutrition" },
  { id: "workouts",  l: "Workouts"  },
  { id: "habits",    l: "Habits"    },
  { id: "todos",     l: "Todos"     },
];

const Nav = ({ active, go }) => (
  <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 430, background: "rgba(10,10,15,.96)", backdropFilter: "blur(20px)", borderTop: "1px solid var(--bdr)", display: "flex", justifyContent: "space-around", alignItems: "center", padding: "6px 0 env(safe-area-inset-bottom,8px)", zIndex: 100 }}>
    {NAV_TABS.map(x => {
      const isActive = active === x.id;
      return (
        <button key={x.id} onClick={() => go(x.id)} style={{ background: "none", border: "none", display: "flex", flexDirection: "column", alignItems: "center", gap: 3, padding: "4px 10px", cursor: "pointer", position: "relative", minWidth: 52 }}>
          <NavIco type={x.id} active={isActive} />
          <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: ".05em", textTransform: "uppercase", fontFamily: "var(--fm)", color: isActive ? "var(--t1)" : "rgba(255,255,255,0.38)", transition: "color .2s" }}>{x.l}</span>
          {isActive && <div style={{ position: "absolute", bottom: 0, width: 20, height: 2, borderRadius: 1, background: "var(--acc)", boxShadow: "0 0 8px var(--accG)" }} />}
        </button>
      );
    })}
  </div>
);

// --- Top Bar ---
const TOPBAR_H = 54;

const TopBar = ({ scr, go, prevScr }) => {
  const isSubScreen = ["leaderboard", "settings"].includes(scr);
  const titles = { leaderboard: "Leaderboard", settings: "Settings" };

  return (
    <div style={{ position: "fixed", top: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 430, height: TOPBAR_H, background: "rgba(10,10,15,.96)", backdropFilter: "blur(20px)", borderBottom: "1px solid var(--bdr)", display: "flex", alignItems: "center", padding: "0 14px", zIndex: 100, gap: 10 }}>
      {isSubScreen ? (
        <>
          <button onClick={() => go(prevScr || "home")} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--t1)", fontSize: 20, padding: "4px 6px 4px 0", lineHeight: 1, display: "flex", alignItems: "center" }}>←</button>
          <span style={{ fontSize: 17, fontWeight: 800, letterSpacing: "-.02em" }}>{titles[scr]}</span>
        </>
      ) : (
        <>
          <AppIcon size={32} />
          <span style={{ fontSize: 17, fontWeight: 900, letterSpacing: "-0.5px", fontFamily: "'Outfit', sans-serif" }}>Macro<span style={{ color: "#FF1744" }}>Ranked</span></span>
          <div style={{ flex: 1 }} />
          {/* Trophy */}
          <button onClick={() => go("leaderboard")} style={{ background: "none", border: "1px solid var(--bdr)", borderRadius: 10, width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "all .2s" }}
            onMouseEnter={e => e.currentTarget.style.borderColor = "var(--bdrL)"}
            onMouseLeave={e => e.currentTarget.style.borderColor = "var(--bdr)"}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--t1)">
              <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94.63 1.5 1.98 2.63 3.61 2.96V19H7v2h10v-2h-4v-3.1c1.63-.33 2.98-1.46 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zm-14 3V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z"/>
            </svg>
          </button>
          {/* Settings */}
          <button onClick={() => go("settings")} style={{ background: "none", border: "1px solid var(--bdr)", borderRadius: 10, width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "all .2s" }}
            onMouseEnter={e => e.currentTarget.style.borderColor = "var(--bdrL)"}
            onMouseLeave={e => e.currentTarget.style.borderColor = "var(--bdr)"}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--t1)">
              <path d="M12 15.5c-1.93 0-3.5-1.57-3.5-3.5S10.07 8.5 12 8.5s3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5zm7.43-3.03c.04-.31.07-.63.07-.97s-.03-.66-.07-.97l2.11-1.63c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.63c-.04.31-.07.64-.07.97s.03.66.07.97l-2.11 1.63c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.58 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.63z"/>
            </svg>
          </button>
        </>
      )}
    </div>
  );
};

// --- Particle Burst ---
const Particles = ({ color = "var(--acc)", count = 18 }) => {
  const angles = Array.from({ length: count }, (_, i) => (i / count) * 360);
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 10 }}>
      {angles.map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        const dist = 55 + Math.random() * 40;
        const tx = Math.cos(rad) * dist;
        const ty = Math.sin(rad) * dist;
        const size = 4 + Math.random() * 5;
        const delay = Math.random() * 0.12;
        const colors = [color, "#FFD700", "#00E5FF", "#B388FF", "#FF6B35"];
        const c = colors[i % colors.length];
        return (
          <div key={i} style={{
            position: "absolute", top: "50%", left: "50%",
            width: size, height: size,
            borderRadius: Math.random() > 0.5 ? "50%" : 2,
            background: c,
            boxShadow: `0 0 6px ${c}`,
            "--tx": `${tx}px`, "--ty": `${ty}px`,
            animation: `particle-out 0.7s cubic-bezier(0.22,1,0.36,1) ${delay}s both`,
            marginLeft: -size / 2, marginTop: -size / 2,
          }} />
        );
      })}
    </div>
  );
};

// --- Animated Score Counter ---
const ScoreCounter = ({ target, color, onDone }) => {
  const [displayed, setDisplayed] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let start = null;
    const duration = 1400;
    const ease = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const frame = (ts) => {
      if (!start) start = ts;
      const elapsed = ts - start;
      const progress = Math.min(elapsed / duration, 1);
      const val = Math.round(ease(progress) * target);
      setDisplayed(val);
      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        setDone(true);
        onDone?.();
      }
    };
    const id = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(id);
  }, [target]);

  return (
    <span style={{
      fontSize: 72, fontWeight: 900, color, fontFamily: "var(--fm)",
      letterSpacing: "-.04em", lineHeight: 1,
      animation: done ? "score-tick 0.2s ease" : "none",
      display: "inline-block",
    }}>
      {displayed}
    </span>
  );
};

// --- XP Float ---
const XPFloat = ({ xp, color = "#FFD700" }) => (
  <div style={{
    position: "absolute", top: "30%", left: "50%", transform: "translateX(-50%)",
    pointerEvents: "none", zIndex: 20,
    animation: "xp-float 1.2s cubic-bezier(0.22,1,0.36,1) 0.8s both",
    opacity: 0,
  }}>
    <div style={{
      background: `${color}18`, border: `1.5px solid ${color}60`,
      borderRadius: 30, padding: "6px 18px",
      display: "flex", alignItems: "center", gap: 6,
    }}>
      <LightningIcon size={14} color={color} />
      <span style={{ fontSize: 16, fontWeight: 900, color, fontFamily: "var(--fm)", letterSpacing: ".06em" }}>+{xp} XP</span>
    </div>
  </div>
);

// --- Confetti Rain ---
const Confetti = ({ color }) => {
  const pieces = Array.from({ length: 28 }, (_, i) => {
    const colors = [color, "#FFD700", "#00E5FF", "#B388FF", "#FF6B35", "#00E676"];
    const c = colors[i % colors.length];
    const left = Math.random() * 100;
    const delay = Math.random() * 1.2;
    const duration = 2.2 + Math.random() * 1.4;
    const rot = `${Math.random() * 720 - 360}deg`;
    const size = 6 + Math.random() * 8;
    const isRect = Math.random() > 0.5;
    return { c, left, delay, duration, rot, size, isRect };
  });
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 1001, overflow: "hidden" }}>
      {pieces.map((p, i) => (
        <div key={i} style={{
          position: "absolute", top: 0, left: `${p.left}%`,
          width: p.isRect ? p.size : p.size * 0.6,
          height: p.isRect ? p.size * 0.4 : p.size,
          borderRadius: p.isRect ? 2 : "50%",
          background: p.c,
          "--rot": p.rot,
          animation: `confetti-fall ${p.duration}s cubic-bezier(0.25,0.46,0.45,0.94) ${p.delay}s both`,
          boxShadow: `0 0 4px ${p.c}60`,
        }} />
      ))}
    </div>
  );
};

// --- Rank-Up Ceremony ---
const RankUpCeremony = ({ fromScore, toScore, toName, toColor, onDismiss }) => {
  const [burst, setBurst] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setBurst(true), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Confetti color={toColor} />
      <div style={{
        position: "fixed", inset: 0, zIndex: 1000,
        background: "rgba(5,5,10,0.93)",
        backdropFilter: "blur(16px)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        animation: "fi .35s ease both",
      }}>
        {/* Radial glow */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          background: `radial-gradient(ellipse at 50% 42%, ${toColor}18 0%, transparent 60%)`,
        }} />

        {/* YOU RANKED UP label */}
        <p style={{
          fontSize: 11, fontWeight: 800, color: "var(--t3)", fontFamily: "var(--fm)",
          letterSpacing: ".22em", marginBottom: 10,
          animation: "popIn .5s cubic-bezier(0.22,1.2,.36,1) 0.15s both", opacity: 0,
        }}>YOU RANKED UP</p>

        {/* RANK UP! */}
        <h1 style={{
          fontSize: 58, fontWeight: 900, color: toColor, fontFamily: "var(--fm)",
          letterSpacing: "-.03em", marginBottom: 28, lineHeight: 1,
          textShadow: `0 0 48px ${toColor}70`,
          animation: "rank-up-title 0.7s cubic-bezier(0.34,1.56,0.64,1) 0.3s both", opacity: 0,
        }}>RANK UP!</h1>

        {/* Badge transition: old → new */}
        <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 28, position: "relative" }}>
          {burst && <Particles color={toColor} count={26} />}
          {/* Old rank — faded out */}
          <div style={{ opacity: 0.3, transform: "scale(0.78)", filter: "grayscale(0.5)" }}>
            <RankBadge rank={fromScore} size="lg" showLabel={false} animated={false} />
          </div>
          <span style={{
            fontSize: 22, color: toColor, fontFamily: "var(--fm)", fontWeight: 900,
            animation: "popIn .4s cubic-bezier(0.22,1.2,.36,1) 0.6s both", opacity: 0,
          }}>→</span>
          {/* New rank — prominent stamp */}
          <div style={{ animation: "badge-swap 0.75s cubic-bezier(0.34,1.56,0.64,1) 0.65s both", opacity: 0 }}>
            <RankBadge rank={toScore} size="lg" showLabel={false} animated />
          </div>
        </div>

        {/* Rank name pill */}
        <div style={{
          background: `${toColor}14`, border: `1.5px solid ${toColor}45`,
          borderRadius: 30, padding: "8px 26px", marginBottom: 44,
          animation: "popIn .5s cubic-bezier(0.22,1.2,.36,1) 1.0s both", opacity: 0,
          boxShadow: `0 0 28px ${toColor}25`,
        }}>
          <span style={{ fontSize: 17, fontWeight: 900, color: toColor, fontFamily: "var(--fm)", letterSpacing: ".14em" }}>
            {toName.toUpperCase()} UNLOCKED
          </span>
        </div>

        {/* CTA */}
        <button onClick={onDismiss} style={{
          background: toColor, color: "#fff", border: "none", borderRadius: 14,
          padding: "15px 44px", fontSize: 16, fontWeight: 700, cursor: "pointer",
          boxShadow: `0 0 36px ${toColor}55`,
          animation: "popIn .4s cubic-bezier(0.22,1.2,.36,1) 1.4s both", opacity: 0,
        }}>Keep Going</button>
      </div>
    </>
  );
};

// --- Toast ---
const Toast = ({ message }) => (
  <div style={{
    position: "fixed", bottom: 96, left: "50%",
    zIndex: 300, whiteSpace: "nowrap",
    background: "rgba(22,22,34,0.96)", backdropFilter: "blur(14px)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 30, padding: "10px 22px",
    display: "flex", alignItems: "center", gap: 8,
    animation: "toast-up 2.4s cubic-bezier(0.22,1,.36,1) both",
    boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
    pointerEvents: "none",
  }}>
    <CheckCircleIcon size={16} color="#00E676" />
    <span style={{ fontSize: 13, fontWeight: 700, color: "var(--t1)", fontFamily: "var(--fm)", letterSpacing: ".04em" }}>{message}</span>
  </div>
);

// --- Streak Milestone ---
const StreakMilestone = ({ streak, onDismiss }) => {
  const [burst, setBurst] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setBurst(true), 700);
    return () => clearTimeout(t);
  }, []);

  const milestoneColors = ["#FF6B35", "#FF4444", "#FFD700"];
  const color = streak >= 30 ? "#FFD700" : "#FF6B35";

  return (
    <>
      <Confetti color={color} />
      <div style={{
        position: "fixed", inset: 0, zIndex: 1000,
        background: "rgba(5,5,10,0.93)", backdropFilter: "blur(16px)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        animation: "fi .3s ease both",
      }}>
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          background: `radial-gradient(ellipse at 50% 42%, ${color}14 0%, transparent 62%)`,
        }} />

        {/* Floating flame */}
        <div style={{ animation: "flame-float 2s ease-in-out infinite", marginBottom: 8 }}>
          <FlameIcon size={72} color={color} />
        </div>

        {/* Streak number */}
        <div style={{
          animation: "streak-num 0.75s cubic-bezier(0.34,1.56,0.64,1) 0.3s both", opacity: 0,
          display: "flex", alignItems: "baseline", gap: 4, marginBottom: 6,
        }}>
          <span style={{ fontSize: 88, fontWeight: 900, color, fontFamily: "var(--fm)", letterSpacing: "-.04em", lineHeight: 1, textShadow: `0 0 48px ${color}70` }}>
            {streak}
          </span>
          <span style={{ fontSize: 22, fontWeight: 800, color, fontFamily: "var(--fm)", opacity: 0.7 }}>days</span>
        </div>

        <p style={{
          fontSize: 11, fontWeight: 800, color: "var(--t3)", fontFamily: "var(--fm)",
          letterSpacing: ".22em", marginBottom: 12,
          animation: "popIn .5s cubic-bezier(0.22,1.2,.36,1) 0.5s both", opacity: 0,
        }}>STREAK MILESTONE</p>

        {/* Particle burst */}
        <div style={{ position: "relative", marginBottom: 28 }}>
          {burst && <Particles color={color} count={22} />}
          <div style={{
            background: `${color}14`, border: `1.5px solid ${color}45`,
            borderRadius: 30, padding: "8px 28px",
            animation: "popIn .5s cubic-bezier(0.22,1.2,.36,1) 0.85s both", opacity: 0,
          }}>
            <span style={{ fontSize: 16, fontWeight: 900, color, fontFamily: "var(--fm)", letterSpacing: ".12em" }}>
              {streak >= 30 ? "LEGEND" : streak >= 14 ? "DEDICATED" : "ON A ROLL"}
            </span>
          </div>
        </div>

        <button onClick={onDismiss} style={{
          background: color, color: streak >= 30 ? "#000" : "#fff",
          border: "none", borderRadius: 14,
          padding: "15px 44px", fontSize: 16, fontWeight: 700, cursor: "pointer",
          boxShadow: `0 0 36px ${color}55`,
          animation: "popIn .4s cubic-bezier(0.22,1.2,.36,1) 1.3s both", opacity: 0,
        }}>Keep the Fire Burning</button>
      </div>
    </>
  );
};

// --- MOCK DATA (new features) ---
const MOCK_WORKOUTS = [
  { id: 1, name: "Push Day", emoji: "💪", exercises: ["Bench Press 4×8", "Shoulder Press 3×10", "Tricep Dips 3×12", "Lateral Raises 3×15"], duration: 52, xp: 120, date: "Today", sets: 13, volume: 8420 },
  { id: 2, name: "Pull Day", emoji: "🏋️", exercises: ["Deadlift 3×5", "Barbell Row 4×8", "Pull-ups 3×8", "Bicep Curls 3×12"], duration: 48, xp: 110, date: "Yesterday", sets: 13, volume: 9100 },
  { id: 3, name: "Leg Day", emoji: "🦵", exercises: ["Squats 4×8", "Leg Press 3×12", "Romanian DL 3×10", "Calf Raises 4×20"], duration: 61, xp: 135, date: "2 days ago", sets: 14, volume: 10800 },
  { id: 4, name: "Cardio", emoji: "🏃", exercises: ["5k Run", "Jump Rope 10 mins", "HIIT Intervals"], duration: 35, xp: 75, date: "3 days ago", sets: 3, volume: 0 },
];

const MOCK_HABITS = [
  { id: 1, name: "Morning Water", emoji: "💧", streak: 14, completedToday: false, xp: 10, completionRate: 0.92 },
  { id: 2, name: "Read 20 mins", emoji: "📚", streak: 7, completedToday: true, xp: 15, completionRate: 0.85 },
  { id: 3, name: "Meditate", emoji: "🧘", streak: 21, completedToday: false, xp: 20, completionRate: 0.78 },
  { id: 4, name: "Cold Shower", emoji: "🚿", streak: 5, completedToday: true, xp: 25, completionRate: 0.65 },
  { id: 5, name: "No Sugar", emoji: "🍬", streak: 3, completedToday: false, xp: 15, completionRate: 0.72 },
];

const MOCK_TODOS = [
  { id: 1, title: "Buy groceries", priority: "high", done: false, xp: 20 },
  { id: 2, title: "Morning workout", priority: "high", done: true, xp: 30 },
  { id: 3, title: "Read chapter 5", priority: "medium", done: false, xp: 15 },
  { id: 4, title: "Call dentist", priority: "medium", done: false, xp: 15 },
  { id: 5, title: "Clean room", priority: "low", done: true, xp: 10 },
  { id: 6, title: "Plan next week", priority: "low", done: false, xp: 10 },
  { id: 7, title: "Prep meals for tomorrow", priority: "high", done: false, xp: 20 },
];

// Per-category rank ladders. Thresholds are calibrated so reaching Crimson in any
// category takes roughly the same effort (~3 months of consistent practice).
// Calibration basis:
//   nutrition  — ~30 XP per logged meal × ~4 meals/day  -> Crimson at 5000
//   workouts   — ~120 XP per workout     × ~4/week       -> Crimson at 2500
//   habits     — ~15 XP per habit tick   × ~5/day        -> Crimson at 3000
//   todos      — ~15 XP per completed    × ~3/day        -> Crimson at 1500
// overall is the sum of the four, so its ladder is the sum of the thresholds.
const RANK_LADDERS = {
  nutrition: [0, 1000, 2000, 3000, 4000, 5000],
  workouts:  [0,  500, 1000, 1500, 2000, 2500],
  habits:    [0,  600, 1200, 1800, 2400, 3000],
  todos:     [0,  300,  600,  900, 1200, 1500],
  overall:   [0, 2400, 4800, 7200, 9600, 12000],
};

const RANK_TIERS = [
  { name: "Bronze",   color: "#CD7F32" },
  { name: "Silver",   color: "#90A4AE" },
  { name: "Gold",     color: "#FFD600" },
  { name: "Platinum", color: "#B2EBF2" },
  { name: "Diamond",  color: "#40C4FF" },
  { name: "Crimson",  color: "#FF1744" },
];

// Map a rank name to the numeric "score" the RankBadge component expects,
// so we can render the correct badge image for any tier.
const RANK_NAME_TO_SCORE = { Bronze: 0, Silver: 40, Gold: 55, Platinum: 70, Diamond: 80, Crimson: 90 };

const USER_XP = { nutrition: 1200, workouts: 860, habits: 520, todos: 260 };
USER_XP.overall = USER_XP.nutrition + USER_XP.workouts + USER_XP.habits + USER_XP.todos;

function getRankByCategory(category, xp) {
  const ladder = RANK_LADDERS[category] || RANK_LADDERS.overall;
  let tier = 0;
  for (let i = 0; i < ladder.length; i++) if (xp >= ladder[i]) tier = i;
  const cur = RANK_TIERS[tier];
  const nxt = RANK_TIERS[tier + 1] || null;
  const curMin = ladder[tier];
  const nxtMin = ladder[tier + 1] ?? null;
  return {
    name: cur.name,
    color: cur.color,
    tier,
    xp,
    currentMin: curMin,
    nextMin: nxtMin,
    next: nxt ? nxt.name : null,
    nextXP: nxtMin,
    xpToNext: nxtMin ? nxtMin - xp : 0,
    progressPct: nxtMin ? Math.min(100, Math.max(0, ((xp - curMin) / (nxtMin - curMin)) * 100)) : 100,
    badgeScore: RANK_NAME_TO_SCORE[cur.name],
  };
}

// Leaderboard mock data. XP values are tuned so every user's per-category XP
// sums to their overall XP (the source of truth), keeping the ladders coherent.
// dom_mr's XP per category matches USER_XP above.
const MOCK_LB_GLOBAL = {
  overall: [
    { username: "grindset",    avatar: "⚡",  xp: 7890 },
    { username: "fitking99",   avatar: "🦁",  xp: 7610 },
    { username: "healthqueen", avatar: "👑",  xp: 4810 },
    { username: "zenrunner",   avatar: "🏃",  xp: 4150 },
    { username: "sweatgang",   avatar: "💪",  xp: 3370 },
    { username: "macromaster", avatar: "💎",  xp: 3190 },
    { username: "iron_will",   avatar: "🏋️", xp: 3140 },
    { username: "dom_mr",      avatar: "🔥",  xp: 2840 },
  ],
  nutrition: [
    { username: "fitking99",   avatar: "🦁",  xp: 4820 },
    { username: "grindset",    avatar: "⚡",  xp: 3940 },
    { username: "healthqueen", avatar: "👑",  xp: 2210 },
    { username: "macromaster", avatar: "💎",  xp: 1870 },
    { username: "sweatgang",   avatar: "💪",  xp: 1540 },
    { username: "dom_mr",      avatar: "🔥",  xp: 1200 },
    { username: "zenrunner",   avatar: "🏃",  xp: 980  },
    { username: "iron_will",   avatar: "🏋️", xp: 720  },
  ],
  workouts: [
    { username: "iron_will",   avatar: "🏋️", xp: 2100 },
    { username: "grindset",    avatar: "⚡",  xp: 1880 },
    { username: "sweatgang",   avatar: "💪",  xp: 1450 },
    { username: "dom_mr",      avatar: "🔥",  xp: 860  },
    { username: "fitking99",   avatar: "🦁",  xp: 720  },
    { username: "zenrunner",   avatar: "🏃",  xp: 580  },
    { username: "healthqueen", avatar: "👑",  xp: 340  },
    { username: "macromaster", avatar: "💎",  xp: 210  },
  ],
  habits: [
    { username: "zenrunner",   avatar: "🏃",  xp: 2240 },
    { username: "healthqueen", avatar: "👑",  xp: 1680 },
    { username: "fitking99",   avatar: "🦁",  xp: 1250 },
    { username: "grindset",    avatar: "⚡",  xp: 890  },
    { username: "macromaster", avatar: "💎",  xp: 680  },
    { username: "dom_mr",      avatar: "🔥",  xp: 520  },
    { username: "sweatgang",   avatar: "💪",  xp: 290  },
    { username: "iron_will",   avatar: "🏋️", xp: 140  },
  ],
  todos: [
    { username: "grindset",    avatar: "⚡",  xp: 1180 },
    { username: "fitking99",   avatar: "🦁",  xp: 820  },
    { username: "healthqueen", avatar: "👑",  xp: 580  },
    { username: "macromaster", avatar: "💎",  xp: 430  },
    { username: "zenrunner",   avatar: "🏃",  xp: 350  },
    { username: "dom_mr",      avatar: "🔥",  xp: 260  },
    { username: "iron_will",   avatar: "🏋️", xp: 180  },
    { username: "sweatgang",   avatar: "💪",  xp: 90   },
  ],
};

// Derive Friends scope (dom_mr follows these 4 users) and Weekly scope (scaled XP for
// a "this week" view) from the Global scope so there's only one source of truth.
const FRIENDS_LIST = ["fitking99", "grindset", "healthqueen", "macromaster", "dom_mr"];
const weeklyFactor = (username) =>
  0.15 + (((username.charCodeAt(0) * 7 + username.length * 13) % 150) / 1000);

const MOCK_LEADERBOARD = (() => {
  const friends = {};
  const weekly = {};
  for (const cat of Object.keys(MOCK_LB_GLOBAL)) {
    friends[cat] = MOCK_LB_GLOBAL[cat].filter(u => FRIENDS_LIST.includes(u.username));
    weekly[cat] = MOCK_LB_GLOBAL[cat]
      .map(u => ({ ...u, xp: Math.round(u.xp * weeklyFactor(u.username)) }))
      .sort((a, b) => b.xp - a.xp);
  }
  return { global: MOCK_LB_GLOBAL, friends, weekly };
})();

// --- SCREENS ---

const STYLE_ID = "mr-home-kf";
function injectHomeKeyframes() {
  if (document.getElementById(STYLE_ID)) return;
  const s = document.createElement("style");
  s.id = STYLE_ID;
  s.textContent = `
    @keyframes mrh-up {
      from { opacity: 0; transform: translateY(14px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes mrh-score-pop {
      0%   { opacity: 0; transform: scale(0.7); }
      65%  { transform: scale(1.06); }
      100% { opacity: 1; transform: scale(1); }
    }
    @keyframes mrh-bar {
      from { width: 0%; }
    }
    @keyframes mrh-badge-in {
      0%   { opacity: 0; transform: scale(0.6) translateY(8px); }
      70%  { transform: scale(1.08) translateY(0); }
      100% { opacity: 1; transform: scale(1) translateY(0); }
    }
  `;
  document.head.appendChild(s);
}

const Home = ({ user, go, setSel }) => {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    injectHomeKeyframes();
    const t = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(t);
  }, []);

  const todayMeals = MOCK_MEALS.slice(0, 3);
  const tc  = todayMeals.reduce((s, m) => s + m.cal, 0);
  const tp  = todayMeals.reduce((s, m) => s + m.protein, 0);
  const tca = todayMeals.reduce((s, m) => s + m.carbs, 0);
  const tf  = todayMeals.reduce((s, m) => s + m.fat, 0);
  const avg = Math.round(todayMeals.reduce((s, m) => s + m.score, 0) / 3);
  const dr  = getRank(avg);

  const macros = [
    { label: "Protein",  value: tp,  max: user.protein,  color: "#00E5FF", unit: "g" },
    { label: "Carbs",    value: tca, max: user.carbs,    color: "#FFD700", unit: "g" },
    { label: "Fat",      value: tf,  max: user.fat,      color: "#B388FF", unit: "g" },
    { label: "Calories", value: tc,  max: user.calories, color: "#FF4444", unit: "kcal" },
  ];

  const hr = new Date().getHours();
  const greeting = hr < 12 ? "GOOD MORNING" : hr < 18 ? "GOOD AFTERNOON" : "GOOD EVENING";

  const fadeUp = (delay) => ({
    animation: animated ? `mrh-up 0.5s cubic-bezier(0.22,1.2,0.36,1) ${delay}s both` : "none",
    opacity: 0,
  });

  return (
    <div style={{ padding: "0 14px 110px", paddingTop: TOPBAR_H + 8, minHeight: "100vh", overflowY: "auto" }}>

      {/* Header */}
      <div style={{ ...fadeUp(0), display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 2px 12px" }}>
        <div>
          <p style={{ fontSize: 10, color: "var(--t3)", fontFamily: "var(--fm)", fontWeight: 700, letterSpacing: ".1em", marginBottom: 2 }}>{greeting}</p>
          <h1 style={{ fontSize: 20, fontWeight: 800, letterSpacing: "-.02em", lineHeight: 1 }}>@{user.username}</h1>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 9, color: "var(--t3)", fontFamily: "var(--fm)", fontWeight: 700, letterSpacing: ".08em" }}>STREAK</div>
            <div style={{ fontSize: 18, fontWeight: 900, color: "#FF6B35", fontFamily: "var(--fm)", lineHeight: 1, display: "flex", alignItems: "center", gap: 3 }}>27<FlameIcon size={16} color="#FF6B35" /></div>
          </div>
        </div>
      </div>

      {/* Hero Card */}
      <div style={{
        ...fadeUp(0.05),
        background: "var(--card)",
        borderRadius: 22,
        border: `1px solid ${dr.color}22`,
        padding: "20px 18px 18px",
        marginBottom: 10,
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Rank glow bg */}
        <div style={{
          position: "absolute", inset: 0,
          background: `radial-gradient(ellipse at 50% 0%, ${dr.color}0D 0%, transparent 65%)`,
          pointerEvents: "none",
        }} />

        {/* Rank badge + score row */}
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
          <div style={{
            animation: animated ? "mrh-badge-in 0.6s cubic-bezier(0.22,1.2,0.36,1) 0.1s both" : "none",
            opacity: 0, flexShrink: 0,
          }}>
            <RankBadge rank={avg} size="lg" animated showLabel={false} />
          </div>

          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 10, fontWeight: 700, color: "var(--t3)", fontFamily: "var(--fm)", letterSpacing: ".12em", textTransform: "uppercase", marginBottom: 4 }}>Today's Rank</p>
            <div style={{
              animation: animated ? "mrh-score-pop 0.5s cubic-bezier(0.22,1.2,0.36,1) 0.2s both" : "none",
              opacity: 0,
              display: "flex", alignItems: "baseline", gap: 4, marginBottom: 4,
            }}>
              <span style={{ fontSize: 52, fontWeight: 900, color: dr.color, fontFamily: "var(--fm)", letterSpacing: "-.04em", lineHeight: 1 }}>{avg}</span>
              <span style={{ fontSize: 14, color: "var(--t3)", fontWeight: 600 }}>/100</span>
            </div>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              background: `${dr.color}15`, border: `1px solid ${dr.color}30`,
              borderRadius: 20, padding: "3px 10px",
            }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: dr.color, boxShadow: `0 0 6px ${dr.color}` }} />
              <span style={{ fontSize: 11, fontWeight: 800, color: dr.color, fontFamily: "var(--fm)", letterSpacing: ".08em" }}>{dr.name.toUpperCase()}</span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: "rgba(255,255,255,0.05)", marginBottom: 16 }} />

        {/* Macro bars */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {macros.map((m, i) => {
            const pct = Math.round(Math.min(100, (m.value / m.max) * 100));
            return (
              <div key={m.label}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 5 }}>
                    <span style={{ fontSize: 16, fontWeight: 800, color: m.color, fontFamily: "var(--fm)", lineHeight: 1 }}>
                      {m.value}{m.unit === "g" ? "g" : ""}
                    </span>
                    <span style={{ fontSize: 9, color: "var(--t3)", fontFamily: "var(--fm)", fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase" }}>{m.label}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ fontSize: 10, color: "var(--t3)", fontFamily: "var(--fm)", fontWeight: 600 }}>{m.value} / {m.max}{m.unit}</span>
                    <span style={{ fontSize: 10, fontWeight: 700, color: pct >= 80 ? m.color : "var(--t3)", fontFamily: "var(--fm)" }}>{pct}%</span>
                  </div>
                </div>
                {/* Thick pill bar */}
                <div style={{ height: 10, borderRadius: 10, background: "rgba(255,255,255,0.04)", overflow: "hidden", position: "relative" }}>
                  <div style={{
                    height: "100%",
                    width: animated ? `${pct}%` : "0%",
                    borderRadius: 10,
                    background: `linear-gradient(90deg, ${m.color}99, ${m.color})`,
                    boxShadow: `0 0 12px ${m.color}55`,
                    transition: `width 1s cubic-bezier(0.4,0,0.1,1) ${0.15 + i * 0.1}s`,
                    position: "relative",
                  }}>
                    {/* Shine */}
                    <div style={{
                      position: "absolute", top: 0, left: 0, right: 0,
                      height: "50%", borderRadius: "10px 10px 0 0",
                      background: "rgba(255,255,255,0.12)",
                    }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Streak at-risk banner — shows after 7pm if streak is active */}
      {hr >= 19 && (
        <div style={{
          ...fadeUp(0.12),
          marginBottom: 10, borderRadius: 16,
          background: "rgba(255,107,53,0.08)",
          border: "1px solid rgba(255,107,53,0.35)",
          padding: "11px 14px",
          display: "flex", alignItems: "center", gap: 10,
          animation: "streak-risk 2.2s ease-in-out infinite, mrh-up 0.5s cubic-bezier(0.22,1.2,0.36,1) 0.12s both",
          opacity: 0,
          cursor: "pointer",
        }} onClick={() => go("upload")}>
          <WarningIcon size={22} color="#FF6B35" />
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 12, fontWeight: 800, color: "#FF6B35", fontFamily: "var(--fm)", letterSpacing: ".04em" }}>STREAK AT RISK</p>
            <p style={{ fontSize: 11, color: "var(--t2)", marginTop: 1 }}>Log a meal to protect your <span style={{ color: "#FF6B35", fontWeight: 700 }}>27-day streak</span></p>
          </div>
          <FlameIcon size={20} color="#FF6B35" />
        </div>
      )}

      {/* Daily Challenge card */}
      <div style={{
        ...fadeUp(0.13),
        marginBottom: 10, borderRadius: 16,
        background: "rgba(255,214,0,0.05)",
        border: "1px solid rgba(255,214,0,0.2)",
        padding: "12px 14px",
        animation: "challenge-glow 3s ease-in-out infinite, mrh-up 0.5s cubic-bezier(0.22,1.2,0.36,1) 0.13s both",
        opacity: 0,
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <LightningIcon size={14} color="#FFD700" />
            <span style={{ fontSize: 9, fontWeight: 800, color: "#FFD700", fontFamily: "var(--fm)", letterSpacing: ".1em" }}>DAILY CHALLENGE</span>
          </div>
          <div style={{ background: "rgba(255,214,0,0.15)", border: "1px solid rgba(255,214,0,0.3)", borderRadius: 20, padding: "2px 10px" }}>
            <span style={{ fontSize: 10, fontWeight: 800, color: "#FFD700", fontFamily: "var(--fm)" }}>+500 XP</span>
          </div>
        </div>
        <p style={{ fontSize: 13, fontWeight: 700, color: "var(--t1)", marginBottom: 8 }}>Hit 150g protein today</p>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ flex: 1, height: 6, borderRadius: 6, background: "rgba(255,255,255,0.05)", overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${Math.round((tp / 150) * 100)}%`, background: "linear-gradient(90deg, #FFD700aa, #FFD700)", borderRadius: 6, boxShadow: "0 0 8px rgba(255,214,0,0.4)", transition: "width 1s ease" }} />
          </div>
          <span style={{ fontSize: 10, fontWeight: 700, color: "#FFD700", fontFamily: "var(--fm)", flexShrink: 0 }}>
            {tp}g / 150g
          </span>
        </div>
      </div>

      {/* Today's meals row */}
      <div style={{ ...fadeUp(0.15), marginBottom: 10 }}>
        <div style={{ background: "var(--card)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: 18, padding: "12px" }}>
          <p style={{ fontSize: 9, fontWeight: 700, color: "var(--t3)", fontFamily: "var(--fm)", letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 10 }}>Today's Meals</p>
          <div style={{ display: "flex", gap: 8 }}>
            {todayMeals.map((m, i) => {
              const r = getRank(m.score);
              return (
                <div key={i} onClick={() => { setSel(m); go("mr"); }} style={{
                  flex: 1, background: "rgba(255,255,255,0.03)", borderRadius: 12,
                  padding: "10px 4px", textAlign: "center", cursor: "pointer",
                  border: `1px solid ${r.color}25`,
                }}>
                  <div style={{ marginBottom: 4, display: "flex", justifyContent: "center" }}><FoodIcon size={20} color={r.color} /></div>
                  <div style={{ fontSize: 8, color: "var(--t3)", fontFamily: "var(--fm)", marginBottom: 3, fontWeight: 600, letterSpacing: ".04em" }}>{["BRKFST","LUNCH","DINNER"][i]}</div>
                  <div style={{ fontSize: 13, fontWeight: 900, color: r.color, fontFamily: "var(--fm)" }}>{m.score}</div>
                </div>
              );
            })}
            <div onClick={() => go("upload")} style={{
              flex: 1, background: "rgba(255,23,68,0.04)", borderRadius: 12,
              padding: "10px 4px", textAlign: "center", cursor: "pointer",
              border: "1px dashed rgba(255,23,68,0.25)",
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 3,
            }}>
              <span style={{ fontSize: 20, color: "var(--acc)", lineHeight: 1 }}>+</span>
              <span style={{ fontSize: 8, color: "var(--acc)", fontFamily: "var(--fm)", fontWeight: 700, letterSpacing: ".04em" }}>ADD MEAL</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Meals */}
      <p style={{ ...fadeUp(0.2), fontSize: 9, fontWeight: 700, color: "var(--t3)", letterSpacing: ".1em", textTransform: "uppercase", fontFamily: "var(--fm)", marginBottom: 8, paddingLeft: 2 }}>Recent Meals</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
        {MOCK_MEALS.map((meal, i) => {
          const r = getRank(meal.score);
          return (
            <div key={meal.id} onClick={() => { setSel(meal); go("mr"); }} style={{
              background: "var(--card)", borderRadius: 15,
              border: `1px solid ${r.color}18`, padding: "11px 13px",
              cursor: "pointer", display: "flex", alignItems: "center", gap: 11,
              animation: `mrh-up 0.5s cubic-bezier(0.22,1.2,0.36,1) ${0.22 + i * 0.05}s both`,
              opacity: 0, position: "relative", overflow: "hidden",
            }}>
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${meal.score}%`, background: `linear-gradient(90deg, ${r.color}08, transparent)`, pointerEvents: "none" }} />
              <div style={{ width: 42, height: 42, borderRadius: 12, background: "var(--elev)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, border: `1px solid ${r.color}20` }}><FoodIcon size={22} color={r.color} /></div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 3, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{meal.name}</div>
                <div style={{ fontSize: 10, color: "var(--t3)", fontFamily: "var(--fm)", display: "flex", gap: 6 }}>
                  <span>{meal.cal}kcal</span>
                  <span style={{ color: "#00E5FF" }}>{meal.protein}g P</span>
                  <span style={{ color: "#FFD700" }}>{meal.carbs}g C</span>
                  <span style={{ color: "#B388FF" }}>{meal.fat}g F</span>
                </div>
              </div>
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <div style={{ fontSize: 16, fontWeight: 900, color: r.color, fontFamily: "var(--fm)", lineHeight: 1, marginBottom: 2 }}>{meal.score}</div>
                <div style={{ fontSize: 8, fontWeight: 700, color: r.color, fontFamily: "var(--fm)", letterSpacing: ".05em" }}>{r.name.toUpperCase()}</div>
                <div style={{ fontSize: 9, color: "var(--t3)", fontFamily: "var(--fm)", marginTop: 2 }}>{meal.time}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};


const MealResult = ({ meal, go }) => {
  if (!meal) return null;
  const r = getRank(meal.score);
  return (
    <div style={{ minHeight: "100vh", padding: "0 0 100px", paddingTop: TOPBAR_H, animation: "popIn .4s cubic-bezier(0.22,1.2,.36,1) both" }}>
      <div style={{ padding: "16px 16px 0", display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
        <button onClick={() => go("home")} style={{ background: "var(--card)", border: "1px solid var(--bdr)", borderRadius: 10, width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "var(--t1)", fontSize: 16 }}>←</button>
        <h2 style={{ fontSize: 17, fontWeight: 700, flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{meal.name}</h2>
      </div>
      <div style={{ margin: "0 16px 16px", borderRadius: 20, background: `linear-gradient(135deg, var(--card), ${r.color}10)`, border: `1px solid ${r.color}20`, padding: 20, display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 68, height: 68, borderRadius: 18, background: "var(--elev)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><FoodIcon size={34} color={r.color} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 4 }}>
            <span style={{ fontSize: 40, fontWeight: 900, color: r.color, fontFamily: "var(--fm)" }}>{meal.score}</span>
            <span style={{ fontSize: 13, color: "var(--t3)" }}>/100</span>
          </div>
          <p style={{ fontSize: 11, color: "var(--t3)", fontFamily: "var(--fm)" }}>{meal.time}</p>
        </div>
        <RankBadge rank={meal.score} size="md" animated />
      </div>
      <div style={{ padding: "0 16px", marginBottom: 12 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8 }}>
          {[
            { l: "CAL", v: meal.cal, unit: "", color: "var(--acc)" },
            { l: "PRO", v: meal.protein, unit: "g", color: "#00E5FF" },
            { l: "CARB", v: meal.carbs, unit: "g", color: "#FFD700" },
            { l: "FAT", v: meal.fat, unit: "g", color: "#B388FF" },
          ].map(m => (
            <Card key={m.l} style={{ textAlign: "center", padding: "12px 4px" }}>
              <div style={{ fontSize: 17, fontWeight: 800, color: m.color, fontFamily: "var(--fm)" }}>{m.v}{m.unit}</div>
              <div style={{ fontSize: 9, color: "var(--t3)", fontFamily: "var(--fm)", letterSpacing: ".06em", marginTop: 2 }}>{m.l}</div>
            </Card>
          ))}
        </div>
      </div>
      <div style={{ padding: "0 16px", marginBottom: 12 }}>
        <Card>
          <p style={{ fontSize: 10, fontWeight: 700, color: "var(--t3)", letterSpacing: ".1em", textTransform: "uppercase", fontFamily: "var(--fm)", marginBottom: 10 }}>Ingredients</p>
          {meal.foods.map((f, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 0", borderBottom: i < meal.foods.length - 1 ? "1px solid var(--bdr)" : "none" }}>
              <span style={{ fontSize: 11, color: "var(--acc)", fontWeight: 700, fontFamily: "var(--fm)", width: 16 }}>{i + 1}</span>
              <span style={{ fontSize: 13, color: "var(--t1)" }}>{f}</span>
            </div>
          ))}
        </Card>
      </div>
      <div style={{ padding: "0 16px" }}>
        <Card style={{ border: `1px solid ${r.color}20`, background: `linear-gradient(135deg, var(--card), ${r.color}08)` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <span style={{ fontSize: 16 }}>🔬</span>
            <p style={{ fontSize: 11, fontWeight: 700, color: r.color, letterSpacing: ".08em", textTransform: "uppercase", fontFamily: "var(--fm)" }}>Why this rank?</p>
          </div>
          <p style={{ fontSize: 13, lineHeight: 1.6, color: "var(--t2)", marginBottom: 10 }}>
            {meal.score >= 80 ? "Excellent macro balance with high protein and clean energy sources. This meal fuels performance and supports muscle growth." : meal.score >= 70 ? "Good nutritional profile with solid protein content. Minor improvements in micronutrient density would push this higher." : "Moderate nutrition score. Consider increasing protein content and reducing refined carbohydrates."}
          </p>
          <p style={{ fontSize: 11, fontWeight: 700, color: "var(--t3)", letterSpacing: ".08em", textTransform: "uppercase", fontFamily: "var(--fm)", marginBottom: 6 }}>Improve this meal</p>
          {["Increase protein by 10–20g for optimal muscle protein synthesis", "Add fibrous vegetables to boost micronutrient density", "Track sodium if having this multiple days in a row"].map((tip, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 5 }}>
              <span style={{ color: "var(--acc)", fontSize: 12, marginTop: 1 }}>→</span>
              <span style={{ fontSize: 12, color: "var(--t2)", lineHeight: 1.5 }}>{tip}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
};

const ManualScoreReveal = ({ score, color }) => {
  const [burst, setBurst] = useState(false);
  return (
    <div style={{ position: "relative", display: "flex", alignItems: "baseline", gap: 3 }}>
      {burst && <Particles color={color} count={16} />}
      <ScoreCounter target={score} color={color} onDone={() => setBurst(true)} />
    </div>
  );
};

const UploadScoreReveal = ({ score, rankColor, rankName }) => {
  const [burst, setBurst] = useState(false);
  const [showXP, setShowXP] = useState(false);
  const xp = Math.round(score * 2.8);

  return (
    <div style={{ textAlign: "center", marginBottom: 28 }}>
      <p style={{ fontSize: 10, fontWeight: 700, color: "var(--t3)", letterSpacing: ".12em", textTransform: "uppercase", fontFamily: "var(--fm)", marginBottom: 16 }}>
        Meal Ranked
      </p>

      {/* Badge + counter row */}
      <div style={{ position: "relative", display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
        <div style={{ animation: "rank-stamp 0.65s cubic-bezier(0.34,1.56,0.64,1) 0.2s both", opacity: 0 }}>
          <RankBadge rank={score} size="xl" animated />
        </div>

        {/* Counter */}
        <div style={{ position: "relative", display: "flex", alignItems: "baseline", gap: 4 }}>
          {burst && <Particles color={rankColor} count={20} />}
          {showXP && <XPFloat xp={xp} color="#FFD700" />}
          <ScoreCounter
            target={score}
            color={rankColor}
            onDone={() => { setBurst(true); setTimeout(() => setShowXP(true), 200); }}
          />
          <span style={{ fontSize: 18, color: "var(--t3)", fontFamily: "var(--fm)", fontWeight: 600 }}>/100</span>
        </div>

        {/* Rank label */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          background: `${rankColor}15`, border: `1px solid ${rankColor}35`,
          borderRadius: 20, padding: "4px 14px",
          animation: "popIn .4s cubic-bezier(0.22,1.2,.36,1) 1.6s both", opacity: 0,
        }}>
          <div style={{ width: 7, height: 7, borderRadius: "50%", background: rankColor, boxShadow: `0 0 8px ${rankColor}` }} />
          <span style={{ fontSize: 12, fontWeight: 800, color: rankColor, fontFamily: "var(--fm)", letterSpacing: ".1em" }}>
            {rankName.toUpperCase()}
          </span>
        </div>
      </div>
    </div>
  );
};

const FOOD_DB = [
  { name: "Chicken Breast", cal: 165, protein: 31, carbs: 0, fat: 3.6 },
  { name: "Rice (cooked)", cal: 130, protein: 2.7, carbs: 28, fat: 0.3 },
  { name: "Broccoli", cal: 34, protein: 2.8, carbs: 6.6, fat: 0.4 },
  { name: "Salmon", cal: 208, protein: 20, carbs: 0, fat: 13 },
  { name: "Sweet Potato", cal: 86, protein: 1.6, carbs: 20, fat: 0.1 },
  { name: "Eggs", cal: 155, protein: 13, carbs: 1.1, fat: 11 },
  { name: "Oats", cal: 389, protein: 17, carbs: 66, fat: 7 },
  { name: "Banana", cal: 89, protein: 1.1, carbs: 23, fat: 0.3 },
  { name: "Avocado", cal: 160, protein: 2, carbs: 9, fat: 15 },
  { name: "Greek Yogurt", cal: 59, protein: 10, carbs: 3.6, fat: 0.4 },
  { name: "Whey Protein", cal: 400, protein: 80, carbs: 10, fat: 5 },
  { name: "Peanut Butter", cal: 588, protein: 25, carbs: 20, fat: 50 },
  { name: "Olive Oil", cal: 884, protein: 0, carbs: 0, fat: 100 },
  { name: "Almonds", cal: 579, protein: 21, carbs: 22, fat: 50 },
  { name: "Steak", cal: 271, protein: 26, carbs: 0, fat: 18 },
  { name: "Pasta (cooked)", cal: 131, protein: 5, carbs: 25, fat: 1.1 },
  { name: "Bread", cal: 265, protein: 9, carbs: 49, fat: 3.2 },
  { name: "Milk", cal: 61, protein: 3.2, carbs: 4.8, fat: 3.3 },
  { name: "Apple", cal: 52, protein: 0.3, carbs: 14, fat: 0.2 },
  { name: "Blueberries", cal: 57, protein: 0.7, carbs: 14, fat: 0.3 },
];

const MOCK_RECIPES = {
  "Best Match": [
    { name: "Chicken & Quinoa Bowl", emoji: "🥗", cal: 580, protein: 72, carbs: 48, fat: 11, score: 94, price: 2.80, ingredients: ["Chicken breast 200g", "Quinoa 150g", "Spinach 80g", "Cherry tomatoes 60g", "Lemon juice 20ml", "Olive oil 5ml"] },
    { name: "Chicken & Sweet Potato", emoji: "🍠", cal: 545, protein: 65, carbs: 44, fat: 9, score: 96, price: 2.60, ingredients: ["Chicken breast 180g", "Sweet potato 200g", "Broccoli 150g", "Olive oil 5ml", "Mixed herbs 5g"] },
    { name: "Turkey Rice Bowl", emoji: "🍚", cal: 610, protein: 68, carbs: 55, fat: 10, score: 91, price: 2.40, ingredients: ["Turkey mince 200g", "Brown rice 180g", "Courgette 100g", "Bell pepper 80g", "Garlic 2 cloves", "Soy sauce 15ml"] },
  ],
  "Indian": [
    { name: "Saag Chicken", emoji: "🥬", cal: 490, protein: 62, carbs: 18, fat: 16, score: 92, price: 2.70, ingredients: ["Chicken breast 200g", "Spinach 200g", "Cream 30ml", "Onion 80g", "Garlic 3 cloves", "Garam masala 8g", "Fenugreek 3g"] },
    { name: "Chicken Tikka Masala", emoji: "🍛", cal: 520, protein: 58, carbs: 32, fat: 14, score: 89, price: 2.90, ingredients: ["Chicken breast 200g", "Tomatoes 200g", "Greek yogurt 100g", "Onion 100g", "Garlic 3 cloves", "Ginger 10g", "Tikka spices 15g", "Basmati rice 150g"] },
    { name: "Dal & Brown Rice", emoji: "🫘", cal: 460, protein: 24, carbs: 68, fat: 6, score: 87, price: 1.20, ingredients: ["Red lentils 150g", "Brown rice 150g", "Spinach 100g", "Onion 80g", "Cumin 5g", "Turmeric 3g", "Coriander 10g"] },
  ],
  "Japanese": [
    { name: "Teriyaki Chicken Bowl", emoji: "🍱", cal: 555, protein: 74, carbs: 52, fat: 8, score: 97, price: 3.10, ingredients: ["Chicken breast 200g", "Brown rice 180g", "Edamame 80g", "Spring onions 30g", "Teriyaki sauce 30ml", "Sesame seeds 5g"] },
    { name: "Salmon Soba Noodles", emoji: "🍜", cal: 520, protein: 48, carbs: 56, fat: 12, score: 90, price: 3.40, ingredients: ["Salmon fillet 180g", "Soba noodles 150g", "Cucumber 80g", "Nori 5g", "Soy sauce 20ml", "Mirin 10ml", "Sesame oil 5ml"] },
    { name: "Tofu Miso Bowl", emoji: "🥢", cal: 410, protein: 32, carbs: 44, fat: 11, score: 88, price: 2.10, ingredients: ["Firm tofu 200g", "Brown rice 150g", "Miso paste 20g", "Wakame 10g", "Spring onions 20g", "Broccoli 100g"] },
  ],
  "Italian": [
    { name: "Turkey Bolognese", emoji: "🫙", cal: 540, protein: 62, carbs: 48, fat: 10, score: 93, price: 2.30, ingredients: ["Turkey mince 200g", "Wholegrain pasta 150g", "Chopped tomatoes 200g", "Onion 80g", "Garlic 3 cloves", "Mixed herbs 5g"] },
    { name: "Tuna Nicoise", emoji: "🥗", cal: 480, protein: 46, carbs: 28, fat: 18, score: 91, price: 3.20, ingredients: ["Tuna steak 180g", "New potatoes 150g", "Green beans 100g", "Eggs x2", "Olives 30g", "Capers 15g", "Dijon mustard 10g"] },
    { name: "Chicken Pesto Pasta", emoji: "🍝", cal: 600, protein: 55, carbs: 62, fat: 14, score: 87, price: 2.50, ingredients: ["Chicken breast 180g", "Wholegrain pasta 150g", "Basil pesto 30g", "Cherry tomatoes 80g", "Parmesan 15g", "Rocket 30g"] },
  ],
  "Mexican": [
    { name: "Chicken Burrito Bowl", emoji: "🌯", cal: 570, protein: 66, carbs: 50, fat: 12, score: 92, price: 2.70, ingredients: ["Chicken breast 200g", "Brown rice 150g", "Black beans 80g", "Salsa 60g", "Greek yogurt 50g", "Avocado 40g", "Lime juice 15ml"] },
    { name: "Prawn Tacos", emoji: "🌮", cal: 440, protein: 44, carbs: 42, fat: 9, score: 90, price: 3.00, ingredients: ["King prawns 200g", "Corn tortillas x3", "Cabbage slaw 100g", "Mango salsa 60g", "Lime 1", "Coriander 10g"] },
    { name: "Fajita Steak Salad", emoji: "🥩", cal: 490, protein: 52, carbs: 22, fat: 20, score: 88, price: 3.50, ingredients: ["Sirloin steak 180g", "Mixed peppers 150g", "Onion 80g", "Romaine 80g", "Fajita spice 10g", "Greek yogurt 40g"] },
  ],
  "Chinese": [
    { name: "Steamed Chicken & Veg", emoji: "🥢", cal: 430, protein: 66, carbs: 20, fat: 8, score: 96, price: 2.20, ingredients: ["Chicken breast 200g", "Bok choy 150g", "Mushrooms 100g", "Ginger 10g", "Soy sauce 20ml", "Sesame oil 5ml", "Brown rice 120g"] },
    { name: "Prawn Stir Fry", emoji: "🍤", cal: 380, protein: 42, carbs: 32, fat: 7, score: 93, price: 2.80, ingredients: ["King prawns 180g", "Mixed vegetables 200g", "Egg noodles 100g", "Soy sauce 20ml", "Oyster sauce 15ml", "Spring onions 20g"] },
    { name: "Beef & Broccoli", emoji: "🥦", cal: 510, protein: 54, carbs: 28, fat: 18, score: 89, price: 3.10, ingredients: ["Lean beef strips 180g", "Broccoli 200g", "Oyster sauce 25ml", "Garlic 3 cloves", "Ginger 8g", "Brown rice 150g"] },
  ],
  "British": [
    { name: "Chicken & Veg Stew", emoji: "🍲", cal: 460, protein: 58, carbs: 30, fat: 10, score: 94, price: 2.40, ingredients: ["Chicken thigh 200g", "Carrots 100g", "Leeks 80g", "Pearl barley 80g", "Chicken stock 300ml", "Thyme 3g"] },
    { name: "Baked Salmon & Veg", emoji: "🐟", cal: 520, protein: 52, carbs: 24, fat: 22, score: 91, price: 3.80, ingredients: ["Salmon fillet 200g", "New potatoes 150g", "Asparagus 100g", "Lemon 1", "Dill 5g", "Olive oil 10ml"] },
    { name: "Tuna Jacket Potato", emoji: "🥔", cal: 490, protein: 38, carbs: 60, fat: 8, score: 85, price: 1.80, ingredients: ["Baking potato 250g", "Tuna 120g", "Greek yogurt 50g", "Spring onions 20g", "Sweetcorn 40g"] },
  ],
  "Korean": [
    { name: "Bulgogi Chicken", emoji: "🍖", cal: 510, protein: 68, carbs: 32, fat: 11, score: 95, price: 2.90, ingredients: ["Chicken breast 220g", "Soy sauce 25ml", "Pear puree 30g", "Garlic 3 cloves", "Sesame oil 8ml", "Spring onions 20g", "Brown rice 150g"] },
    { name: "Bibimbap Bowl", emoji: "🍲", cal: 540, protein: 50, carbs: 58, fat: 10, score: 93, price: 2.60, ingredients: ["Lean beef mince 150g", "Brown rice 180g", "Spinach 80g", "Carrots 60g", "Courgette 60g", "Egg x1", "Gochujang 15g"] },
    { name: "Kimchi Tofu Stew", emoji: "🥬", cal: 380, protein: 30, carbs: 24, fat: 14, score: 88, price: 1.90, ingredients: ["Firm tofu 200g", "Kimchi 100g", "Mushrooms 80g", "Courgette 80g", "Doenjang paste 20g"] },
  ],
  "Arab": [
    { name: "Chicken Shawarma Bowl", emoji: "🌯", cal: 550, protein: 64, carbs: 42, fat: 14, score: 92, price: 2.60, ingredients: ["Chicken breast 200g", "Brown rice 150g", "Hummus 60g", "Cucumber 80g", "Tomatoes 80g", "Shawarma spice 10g", "Parsley 10g"] },
    { name: "Grilled Kofta Salad", emoji: "🥗", cal: 470, protein: 58, carbs: 18, fat: 18, score: 90, price: 2.80, ingredients: ["Lean lamb mince 200g", "Mixed salad 100g", "Onion 60g", "Cumin 5g", "Coriander 5g", "Tahini 20g", "Lemon 1"] },
    { name: "Lentil Soup & Pitta", emoji: "🍲", cal: 420, protein: 22, carbs: 62, fat: 7, score: 86, price: 1.40, ingredients: ["Red lentils 150g", "Onion 100g", "Cumin 5g", "Turmeric 3g", "Lemon juice 20ml", "Wholemeal pitta x1"] },
  ],
};

const CUISINE_TABS = ["Best Match", "Indian", "Japanese", "Italian", "Mexican", "Chinese", "British", "Korean", "Arab"];

// --- Premium AI Tips ---
const PremiumTips = ({ rankColor }) => {
  const freeTips = [
    { text: "Swap jasmine rice for brown rice — same calories, 3× the fibre" },
    { text: "Skip the olive oil drizzle to cut 88 kcal without losing any protein" },
    { text: "Add 80g spinach — zero macro impact, big boost in iron & vitamin K" },
  ];
  const lockedTips = [
    "Your fat-to-protein ratio of 0.26 is good, but shifting it to 0.18 could improve body composition...",
    "Eating this meal within 45 min post-workout increases muscle protein synthesis by up to 25%...",
  ];
  return (
    <Card style={{ marginBottom: 12, border: `1px solid ${rankColor}20`, background: `linear-gradient(135deg, var(--card), ${rankColor}08)` }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <LightningIcon size={16} color={rankColor} />
          <p style={{ fontSize: 11, fontWeight: 700, color: rankColor, letterSpacing: ".08em", textTransform: "uppercase", fontFamily: "var(--fm)" }}>AI Improvement Tips</p>
        </div>
        <div style={{ background: `${rankColor}20`, border: `1px solid ${rankColor}40`, borderRadius: 6, padding: "2px 8px" }}>
          <span style={{ fontSize: 9, fontWeight: 800, color: rankColor, fontFamily: "var(--fm)", letterSpacing: ".08em" }}>PREMIUM</span>
        </div>
      </div>
      {freeTips.map((tip, i) => (
        <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 10, animation: `popIn .4s ${0.1 + i * 0.08}s cubic-bezier(0.22,1.2,.36,1) both`, opacity: 0 }}>
          <div style={{ flexShrink: 0, marginTop: 2 }}><LightningIcon size={13} color={rankColor} /></div>
          <span style={{ fontSize: 13, color: "var(--t1)", lineHeight: 1.5 }}>{tip.text}</span>
        </div>
      ))}
      <div style={{ position: "relative", marginTop: 4, borderRadius: 10, overflow: "hidden" }}>
        {lockedTips.map((tip, i) => (
          <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 8, filter: "blur(4px)", userSelect: "none", opacity: 0.5 }}>
            <div style={{ flexShrink: 0 }}><StarIcon size={14} color="var(--t3)" /></div>
            <span style={{ fontSize: 13, color: "var(--t1)", lineHeight: 1.5 }}>{tip}</span>
          </div>
        ))}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 0%, var(--card) 50%)", display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 8 }}>
          <button style={{ background: rankColor, border: "none", borderRadius: 20, padding: "7px 18px", color: "#fff", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "var(--fm)", boxShadow: `0 0 16px ${rankColor}50` }}>
            Unlock 2 More Tips — Upgrade
          </button>
        </div>
      </div>
    </Card>
  );
};

// --- Recipe Card ---
const RecipeCard = ({ recipe, scannedScore, onClick }) => {
  const delta = recipe.score - scannedScore;
  const recipeRank = getRank(recipe.score);
  return (
    <div onClick={onClick} style={{ background: "var(--card)", border: "1px solid var(--bdr)", borderRadius: 14, padding: 14, marginBottom: 10, cursor: "pointer", display: "flex", alignItems: "center", gap: 12, transition: "all .2s" }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--bdrL)"; e.currentTarget.style.background = "var(--cardH)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--bdr)"; e.currentTarget.style.background = "var(--card)"; }}>
      <div style={{ fontSize: 36, width: 52, height: 52, background: "var(--elev)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{recipe.emoji}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
          <p style={{ fontSize: 14, fontWeight: 700, color: "var(--t1)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "65%" }}>{recipe.name}</p>
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <div style={{ background: "#00C85320", border: "1px solid #00C85340", borderRadius: 6, padding: "2px 6px" }}>
              <span style={{ fontSize: 10, fontWeight: 800, color: "#00C853", fontFamily: "var(--fm)" }}>↑{delta} pts</span>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, marginBottom: 5 }}>
          {[
            { l: "CAL", v: recipe.cal, c: "var(--acc)" },
            { l: "PRO", v: `${recipe.protein}g`, c: "#00E5FF" },
            { l: "FAT", v: `${recipe.fat}g`, c: "#B388FF" },
          ].map(m => (
            <span key={m.l} style={{ fontSize: 11, color: "var(--t3)", fontFamily: "var(--fm)" }}>
              <span style={{ color: m.c, fontWeight: 700 }}>{m.v}</span> {m.l}
            </span>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{ flex: 1, height: 3, borderRadius: 3, background: "rgba(255,255,255,.05)", overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${recipe.score}%`, borderRadius: 3, background: `linear-gradient(90deg, ${recipeRank.color}, ${recipeRank.color}99)` }} />
          </div>
          <span style={{ fontSize: 10, fontWeight: 800, color: recipeRank.color, fontFamily: "var(--fm)" }}>{recipe.score}</span>
          <span style={{ fontSize: 9, color: "var(--t3)", fontFamily: "var(--fm)" }}>£{recipe.price.toFixed(2)}/srv</span>
        </div>
      </div>
      <span style={{ color: "var(--t3)", fontSize: 14, flexShrink: 0 }}>›</span>
    </div>
  );
};

// --- Recipe Suggestions ---
const RecipeSuggestions = ({ scannedScore, onSelect }) => {
  const [activeCuisine, setActiveCuisine] = useState("Best Match");
  const tabRef = useRef(null);
  const recipes = MOCK_RECIPES[activeCuisine] || [];
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
        <p style={{ fontSize: 11, fontWeight: 700, color: "var(--t3)", letterSpacing: ".1em", textTransform: "uppercase", fontFamily: "var(--fm)" }}>Better Recipes</p>
        <div style={{ background: "#FFD70020", border: "1px solid #FFD70040", borderRadius: 6, padding: "2px 8px" }}>
          <span style={{ fontSize: 9, fontWeight: 800, color: "#FFD700", fontFamily: "var(--fm)", letterSpacing: ".08em" }}>PREMIUM</span>
        </div>
      </div>
      {/* Cuisine tabs */}
      <div ref={tabRef} style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 10, scrollbarWidth: "none", WebkitOverflowScrolling: "touch", marginBottom: 12 }}>
        {CUISINE_TABS.map(cuisine => (
          <button key={cuisine} onClick={() => setActiveCuisine(cuisine)} style={{
            background: activeCuisine === cuisine ? "var(--acc)" : "var(--card)",
            border: activeCuisine === cuisine ? "1px solid var(--acc)" : "1px solid var(--bdr)",
            borderRadius: 20, padding: "5px 14px", cursor: "pointer",
            color: activeCuisine === cuisine ? "#fff" : "var(--t2)",
            fontSize: 12, fontWeight: 700, whiteSpace: "nowrap", fontFamily: "var(--fm)",
            transition: "all .2s", flexShrink: 0,
            boxShadow: activeCuisine === cuisine ? "0 0 12px var(--accG)" : "none",
          }}>{cuisine}</button>
        ))}
      </div>
      {recipes.map((recipe, i) => (
        <div key={recipe.name} style={{ animation: `popIn .35s ${i * 0.07}s cubic-bezier(0.22,1.2,.36,1) both`, opacity: 0 }}>
          <RecipeCard recipe={recipe} scannedScore={scannedScore} onClick={() => onSelect(recipe)} />
        </div>
      ))}
    </div>
  );
};

// --- Recipe Comparison Overlay ---
const RecipeComparison = ({ scannedMeal, recipe, onClose }) => {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 10); }, []);
  const close = () => { setVisible(false); setTimeout(onClose, 300); };

  const scannedRank = getRank(scannedMeal.score);
  const recipeRank = getRank(recipe.score);
  const proteinDelta = recipe.protein - scannedMeal.protein;
  const fatDelta = recipe.fat - scannedMeal.fat;
  const calDelta = recipe.cal - scannedMeal.cal;
  const scoreDelta = recipe.score - scannedMeal.score;

  const fmtDelta = (v, unit = "") => v > 0 ? `+${v}${unit}` : `${v}${unit}`;
  const deltaColor = (v, preferLow = false) => {
    if (v === 0) return "var(--t3)";
    return (v > 0) === !preferLow ? "#00C853" : "#FF5252";
  };

  const rows = [
    { label: "Score", yours: scannedMeal.score, theirs: recipe.score, delta: fmtDelta(scoreDelta), dc: deltaColor(scoreDelta), unit: "" },
    { label: "Calories", yours: scannedMeal.cal, theirs: recipe.cal, delta: fmtDelta(calDelta), dc: deltaColor(calDelta, true), unit: "" },
    { label: "Protein", yours: `${scannedMeal.protein}g`, theirs: `${recipe.protein}g`, delta: fmtDelta(proteinDelta, "g"), dc: deltaColor(proteinDelta), unit: "g" },
    { label: "Fat", yours: `${scannedMeal.fat}g`, theirs: `${recipe.fat}g`, delta: fmtDelta(fatDelta, "g"), dc: deltaColor(fatDelta, true), unit: "g" },
    { label: "Carbs", yours: `${scannedMeal.carbs}g`, theirs: `${recipe.carbs}g`, delta: fmtDelta(recipe.carbs - scannedMeal.carbs, "g"), dc: deltaColor(recipe.carbs - scannedMeal.carbs, false), unit: "g" },
    { label: "Est. Cost", yours: `£${scannedMeal.price}`, theirs: `£${recipe.price.toFixed(2)}`, delta: `£${(recipe.price - scannedMeal.price).toFixed(2)}`, dc: deltaColor(recipe.price - scannedMeal.price, true), unit: "" },
  ];

  const highlights = [
    fatDelta < 0 && `${Math.round(Math.abs(fatDelta / scannedMeal.fat * 100))}% less fat`,
    proteinDelta > 0 && `${Math.round(proteinDelta / scannedMeal.protein * 100)}% more protein`,
    calDelta < 0 && `${Math.abs(calDelta)} fewer calories`,
    (recipe.price - scannedMeal.price) < 0 && `£${Math.abs(recipe.price - scannedMeal.price).toFixed(2)} cheaper/serving`,
  ].filter(Boolean);

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 200 }}>
      <div onClick={close} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.6)", transition: "opacity .3s", opacity: visible ? 1 : 0 }} />
      <div style={{
        position: "absolute", bottom: 0, left: "50%", transform: `translateX(-50%) translateY(${visible ? 0 : "100%"})`,
        width: "100%", maxWidth: 430, background: "var(--bg)", borderRadius: "24px 24px 0 0",
        border: "1px solid var(--bdr)", borderBottom: "none", padding: "0 0 env(safe-area-inset-bottom,20px)",
        transition: "transform .3s cubic-bezier(0.22,1,.36,1)", maxHeight: "90vh", overflowY: "auto",
      }}>
        {/* Handle */}
        <div style={{ display: "flex", justifyContent: "center", padding: "12px 0 0" }}>
          <div style={{ width: 36, height: 4, borderRadius: 2, background: "var(--bdr)" }} />
        </div>
        <div style={{ padding: "16px 20px 24px" }}>
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: "var(--t3)", letterSpacing: ".1em", textTransform: "uppercase", fontFamily: "var(--fm)" }}>Side-by-Side</p>
            <button onClick={close} style={{ background: "var(--card)", border: "1px solid var(--bdr)", borderRadius: 8, width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "var(--t2)", fontSize: 14 }}>✕</button>
          </div>
          {/* Meal names */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 8, alignItems: "center", marginBottom: 16 }}>
            <div style={{ textAlign: "center", background: `${scannedRank.color}15`, border: `1px solid ${scannedRank.color}30`, borderRadius: 12, padding: "10px 8px" }}>
              <div style={{ marginBottom: 4, display: "flex", justifyContent: "center" }}><FoodIcon size={22} color="var(--t2)" /></div>
              <p style={{ fontSize: 11, fontWeight: 700, color: scannedRank.color, fontFamily: "var(--fm)" }}>YOUR MEAL</p>
              <p style={{ fontSize: 9, color: "var(--t3)", marginTop: 2 }}>Chicken & Rice</p>
            </div>
            <div style={{ fontSize: 13, color: "var(--t3)", fontWeight: 700 }}>vs</div>
            <div style={{ textAlign: "center", background: `${recipeRank.color}15`, border: `1px solid ${recipeRank.color}30`, borderRadius: 12, padding: "10px 8px" }}>
              <div style={{ marginBottom: 4, display: "flex", justifyContent: "center" }}><FoodIcon size={22} color="var(--t2)" /></div>
              <p style={{ fontSize: 11, fontWeight: 700, color: recipeRank.color, fontFamily: "var(--fm)" }}>RECIPE</p>
              <p style={{ fontSize: 9, color: "var(--t3)", marginTop: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{recipe.name}</p>
            </div>
          </div>
          {/* Rows */}
          <div style={{ background: "var(--card)", borderRadius: 14, border: "1px solid var(--bdr)", overflow: "hidden", marginBottom: 16 }}>
            {rows.map((row, i) => (
              <div key={row.label} style={{ display: "grid", gridTemplateColumns: "1fr 80px 1fr", alignItems: "center", padding: "11px 14px", borderBottom: i < rows.length - 1 ? "1px solid var(--bdr)" : "none" }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: "var(--t1)", fontFamily: "var(--fm)" }}>{row.yours}</span>
                <div style={{ textAlign: "center" }}>
                  <span style={{ fontSize: 10, color: "var(--t3)", fontFamily: "var(--fm)", textTransform: "uppercase", letterSpacing: ".06em", display: "block" }}>{row.label}</span>
                  <span style={{ fontSize: 11, fontWeight: 800, color: row.dc, fontFamily: "var(--fm)" }}>{row.delta}</span>
                </div>
                <span style={{ fontSize: 14, fontWeight: 700, color: "var(--t1)", fontFamily: "var(--fm)", textAlign: "right" }}>{row.theirs}</span>
              </div>
            ))}
          </div>
          {/* Highlight pills */}
          {highlights.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
              {highlights.map((h, i) => (
                <div key={i} style={{ background: "#00C85315", border: "1px solid #00C85330", borderRadius: 20, padding: "4px 12px" }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: "#00C853", fontFamily: "var(--fm)" }}>✓ {h}</span>
                </div>
              ))}
            </div>
          )}
          {/* CTA */}
          <button style={{ width: "100%", padding: "14px 0", background: "var(--acc)", color: "#fff", border: "none", borderRadius: 14, fontSize: 15, fontWeight: 700, cursor: "pointer", boxShadow: "0 0 24px var(--accG)", fontFamily: "var(--fm)" }}>
            Save Meal Instead
          </button>
        </div>
      </div>
    </div>
  );
};

const Upload = ({ go, user }) => {
  const [phase, setPhase] = useState("idle");
  const [mode, setMode] = useState("photo");
  const [showRankUp, setShowRankUp] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [progress, setProgress] = useState(0);
  const [statusIdx, setStatusIdx] = useState(0);
  const scanStatuses = ["Detecting foods...", "Estimating portions...", "Calculating macros...", "Assigning rank..."];
  const calcStatuses = ["Analysing ingredients...", "Computing macro ratios...", "Calculating score...", "Assigning rank..."];
  const [search, setSearch] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedFoods, setSelectedFoods] = useState([]);
  const [manualResult, setManualResult] = useState(null);
  const [frozenFoods, setFrozenFoods] = useState([]);

  const startScan = () => {
    setMode("photo");
    setPhase("scanning");
    setProgress(0);
    setStatusIdx(0);
    let p = 0;
    const iv = setInterval(() => {
      p += 1;
      setProgress(p);
      setStatusIdx(Math.min(3, Math.floor(p / 25)));
      if (p >= 100) { clearInterval(iv); setTimeout(() => setPhase("results"), 400); }
    }, 35);
  };

  useEffect(() => {
    if (search.length < 2) { setSearchResults([]); setIsSearching(false); return; }
    setIsSearching(true);
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(search)}&json=1&page_size=12&fields=product_name,nutriments,brands&search_simple=1&action=process`
        );
        const data = await res.json();
        const filtered = (data.products || [])
          .filter(p => p.product_name && (p.nutriments?.["energy-kcal_100g"] || p.nutriments?.["energy_100g"]))
          .map(p => ({
            name: p.product_name.slice(0, 45),
            brand: p.brands?.split(",")[0]?.trim() || "",
            cal: Math.round(p.nutriments["energy-kcal_100g"] || (p.nutriments["energy_100g"] || 0) / 4.184),
            protein: Math.round((p.nutriments["proteins_100g"] || 0) * 10) / 10,
            carbs: Math.round((p.nutriments["carbohydrates_100g"] || 0) * 10) / 10,
            fat: Math.round((p.nutriments["fat_100g"] || 0) * 10) / 10,
          }))
          .filter(p => p.cal > 0)
          .slice(0, 6);
        setSearchResults(filtered);
      } catch { setSearchResults([]); }
      finally { setIsSearching(false); }
    }, 350);
    return () => clearTimeout(timer);
  }, [search]);

  const fMacros = (food, grams) => ({
    cal: Math.round(food.cal * grams / 100),
    protein: Math.round(food.protein * grams / 100 * 10) / 10,
    carbs: Math.round(food.carbs * grams / 100 * 10) / 10,
    fat: Math.round(food.fat * grams / 100 * 10) / 10,
  });

  const addFood = (food) => {
    setSelectedFoods(prev => [...prev, { food, grams: 100 }]);
    setSearch("");
    setManualResult(null);
  };

  const removeFood = (i) => {
    setSelectedFoods(prev => prev.filter((_, idx) => idx !== i));
    setManualResult(null);
  };

  const updateGrams = (i, grams) => {
    setSelectedFoods(prev => prev.map((item, idx) => idx === i ? { ...item, grams: Math.max(1, Number(grams) || 1) } : item));
    setManualResult(null);
  };

  const calculateAndRank = () => {
    const totals = selectedFoods.reduce((acc, { food, grams }) => {
      const m = fMacros(food, grams);
      return { cal: acc.cal + m.cal, protein: acc.protein + m.protein, carbs: acc.carbs + m.carbs, fat: acc.fat + m.fat };
    }, { cal: 0, protein: 0, carbs: 0, fat: 0 });
    const targets = user
      ? { protein: user.protein / 3, carbs: user.carbs / 3, fat: user.fat / 3 }
      : { protein: 60, carbs: 90, fat: 25 };
    const accFn = (actual, target) => Math.min(100, Math.max(0, 100 - Math.abs(actual - target) / target * 100));
    const score = Math.round(accFn(totals.protein, targets.protein) * 0.4 + accFn(totals.carbs, targets.carbs) * 0.3 + accFn(totals.fat, targets.fat) * 0.3);
    const frozen = selectedFoods.map(({ food, grams }) => {
      const m = fMacros(food, grams);
      return { name: food.name, amount: `${grams}g`, ...m, confidence: 100 };
    });
    setManualResult({ score, ...totals });
    setFrozenFoods(frozen);
    setMode("manual");
    setPhase("calculating");
    setProgress(0);
    setStatusIdx(0);
    let p = 0;
    const iv = setInterval(() => {
      p += 1;
      setProgress(p);
      setStatusIdx(Math.min(3, Math.floor(p / 25)));
      if (p >= 100) { clearInterval(iv); setTimeout(() => setPhase("results"), 400); }
    }, 40);
  };

  const localMatches = search.length > 1 ? FOOD_DB.filter(f => f.name.toLowerCase().includes(search.toLowerCase())) : [];
  const dropdownItems = searchResults.length > 0 ? searchResults : localMatches;

  const isManualMode = mode === "manual" && manualResult;
  const foods = isManualMode ? frozenFoods : UPLOAD_DETECT_FOODS;
  const totCal = isManualMode ? Math.round(manualResult.cal) : foods.reduce((s, f) => s + f.cal, 0);
  const totPro = isManualMode ? Math.round(manualResult.protein) : Math.round(foods.reduce((s, f) => s + f.protein, 0));
  const totCarb = isManualMode ? Math.round(manualResult.carbs) : Math.round(foods.reduce((s, f) => s + f.carbs, 0));
  const totFat = isManualMode ? Math.round(manualResult.fat) : Math.round(foods.reduce((s, f) => s + f.fat, 0));
  const score = isManualMode ? manualResult.score : 85;
  const r = getRank(score);

  const QUICK_ADD = ["Chicken Breast", "Rice (cooked)", "Eggs", "Oats", "Banana", "Whey Protein", "Avocado", "Sweet Potato"]
    .map(name => FOOD_DB.find(f => f.name === name)).filter(Boolean);

  if (phase === "idle") return (
    <div style={{ minHeight: "100vh", padding: "60px 16px 100px", animation: "popIn .4s cubic-bezier(0.22,1.2,.36,1) both" }}>
      <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Log Your Meal</h2>
      <p style={{ fontSize: 13, color: "var(--t3)", marginBottom: 18 }}>Build your meal and get your macro rank</p>

      {/* Search */}
      <div style={{ position: "relative", marginBottom: 20 }}>
        <div style={{
          background: "var(--card)", borderRadius: 16,
          border: searchFocused ? "1px solid var(--acc)" : "1px solid var(--bdr)",
          boxShadow: searchFocused ? "0 0 12px rgba(255,23,68,0.2)" : "none",
          display: "flex", alignItems: "center", gap: 10, padding: "0 16px",
          transition: "border-color .15s, box-shadow .15s",
        }}>
          <span style={{ fontSize: 16, color: "var(--t3)" }}>🔍</span>
          <input
            type="text"
            placeholder="Search food e.g. chicken breast, rice..."
            value={search}
            onChange={e => { setSearch(e.target.value); setManualResult(null); }}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            style={{ background: "none", border: "none", outline: "none", color: "var(--t1)", fontSize: 16, fontWeight: 500, padding: "16px 0", width: "100%", fontFamily: "var(--fd)" }}
          />
          {search.length > 0 && (
            <button onClick={() => setSearch("")} style={{ background: "none", border: "none", color: "var(--t3)", cursor: "pointer", fontSize: 16, padding: 0, lineHeight: 1 }}>✕</button>
          )}
        </div>
        {(isSearching || dropdownItems.length > 0) && (
          <div style={{ position: "absolute", left: 0, right: 0, zIndex: 10, background: "var(--card)", borderRadius: 12, border: "1px solid var(--bdr)", marginTop: 4, overflow: "hidden", boxShadow: "0 8px 24px rgba(0,0,0,0.5)" }}>
            {isSearching ? (
              <div style={{ padding: "14px 16px", textAlign: "center", color: "var(--t3)", fontSize: 13 }}>Searching...</div>
            ) : dropdownItems.map((food, i) => (
              <div key={`${food.name}-${i}`} onClick={() => addFood(food)} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", borderBottom: i < dropdownItems.length - 1 ? "1px solid var(--bdr)" : "none", cursor: "pointer" }}
                onMouseEnter={e => e.currentTarget.style.background = "var(--elev)"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                <div>
                  <span style={{ fontSize: 14, fontWeight: 600, display: "block" }}>{food.name}</span>
                  {food.brand && <span style={{ fontSize: 10, color: "var(--t3)", fontFamily: "var(--fm)" }}>{food.brand}</span>}
                </div>
                <span style={{ fontSize: 11, color: "var(--t3)", fontFamily: "var(--fm)", flexShrink: 0, marginLeft: 8 }}>{food.cal} kcal/100g</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Add */}
      {search.length === 0 && (
        <div style={{ marginBottom: 20 }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: "var(--t3)", letterSpacing: ".1em", textTransform: "uppercase", fontFamily: "var(--fm)", marginBottom: 10 }}>Quick Add</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {QUICK_ADD.map(food => (
              <button key={food.name} onClick={() => addFood(food)} style={{ background: "var(--card)", border: "1px solid var(--bdr)", borderRadius: 14, padding: 12, cursor: "pointer", textAlign: "left", display: "flex", flexDirection: "column", gap: 3 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: "var(--t1)" }}>{food.name}</span>
                <span style={{ fontSize: 11, color: "var(--t3)", fontFamily: "var(--fm)" }}>{food.cal} kcal/100g</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Selected Foods */}
      <div style={{ marginBottom: 16 }}>
        <p style={{ fontSize: 11, fontWeight: 700, color: "var(--t3)", letterSpacing: ".1em", textTransform: "uppercase", fontFamily: "var(--fm)", marginBottom: 10 }}>Selected Foods</p>
        {selectedFoods.length === 0 ? (
          <div style={{ background: "var(--card)", borderRadius: 14, border: "1px dashed var(--bdr)", padding: "20px 16px", textAlign: "center" }}>
            <p style={{ fontSize: 13, color: "var(--t3)", fontFamily: "var(--fd)" }}>No foods added yet</p>
            <p style={{ fontSize: 11, color: "var(--t3)", opacity: 0.6, marginTop: 4 }}>Search or tap above to start</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {selectedFoods.map((item, i) => {
              const m = fMacros(item.food, item.grams);
              return (
                <div key={i} style={{ background: "var(--card)", borderRadius: 14, border: "1px solid var(--bdr)", padding: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                    <span style={{ fontSize: 14, fontWeight: 600 }}>{item.food.name}</span>
                    <button onClick={() => removeFood(i)} style={{ background: "rgba(255,255,255,.06)", border: "none", color: "var(--t3)", cursor: "pointer", fontSize: 12, width: 24, height: 24, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                    <input
                      type="number"
                      min="1"
                      max="2000"
                      value={item.grams}
                      onChange={e => updateGrams(i, e.target.value)}
                      style={{ background: "var(--elev)", border: "1px solid var(--bdr)", borderRadius: 8, color: "var(--t1)", fontSize: 16, fontWeight: 700, padding: "6px 10px", width: 80, fontFamily: "var(--fd)", outline: "none", textAlign: "center" }}
                    />
                    <span style={{ fontSize: 13, color: "var(--t3)", fontFamily: "var(--fm)" }}>g</span>
                  </div>
                  <div style={{ display: "flex", gap: 6 }}>
                    {[{ l: "CAL", v: m.cal, c: "var(--acc)" }, { l: "P", v: `${m.protein}g`, c: "#00E5FF" }, { l: "C", v: `${m.carbs}g`, c: "#FFD700" }, { l: "F", v: `${m.fat}g`, c: "#B388FF" }].map(x => (
                      <div key={x.l} style={{ flex: 1, background: "rgba(255,255,255,.03)", borderRadius: 8, padding: "6px 4px", textAlign: "center" }}>
                        <div style={{ fontSize: 12, fontWeight: 800, color: x.c, fontFamily: "var(--fm)" }}>{x.v}</div>
                        <div style={{ fontSize: 8, color: "var(--t3)", fontFamily: "var(--fm)", marginTop: 1 }}>{x.l}</div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Calculate & Rank */}
      <button
        onClick={selectedFoods.length > 0 ? calculateAndRank : undefined}
        style={{
          width: "100%", padding: "15px 0", border: "none", borderRadius: 14, fontSize: 15, fontWeight: 700,
          cursor: selectedFoods.length > 0 ? "pointer" : "default",
          background: selectedFoods.length > 0 ? "var(--acc)" : "var(--elev)",
          color: selectedFoods.length > 0 ? "#fff" : "var(--t3)",
          boxShadow: selectedFoods.length > 0 ? "0 0 24px var(--accG)" : "none",
          marginBottom: 0,
          transition: "background .2s, color .2s, box-shadow .2s",
        }}>
        Calculate &amp; Rank
      </button>


      {/* OR divider */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "28px 0 16px" }}>
        <div style={{ flex: 1, height: 1, background: "var(--bdr)" }} />
        <span style={{ fontSize: 11, fontWeight: 700, color: "var(--t3)", fontFamily: "var(--fm)", letterSpacing: ".1em" }}>OR</span>
        <div style={{ flex: 1, height: 1, background: "var(--bdr)" }} />
      </div>

      {/* Compact photo upload */}
      <div style={{ background: "var(--card)", borderRadius: 16, border: "1px solid var(--bdr)", padding: "12px 14px", display: "flex", alignItems: "center", gap: 12 }}>
        <CameraIcon size={22} color="var(--t2)" />
        <span style={{ flex: 1, fontSize: 14, fontWeight: 600, color: "var(--t2)" }}>Snap a photo</span>
        {[{ icon: <CameraIcon size={14} color="var(--t1)" />, l: "Camera" }, { icon: <FoodIcon size={14} color="var(--t1)" />, l: "Gallery" }].map(b => (
          <button key={b.l} onClick={startScan} style={{ padding: "8px 14px", background: "var(--elev)", border: "1px solid var(--bdr)", borderRadius: 10, color: "var(--t1)", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
            {b.icon}{b.l}
          </button>
        ))}
      </div>
    </div>
  );

  if (phase === "calculating") return (
    <div style={{ minHeight: "100vh", padding: "60px 16px 100px", display: "flex", flexDirection: "column", alignItems: "center", animation: "popIn .4s cubic-bezier(0.22,1.2,.36,1) both" }}>
      <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6 }}>Calculating Rank</h2>
      <p style={{ fontSize: 13, color: "var(--t3)", marginBottom: 32 }}>Running macro analysis on your meal</p>

      {/* Logo */}
      <div style={{ marginBottom: 28, animation: "rank-stamp 0.7s cubic-bezier(0.34,1.56,0.64,1) both" }}>
        <img src={LOGO_IMAGE} alt="MacroRanked" style={{ width: 160, height: 160, objectFit: "contain", mixBlendMode: "screen", filter: "drop-shadow(0 0 32px var(--acc))" }} />
      </div>

      {/* Live macro counters counting up */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8, width: "100%", maxWidth: 340, marginBottom: 28 }}>
        {[
          { l: "CAL", v: Math.round((manualResult?.cal || 0) * progress / 100), c: "var(--acc)" },
          { l: "PRO", v: `${Math.round((manualResult?.protein || 0) * progress / 100)}g`, c: "#00E5FF" },
          { l: "CARB", v: `${Math.round((manualResult?.carbs || 0) * progress / 100)}g`, c: "#FFD700" },
          { l: "FAT", v: `${Math.round((manualResult?.fat || 0) * progress / 100)}g`, c: "#B388FF" },
        ].map(m => (
          <div key={m.l} style={{ textAlign: "center", background: "var(--card)", borderRadius: 12, border: "1px solid var(--bdr)", padding: "12px 4px" }}>
            <div style={{ fontSize: 16, fontWeight: 800, color: m.c, fontFamily: "var(--fm)" }}>{m.v}</div>
            <div style={{ fontSize: 9, color: "var(--t3)", fontFamily: "var(--fm)", letterSpacing: ".06em", marginTop: 2 }}>{m.l}</div>
          </div>
        ))}
      </div>

      <p style={{ fontSize: 14, fontWeight: 700, color: "var(--acc)", fontFamily: "var(--fm)", letterSpacing: ".05em", marginBottom: 20, minHeight: 20 }}>{calcStatuses[statusIdx]}</p>
      <div style={{ width: "100%", maxWidth: 340 }}>
        <div style={{ width: "100%", height: 6, borderRadius: 6, background: "rgba(255,255,255,.05)", overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${progress}%`, background: "linear-gradient(90deg, var(--acc), #FF6B35)", borderRadius: 6, boxShadow: "0 0 12px var(--acc)", transition: "width .04s linear" }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
          <span style={{ fontSize: 11, color: "var(--t3)", fontFamily: "var(--fm)" }}>Macro Analysis</span>
          <span style={{ fontSize: 11, color: "var(--acc)", fontWeight: 700, fontFamily: "var(--fm)" }}>{progress}%</span>
        </div>
      </div>
    </div>
  );

  if (phase === "scanning") return (
    <div style={{ minHeight: "100vh", padding: "60px 16px 100px", display: "flex", flexDirection: "column", alignItems: "center", animation: "popIn .4s cubic-bezier(0.22,1.2,.36,1) both" }}>
      <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 6 }}>Analysing Meal</h2>
      <p style={{ fontSize: 13, color: "var(--t3)", marginBottom: 24 }}>AI vision scanning your food</p>

      {/* Scanner viewport */}
      <div style={{ width: "100%", maxWidth: 340, aspectRatio: "1/1", borderRadius: 20, background: "var(--card)", border: "1px solid rgba(255,23,68,0.2)", position: "relative", overflow: "hidden", marginBottom: 28, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <img src={LOGO_IMAGE} alt="MacroRanked" style={{ width: 160, height: 160, objectFit: "contain", mixBlendMode: "screen", filter: "drop-shadow(0 0 32px var(--acc))", animation: "popIn .5s cubic-bezier(.34,1.56,.64,1) both" }} />

        {/* Scan line */}
        <div style={{ position: "absolute", left: 0, right: 0, height: 3, background: "linear-gradient(90deg, transparent, var(--acc), transparent)", animation: "sl 1.5s linear infinite", boxShadow: "0 0 18px var(--acc), 0 0 32px var(--accG)" }} />

        {/* Grid overlay */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          backgroundImage: "linear-gradient(rgba(255,23,68,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,23,68,0.04) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          animation: "scanGrid 2s ease-in-out infinite",
        }} />

        {/* Corner brackets */}
        {[
          { top: 12, left: 12, borderTop: "2px solid var(--acc)", borderLeft: "2px solid var(--acc)" },
          { top: 12, right: 12, borderTop: "2px solid var(--acc)", borderRight: "2px solid var(--acc)" },
          { bottom: 12, left: 12, borderBottom: "2px solid var(--acc)", borderLeft: "2px solid var(--acc)" },
          { bottom: 12, right: 12, borderBottom: "2px solid var(--acc)", borderRight: "2px solid var(--acc)" },
        ].map((style, i) => (
          <div key={i} style={{
            position: "absolute", width: 24, height: 24, ...style,
            animation: "scan-corner 1.5s ease-in-out infinite",
            animationDelay: `${i * 0.1}s`,
          }} />
        ))}

        {/* Detected food tags */}
        {progress > 55 && (
          <div style={{ position: "absolute", top: 16, left: 16, animation: "popIn .3s cubic-bezier(0.22,1.2,.36,1) both" }}>
            <div style={{ background: "rgba(0,229,255,0.15)", border: "1px solid rgba(0,229,255,0.4)", borderRadius: 8, padding: "3px 8px" }}>
              <span style={{ fontSize: 9, fontWeight: 700, color: "#00E5FF", fontFamily: "var(--fm)" }}>CHICKEN 96%</span>
            </div>
          </div>
        )}
        {progress > 70 && (
          <div style={{ position: "absolute", bottom: 44, right: 16, animation: "popIn .3s cubic-bezier(0.22,1.2,.36,1) both" }}>
            <div style={{ background: "rgba(255,214,0,0.15)", border: "1px solid rgba(255,214,0,0.4)", borderRadius: 8, padding: "3px 8px" }}>
              <span style={{ fontSize: 9, fontWeight: 700, color: "#FFD700", fontFamily: "var(--fm)" }}>RICE 93%</span>
            </div>
          </div>
        )}
        {progress > 85 && (
          <div style={{ position: "absolute", bottom: 16, left: 16, animation: "popIn .3s cubic-bezier(0.22,1.2,.36,1) both" }}>
            <div style={{ background: "rgba(179,136,255,0.15)", border: "1px solid rgba(179,136,255,0.4)", borderRadius: 8, padding: "3px 8px" }}>
              <span style={{ fontSize: 9, fontWeight: 700, color: "#B388FF", fontFamily: "var(--fm)" }}>BROCCOLI 91%</span>
            </div>
          </div>
        )}
      </div>

      <p style={{ fontSize: 14, fontWeight: 700, color: "var(--acc)", fontFamily: "var(--fm)", letterSpacing: ".05em", marginBottom: 20, minHeight: 20 }}>{scanStatuses[statusIdx]}</p>
      <div style={{ width: "100%", maxWidth: 340 }}>
        <div style={{ width: "100%", height: 6, borderRadius: 6, background: "rgba(255,255,255,.05)", overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${progress}%`, background: "linear-gradient(90deg, var(--acc), #FF6B35)", borderRadius: 6, boxShadow: "0 0 12px var(--acc)", transition: "width .035s linear" }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
          <span style={{ fontSize: 11, color: "var(--t3)", fontFamily: "var(--fm)" }}>AI Vision Analysis</span>
          <span style={{ fontSize: 11, color: "var(--acc)", fontWeight: 700, fontFamily: "var(--fm)" }}>{progress}%</span>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ padding: "60px 16px 100px", minHeight: "100vh", animation: "popIn .4s cubic-bezier(0.22,1.2,.36,1) both" }}>
      {/* Score Reveal Hero */}
      <UploadScoreReveal score={score} rankColor={r.color} rankName={r.name} />
      <Card style={{ marginBottom: 12 }}>
        <p style={{ fontSize: 10, fontWeight: 700, color: "var(--t3)", letterSpacing: ".1em", textTransform: "uppercase", fontFamily: "var(--fm)", marginBottom: 12 }}>{isManualMode ? "Your Foods" : "Detected Foods"}</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {foods.map((f, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, animation: `popIn .4s ${0.05 + i * 0.05}s cubic-bezier(0.22,1.2,.36,1) both` }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{f.name}</span>
                  <span style={{ fontSize: 11, color: "var(--t3)", fontFamily: "var(--fm)" }}>{f.amount}</span>
                </div>
                <div style={{ width: "100%", height: 4, borderRadius: 4, background: "rgba(255,255,255,.05)", overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${f.confidence}%`, borderRadius: 4, background: f.confidence >= 93 ? "#00E5FF" : f.confidence >= 88 ? "#FFD700" : "var(--acc)" }} />
                </div>
              </div>
              <span style={{ fontSize: 10, fontWeight: 700, color: f.confidence >= 93 ? "#00E5FF" : "var(--t2)", fontFamily: "var(--fm)", width: 34, textAlign: "right" }}>{f.confidence}%</span>
            </div>
          ))}
        </div>
      </Card>
      <Card style={{ marginBottom: 12 }}>
        <p style={{ fontSize: 10, fontWeight: 700, color: "var(--t3)", letterSpacing: ".1em", textTransform: "uppercase", fontFamily: "var(--fm)", marginBottom: 12 }}>Macros</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8 }}>
          {[
            { l: "CAL", v: totCal, unit: "", color: "var(--acc)" },
            { l: "PRO", v: totPro, unit: "g", color: "#00E5FF" },
            { l: "CARB", v: totCarb, unit: "g", color: "#FFD700" },
            { l: "FAT", v: totFat, unit: "g", color: "#B388FF" },
          ].map(m => (
            <div key={m.l} style={{ textAlign: "center", background: "rgba(255,255,255,.03)", borderRadius: 10, padding: "10px 4px" }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: m.color, fontFamily: "var(--fm)" }}>{m.v}{m.unit}</div>
              <div style={{ fontSize: 9, color: "var(--t3)", fontFamily: "var(--fm)", letterSpacing: ".06em", marginTop: 2 }}>{m.l}</div>
            </div>
          ))}
        </div>
      </Card>
      <PremiumTips rankColor={r.color} />
      <button onClick={() => setShowRankUp(true)} style={{ width: "100%", padding: "14px 0", background: "var(--acc)", color: "#fff", border: "none", borderRadius: 14, fontSize: 15, fontWeight: 700, cursor: "pointer", boxShadow: "0 0 24px var(--accG)", marginBottom: 24 }}>Save Meal</button>

      <RecipeSuggestions
        scannedScore={score}
        onSelect={setSelectedRecipe}
      />

      {showRankUp && (
        <RankUpCeremony
          fromScore={70}
          toScore={score}
          toName={r.name}
          toColor={r.color}
          onDismiss={() => { setShowRankUp(false); go("home"); }}
        />
      )}
      {selectedRecipe && (
        <RecipeComparison
          scannedMeal={{ score, cal: totCal, protein: totPro, carbs: totCarb, fat: totFat, price: 3.20 }}
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
        />
      )}
    </div>
  );
};

const Profile = ({ user }) => {
  const avg = 85;
  const weekScores = [72, 78, 85, 80, 91, 88, 85];
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  const maxScore = Math.max(...weekScores);
  const [barsReady, setBarsReady] = useState(false);
  const [statsReady, setStatsReady] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setBarsReady(true), 350);
    const t2 = setTimeout(() => setStatsReady(true), 100);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const TIERS = [
    { name: "Silver",   min: 40,  color: "#90A4AE" },
    { name: "Gold",     min: 55,  color: "#FFD600" },
    { name: "Platinum", min: 70,  color: "#B2EBF2" },
    { name: "Diamond",  min: 80,  color: "#40C4FF" },
    { name: "Crimson",  min: 90,  color: "#FF1744" },
  ];
  const currentTierIdx = [...TIERS].reverse().findIndex(t => avg >= t.min);
  const nextTier = currentTierIdx === -1 ? TIERS[0] : TIERS[TIERS.length - 1 - currentTierIdx + 1];
  const currentFloor = currentTierIdx === -1 ? 0 : TIERS[TIERS.length - 1 - currentTierIdx].min;
  const isMax = avg >= 90;
  const pct = isMax ? 1 : Math.min(1, (avg - currentFloor) / (nextTier.min - currentFloor));
  const ptsLeft = isMax ? 0 : nextTier.min - avg;

  const rankHistory = [
    { period: "This Week", rank: "Diamond", score: 85, delta: "+8" },
    { period: "Last Week", rank: "Platinum", score: 77, delta: "+4" },
    { period: "2 Weeks Ago", rank: "Platinum", score: 73, delta: "+9" },
    { period: "3 Weeks Ago", rank: "Gold", score: 64, delta: null },
  ];

  const achievements = [
    { icon: (c) => <FlameIcon size={18} color={c} />,       label: "27-Day Streak",  sub: "On fire",     earned: true,  color: "#FF6B35" },
    { icon: (c) => <StarIcon size={18} color={c} />,        label: "Diamond Debut",  sub: "First time",  earned: true,  color: "#40C4FF" },
    { icon: (c) => <FoodIcon size={18} color={c} />,        label: "Protein King",   sub: "150g+ 7x",    earned: true,  color: "#00E5FF" },
    { icon: (c) => <LightningIcon size={18} color={c} />,   label: "Speed Logger",   sub: "Under 60s",   earned: true,  color: "#FFD700" },
    { icon: (c) => <TrophyIcon size={18} color={c} />,      label: "Top 10",         sub: "Global rank", earned: false, color: "var(--t3)" },
    { icon: (c) => <CrownIcon size={18} color={c} />,       label: "Crimson Elite",  sub: "Score 90+",   earned: false, color: "var(--t3)" },
  ];

  return (
    <div style={{ minHeight: "100vh", padding: "16px 16px 100px", paddingTop: TOPBAR_H + 8, animation: "popIn .4s cubic-bezier(0.22,1.2,.36,1) both" }}>

      {/* Badge + rank progress */}
      <div style={{ textAlign: "center", marginBottom: 8, animation: "sf 3s ease-in-out infinite" }}>
        <RankBadge rank={avg} size="xl" animated />
      </div>
      <div style={{ marginBottom: 8, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
        {isMax ? (
          <span style={{ fontSize: 11, fontWeight: 800, color: "#FF1744", fontFamily: "var(--fm)", letterSpacing: ".1em" }}>MAX RANK</span>
        ) : (
          <>
            <div style={{ width: 180, height: 7, borderRadius: 4, background: "var(--bdr)", overflow: "hidden", position: "relative" }}>
              <div style={{
                height: "100%", borderRadius: 4,
                width: barsReady ? `${pct * 100}%` : "0%",
                background: `linear-gradient(90deg, ${nextTier.color}aa, ${nextTier.color})`,
                boxShadow: `0 0 10px ${nextTier.color}88`,
                transition: "width 1s cubic-bezier(0.4,0,0.1,1) 0.2s",
              }} />
            </div>
            <span style={{ fontSize: 11, fontWeight: 700, color: nextTier.color, fontFamily: "var(--fm)" }}>
              {ptsLeft} pts to {nextTier.name}
            </span>
          </>
        )}
      </div>

      {/* Username */}
      <div style={{ textAlign: "center", marginBottom: 16 }}>
        <h2 style={{ fontSize: 22, fontWeight: 800 }}>@{user.username}</h2>
        <p style={{ color: "var(--t3)", fontFamily: "var(--fm)", fontSize: 12 }}>{user.goal.toUpperCase()} · {user.calories}kcal</p>
      </div>

      {/* Stats — animated counters */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6, marginBottom: 16 }}>
        {[
          { l: "Meals", num: 147, i: (c) => <BarChartIcon size={16} color={c} />, c: "var(--t1)" },
          { l: "Streak", num: 27, i: (c) => <FlameIcon size={16} color={c} />, c: "#FF6B35" },
          { l: "Best Score", num: 94, i: (c) => <StarIcon size={16} color={c} />, c: "#FF1744", suffix: "" },
        ].map((s, i) => (
          <Card key={s.l} style={{ textAlign: "center", padding: "12px 6px", animation: `stat-pop .5s cubic-bezier(0.22,1.2,.36,1) ${0.1 + i * 0.07}s both`, opacity: 0 }}>
            <div style={{ marginBottom: 4, display: "flex", justifyContent: "center" }}>{s.i(s.c)}</div>
            {statsReady
              ? <ScoreCounter target={s.num} color={s.c} />
              : <span style={{ fontSize: 22, fontWeight: 900, color: s.c, fontFamily: "var(--fm)" }}>0</span>
            }
            <div style={{ fontSize: 8, color: "var(--t3)", fontFamily: "var(--fm)", letterSpacing: ".05em", marginTop: 3 }}>{s.l.toUpperCase()}</div>
          </Card>
        ))}
      </div>

      {/* Weekly chart — bars grow up */}
      <Card style={{ marginBottom: 12 }}>
        <p style={{ fontSize: 10, fontWeight: 700, color: "var(--t3)", letterSpacing: ".1em", textTransform: "uppercase", fontFamily: "var(--fm)", marginBottom: 14 }}>This Week</p>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 100 }}>
          {weekScores.map((sc, i) => {
            const rr = getRank(sc);
            const targetH = Math.round((sc / maxScore) * 80);
            const isToday = i === 6;
            return (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                {/* Score label */}
                <span style={{
                  fontSize: 8, fontWeight: 700, color: rr.color, fontFamily: "var(--fm)",
                  opacity: barsReady ? 1 : 0, transition: `opacity .3s ease ${0.3 + i * 0.06}s`,
                }}>{sc}</span>
                {/* Bar */}
                <div style={{
                  width: "100%", borderRadius: "4px 4px 0 0",
                  height: barsReady ? targetH : 0,
                  background: isToday
                    ? `linear-gradient(180deg, ${rr.color}, ${rr.color}88)`
                    : `${rr.color}bb`,
                  boxShadow: isToday ? `0 0 12px ${rr.color}80` : `0 0 6px ${rr.glow}`,
                  transition: `height 0.7s cubic-bezier(0.4,0,0.1,1) ${0.1 + i * 0.06}s`,
                  border: isToday ? `1px solid ${rr.color}60` : "none",
                }} />
                <span style={{ fontSize: 9, color: isToday ? "var(--t1)" : "var(--t3)", fontFamily: "var(--fm)", fontWeight: isToday ? 700 : 400 }}>{days[i]}</span>
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, paddingTop: 8, borderTop: "1px solid var(--bdr)" }}>
          <span style={{ fontSize: 10, color: "var(--t3)", fontFamily: "var(--fm)" }}>Avg: <span style={{ color: "var(--t2)", fontWeight: 600 }}>{Math.round(weekScores.reduce((a, b) => a + b) / weekScores.length)}</span></span>
          <span style={{ fontSize: 10, color: "var(--t3)", fontFamily: "var(--fm)" }}>Best: <span style={{ color: "#40C4FF", fontWeight: 700 }}>{maxScore}</span></span>
          <span style={{ fontSize: 10, color: "var(--t3)", fontFamily: "var(--fm)" }}>Today: <span style={{ color: "var(--t2)", fontWeight: 600 }}>{weekScores[6]}</span></span>
        </div>
      </Card>

      {/* Achievements */}
      <p style={{ fontSize: 10, fontWeight: 700, color: "var(--t3)", letterSpacing: ".1em", textTransform: "uppercase", fontFamily: "var(--fm)", marginBottom: 10 }}>Achievements</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 16 }}>
        {achievements.map((a, i) => (
          <div key={i} style={{
            background: a.earned ? `${a.color}0d` : "var(--card)",
            border: a.earned ? `1px solid ${a.color}30` : "1px solid var(--bdr)",
            borderRadius: 14, padding: "12px 8px", textAlign: "center",
            opacity: a.earned ? 1 : 0.4,
            filter: a.earned ? "none" : "grayscale(1)",
            animation: `stat-pop .5s cubic-bezier(0.22,1.2,.36,1) ${0.3 + i * 0.05}s both`,
          }}>
            <div style={{ marginBottom: 4, display: "flex", justifyContent: "center" }}>{a.icon(a.earned ? a.color : "var(--t3)")}</div>
            <div style={{ fontSize: 10, fontWeight: 700, color: a.earned ? a.color : "var(--t3)", fontFamily: "var(--fm)", lineHeight: 1.2 }}>{a.label}</div>
            <div style={{ fontSize: 9, color: "var(--t3)", marginTop: 2 }}>{a.sub}</div>
          </div>
        ))}
      </div>

      {/* Rank History */}
      <Card style={{ marginBottom: 12 }}>
        <p style={{ fontSize: 10, fontWeight: 700, color: "var(--t3)", letterSpacing: ".1em", textTransform: "uppercase", fontFamily: "var(--fm)", marginBottom: 12 }}>Rank History</p>
        {rankHistory.map((rh, i) => {
          const rr = getRank(rh.rank === "Crimson" ? 90 : rh.rank === "Diamond" ? 80 : rh.rank === "Platinum" ? 70 : rh.rank === "Gold" ? 55 : 40);
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: i < rankHistory.length - 1 ? "1px solid var(--bdr)" : "none" }}>
              <RankBadge rank={rh.rank} size="xs" showLabel={false} />
              <span style={{ flex: 1, fontSize: 13, fontWeight: 600 }}>{rh.period}</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: rr.color, fontFamily: "var(--fm)" }}>{rh.score}</span>
              {rh.delta && <span style={{ fontSize: 10, fontWeight: 700, color: "#00E676", fontFamily: "var(--fm)", background: "rgba(0,230,118,0.1)", borderRadius: 6, padding: "2px 6px" }}>{rh.delta}</span>}
              <span style={{ fontSize: 11, fontWeight: 600, color: rr.color, fontFamily: "var(--fm)" }}>{rh.rank}</span>
            </div>
          );
        })}
      </Card>

      {/* Meal Gallery */}
      <p style={{ fontSize: 10, fontWeight: 700, color: "var(--t3)", letterSpacing: ".1em", textTransform: "uppercase", fontFamily: "var(--fm)", marginBottom: 10 }}>Meal Gallery</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6 }}>
        {MOCK_MEALS.map((meal, i) => {
          const mr = getRank(meal.score);
          return (
            <div key={meal.id} style={{
              aspectRatio: "1/1", borderRadius: 14,
              background: `linear-gradient(135deg, var(--card), ${mr.color}08)`,
              border: `1px solid ${mr.color}25`,
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4,
              animation: `stat-pop .4s cubic-bezier(0.22,1.2,.36,1) ${0.5 + i * 0.06}s both`, opacity: 0,
            }}>
              <FoodIcon size={24} color={mr.color} />
              <span style={{ fontSize: 11, fontWeight: 800, color: mr.color, fontFamily: "var(--fm)" }}>{meal.score}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Leaderboard = () => {
  const [cat, setCat] = useState("overall");
  const [scope, setScope] = useState("global");
  const [podiumReady, setPodiumReady] = useState(false);
  const podiumColors = ["#FFD700", "#C0C0C0", "#CD7F32"];
  const podiumHeights = [80, 54, 40];
  const podiumOrder = [1, 0, 2];

  const users = MOCK_LEADERBOARD[scope]?.[cat] || [];
  const top3 = users.slice(0, 3);
  const rest = users.slice(3);

  const CATS = [
    { id: "overall",   l: "Overall"   },
    { id: "nutrition", l: "Nutrition" },
    { id: "workouts",  l: "Workouts"  },
    { id: "habits",    l: "Habits"    },
    { id: "todos",     l: "Todos"     },
  ];
  const SCOPES = [
    { id: "global",  l: "Global"  },
    { id: "friends", l: "Friends" },
    { id: "weekly",  l: "Weekly"  },
  ];

  useEffect(() => {
    setPodiumReady(false);
    const t = setTimeout(() => setPodiumReady(true), 280);
    return () => clearTimeout(t);
  }, [cat, scope]);

  return (
    <div style={{ minHeight: "100vh", padding: "16px 16px 100px", paddingTop: TOPBAR_H + 8 }}>

      {/* Category tabs — scrollable */}
      <div style={{ display: "flex", gap: 6, marginBottom: 8, overflowX: "auto", paddingBottom: 2 }}>
        {CATS.map(c => (
          <button key={c.id} onClick={() => setCat(c.id)} style={{ flexShrink: 0, padding: "7px 14px", background: cat === c.id ? "var(--acc)" : "var(--card)", border: cat === c.id ? "none" : "1px solid var(--bdr)", borderRadius: 20, color: cat === c.id ? "#fff" : "var(--t2)", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "var(--fm)", transition: "all .2s", boxShadow: cat === c.id ? "0 0 16px var(--accG)" : "none" }}>{c.l}</button>
        ))}
      </div>

      {/* Scope tabs — segmented control underneath categories */}
      <div style={{ display: "flex", gap: 4, marginBottom: 20, padding: 3, background: "var(--card)", border: "1px solid var(--bdr)", borderRadius: 12 }}>
        {SCOPES.map(s => (
          <button key={s.id} onClick={() => setScope(s.id)} style={{ flex: 1, padding: "7px 10px", background: scope === s.id ? "rgba(255,255,255,0.08)" : "transparent", border: "none", borderRadius: 9, color: scope === s.id ? "var(--t1)" : "var(--t3)", fontSize: 11, fontWeight: 700, cursor: "pointer", fontFamily: "var(--fm)", letterSpacing: ".06em", transition: "all .18s" }}>{s.l}</button>
        ))}
      </div>

      {/* Podium */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 10, marginBottom: 20 }}>
        {podiumOrder.map(idx => {
          const u = top3[idx];
          if (!u) return null;
          const place = idx + 1;
          const rr = getRankByCategory(cat, u.xp);
          const podiumColor = podiumColors[idx];
          const isFirst = idx === 0;
          const targetH = podiumHeights[idx];
          return (
            <div key={idx} style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: isFirst ? 1.2 : 1 }}>
              {isFirst
                ? <div style={{ marginBottom: 4, animation: "crown-bounce 2s ease-in-out infinite" }}><CrownIcon size={22} color="#FFD700" /></div>
                : <div style={{ marginBottom: 4, opacity: 0.5 }}><span style={{ fontSize: 13, fontWeight: 900, color: podiumColor, fontFamily: "var(--fm)" }}>#{place}</span></div>
              }
              <div style={{ width: isFirst ? 58 : 48, height: isFirst ? 58 : 48, borderRadius: "50%", border: `2px solid ${podiumColor}`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 5, boxShadow: isFirst ? `0 0 20px ${rr.color}66, 0 0 40px ${podiumColor}30` : `0 0 10px ${rr.color}55`, animation: `popIn .5s cubic-bezier(0.22,1.2,.36,1) ${0.08 + idx * 0.07}s both`, overflow: "hidden" }}>
                <UserAvatar username={u.username} size={isFirst ? 54 : 44} />
              </div>
              <span style={{ fontSize: 10, fontWeight: 700, marginBottom: 2, animation: `popIn .4s cubic-bezier(0.22,1.2,.36,1) ${0.18 + idx * 0.07}s both`, opacity: 0, maxWidth: 70, textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>@{u.username}</span>
              <div style={{ marginBottom: 5, animation: `popIn .4s cubic-bezier(0.22,1.2,.36,1) ${0.28 + idx * 0.07}s both`, opacity: 0, textAlign: "center" }}>
                <span style={{ fontSize: isFirst ? 13 : 10, fontWeight: 900, color: rr.color, fontFamily: "var(--fm)", letterSpacing: ".08em", textTransform: "uppercase", textShadow: `0 0 10px ${rr.color}80`, display: "block" }}>{rr.name}</span>
                <span style={{ fontSize: isFirst ? 10 : 9, color: "var(--t3)", fontFamily: "var(--fm)", fontWeight: 600 }}>{podiumReady ? u.xp.toLocaleString() : "0"} XP</span>
              </div>
              <div style={{ width: "100%", height: podiumReady ? targetH : 0, borderRadius: "7px 7px 0 0", background: `linear-gradient(180deg, ${podiumColor}30, ${podiumColor}0a)`, border: `1px solid ${podiumColor}45`, display: "flex", alignItems: "center", justifyContent: "center", transition: `height 0.7s cubic-bezier(0.4,0,0.1,1) ${0.12 + idx * 0.09}s`, overflow: "hidden" }}>
                <span style={{ fontSize: 16, fontWeight: 900, color: podiumColor, fontFamily: "var(--fm)", opacity: podiumReady ? 1 : 0, transition: `opacity .3s ease ${0.55 + idx * 0.09}s` }}>{place}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty state for friends view with only YOU */}
      {users.length === 0 && (
        <div style={{ background: "var(--card)", border: "1px dashed var(--bdr)", borderRadius: 14, padding: "30px 16px", textAlign: "center", color: "var(--t3)" }}>
          <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4 }}>No one here yet</div>
          <div style={{ fontSize: 11, fontFamily: "var(--fm)" }}>Add friends to see them ranked next to you.</div>
        </div>
      )}

      {/* Rest of rankings */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {rest.map((u, i) => {
          const rr = getRankByCategory(cat, u.xp);
          const isMe = u.username === "dom_mr";
          const prev = i === 0 ? top3[2] : rest[i - 1];
          const gap = isMe && prev ? prev.xp - u.xp : 0;
          return (
            <div key={u.username} style={{ background: isMe ? "rgba(255,23,68,0.07)" : "var(--card)", borderRadius: 14, border: isMe ? "1.5px solid rgba(255,23,68,0.35)" : "1px solid var(--bdr)", padding: "10px 12px", animation: `popIn .35s ${0.08 + i * 0.04}s cubic-bezier(0.22,1.2,.36,1) both`, opacity: 0, position: "relative", overflow: "hidden" }}>
              {isMe && <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(255,23,68,0.04), transparent)", pointerEvents: "none" }} />}

              <div style={{ display: "flex", alignItems: "center", gap: 10, position: "relative" }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: isMe ? "var(--acc)" : "var(--t3)", fontFamily: "var(--fm)", width: 18, textAlign: "center" }}>{i + 4}</span>
                <UserAvatar username={u.username} size={32} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ fontSize: 13, fontWeight: isMe ? 800 : 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>@{u.username}</span>
                    {isMe && <span style={{ fontSize: 9, fontWeight: 800, color: "var(--acc)", fontFamily: "var(--fm)", letterSpacing: ".08em" }}>YOU</span>}
                  </div>
                  <div style={{ fontSize: 10, color: rr.color, fontFamily: "var(--fm)", fontWeight: 800, letterSpacing: ".1em", textTransform: "uppercase", marginTop: 2, textShadow: `0 0 8px ${rr.color}60` }}>{rr.name}</div>
                </div>
                <RankBadge rank={rr.badgeScore} size="xs" showLabel={false} animated={isMe} />
                <span style={{ fontSize: 11, color: "var(--t3)", fontFamily: "var(--fm)", fontWeight: 500, minWidth: 44, textAlign: "right" }}>
                  {u.xp.toLocaleString()}
                  <span style={{ fontSize: 8, opacity: 0.55 }}> XP</span>
                </span>
              </div>

              {isMe && gap > 0 && prev && (
                <div style={{ marginTop: 8, paddingTop: 8, borderTop: "1px solid rgba(255,23,68,0.22)", display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "var(--acc)", fontFamily: "var(--fm)", fontWeight: 700, letterSpacing: ".04em" }}>
                  <span style={{ fontSize: 13 }}>↑</span>
                  <span>{gap.toLocaleString()} XP to pass @{prev.username}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// --- SETTINGS SCREEN ---
const Settings = ({ user, go }) => {
  const [units, setUnits] = useState("metric");
  const [notifs, setNotifs] = useState(true);
  const [toast, setToast] = useState(null);
  const [toastKey, setToastKey] = useState(0);

  const showToast = (msg) => {
    setToast({ msg, icon });
    setToastKey(k => k + 1);
    setTimeout(() => setToast(null), 2000);
  };

  const SectionHeader = ({ title }) => (
    <p style={{ fontSize: 10, fontWeight: 700, color: "var(--t3)", letterSpacing: ".1em", textTransform: "uppercase", fontFamily: "var(--fm)", marginBottom: 8, marginTop: 20 }}>{title}</p>
  );

  const RowItem = ({ label, value, sub, onPress, rightEl, danger }) => (
    <div onClick={onPress} style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 14px", background: "var(--card)", borderBottom: "1px solid var(--bdr)", cursor: onPress ? "pointer" : "default", transition: "background .15s" }}
      onMouseEnter={e => { if (onPress) e.currentTarget.style.background = "var(--cardH)"; }}
      onMouseLeave={e => { if (onPress) e.currentTarget.style.background = "var(--card)"; }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: danger ? "var(--acc)" : "var(--t1)" }}>{label}</div>
        {sub && <div style={{ fontSize: 11, color: "var(--t3)", fontFamily: "var(--fm)", marginTop: 1 }}>{sub}</div>}
      </div>
      {value && <span style={{ fontSize: 13, color: "var(--t2)", fontFamily: "var(--fm)" }}>{value}</span>}
      {rightEl}
      {onPress && !rightEl && <span style={{ fontSize: 16, color: "var(--t3)" }}>›</span>}
    </div>
  );

  const Toggle = ({ on, onToggle }) => (
    <div onClick={onToggle} style={{ width: 44, height: 26, borderRadius: 13, background: on ? "var(--acc)" : "rgba(255,255,255,.12)", cursor: "pointer", position: "relative", transition: "background .25s", flexShrink: 0, boxShadow: on ? "0 0 12px var(--accG)" : "none" }}>
      <div style={{ position: "absolute", top: 3, left: on ? 21 : 3, width: 20, height: 20, borderRadius: "50%", background: "#fff", transition: "left .25s cubic-bezier(0.22,1.2,.36,1)", boxShadow: "0 1px 4px rgba(0,0,0,.4)" }} />
    </div>
  );

  const Section = ({ children, style = {} }) => (
    <div style={{ borderRadius: 14, overflow: "hidden", border: "1px solid var(--bdr)", ...style }}>{children}</div>
  );

  return (
    <div style={{ minHeight: "100vh", padding: "0 16px 110px", paddingTop: TOPBAR_H + 8, animation: "popIn .35s cubic-bezier(0.22,1.2,.36,1) both" }}>
      {toast && <Toast key={toastKey} message={toast.msg} icon={toast.icon} />}

      {/* Profile card */}
      <SectionHeader title="Profile" />
      <div style={{ background: "var(--card)", borderRadius: 14, border: "1px solid var(--bdr)", padding: "16px 14px", marginBottom: 4, display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ width: 52, height: 52, borderRadius: "50%", background: "linear-gradient(135deg, var(--acc), #B388FF)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 900, color: "#fff", fontFamily: "var(--fm)", flexShrink: 0 }}>
          {user?.username?.[0]?.toUpperCase() || "?"}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16, fontWeight: 800 }}>{user?.username ? `@${user.username}` : "—"}</div>
          <div style={{ fontSize: 11, color: "var(--t3)", fontFamily: "var(--fm)", marginTop: 2 }}>{user?.goal || "Fitness goal not set"}</div>
        </div>
        <div style={{ background: "#FFD60018", border: "1px solid #FFD60040", borderRadius: 8, padding: "4px 10px" }}>
          <span style={{ fontSize: 10, fontWeight: 800, color: "#FFD600", fontFamily: "var(--fm)" }}>FREE</span>
        </div>
      </div>

      {/* Personal info */}
      <SectionHeader title="Personal Info" />
      <Section>
        <RowItem label="Height" value={user?.height_cm ? `${user.height_cm} cm` : "—"} onPress={() => showToast("Edit profile coming soon")} />
        <RowItem label="Weight" value={user?.weight_kg ? `${user.weight_kg} kg` : "—"} onPress={() => showToast("Edit profile coming soon")} />
        <RowItem label="Age" value={user?.age ? `${user.age} years` : "—"} onPress={() => showToast("Edit profile coming soon")} />
        <RowItem label="Gender" value={user?.gender || "—"} onPress={() => showToast("Edit profile coming soon")} />
      </Section>

      {/* Goals */}
      <SectionHeader title="Fitness" />
      <Section>
        <RowItem label="Goal" value={user?.goal || "—"} onPress={() => showToast("Edit goals coming soon")} />
        <RowItem label="Activity Level" value="Moderately Active" onPress={() => showToast("Edit activity coming soon")} />
        <RowItem label="Dietary Preferences" value="None" onPress={() => showToast("Edit diet coming soon")} />
      </Section>

      {/* Subscription */}
      <SectionHeader title="Subscription" />
      <Section>
        <RowItem label="Current Plan" value="Free" sub="Upgrade to unlock AI scanning & more" />
        <div style={{ padding: "12px 14px", background: "var(--card)", borderBottom: "1px solid var(--bdr)" }}>
          <button onClick={() => showToast("Upgrade flow coming soon", "⭐")} style={{ width: "100%", background: "linear-gradient(135deg, #FFD600, #FF8C00)", border: "none", borderRadius: 10, padding: "12px 0", color: "#000", fontSize: 14, fontWeight: 800, cursor: "pointer", fontFamily: "var(--fm)", boxShadow: "0 0 20px #FFD60050" }}>
            Upgrade to Premium
          </button>
        </div>
      </Section>

      {/* App settings */}
      <SectionHeader title="App Settings" />
      <Section>
        <RowItem label="Units" value={units === "metric" ? "kg / cm" : "lbs / ft"} onPress={() => setUnits(u => u === "metric" ? "imperial" : "metric")} />
        <RowItem label="Notifications" rightEl={<Toggle on={notifs} onToggle={() => setNotifs(n => !n)} />} />
      </Section>

      {/* Account */}
      <SectionHeader title="Account" />
      <Section style={{ marginBottom: 24 }}>
        <RowItem label="Logout" onPress={() => showToast("Logged out", "👋")} />
        <RowItem label="Delete Account" danger sub="This cannot be undone" onPress={() => showToast("Contact support to delete your account")} />
      </Section>
    </div>
  );
};

const Share = ({ user }) => {
  const meal = MOCK_MEALS[0];
  const r = getRank(meal.score);
  const totalCals = meal.protein * 4 + meal.carbs * 4 + meal.fat * 9;
  const [toast, setToast] = useState(null);
  const [toastKey, setToastKey] = useState(0);

  const showToast = (msg, icon) => {
    setToast({ msg, icon });
    setToastKey(k => k + 1);
    setTimeout(() => setToast(null), 2500);
  };

  const shareButtons = [
    { l: "Share to Instagram Stories", i: <InstagramIcon size={18} color="#fff" />, primary: true,  toastMsg: "Opening Instagram...",     toastIcon: "+" },
    { l: "Copy Image",                 i: <ClipboardIcon size={18} color="var(--t1)" />, primary: false, toastMsg: "Image copied!",       toastIcon: "+" },
    { l: "Share Link",                 i: <ShareIcon size={18} color="var(--t1)" />,    primary: false, toastMsg: "Link copied to clipboard", toastIcon: "+" },
  ];

  return (
    <div style={{ minHeight: "100vh", padding: "16px 16px 100px", paddingTop: TOPBAR_H + 8, display: "flex", flexDirection: "column", alignItems: "center" }}>
      {toast && <Toast key={toastKey} message={toast.msg} icon={toast.icon} />}
      <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 14, alignSelf: "flex-start" }}>Share Meal</h2>
      <div style={{ width: "100%", maxWidth: 340, borderRadius: 24, background: "linear-gradient(165deg, #0C0C12, #121220, #1A0A12)", border: `1.5px solid ${r.color}20`, padding: 20, boxShadow: `0 0 40px ${r.glow}`, marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <img src={LOGO_IMAGE} alt="MR" style={{ width: 38, height: 38, objectFit: "contain", mixBlendMode: "screen" }} />
            <span style={{ fontSize: 12, fontWeight: 800 }}>Macro<span style={{ color: "var(--acc)" }}>Ranked</span></span>
          </div>
          <span style={{ fontSize: 10, color: "var(--t3)", fontFamily: "var(--fm)" }}>@{user.username}</span>
        </div>
        <div style={{ width: "100%", aspectRatio: "1/1", borderRadius: 16, background: "var(--card)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16, position: "relative", border: `1px solid ${r.color}15` }}>
          <FoodIcon size={80} color={r.color} />
          <div style={{ position: "absolute", top: 10, right: 10 }}>
            <RankBadge rank={meal.score} size="sm" showLabel={false} animated />
          </div>
        </div>
        <div style={{ textAlign: "center", marginBottom: 14 }}>
          <div style={{ fontSize: 42, fontWeight: 900, fontFamily: "var(--fm)" }}>
            <span style={{ color: r.color }}>{meal.score}</span>
            <span style={{ fontSize: 16, color: "var(--t3)" }}>/100</span>
          </div>
          <p style={{ fontSize: 12, color: "var(--t2)", marginTop: 2 }}>{meal.name}</p>
        </div>
        <div style={{ marginBottom: 14 }}>
          <div style={{ display: "flex", height: 6, borderRadius: 6, overflow: "hidden" }}>
            {[{ val: meal.protein * 4, color: "#00E5FF" }, { val: meal.carbs * 4, color: "#FFD700" }, { val: meal.fat * 9, color: "#B388FF" }].map((seg, i) => (
              <div key={i} style={{ flex: seg.val / totalCals, background: seg.color }} />
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
            {[{ l: "P", v: meal.protein, c: "#00E5FF" }, { l: "C", v: meal.carbs, c: "#FFD700" }, { l: "F", v: meal.fat, c: "#B388FF" }].map(m => (
              <span key={m.l} style={{ fontSize: 10, color: m.c, fontFamily: "var(--fm)", fontWeight: 700 }}>{m.l} {m.v}g</span>
            ))}
          </div>
        </div>
        <p style={{ fontSize: 11, color: "var(--t3)", textAlign: "center", fontStyle: "italic" }}>"{meal.score >= 80 ? "Eating like a champion" : meal.score >= 70 ? "Fueling the grind" : "Making progress every day"}"</p>
      </div>
      <div style={{ width: "100%", maxWidth: 340, display: "flex", flexDirection: "column", gap: 8 }}>
        {shareButtons.map(btn => (
          <button key={btn.l} onClick={() => showToast(btn.toastMsg, btn.toastIcon)} style={{ width: "100%", padding: "14px 0", background: btn.primary ? "var(--acc)" : "var(--card)", color: btn.primary ? "#fff" : "var(--t1)", border: btn.primary ? "none" : "1px solid var(--bdr)", borderRadius: 14, fontSize: 14, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: btn.primary ? "0 0 24px var(--accG)" : "none" }}>
            <span>{btn.i}</span>{btn.l}
          </button>
        ))}
      </div>
    </div>
  );
};

// --- NUTRITION SCREEN ---
const Nutrition = ({ user, go, setSel }) => {
  const [adding, setAdding] = useState(false);
  const [newMeal, setNewMeal] = useState("");

  const todayMeals = MOCK_MEALS.slice(0, 3);
  const tc  = todayMeals.reduce((s, m) => s + m.cal, 0);
  const tp  = todayMeals.reduce((s, m) => s + m.protein, 0);
  const tca = todayMeals.reduce((s, m) => s + m.carbs, 0);
  const tf  = todayMeals.reduce((s, m) => s + m.fat, 0);
  const xpRank = getRankByCategory("nutrition", USER_XP.nutrition);

  const macros = [
    { label: "Protein",  value: tp,  max: user.protein,  color: "#00E5FF", unit: "g" },
    { label: "Carbs",    value: tca, max: user.carbs,    color: "#FFD700", unit: "g" },
    { label: "Fat",      value: tf,  max: user.fat,      color: "#B388FF", unit: "g" },
    { label: "Calories", value: tc,  max: user.calories, color: "var(--acc)", unit: "" },
  ];

  return (
    <div style={{ minHeight: "100vh", padding: "16px 16px 110px", paddingTop: TOPBAR_H + 12, animation: "popIn .35s cubic-bezier(0.22,1.2,.36,1) both" }}>

      {/* XP Rank bar */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16, background: "var(--card)", borderRadius: 14, border: "1px solid var(--bdr)", padding: "10px 14px" }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
            <span style={{ fontSize: 11, fontWeight: 800, color: xpRank.color, fontFamily: "var(--fm)", letterSpacing: ".06em" }}>{xpRank.name.toUpperCase()}</span>
            <span style={{ fontSize: 10, color: "var(--t3)", fontFamily: "var(--fm)" }}>{USER_XP.nutrition.toLocaleString()} XP</span>
          </div>
          {xpRank.next && (
            <div style={{ width: "100%", height: 5, borderRadius: 3, background: "rgba(255,255,255,.07)", overflow: "hidden" }}>
              <div style={{ height: "100%", borderRadius: 3, background: xpRank.color, width: `${xpRank.progressPct}%`, boxShadow: `0 0 8px ${xpRank.color}88`, transition: "width 1s ease" }} />
            </div>
          )}
          {xpRank.next && <span style={{ fontSize: 9, color: "var(--t3)", fontFamily: "var(--fm)", marginTop: 3, display: "block" }}>{xpRank.xpToNext.toLocaleString()} XP to {xpRank.next}</span>}
        </div>
        <div style={{ position: "relative", display: "inline-flex", flexShrink: 0, animation: "rank-shake 4.5s ease-in-out infinite", transformOrigin: "center" }}>
          <div aria-hidden="true" style={{ position: "absolute", inset: -10, borderRadius: "50%", background: `radial-gradient(circle, ${xpRank.color}55 0%, ${xpRank.color}22 45%, transparent 70%)`, animation: "rank-halo 2.4s ease-in-out infinite", pointerEvents: "none", filter: "blur(4px)", zIndex: 0 }} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <RankBadge rank={xpRank.badgeScore} size="md" showLabel={false} animated />
          </div>
        </div>
      </div>

      {/* Daily macro rings summary */}
      <Card style={{ marginBottom: 14, padding: "14px 16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: "var(--t2)", fontFamily: "var(--fm)", letterSpacing: ".08em", textTransform: "uppercase" }}>Today's Macros</span>
          <span style={{ fontSize: 12, fontWeight: 800, color: "var(--acc)", fontFamily: "var(--fm)" }}>{tc} / {user.calories} kcal</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {macros.map(m => <PBar key={m.label} value={m.value} max={m.max} color={m.color} h={7} label={m.label} showVal unit={m.unit} />)}
        </div>
      </Card>

      {/* Action buttons */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 16 }}>
        <button onClick={() => go("upload")} style={{ background: "var(--acc)", border: "none", borderRadius: 12, padding: "12px 0", color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "var(--fm)", boxShadow: "0 0 20px var(--accG)", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
          <CameraIcon size={16} color="#fff" /> Scan Food
          <span style={{ fontSize: 9, background: "rgba(255,255,255,.2)", borderRadius: 4, padding: "1px 5px" }}>PRO</span>
        </button>
        <button onClick={() => setAdding(true)} style={{ background: "var(--card)", border: "1px solid var(--bdr)", borderRadius: 12, padding: "12px 0", color: "var(--t1)", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "var(--fm)", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
          <PencilIcon size={16} color="var(--t1)" /> Manual Entry
        </button>
      </div>

      {/* Add meal form */}
      {adding && (
        <Card style={{ marginBottom: 14, padding: "12px 14px", border: "1px solid var(--acc)33", animation: "popIn .25s ease both" }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: "var(--t3)", fontFamily: "var(--fm)", letterSpacing: ".06em", marginBottom: 8 }}>QUICK ADD MEAL</p>
          <input value={newMeal} onChange={e => setNewMeal(e.target.value)} placeholder="e.g. Grilled chicken salad..." style={{ width: "100%", background: "var(--elev)", border: "1px solid var(--bdr)", borderRadius: 10, padding: "10px 12px", color: "var(--t1)", fontSize: 13, fontFamily: "var(--fm)", outline: "none", boxSizing: "border-box", marginBottom: 8 }} />
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => { setAdding(false); setNewMeal(""); }} style={{ flex: 1, background: "var(--elev)", border: "1px solid var(--bdr)", borderRadius: 10, padding: "10px 0", color: "var(--t3)", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Cancel</button>
            <button onClick={() => { setAdding(false); setNewMeal(""); }} style={{ flex: 2, background: "var(--acc)", border: "none", borderRadius: 10, padding: "10px 0", color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", boxShadow: "0 0 14px var(--accG)" }}>Add Meal</button>
          </div>
        </Card>
      )}

      {/* Meal history */}
      <p style={{ fontSize: 10, fontWeight: 700, color: "var(--t3)", letterSpacing: ".1em", textTransform: "uppercase", fontFamily: "var(--fm)", marginBottom: 10 }}>Today's Meals</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 }}>
        {todayMeals.map((meal, i) => {
          const mr = getRank(meal.score);
          return (
            <div key={meal.id} onClick={() => { setSel(meal); go("mr"); }} style={{ background: "var(--card)", borderRadius: 14, border: `1px solid ${mr.color}18`, padding: "12px 14px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer", animation: `popIn .4s ${i * 0.06}s ease both`, opacity: 0, transition: "background .15s" }}
              onMouseEnter={e => e.currentTarget.style.background = "var(--cardH)"}
              onMouseLeave={e => e.currentTarget.style.background = "var(--card)"}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--elev)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><FoodIcon size={24} color={mr.color} /></div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{meal.name}</div>
                <div style={{ fontSize: 10, color: "var(--t3)", fontFamily: "var(--fm)" }}>{meal.cal} kcal · {meal.protein}g P · {meal.carbs}g C · {meal.fat}g F</div>
              </div>
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <div style={{ fontSize: 18, fontWeight: 900, color: mr.color, fontFamily: "var(--fm)", lineHeight: 1 }}>{meal.score}</div>
                <div style={{ fontSize: 9, color: "var(--t3)", fontFamily: "var(--fm)" }}>{meal.time}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Past meals */}
      <p style={{ fontSize: 10, fontWeight: 700, color: "var(--t3)", letterSpacing: ".1em", textTransform: "uppercase", fontFamily: "var(--fm)", marginBottom: 10 }}>Previous Meals</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {MOCK_MEALS.slice(3).map((meal, i) => {
          const mr = getRank(meal.score);
          return (
            <div key={meal.id} onClick={() => { setSel(meal); go("mr"); }} style={{ background: "var(--card)", borderRadius: 14, border: "1px solid var(--bdr)", padding: "12px 14px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer", opacity: 0.72, transition: "opacity .15s" }}
              onMouseEnter={e => e.currentTarget.style.opacity = "1"}
              onMouseLeave={e => e.currentTarget.style.opacity = "0.72"}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--elev)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><FoodIcon size={20} color={mr.color} /></div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{meal.name}</div>
                <div style={{ fontSize: 10, color: "var(--t3)", fontFamily: "var(--fm)" }}>{meal.cal} kcal</div>
              </div>
              <span style={{ fontSize: 14, fontWeight: 800, color: mr.color, fontFamily: "var(--fm)" }}>{meal.score}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// --- WORKOUTS SCREEN ---
const Workouts = ({ go }) => {
  const [showLogger, setShowLogger] = useState(false);
  const [workoutName, setWorkoutName] = useState("");
  const xpRank = getRankByCategory("workouts", USER_XP.workouts);
  const totalXP = MOCK_WORKOUTS.reduce((s, w) => s + w.xp, 0);

  return (
    <div style={{ minHeight: "100vh", padding: "16px 16px 110px", paddingTop: TOPBAR_H + 12, animation: "popIn .35s cubic-bezier(0.22,1.2,.36,1) both" }}>

      {/* XP / Rank bar */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, background: "var(--card)", borderRadius: 14, border: "1px solid var(--bdr)", padding: "12px 14px" }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
            <span style={{ fontSize: 11, fontWeight: 800, color: xpRank.color, fontFamily: "var(--fm)", letterSpacing: ".06em" }}>{xpRank.name.toUpperCase()}</span>
            <span style={{ fontSize: 10, color: "var(--t3)", fontFamily: "var(--fm)" }}>{USER_XP.workouts.toLocaleString()} XP</span>
          </div>
          <div style={{ width: "100%", height: 5, borderRadius: 3, background: "rgba(255,255,255,.07)", overflow: "hidden" }}>
            <div style={{ height: "100%", borderRadius: 3, background: xpRank.color, width: `${xpRank.progressPct}%`, boxShadow: `0 0 8px ${xpRank.color}88`, transition: "width 1s ease" }} />
          </div>
          {xpRank.next && <span style={{ fontSize: 9, color: "var(--t3)", fontFamily: "var(--fm)", marginTop: 3, display: "block" }}>{xpRank.xpToNext.toLocaleString()} XP to {xpRank.next}</span>}
        </div>
        <div style={{ position: "relative", display: "inline-flex", flexShrink: 0, animation: "rank-shake 4.5s ease-in-out infinite", transformOrigin: "center" }}>
          <div aria-hidden="true" style={{ position: "absolute", inset: -10, borderRadius: "50%", background: `radial-gradient(circle, ${xpRank.color}55 0%, ${xpRank.color}22 45%, transparent 70%)`, animation: "rank-halo 2.4s ease-in-out infinite", pointerEvents: "none", filter: "blur(4px)", zIndex: 0 }} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <RankBadge rank={xpRank.badgeScore} size="md" showLabel={false} animated />
          </div>
        </div>
      </div>

      {/* Quick stats */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 16 }}>
        {[
          { l: "Workouts", v: MOCK_WORKOUTS.length, color: "#00E5FF", i: (c) => <DumbbellIcon size={16} color={c} /> },
          { l: "Total XP",  v: totalXP,             color: "#FFD700", i: (c) => <LightningIcon size={16} color={c} /> },
          { l: "This Week", v: 3,                   color: "var(--acc)", i: (c) => <CalendarIcon size={16} color={c} /> },
        ].map((s, i) => (
          <Card key={s.l} style={{ textAlign: "center", padding: "10px 6px" }}>
            <div style={{ marginBottom: 3, display: "flex", justifyContent: "center" }}>{s.i(s.color)}</div>
            <div style={{ fontSize: 20, fontWeight: 900, color: s.color, fontFamily: "var(--fm)", lineHeight: 1 }}>{s.v}</div>
            <div style={{ fontSize: 8, color: "var(--t3)", fontFamily: "var(--fm)", letterSpacing: ".05em", marginTop: 3 }}>{s.l.toUpperCase()}</div>
          </Card>
        ))}
      </div>

      {/* Log Workout button */}
      <button onClick={() => setShowLogger(true)} style={{ width: "100%", background: "var(--acc)", border: "none", borderRadius: 14, padding: "14px 0", color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "var(--fm)", boxShadow: "0 0 24px var(--accG)", marginBottom: 16, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
        <span style={{ fontSize: 18 }}>+</span> Log Workout
      </button>

      {/* Logger form */}
      {showLogger && (
        <Card style={{ marginBottom: 16, border: "1px solid var(--acc)33", animation: "popIn .25s ease both" }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: "var(--t3)", fontFamily: "var(--fm)", letterSpacing: ".06em", marginBottom: 10 }}>NEW WORKOUT</p>
          <input value={workoutName} onChange={e => setWorkoutName(e.target.value)} placeholder="Workout name (e.g. Push Day)" style={{ width: "100%", background: "var(--elev)", border: "1px solid var(--bdr)", borderRadius: 10, padding: "10px 12px", color: "var(--t1)", fontSize: 13, fontFamily: "var(--fm)", outline: "none", boxSizing: "border-box", marginBottom: 8 }} />
          <div style={{ display: "flex", gap: 8 }}>
            {["Chest", "Back", "Legs", "Shoulders", "Arms", "Cardio"].map(tag => (
              <button key={tag} style={{ background: "var(--elev)", border: "1px solid var(--bdr)", borderRadius: 8, padding: "5px 10px", color: "var(--t2)", fontSize: 10, fontWeight: 600, cursor: "pointer", fontFamily: "var(--fm)", flexShrink: 0 }}>{tag}</button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
            <button onClick={() => setShowLogger(false)} style={{ flex: 1, background: "var(--elev)", border: "1px solid var(--bdr)", borderRadius: 10, padding: "10px 0", color: "var(--t3)", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Cancel</button>
            <button onClick={() => setShowLogger(false)} style={{ flex: 2, background: "var(--acc)", border: "none", borderRadius: 10, padding: "10px 0", color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", boxShadow: "0 0 14px var(--accG)" }}>Start Workout</button>
          </div>
        </Card>
      )}

      {/* Recent workouts */}
      <p style={{ fontSize: 10, fontWeight: 700, color: "var(--t3)", letterSpacing: ".1em", textTransform: "uppercase", fontFamily: "var(--fm)", marginBottom: 10 }}>Recent Workouts</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {MOCK_WORKOUTS.map((w, i) => (
          <Card key={w.id} style={{ padding: "14px", animation: `popIn .4s ${i * 0.07}s ease both`, opacity: 0 }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 10 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--elev)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><DumbbellIcon size={22} color="#00E5FF" /></div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontSize: 14, fontWeight: 700 }}>{w.name}</span>
                  <span style={{ fontSize: 10, color: "var(--t3)", fontFamily: "var(--fm)" }}>{w.date}</span>
                </div>
                <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
                  <span style={{ fontSize: 10, color: "var(--t3)", fontFamily: "var(--fm)" }}>{w.duration}m</span>
                  <span style={{ fontSize: 10, color: "var(--t3)", fontFamily: "var(--fm)" }}>{w.sets} sets</span>
                  <span style={{ fontSize: 10, color: "#FFD700", fontFamily: "var(--fm)", fontWeight: 700 }}>+{w.xp} XP</span>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
              {w.exercises.slice(0, 3).map(ex => (
                <span key={ex} style={{ fontSize: 10, background: "var(--elev)", border: "1px solid var(--bdr)", borderRadius: 6, padding: "3px 8px", color: "var(--t2)", fontFamily: "var(--fm)" }}>{ex}</span>
              ))}
              {w.exercises.length > 3 && <span style={{ fontSize: 10, color: "var(--t3)", fontFamily: "var(--fm)", padding: "3px 0" }}>+{w.exercises.length - 3} more</span>}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// --- HABITS SCREEN ---
const Habits = () => {
  const [habits, setHabits] = useState(MOCK_HABITS);
  const [adding, setAdding] = useState(false);
  const [newHabit, setNewHabit] = useState("");
  const [toastMsg, setToastMsg] = useState(null);
  const [toastKey, setToastKey] = useState(0);
  const xpRank = getRankByCategory("habits", USER_XP.habits);
  const completedToday = habits.filter(h => h.completedToday).length;

  const toggle = (id) => {
    setHabits(prev => prev.map(h => {
      if (h.id !== id) return h;
      const nowDone = !h.completedToday;
      if (nowDone) {
        setToastMsg(`+${h.xp} XP`);
        setToastKey(k => k + 1);
        setTimeout(() => setToastMsg(null), 2200);
      }
      return { ...h, completedToday: nowDone, streak: nowDone ? h.streak + 1 : Math.max(0, h.streak - 1) };
    }));
  };

  return (
    <div style={{ minHeight: "100vh", padding: "16px 16px 110px", paddingTop: TOPBAR_H + 12, animation: "popIn .35s cubic-bezier(0.22,1.2,.36,1) both" }}>
      {toastMsg && <Toast key={toastKey} message={toastMsg} />}

      {/* XP rank bar */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, background: "var(--card)", borderRadius: 14, border: "1px solid var(--bdr)", padding: "12px 14px" }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
            <span style={{ fontSize: 11, fontWeight: 800, color: xpRank.color, fontFamily: "var(--fm)", letterSpacing: ".06em" }}>{xpRank.name.toUpperCase()}</span>
            <span style={{ fontSize: 10, color: "var(--t3)", fontFamily: "var(--fm)" }}>{USER_XP.habits.toLocaleString()} XP</span>
          </div>
          <div style={{ width: "100%", height: 5, borderRadius: 3, background: "rgba(255,255,255,.07)", overflow: "hidden" }}>
            <div style={{ height: "100%", borderRadius: 3, background: xpRank.color, width: `${xpRank.progressPct}%`, boxShadow: `0 0 8px ${xpRank.color}88`, transition: "width 1s ease" }} />
          </div>
          {xpRank.next && <span style={{ fontSize: 9, color: "var(--t3)", fontFamily: "var(--fm)", marginTop: 3, display: "block" }}>{xpRank.xpToNext.toLocaleString()} XP to {xpRank.next}</span>}
        </div>
        <div style={{ position: "relative", display: "inline-flex", flexShrink: 0, animation: "rank-shake 4.5s ease-in-out infinite", transformOrigin: "center" }}>
          <div aria-hidden="true" style={{ position: "absolute", inset: -10, borderRadius: "50%", background: `radial-gradient(circle, ${xpRank.color}55 0%, ${xpRank.color}22 45%, transparent 70%)`, animation: "rank-halo 2.4s ease-in-out infinite", pointerEvents: "none", filter: "blur(4px)", zIndex: 0 }} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <RankBadge rank={xpRank.badgeScore} size="md" showLabel={false} animated />
          </div>
        </div>
      </div>

      {/* Daily completion summary */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 16 }}>
        {[
          { l: "Done Today", v: `${completedToday}/${habits.length}`, color: "#00E676", i: (c) => <CheckCircleIcon size={16} color={c} /> },
          { l: "Best Streak", v: Math.max(...habits.map(h => h.streak)) + "d", color: "#FF6B35", i: (c) => <FlameIcon size={16} color={c} /> },
          { l: "Habits", v: habits.length, color: "var(--acc)", i: (c) => <LightningIcon size={16} color={c} /> },
        ].map(s => (
          <Card key={s.l} style={{ textAlign: "center", padding: "10px 6px" }}>
            <div style={{ marginBottom: 3, display: "flex", justifyContent: "center" }}>{s.i(s.color)}</div>
            <div style={{ fontSize: 18, fontWeight: 900, color: s.color, fontFamily: "var(--fm)", lineHeight: 1 }}>{s.v}</div>
            <div style={{ fontSize: 8, color: "var(--t3)", fontFamily: "var(--fm)", letterSpacing: ".05em", marginTop: 3 }}>{s.l.toUpperCase()}</div>
          </Card>
        ))}
      </div>

      {/* Add habit button */}
      <button onClick={() => setAdding(true)} style={{ width: "100%", background: "var(--card)", border: "1px dashed rgba(255,255,255,.2)", borderRadius: 14, padding: "12px 0", color: "var(--t2)", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "var(--fm)", marginBottom: 12, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, transition: "all .2s" }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--acc)"; e.currentTarget.style.color = "var(--acc)"; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,.2)"; e.currentTarget.style.color = "var(--t2)"; }}>
        <span style={{ fontSize: 18 }}>+</span> Add Habit
      </button>

      {/* Add habit form */}
      {adding && (
        <Card style={{ marginBottom: 12, border: "1px solid var(--acc)33", animation: "popIn .25s ease both" }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: "var(--t3)", fontFamily: "var(--fm)", letterSpacing: ".06em", marginBottom: 8 }}>NEW HABIT</p>
          <input value={newHabit} onChange={e => setNewHabit(e.target.value)} placeholder="e.g. Drink 2L water..." style={{ width: "100%", background: "var(--elev)", border: "1px solid var(--bdr)", borderRadius: 10, padding: "10px 12px", color: "var(--t1)", fontSize: 13, fontFamily: "var(--fm)", outline: "none", boxSizing: "border-box", marginBottom: 8 }} />
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => { setAdding(false); setNewHabit(""); }} style={{ flex: 1, background: "var(--elev)", border: "1px solid var(--bdr)", borderRadius: 10, padding: "10px 0", color: "var(--t3)", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Cancel</button>
            <button onClick={() => {
              if (newHabit.trim()) setHabits(prev => [...prev, { id: Date.now(), name: newHabit.trim(), emoji: "⭐", streak: 0, completedToday: false, xp: 10, completionRate: 0 }]);
              setAdding(false); setNewHabit("");
            }} style={{ flex: 2, background: "var(--acc)", border: "none", borderRadius: 10, padding: "10px 0", color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", boxShadow: "0 0 14px var(--accG)" }}>Add Habit</button>
          </div>
        </Card>
      )}

      {/* Habits list */}
      <p style={{ fontSize: 10, fontWeight: 700, color: "var(--t3)", letterSpacing: ".1em", textTransform: "uppercase", fontFamily: "var(--fm)", marginBottom: 10 }}>Today's Habits</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {habits.map((h, i) => (
          <div key={h.id} onClick={() => toggle(h.id)} style={{ background: h.completedToday ? `rgba(0,230,118,0.07)` : "var(--card)", border: h.completedToday ? "1px solid rgba(0,230,118,0.25)" : "1px solid var(--bdr)", borderRadius: 14, padding: "12px 14px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer", transition: "all .2s", animation: `popIn .4s ${i * 0.06}s ease both`, opacity: 0 }}>
            {/* Checkmark circle */}
            <div style={{ width: 28, height: 28, borderRadius: "50%", border: h.completedToday ? "none" : "2px solid rgba(255,255,255,.2)", background: h.completedToday ? "#00E676" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all .2s", boxShadow: h.completedToday ? "0 0 12px #00E67660" : "none" }}>
              {h.completedToday && <span style={{ fontSize: 14, color: "#000", fontWeight: 900 }}>✓</span>}
            </div>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--elev)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><LightningIcon size={16} color={h.completedToday ? "#00E676" : "var(--t3)"} /></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: h.completedToday ? "#00E676" : "var(--t1)", transition: "color .2s", textDecoration: h.completedToday ? "line-through" : "none" }}>{h.name}</div>
              <div style={{ fontSize: 10, color: "var(--t3)", fontFamily: "var(--fm)", marginTop: 2 }}>
                {h.streak}d streak · +{h.xp} XP · {Math.round(h.completionRate * 100)}% done
              </div>
            </div>
            <div style={{ textAlign: "right", flexShrink: 0 }}>
              <div style={{ fontSize: 16, fontWeight: 900, color: "#FF6B35", fontFamily: "var(--fm)" }}>{h.streak}</div>
              <div style={{ fontSize: 8, color: "var(--t3)", fontFamily: "var(--fm)" }}>STREAK</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- TODOS SCREEN ---
const Todos = () => {
  const [todos, setTodos] = useState(MOCK_TODOS);
  const [filter, setFilter] = useState("all");
  const [adding, setAdding] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newPriority, setNewPriority] = useState("medium");
  const [toastMsg, setToastMsg] = useState(null);
  const [toastKey, setToastKey] = useState(0);
  const xpRank = getRankByCategory("todos", USER_XP.todos);

  const PRIORITY_COLORS = { high: "#FF4444", medium: "#FFD700", low: "#00E5FF" };
  const completedCount = todos.filter(t => t.done).length;
  const totalXP = todos.filter(t => t.done).reduce((s, t) => s + t.xp, 0);

  const filtered = todos.filter(t => {
    if (filter === "pending") return !t.done;
    if (filter === "done") return t.done;
    if (filter === "high") return t.priority === "high" && !t.done;
    return true;
  });

  const toggleTodo = (id) => {
    setTodos(prev => prev.map(t => {
      if (t.id !== id) return t;
      if (!t.done) {
        setToastMsg(`+${t.xp} XP earned!`);
        setToastKey(k => k + 1);
        setTimeout(() => setToastMsg(null), 2200);
      }
      return { ...t, done: !t.done };
    }));
  };

  const deleteTodo = (id, e) => {
    e.stopPropagation();
    setTodos(prev => prev.filter(t => t.id !== id));
  };

  const addTodo = () => {
    if (!newTitle.trim()) return;
    setTodos(prev => [...prev, { id: Date.now(), title: newTitle.trim(), priority: newPriority, done: false, xp: newPriority === "high" ? 25 : newPriority === "medium" ? 15 : 10 }]);
    setAdding(false); setNewTitle(""); setNewPriority("medium");
  };

  return (
    <div style={{ minHeight: "100vh", padding: "16px 16px 110px", paddingTop: TOPBAR_H + 12, animation: "popIn .35s cubic-bezier(0.22,1.2,.36,1) both" }}>
      {toastMsg && <Toast key={toastKey} message={toastMsg} />}

      {/* XP rank bar */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, background: "var(--card)", borderRadius: 14, border: "1px solid var(--bdr)", padding: "12px 14px" }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
            <span style={{ fontSize: 11, fontWeight: 800, color: xpRank.color, fontFamily: "var(--fm)", letterSpacing: ".06em" }}>{xpRank.name.toUpperCase()}</span>
            <span style={{ fontSize: 10, color: "var(--t3)", fontFamily: "var(--fm)" }}>{USER_XP.todos.toLocaleString()} XP · {completedCount}/{todos.length} done</span>
          </div>
          <div style={{ width: "100%", height: 5, borderRadius: 3, background: "rgba(255,255,255,.07)", overflow: "hidden" }}>
            <div style={{ height: "100%", borderRadius: 3, background: xpRank.color, width: `${xpRank.progressPct}%`, boxShadow: `0 0 8px ${xpRank.color}88`, transition: "width 1s ease" }} />
          </div>
          {xpRank.next && <span style={{ fontSize: 9, color: "var(--t3)", fontFamily: "var(--fm)", marginTop: 3, display: "block" }}>{xpRank.xpToNext.toLocaleString()} XP to {xpRank.next}</span>}
        </div>
        <div style={{ position: "relative", display: "inline-flex", flexShrink: 0, animation: "rank-shake 4.5s ease-in-out infinite", transformOrigin: "center" }}>
          <div aria-hidden="true" style={{ position: "absolute", inset: -10, borderRadius: "50%", background: `radial-gradient(circle, ${xpRank.color}55 0%, ${xpRank.color}22 45%, transparent 70%)`, animation: "rank-halo 2.4s ease-in-out infinite", pointerEvents: "none", filter: "blur(4px)", zIndex: 0 }} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <RankBadge rank={xpRank.badgeScore} size="md" showLabel={false} animated />
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 16 }}>
        {[
          { l: "Completed", v: completedCount, color: "#00E676", i: (c) => <CheckCircleIcon size={16} color={c} /> },
          { l: "Pending", v: todos.filter(t => !t.done).length, color: "#FFD700", i: (c) => <ClipboardIcon size={16} color={c} /> },
          { l: "XP Earned", v: totalXP, color: "var(--acc)", i: (c) => <LightningIcon size={16} color={c} /> },
        ].map(s => (
          <Card key={s.l} style={{ textAlign: "center", padding: "10px 6px" }}>
            <div style={{ marginBottom: 3, display: "flex", justifyContent: "center" }}>{s.i(s.color)}</div>
            <div style={{ fontSize: 18, fontWeight: 900, color: s.color, fontFamily: "var(--fm)", lineHeight: 1 }}>{s.v}</div>
            <div style={{ fontSize: 8, color: "var(--t3)", fontFamily: "var(--fm)", letterSpacing: ".05em", marginTop: 3 }}>{s.l.toUpperCase()}</div>
          </Card>
        ))}
      </div>

      {/* Add Todo */}
      <button onClick={() => setAdding(true)} style={{ width: "100%", background: "var(--acc)", border: "none", borderRadius: 14, padding: "13px 0", color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "var(--fm)", boxShadow: "0 0 24px var(--accG)", marginBottom: 12, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
        <span style={{ fontSize: 18 }}>+</span> Add Task
      </button>

      {/* Add form */}
      {adding && (
        <Card style={{ marginBottom: 12, border: "1px solid var(--acc)33", animation: "popIn .25s ease both" }}>
          <p style={{ fontSize: 11, fontWeight: 700, color: "var(--t3)", fontFamily: "var(--fm)", letterSpacing: ".06em", marginBottom: 8 }}>NEW TASK</p>
          <input value={newTitle} onChange={e => setNewTitle(e.target.value)} onKeyDown={e => e.key === "Enter" && addTodo()} placeholder="Task description..." style={{ width: "100%", background: "var(--elev)", border: "1px solid var(--bdr)", borderRadius: 10, padding: "10px 12px", color: "var(--t1)", fontSize: 13, fontFamily: "var(--fm)", outline: "none", boxSizing: "border-box", marginBottom: 8 }} />
          <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
            {["high", "medium", "low"].map(p => (
              <button key={p} onClick={() => setNewPriority(p)} style={{ flex: 1, background: newPriority === p ? PRIORITY_COLORS[p] + "22" : "var(--elev)", border: `1px solid ${newPriority === p ? PRIORITY_COLORS[p] : "var(--bdr)"}`, borderRadius: 8, padding: "6px 0", color: newPriority === p ? PRIORITY_COLORS[p] : "var(--t3)", fontSize: 11, fontWeight: 700, cursor: "pointer", fontFamily: "var(--fm)", textTransform: "capitalize" }}>{p}</button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => { setAdding(false); setNewTitle(""); }} style={{ flex: 1, background: "var(--elev)", border: "1px solid var(--bdr)", borderRadius: 10, padding: "10px 0", color: "var(--t3)", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Cancel</button>
            <button onClick={addTodo} style={{ flex: 2, background: "var(--acc)", border: "none", borderRadius: 10, padding: "10px 0", color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", boxShadow: "0 0 14px var(--accG)" }}>Add Task</button>
          </div>
        </Card>
      )}

      {/* Filter tabs */}
      <div style={{ display: "flex", background: "var(--card)", borderRadius: 10, padding: 3, marginBottom: 12, border: "1px solid var(--bdr)" }}>
        {[["all", "All"], ["high", "High"], ["pending", "Pending"], ["done", "Done"]].map(([id, label]) => (
          <button key={id} onClick={() => setFilter(id)} style={{ flex: 1, padding: "7px 0", background: filter === id ? "var(--acc)" : "none", border: "none", borderRadius: 8, color: filter === id ? "#fff" : "var(--t3)", fontSize: 10, fontWeight: 700, cursor: "pointer", fontFamily: "var(--fm)", transition: "all .2s", boxShadow: filter === id ? "0 0 14px var(--accG)" : "none", whiteSpace: "nowrap" }}>{label}</button>
        ))}
      </div>

      {/* Todos list */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {filtered.map((t, i) => (
          <div key={t.id} onClick={() => toggleTodo(t.id)} style={{ background: t.done ? "rgba(0,230,118,0.05)" : "var(--card)", border: t.done ? "1px solid rgba(0,230,118,0.2)" : `1px solid ${PRIORITY_COLORS[t.priority]}22`, borderRadius: 14, padding: "12px 14px", display: "flex", alignItems: "center", gap: 10, cursor: "pointer", transition: "all .2s", animation: `popIn .35s ${i * 0.05}s ease both`, opacity: 0 }}>
            {/* Priority dot */}
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: t.done ? "#00E676" : PRIORITY_COLORS[t.priority], flexShrink: 0, boxShadow: `0 0 6px ${t.done ? "#00E676" : PRIORITY_COLORS[t.priority]}88` }} />
            {/* Checkmark */}
            <div style={{ width: 22, height: 22, borderRadius: 6, border: t.done ? "none" : "1.5px solid rgba(255,255,255,.2)", background: t.done ? "#00E676" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all .2s", boxShadow: t.done ? "0 0 8px #00E67660" : "none" }}>
              {t.done && <span style={{ fontSize: 11, color: "#000", fontWeight: 900 }}>✓</span>}
            </div>
            <span style={{ flex: 1, fontSize: 13, fontWeight: 600, color: t.done ? "var(--t3)" : "var(--t1)", textDecoration: t.done ? "line-through" : "none", transition: "all .2s" }}>{t.title}</span>
            <span style={{ fontSize: 10, color: t.done ? "#00E676" : "var(--t3)", fontFamily: "var(--fm)", fontWeight: 700, marginRight: 4 }}>+{t.xp} XP</span>
            <button onClick={(e) => deleteTodo(t.id, e)} style={{ background: "none", border: "none", color: "rgba(255,255,255,.25)", fontSize: 16, cursor: "pointer", padding: "2px 4px", lineHeight: 1, flexShrink: 0 }}>×</button>
          </div>
        ))}
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "32px 0", color: "var(--t3)", fontFamily: "var(--fm)", fontSize: 13 }}>
            <div style={{ marginBottom: 8, display: "flex", justifyContent: "center" }}><CheckCircleIcon size={36} color="#00E676" /></div>
            All clear!
          </div>
        )}
      </div>
    </div>
  );
};

// --- ONBOARDING ---
// --- Onboarding Shell (progress bar + pinned continue button) ---
const OnboardingShell = ({ step, total, onBack, canContinue, onContinue, continueLabel = "Continue", children }) => (
  <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", animation: "popIn .4s cubic-bezier(0.22,1.2,.36,1) both" }}>
    <div style={{ padding: "16px 20px 0", display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
      <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--t2)", fontSize: 22, padding: "4px 8px 4px 0", lineHeight: 1, fontWeight: 300 }}>←</button>
      <div style={{ flex: 1, height: 3, borderRadius: 3, background: "rgba(255,255,255,.07)", overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${(step / total) * 100}%`, background: "var(--acc)", boxShadow: "0 0 8px var(--accG)", borderRadius: 3, transition: "width .4s cubic-bezier(0.22,1.2,.36,1)" }} />
      </div>
      <span style={{ fontSize: 10, fontWeight: 700, color: "var(--t3)", fontFamily: "var(--fm)", letterSpacing: ".08em", whiteSpace: "nowrap" }}>{step}/{total}</span>
    </div>
    <div style={{ flex: 1, padding: "32px 24px 20px", overflowY: "auto" }}>
      {children}
    </div>
    <div style={{ padding: "0 24px 36px", flexShrink: 0 }}>
      <button onClick={() => canContinue && onContinue()} disabled={!canContinue} style={{ width: "100%", padding: "17px 0", background: canContinue ? "var(--acc)" : "var(--elev)", color: canContinue ? "#fff" : "var(--t3)", border: "none", borderRadius: 14, fontSize: 16, fontWeight: 700, opacity: canContinue ? 1 : 0.4, cursor: canContinue ? "pointer" : "default", boxShadow: canContinue ? "0 0 28px var(--accG)" : "none", transition: "all .2s" }}>{continueLabel}</button>
    </div>
  </div>
);

const Onboarding = ({ onDone }) => {
  const [step, setStep] = useState(0);
  const [animKey, setAnimKey] = useState(0);
  const [d, setD] = useState({
    goal: "", gender: "", age: 25, username: "",
    height_cm: 177.8, weight_kg: 75,
    activityFactor: 1.55,
    motivation: [],
    calories: 2500, protein: 180, carbs: 280, fat: 70,
  });
  const [heightUnit, setHeightUnit] = useState("cm");
  const [weightUnit, setWeightUnit] = useState("kg");
  // Picker indices: age 10-100 default 25 (idx 15), cm 140-210 default 175 (idx 35), ft 4'8"-6'10" default 5'9" (idx 13), kg 40-150 default 70 (idx 30), lbs 90-330 default 154 (idx 64)
  const [ageIdx, setAgeIdx] = useState(15);
  const [heightCmIdx, setHeightCmIdx] = useState(35);
  const [heightFtIdx, setHeightFtIdx] = useState(13);
  const [weightKgIdx, setWeightKgIdx] = useState(30);
  const [weightLbsIdx, setWeightLbsIdx] = useState(64);

  const TOTAL_STEPS = 11;
  const goNext = (n) => { setAnimKey(k => k + 1); setStep(n); };
  const goBack = () => { setAnimKey(k => k + 1); setStep(s => Math.max(0, s - 1)); };

  // --- Calc helpers ---
  const r5 = v => Math.round(v / 5) * 5;

  const calcMacros = (goal, wkg, cal) => {
    if (goal === "bulk") {
      const p = r5(wkg * 2.2), f = r5(cal * 0.25 / 9);
      return { protein: p, fat: f, carbs: Math.max(0, r5((cal - p * 4 - f * 9) / 4)) };
    } else if (goal === "cut") {
      const p = r5(wkg * 2.4), f = r5(cal * 0.25 / 9);
      return { protein: p, fat: f, carbs: Math.max(0, r5((cal - p * 4 - f * 9) / 4)) };
    } else {
      const p = r5(wkg * 2.0), f = r5(cal * 0.28 / 9);
      return { protein: p, fat: f, carbs: Math.max(0, r5((cal - p * 4 - f * 9) / 4)) };
    }
  };

  const calcTargets = (state) => {
    const { weight_kg, height_cm, age, gender, activityFactor, goal } = state;
    const bmr = gender === "female"
      ? 10 * weight_kg + 6.25 * height_cm - 5 * age - 161
      : 10 * weight_kg + 6.25 * height_cm - 5 * age + 5;
    const tdee = bmr * activityFactor;
    const base = goal === "bulk" ? tdee + 400 : goal === "cut" ? tdee - 500 : tdee;
    const cal = Math.round(base / 50) * 50;
    return { calories: cal, ...calcMacros(goal, weight_kg, cal) };
  };

  const isCustom = () => {
    const rec = calcMacros(d.goal, d.weight_kg, d.calories);
    return d.protein !== rec.protein || d.carbs !== rec.carbs || d.fat !== rec.fat;
  };

const ScrollPicker = ({ items, selectedIndex, onChange }) => {
  const ITEM_H = 56;
  const VISIBLE = 7;
  const HEIGHT = ITEM_H * VISIBLE;
  const ref = useRef(null);
  const isSyncing = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    isSyncing.current = true;
    el.scrollTop = selectedIndex * ITEM_H;
    setTimeout(() => { isSyncing.current = false; }, 50);
  }, [selectedIndex]);

const onScroll = () => {
  if (isSyncing.current) return;
  const el = ref.current;
  if (!el) return;
  clearTimeout(ref.snapTimer);
  ref.snapTimer = setTimeout(() => {
    const idx = Math.round(el.scrollTop / ITEM_H);
    if (idx >= 0 && idx < items.length) onChange(idx);
  }, 25);
};

  const padding = Math.floor(VISIBLE / 2) * ITEM_H;

  return (
    <div style={{
      background: "var(--card)",
      border: "1px solid var(--bdr)",
      borderRadius: 20,
      overflow: "hidden",
      position: "relative",
      height: HEIGHT,
    }}>
      {/* Selection highlight lines */}
      <div style={{
        position: "absolute", left: 0, right: 0,
        top: "50%", transform: "translateY(-50%)",
        height: ITEM_H, pointerEvents: "none", zIndex: 1,
      }}>
        <div style={{ position: "absolute", top: 0, left: 20, right: 20, height: 1, background: "var(--bdrL)" }} />
        <div style={{ position: "absolute", bottom: 0, left: 20, right: 20, height: 1, background: "var(--bdrL)" }} />
      </div>
      {/* Fade overlay */}
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to bottom, var(--card) 0%, transparent 30%, transparent 70%, var(--card) 100%)",
        pointerEvents: "none", zIndex: 2,
      }} />
      <div
        ref={ref}
        onScroll={onScroll}
        style={{
          width: "100%", height: HEIGHT,
          overflowY: "scroll",
          scrollSnapType: "y mandatory",
          scrollBehavior: "auto",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        <div style={{ height: padding }} />
        {items.map((item, i) => {
          const dist = Math.abs(i - selectedIndex);
          const isSelected = dist === 0;
          const opacity = isSelected ? 1 : dist === 1 ? 0.45 : dist === 2 ? 0.18 : 0.07;
          return (
            <div
              key={i}
              onClick={() => {
                onChange(i);
                isSyncing.current = true;
                ref.current.scrollTo({ top: i * ITEM_H, behavior: "smooth" });
                setTimeout(() => { isSyncing.current = false; }, 400);
              }}
              style={{
                height: ITEM_H,
                display: "flex", alignItems: "center", justifyContent: "center",
                scrollSnapAlign: "center",
                opacity,
                color: isSelected ? "var(--t1)" : "var(--t2)",
                fontFamily: "var(--fm)",
                fontWeight: isSelected ? 700 : 400,
                fontSize: isSelected ? 26 : 18,
                letterSpacing: isSelected ? "-.01em" : "0",
                cursor: "pointer",
                userSelect: "none",
                transition: "opacity .1s, font-size .1s",
              }}
            >
              {item}
            </div>
          );
        })}
        <div style={{ height: padding }} />
      </div>
    </div>
  );
};

  const UnitToggle = ({ options, value, onChange }) => (
    <div style={{ display: "flex", gap: 6, background: "var(--card)", borderRadius: 12, padding: 4, border: "1px solid var(--bdr)", marginBottom: 24 }}>
      {options.map(([val, lbl]) => (
        <button key={val} onClick={() => onChange(val)} style={{ flex: 1, padding: "8px 0", background: value === val ? "var(--acc)" : "none", color: value === val ? "#fff" : "var(--t3)", border: "none", borderRadius: 9, fontSize: 13, fontWeight: 700, cursor: "pointer", transition: "all .15s", fontFamily: "var(--fd)", boxShadow: value === val ? "0 0 12px var(--accG)" : "none" }}>{lbl}</button>
      ))}
    </div>
  );

  const OptionCard = ({ id, selected, onSelect, icon, label, desc, multi }) => (
    <div onClick={() => onSelect(id)} style={{ background: selected ? "rgba(255,23,68,.07)" : "var(--card)", border: selected ? "1.5px solid var(--acc)" : "1.5px solid var(--bdr)", borderRadius: 16, padding: "18px 18px", cursor: "pointer", display: "flex", alignItems: "center", gap: 14, transition: "background .15s, border-color .15s" }}>
      {icon && <div style={{ fontSize: 22, width: 48, height: 48, borderRadius: 13, background: "var(--elev)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{icon}</div>}
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 16, fontWeight: 700 }}>{label}</div>
        {desc && <div style={{ fontSize: 12, color: "var(--t2)", marginTop: 2 }}>{desc}</div>}
      </div>
      {selected && <div style={{ width: 22, height: 22, borderRadius: multi ? 6 : "50%", background: "var(--acc)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#fff", flexShrink: 0 }}>✓</div>}
    </div>
  );

  // --- Step 0: Splash ---
  if (step === 0) return <SplashScreen onStart={() => goNext(1)} />;

  // --- Step 1: Goal ---
  if (step === 1) return (
    <OnboardingShell key={animKey} step={1} total={TOTAL_STEPS} onBack={() => goNext(0)} canContinue={!!d.goal} onContinue={() => goNext(2)}>
      <h2 style={{ fontSize: 30, fontWeight: 800, marginBottom: 8, letterSpacing: "-.02em" }}>What's your goal?</h2>
      <p style={{ color: "var(--t2)", fontSize: 15, marginBottom: 28 }}>This will be used to calibrate your custom plan.</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {[
          { id: "bulk", icon: "↑", label: "Bulk", desc: "Build muscle & gain weight" },
          { id: "cut", icon: "↓", label: "Cut", desc: "Lose fat & get lean" },
          { id: "maintain", icon: "→", label: "Maintain", desc: "Stay where you are" },
        ].map(g => <OptionCard key={g.id} id={g.id} selected={d.goal === g.id} onSelect={id => setD(prev => ({ ...prev, goal: id }))} icon={g.icon} label={g.label} desc={g.desc} />)}
      </div>
    </OnboardingShell>
  );

  // --- Step 2: Gender ---
  if (step === 2) return (
    <OnboardingShell key={animKey} step={2} total={TOTAL_STEPS} onBack={goBack} canContinue={!!d.gender} onContinue={() => goNext(3)}>
      <h2 style={{ fontSize: 30, fontWeight: 800, marginBottom: 8, letterSpacing: "-.02em" }}>Choose your Gender</h2>
      <p style={{ color: "var(--t2)", fontSize: 15, marginBottom: 28 }}>This will be used to calibrate your custom plan.</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {[
          { id: "male", icon: "♂", label: "Male" },
          { id: "female", icon: "♀", label: "Female" },
          { id: "other", icon: "◌", label: "Other" },
        ].map(g => <OptionCard key={g.id} id={g.id} selected={d.gender === g.id} onSelect={id => setD(prev => ({ ...prev, gender: id }))} icon={g.icon} label={g.label} />)}
      </div>
    </OnboardingShell>
  );

  // --- Step 3: Age ---
  const ageItems = Array.from({ length: 91 }, (_, i) => `${10 + i} yrs`);
  if (step === 3) return (
    <OnboardingShell key={animKey} step={3} total={TOTAL_STEPS} onBack={goBack} canContinue={d.age >= 10 && d.age <= 100} onContinue={() => goNext(4)}>
      <h2 style={{ fontSize: 30, fontWeight: 800, marginBottom: 8, letterSpacing: "-.02em" }}>How old are you?</h2>
      <p style={{ color: "var(--t2)", fontSize: 15, marginBottom: 24 }}>This will be used to calibrate your custom plan.</p>
      <ScrollPicker items={ageItems} selectedIndex={ageIdx} onChange={i => { setAgeIdx(i); setD(prev => ({ ...prev, age: 10 + i })); }} />
    </OnboardingShell>
  );

  // --- Step 4: Height ---
  const cmItems = Array.from({ length: 71 }, (_, i) => `${140 + i} cm`);
  const ftItems = (() => {
    const items = [];
    for (let total = 56; total <= 82; total++) {
      const ft = Math.floor(total / 12), inch = total % 12;
      items.push(`${ft}'${inch}"`);
    }
    return items;
  })();
  if (step === 4) return (
    <OnboardingShell key={animKey} step={4} total={TOTAL_STEPS} onBack={goBack} canContinue={d.height_cm >= 100} onContinue={() => goNext(5)}>
      <h2 style={{ fontSize: 30, fontWeight: 800, marginBottom: 8, letterSpacing: "-.02em" }}>What's your height?</h2>
      <p style={{ color: "var(--t2)", fontSize: 15, marginBottom: 24 }}>This will be used to calibrate your custom plan.</p>
      <UnitToggle options={[["cm", "cm"], ["ft", "ft / in"]]} value={heightUnit} onChange={u => {
        setHeightUnit(u);
        if (u === "cm") { const cm = 140 + heightCmIdx; setD(prev => ({ ...prev, height_cm: cm })); }
        else { const totalIn = 56 + heightFtIdx; setD(prev => ({ ...prev, height_cm: Math.round(totalIn * 2.54 * 10) / 10 })); }
      }} />
      {heightUnit === "cm"
        ? <ScrollPicker items={cmItems} selectedIndex={heightCmIdx} onChange={i => { setHeightCmIdx(i); setD(prev => ({ ...prev, height_cm: 140 + i })); }} />
        : <ScrollPicker items={ftItems} selectedIndex={heightFtIdx} onChange={i => { setHeightFtIdx(i); const totalIn = 56 + i; setD(prev => ({ ...prev, height_cm: Math.round(totalIn * 2.54 * 10) / 10 })); }} />
      }
    </OnboardingShell>
  );

  // --- Step 5: Weight ---
  const kgItems = Array.from({ length: 111 }, (_, i) => `${40 + i} kg`);
  const lbsItems = Array.from({ length: 241 }, (_, i) => `${90 + i} lbs`);
  if (step === 5) return (
    <OnboardingShell key={animKey} step={5} total={TOTAL_STEPS} onBack={goBack} canContinue={d.weight_kg >= 20} onContinue={() => goNext(6)}>
      <h2 style={{ fontSize: 30, fontWeight: 800, marginBottom: 8, letterSpacing: "-.02em" }}>What's your weight?</h2>
      <p style={{ color: "var(--t2)", fontSize: 15, marginBottom: 24 }}>This will be used to calibrate your custom plan.</p>
      <UnitToggle options={[["kg", "kg"], ["lbs", "lbs"]]} value={weightUnit} onChange={u => {
        setWeightUnit(u);
        if (u === "kg") setD(prev => ({ ...prev, weight_kg: 40 + weightKgIdx }));
        else setD(prev => ({ ...prev, weight_kg: Math.round((90 + weightLbsIdx) / 2.20462 * 10) / 10 }));
      }} />
      {weightUnit === "kg"
        ? <ScrollPicker items={kgItems} selectedIndex={weightKgIdx} onChange={i => { setWeightKgIdx(i); setD(prev => ({ ...prev, weight_kg: 40 + i })); }} />
        : <ScrollPicker items={lbsItems} selectedIndex={weightLbsIdx} onChange={i => { setWeightLbsIdx(i); setD(prev => ({ ...prev, weight_kg: Math.round((90 + i) / 2.20462 * 10) / 10 })); }} />
      }
    </OnboardingShell>
  );

  // --- Step 6: Training Frequency ---
  if (step === 6) return (
    <OnboardingShell key={animKey} step={6} total={TOTAL_STEPS} onBack={goBack} canContinue={!!d.activityFactor} onContinue={() => goNext(7)}>
      <h2 style={{ fontSize: 30, fontWeight: 800, marginBottom: 8, letterSpacing: "-.02em" }}>How many times do you train per week?</h2>
      <p style={{ color: "var(--t2)", fontSize: 15, marginBottom: 28 }}>This helps us estimate your activity level.</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {[
          { factor: 1.2, label: "0–2", desc: "Workouts now and then" },
          { factor: 1.55, label: "3–5", desc: "A few workouts per week" },
          { factor: 1.725, label: "6+", desc: "Dedicated athlete" },
        ].map(opt => <OptionCard key={opt.label} id={opt.factor} selected={d.activityFactor === opt.factor} onSelect={v => setD(prev => ({ ...prev, activityFactor: v }))} label={opt.label} desc={opt.desc} />)}
      </div>
    </OnboardingShell>
  );

  // --- Step 7: Motivation Graph ---
  if (step === 7) return <OnboardingGraph onContinue={() => goNext(8)} />;

  // --- Step 8: Social Motivation (multi-select) ---
  if (step === 8) return (
    <OnboardingShell key={animKey} step={8} total={TOTAL_STEPS} onBack={goBack} canContinue={d.motivation.length > 0}
      onContinue={() => {
        const targets = calcTargets(d);
        setD(prev => ({ ...prev, ...targets }));
        goNext(9);
      }}>
      <h2 style={{ fontSize: 30, fontWeight: 800, marginBottom: 8, letterSpacing: "-.02em" }}>How could involving others help you?</h2>
      <p style={{ color: "var(--t2)", fontSize: 15, marginBottom: 28 }}>We'll tailor your social features.</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {["Keep me accountable", "Help me stay consistent", "Make the journey more fun", "Push me to improve", "Check in together", "Other"].map(m => (
          <OptionCard key={m} id={m} selected={d.motivation.includes(m)} multi
            onSelect={id => setD(prev => ({ ...prev, motivation: prev.motivation.includes(id) ? prev.motivation.filter(x => x !== id) : [...prev.motivation, id] }))}
            label={m}
          />
        ))}
      </div>
    </OnboardingShell>
  );

  // --- Step 9: Daily Targets ---
  if (step === 9) {
    const custom = isCustom();
    return (
      <OnboardingShell key={animKey} step={9} total={TOTAL_STEPS} onBack={goBack} canContinue={true} onContinue={() => goNext(10)}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <h2 style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-.02em" }}>Your daily targets</h2>
          <span style={{ fontSize: 9, fontWeight: 700, fontFamily: "var(--fm)", letterSpacing: ".06em", padding: "4px 10px", borderRadius: 20, background: custom ? "rgba(255,255,255,.06)" : "rgba(255,23,68,.1)", color: custom ? "var(--t3)" : "var(--acc)", border: custom ? "1px solid var(--bdr)" : "1px solid rgba(255,23,68,.2)" }}>{custom ? "CUSTOM" : "RECOMMENDED"}</span>
        </div>
        <p style={{ color: "var(--t2)", fontSize: 15, marginBottom: 22 }}>Calculated based on your stats. Adjust if needed.</p>
        <div style={{ background: "var(--card)", borderRadius: 16, border: "1px solid var(--bdr)", padding: 16, marginBottom: 10 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: "var(--t3)", letterSpacing: ".1em", textTransform: "uppercase", fontFamily: "var(--fm)" }}>Calories</span>
            <span style={{ fontSize: 26, fontWeight: 900, color: "var(--acc)", fontFamily: "var(--fm)" }}>{d.calories}</span>
          </div>
          <input type="range" min="1200" max="4500" step="50" value={d.calories} onChange={e => { const cal = Number(e.target.value); setD(prev => ({ ...prev, calories: cal, ...calcMacros(prev.goal, prev.weight_kg, cal) })); }} style={{ width: "100%", accentColor: "#FF1744", cursor: "pointer" }} />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
            <span style={{ fontSize: 10, color: "var(--t3)", fontFamily: "var(--fm)" }}>1200</span>
            <span style={{ fontSize: 10, color: "var(--t3)", fontFamily: "var(--fm)" }}>4500</span>
          </div>
        </div>
        {[
          { key: "protein", label: "Protein", unit: "g", color: "#00E5FF", min: 50, max: 400 },
          { key: "carbs", label: "Carbs", unit: "g", color: "#FFD700", min: 0, max: 600 },
          { key: "fat", label: "Fat", unit: "g", color: "#B388FF", min: 20, max: 200 },
        ].map(m => (
          <div key={m.key} style={{ background: "var(--card)", borderRadius: 16, border: "1px solid var(--bdr)", padding: 16, marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: "var(--t3)", letterSpacing: ".1em", textTransform: "uppercase", fontFamily: "var(--fm)" }}>{m.label}</span>
              <span style={{ fontSize: 26, fontWeight: 900, color: m.color, fontFamily: "var(--fm)" }}>{d[m.key]}<span style={{ fontSize: 13, fontWeight: 600 }}>{m.unit}</span></span>
            </div>
            <input type="range" min={m.min} max={m.max} step="5" value={d[m.key]} onChange={e => setD(prev => ({ ...prev, [m.key]: Number(e.target.value) }))} style={{ width: "100%", accentColor: m.color, cursor: "pointer" }} />
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
              <span style={{ fontSize: 10, color: "var(--t3)", fontFamily: "var(--fm)" }}>{m.min}{m.unit}</span>
              <span style={{ fontSize: 10, color: "var(--t3)", fontFamily: "var(--fm)" }}>{m.max}{m.unit}</span>
            </div>
          </div>
        ))}
      </OnboardingShell>
    );
  }

  // --- Step 10: Username ---
  if (step === 10) return (
    <OnboardingShell key={animKey} step={10} total={TOTAL_STEPS} onBack={goBack} canContinue={d.username.length >= 3} onContinue={() => goNext(11)}>
      <h2 style={{ fontSize: 30, fontWeight: 800, marginBottom: 8, letterSpacing: "-.02em" }}>Choose your username</h2>
      <p style={{ color: "var(--t2)", fontSize: 15, marginBottom: 28 }}>This is how friends will find you.</p>
      <div style={{ background: "var(--card)", borderRadius: 16, border: "1px solid var(--bdr)", padding: "4px 18px", display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ color: "var(--t3)", fontSize: 20, fontWeight: 700 }}>@</span>
        <input type="text" placeholder="username" value={d.username} onChange={e => setD(prev => ({ ...prev, username: e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, "").slice(0, 16) }))} style={{ background: "none", border: "none", outline: "none", color: "var(--t1)", fontSize: 22, fontWeight: 700, padding: "16px 0", width: "100%", fontFamily: "var(--fd)" }} autoCapitalize="none" autoCorrect="off" />
      </div>
      {d.username.length > 0 && (
        <p style={{ fontSize: 12, color: "var(--t3)", fontFamily: "var(--fm)", marginTop: 12, textAlign: "center" }}>
          macroranked.app/@<span style={{ color: "var(--t2)" }}>{d.username}</span>
        </p>
      )}
    </OnboardingShell>
  );

  // --- Step 11: Start ---
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "40px 24px", animation: "popIn .4s cubic-bezier(0.22,1.2,.36,1) both" }}>
      <div style={{ animation: "sf 3s ease-in-out infinite", marginBottom: 24 }}>
        <img src={LOGO_IMAGE} alt="MacroRanked" style={{ width: 120, height: 120, objectFit: "contain", filter: "drop-shadow(0 0 40px rgba(255,23,68,0.65))", mixBlendMode: "screen" }} />
      </div>
      <h1 style={{ fontSize: 38, fontWeight: 900, letterSpacing: "-.03em", marginBottom: 10, textAlign: "center" }}>You're all set</h1>
      <p style={{ fontSize: 16, color: "var(--t2)", marginBottom: 52, textAlign: "center" }}>Time to earn your rank.</p>
      <div style={{ width: "100%", maxWidth: 380 }}>
        <button onClick={() => onDone({ ...d, activity: d.activityFactor })} style={{ width: "100%", padding: "18px 0", background: "var(--acc)", color: "#fff", border: "none", borderRadius: 14, fontSize: 18, fontWeight: 800, cursor: "pointer", boxShadow: "0 0 40px var(--accG)", letterSpacing: "-.01em" }}>
          Start Ranking
        </button>
      </div>
    </div>
  );
};

// --- MAIN ---
const DETAIL_SCREENS = ["mr", "upload"];
const TOP_BAR_SCREENS = ["leaderboard", "settings"];
const NAV_SCREENS = ["home", "nutrition", "workouts", "habits", "todos"];
const STREAK = 27;
const STREAK_MILESTONES = [7, 14, 21, 27, 28, 30, 50, 100];

export default function App() {
  const [scr, setScr] = useState("onboarding");
  const [prevScr, setPrevScr] = useState("home");
  const [user, setUser] = useState(null);
  const [sel, setSel] = useState(null);
  const [transKey, setTransKey] = useState(0);
  const [transAnim, setTransAnim] = useState("screen-fade .3s ease both");
  const [showMilestone, setShowMilestone] = useState(false);
  const milestoneShown = useRef(false);

  const go = (toScr) => {
    // Track where we came from for back-navigation on top-bar screens
    if (TOP_BAR_SCREENS.includes(toScr) && !TOP_BAR_SCREENS.includes(scr)) {
      setPrevScr(scr);
    }
    const toDetail = DETAIL_SCREENS.includes(toScr);
    const fromDetail = DETAIL_SCREENS.includes(scr);
    const toTopBar = TOP_BAR_SCREENS.includes(toScr);
    const fromTopBar = TOP_BAR_SCREENS.includes(scr);
    const anim = toDetail
      ? "slide-from-right .32s cubic-bezier(0.22,1,.36,1) both"
      : fromDetail
      ? "slide-from-left .32s cubic-bezier(0.22,1,.36,1) both"
      : toTopBar
      ? "slide-from-right .3s cubic-bezier(0.22,1,.36,1) both"
      : fromTopBar
      ? "slide-from-left .3s cubic-bezier(0.22,1,.36,1) both"
      : "screen-fade .28s ease both";
    setTransAnim(anim);
    setTransKey(k => k + 1);
    setScr(toScr);
    if (toScr === "home" && !milestoneShown.current && STREAK_MILESTONES.includes(STREAK)) {
      milestoneShown.current = true;
      setTimeout(() => setShowMilestone(true), 700);
    }
  };

  const activeNavTab = NAV_SCREENS.includes(scr) ? scr : prevScr;

  return (
    <div className="shell">
      {scr === "onboarding" && <Onboarding onDone={d => { setUser(d); go("home"); }} />}
      {scr !== "onboarding" && user && (
        <>
          <TopBar scr={scr} go={go} prevScr={prevScr} />
          <div key={transKey} style={{ animation: transAnim }}>
            {scr === "home"        && <Home user={user} go={go} setSel={setSel} />}
            {scr === "nutrition"   && <Nutrition user={user} go={go} setSel={setSel} />}
            {scr === "workouts"    && <Workouts go={go} />}
            {scr === "habits"      && <Habits />}
            {scr === "todos"       && <Todos />}
            {scr === "mr"          && <MealResult meal={sel} go={go} />}
            {scr === "upload"      && <Upload go={go} user={user} />}
            {scr === "leaderboard" && <Leaderboard />}
            {scr === "settings"    && <Settings user={user} go={go} />}
            {scr === "profile"     && <Profile user={user} />}
          </div>
          <Nav active={activeNavTab} go={go} />
        </>
      )}
      {showMilestone && (
        <StreakMilestone streak={STREAK} onDismiss={() => setShowMilestone(false)} />
      )}
    </div>
  );
}
