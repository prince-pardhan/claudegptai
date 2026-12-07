"use client";

import "@mantine/core/styles.css";
import { useId, useMemo, useState, useEffect } from "react";
import type { CSSProperties, ReactNode } from "react";
import {
  Container,
  MantineProvider,
  Menu,
  SimpleGrid,
  Text,
  Title,
  UnstyledButton,
  createTheme,
  Drawer,
  Stack,
  Divider,
} from "@mantine/core";
import {
  IconArrowRight,
  IconBolt,
  IconCheck,
  IconChevronDown,
  IconCloud,
  IconHeart,
  IconHome,
  IconInfinity,
  IconMenu2,
  IconSearch,
  IconShieldCheck,
  IconStar,
} from "@tabler/icons-react";

const theme = createTheme({
  fontFamily: "Poppins, system-ui, sans-serif",
  headings: { fontFamily: "Poppins, system-ui, sans-serif" },
});

const DEMO_URL = "#tools";

/* ===================== LOGOS ===================== */
function LumexazLogo({ size = "100%" }: { size?: number | string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
      <defs>
        <linearGradient id={`a${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#38bdf8" />
          <stop offset="1" stopColor="#6d28d9" />
        </linearGradient>
        <linearGradient id={`b${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#c084fc" />
        </linearGradient>
      </defs>
      <path d="M44 14 L74 6 L60 66 L106 62 L100 104 L28 110 Z" fill={`url(#a${uid})`} />
      <path
        d="M6 78 C 20 112, 84 116, 114 58"
        stroke={`url(#b${uid})`}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <rect x="84" y="10" width="10" height="10" fill="#22d3ee" />
      <rect x="97" y="22" width="9" height="9" fill="#a78bfa" />
      <rect x="96" y="6" width="7" height="7" fill="#60a5fa" />
    </svg>
  );
}

function LumexazBaseLogo({ size = "100%" }: { size?: number | string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
      <defs>
        <linearGradient id={`c${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4ade80" />
          <stop offset="1" stopColor="#0ea5e9" />
        </linearGradient>
      </defs>
      <path d="M30 100 L60 20 L90 100 Z" fill={`url(#c${uid})`} />
      <path d="M45 80 L60 45 L75 80 Z" fill="#050810" opacity="0.6" />
      <circle cx="60" cy="85" r="6" fill="#fff" />
    </svg>
  );
}

function JarvisLogo({ size = "100%" }: { size?: number | string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
      <defs>
        <linearGradient id={`d${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f97316" />
          <stop offset="1" stopColor="#ef4444" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="45" stroke={`url(#d${uid})`} strokeWidth="8" fill="none" />
      <circle cx="60" cy="60" r="30" stroke="#facc15" strokeWidth="4" fill="none" strokeDasharray="10 8" />
      <circle cx="60" cy="60" r="15" fill="#f97316" />
      <path
        d="M60 15 L60 30 M60 90 L60 105 M15 60 L30 60 M90 60 L105 60"
        stroke="#ef4444"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloudGPTLogo({ size = "100%" }: { size?: number | string }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: "linear-gradient(145deg,#14b8a6,#0f766e)",
        display: "grid",
        placeItems: "center",
        boxShadow: "0 10px 30px -8px rgba(20,184,166,0.6)",
      }}
    >
      <IconCloud size="62%" color="#fff" stroke={1.8} />
    </div>
  );
}

/* ===================== ROBOT ===================== */
function Robot() {
  return (
    <svg viewBox="0 0 600 440" width="100%" style={{ display: "block" }}>
      <defs>
        <radialGradient id="rg-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#22d3ee" stopOpacity=".4" />
          <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rg-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#c7d2fe" />
        </linearGradient>
        <linearGradient id="rg-desk" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1e1b6b" />
          <stop offset="0.5" stopColor="#6d28d9" />
          <stop offset="1" stopColor="#1d4ed8" />
        </linearGradient>
        <filter id="rg-f" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#22d3ee" />
        </filter>
      </defs>

      <ellipse cx="300" cy="402" rx="285" ry="26" fill="url(#rg-desk)" opacity=".9" />
      <circle cx="252" cy="92" r="120" fill="url(#rg-glow)" />

      <g stroke="#22d3ee" strokeWidth="2.5" fill="none" opacity=".85">
        <path d="M205 70 H150 V40 H110" />
        <path d="M205 95 H130 V120 H90" />
        <path d="M205 120 H160 V165" />
        <path d="M252 45 V10" />
        <path d="M278 45 V20 H322" />
        <path d="M300 70 H350 V40" />
        <path d="M300 100 H340 V135" />
      </g>
      <g fill="#22d3ee">
        <circle cx="110" cy="40" r="5" />
        <circle cx="90" cy="120" r="5" />
        <circle cx="160" cy="165" r="5" />
        <circle cx="252" cy="10" r="5" />
        <circle cx="322" cy="20" r="5" />
        <circle cx="350" cy="40" r="5" />
        <circle cx="340" cy="135" r="5" />
      </g>

      <rect x="205" y="45" width="95" height="95" rx="16" fill="#071447" stroke="#22d3ee" strokeWidth="3.5" filter="url(#rg-f)" />
      <rect x="215" y="55" width="75" height="75" rx="10" fill="none" stroke="#38bdf8" strokeWidth="1.5" opacity=".6" />
      <text x="252" y="112" fontSize="52" fontWeight="800" fill="#fff" textAnchor="middle" fontFamily="Poppins, sans-serif">
        AI
      </text>

      <polygon points="60,330 215,262 300,290 150,372" fill="#2b2f5c" stroke="#6366f1" strokeWidth="2" />
      <polygon points="150,372 300,290 380,318 235,392" fill="#1a1d45" stroke="#4f46e5" strokeWidth="1.5" />
      <circle cx="176" cy="318" r="22" fill="none" stroke="#e5e7ff" strokeWidth="4" />
      <circle cx="176" cy="318" r="8" fill="#e5e7ff" />

      <path d="M300 255 C300 205 455 205 472 255 L492 365 C440 395 335 395 292 365 Z" fill="url(#rg-body)" />
      <circle cx="388" cy="305" r="24" fill="none" stroke="#3b82f6" strokeWidth="5" />
      <circle cx="388" cy="305" r="9" fill="#3b82f6" />

      <path d="M322 255 C292 232 276 196 268 165" stroke="#e0e7ff" strokeWidth="26" strokeLinecap="round" fill="none" />
      <circle cx="266" cy="152" r="17" fill="#fff" />

      <path d="M300 160 C300 70 470 70 470 160" stroke="#e0e7ff" strokeWidth="9" fill="none" />
      <rect x="300" y="100" width="170" height="135" rx="62" fill="url(#rg-body)" />
      <rect x="316" y="122" width="138" height="88" rx="40" fill="#070b2a" />
      <path d="M338 180 q16 -26 32 0" stroke="#22d3ee" strokeWidth="10" strokeLinecap="round" fill="none" filter="url(#rg-f)" />
      <path d="M400 180 q16 -26 32 0" stroke="#22d3ee" strokeWidth="10" strokeLinecap="round" fill="none" filter="url(#rg-f)" />
      <path d="M368 194 q17 14 34 0" stroke="#22d3ee" strokeWidth="5" strokeLinecap="round" fill="none" />
      <circle cx="298" cy="172" r="25" fill="#1d4ed8" stroke="#22d3ee" strokeWidth="4" />
      <circle cx="472" cy="172" r="25" fill="#1d4ed8" stroke="#22d3ee" strokeWidth="4" />

      <path d="M500 392 L510 342 H552 L562 392 Z" fill="#f1f5ff" />
      <path d="M531 342 C500 302 490 272 505 252 C530 272 536 302 531 342 Z" fill="#22c55e" />
      <path d="M531 342 C541 292 571 272 591 267 C586 302 561 332 531 342 Z" fill="#16a34a" />
      <path d="M531 342 C526 297 546 257 561 237 C576 272 561 312 531 342 Z" fill="#4ade80" />
    </svg>
  );
}

/* ===================== DATA ===================== */
type AICard = {
  id: string;
  name: string;
  title: ReactNode;
  tagline: string;
  desc: string;
  keywords: string;
  logo: ReactNode;
  bigLogo: ReactNode;
  href: string;
  vars: Record<string, string>;
};

const cards: AICard[] = [
  {
    id: "lumexaz-ai",
    name: "Lumexaz",
    title: (
      <>
        Lumex<span className="g-purple">az</span>
      </>
    ),
    tagline: "Think Smart. Build More.",
    desc: "Next-gen AI assistant for coding, content and creativity.",
    keywords: "lumexaz assistant coding content chatbot code",
    logo: <LumexazLogo size={46} />,
    bigLogo: <LumexazLogo size={72} />,
    href: "https://lumexaz.ai.studio/",
    vars: {
      "--bg": "linear-gradient(165deg, rgba(139,92,246,0.18), rgba(15,15,25,0.9))",
      "--bd": "rgba(168,85,247,0.45)",
      "--sh": "rgba(168,85,247,0.4)",
      "--btn": "linear-gradient(90deg,#7c3aed,#c026d3)",
      "--accent": "#c084fc",
    },
  },
  {
    id: "lumexaz-base",
    name: "Lumexaz 2",
    title: (
      <>
        Lumex<span className="g-green">az</span> 2
      </>
    ),
    tagline: "Next Level AI. Seamlessly.",
    desc: "Experience the next iteration of the Lumexaz engine.",
    keywords: "lumexaz base44 engine advanced connected",
    logo: <LumexazBaseLogo size={46} />,
    bigLogo: <LumexazBaseLogo size={72} />,
    href: "https://lumexaz.base44.app/",
    vars: {
      "--bg": "linear-gradient(165deg, rgba(16,185,129,0.16), rgba(15,15,25,0.9))",
      "--bd": "rgba(52,211,153,0.4)",
      "--sh": "rgba(16,185,129,0.35)",
      "--btn": "linear-gradient(90deg,#059669,#10b981)",
      "--accent": "#34d399",
    },
  },
  {
    id: "jarvis",
    name: "Jarvis AI",
    title: (
      <>
        Jarvis <span className="g-orange">AI</span>
      </>
    ),
    tagline: "Your Personal AI Assistant.",
    desc: "Automate tasks, analyze data and get more done.",
    keywords: "jarvis personal assistant automate data analysis",
    logo: <JarvisLogo size={46} />,
    bigLogo: <JarvisLogo size={72} />,
    href: "https://jarvisai-18.base44.app/",
    vars: {
      "--bg": "linear-gradient(165deg, rgba(249,115,22,0.16), rgba(15,15,25,0.9))",
      "--bd": "rgba(251,146,60,0.4)",
      "--sh": "rgba(249,115,22,0.35)",
      "--btn": "linear-gradient(90deg,#f97316,#ef4444)",
      "--accent": "#fb923c",
    },
  },
  {
    id: "Parsanal AI",
    name: "Parsanal AI",
    title: (
      <>
        Parsanal<span className="g-blue"> AI</span>
      </>
    ),
    tagline: "Powering The Ai Revolution.",
    desc: "Your intelligent cloud-based AI companion for any task.",
    keywords: "cloudgpt cloud chat gpt chatbot companion",
    logo: <CloudGPTLogo size={46} />,
    bigLogo: <CloudGPTLogo size={72} />,
    href: "https://cloudgpt-ai.ai.studio/",
    vars: {
      "--bg": "linear-gradient(165deg, rgba(59,130,246,0.16), rgba(15,15,25,0.9))",
      "--bd": "rgba(96,165,250,0.4)",
      "--sh": "rgba(59,130,246,0.35)",
      "--btn": "linear-gradient(90deg,#2563eb,#3b82f6)",
      "--accent": "#60a5fa",
    },
  },
];

/* ===================== CSS ===================== */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&display=swap');

  :root {
    --bg: #05070d;
    --text: #f1f5f9;
    --muted: #94a3b8;
  }

  html { scroll-behavior: smooth; }
  body {
    margin: 0;
    font-family: Poppins, system-ui, sans-serif;
    background: var(--bg);
    color: var(--text);
    -webkit-font-smoothing: antialiased;
  }
  * { box-sizing: border-box; }
  a { text-decoration: none; color: inherit; }

  .page {
    min-height: 100vh;
    background:
      radial-gradient(ellipse 100% 70% at 15% -30%, rgba(124,58,237,0.22), transparent 50%),
      radial-gradient(ellipse 80% 50% at 90% 0%, rgba(34,211,238,0.12), transparent 45%),
      radial-gradient(ellipse 60% 40% at 50% 100%, rgba(139,92,246,0.1), transparent 50%),
      #05070d;
  }

  /* ===== NAV ===== */
  .nav-wrap {
    position: sticky;
    top: 0;
    z-index: 100;
    padding: 14px 0;
    background: rgba(5,7,13,0.82);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-bottom: 1px solid rgba(255,255,255,0.05);
  }
  .nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
  .logo {
    display: flex;
    align-items: center;
    gap: 11px;
    font-weight: 800;
    font-size: 1.45rem;
    letter-spacing: -0.5px;
  }
  .logo-mark {
    width: 40px;
    height: 40px;
    border-radius: 13px;
    background: linear-gradient(135deg, #22d3ee, #7c3aed 55%, #ec4899);
    display: grid;
    place-items: center;
    box-shadow: 0 0 22px -2px rgba(124,58,237,0.75);
    flex-shrink: 0;
  }
  .grad {
    background: linear-gradient(90deg, #22d3ee, #a855f7);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 3px;
    padding: 5px;
    border-radius: 999px;
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.06);
  }
  .nav-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 9px 17px;
    border-radius: 999px;
    font-weight: 600;
    font-size: 0.9rem;
    color: #e2e8f0;
    background: transparent;
    border: 0;
    cursor: pointer;
    font-family: inherit;
    transition: all 0.2s;
  }
  .nav-item:hover { background: rgba(255,255,255,0.07); }
  .nav-item.active {
    background: linear-gradient(90deg, #6d28d9, #8b5cf6);
    box-shadow: 0 0 18px -2px rgba(139,92,246,0.75);
  }

  .nav-right {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .cta-btn {
    display: inline-flex !important;
    align-items: center;
    gap: 7px;
    padding: 11px 22px;
    border-radius: 999px;
    background: linear-gradient(90deg, #7c3aed, #c026d3);
    color: white;
    font-weight: 700;
    font-size: 0.9rem;
    box-shadow: 0 8px 22px -6px rgba(192,38,211,0.75);
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .cta-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 26px -6px rgba(192,38,211,0.9);
  }

  .menu-btn {
    display: none;
    width: 44px;
    height: 44px;
    border-radius: 12px;
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.1);
    color: white;
    place-items: center;
    cursor: pointer;
  }

  /* ===== HERO ===== */
  .hero {
    padding: 48px 0 80px;
  }
  .hero-grid {
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    gap: 36px;
    align-items: center;
  }
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 16px 6px 7px;
    border-radius: 999px;
    background: rgba(34,211,238,0.08);
    border: 1px solid rgba(34,211,238,0.22);
    font-size: 0.85rem;
    font-weight: 600;
    color: #67e8f9;
    margin-bottom: 20px;
  }
  .badge i {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: linear-gradient(135deg, #22d3ee, #a855f7);
    display: grid;
    place-items: center;
  }

  .hero-title {
    font-weight: 900;
    font-size: clamp(2.9rem, 6.8vw, 5rem);
    line-height: 1.04;
    letter-spacing: -2.2px;
    margin: 0 0 18px;
  }
  .hero-sub {
    font-size: clamp(1.08rem, 2.1vw, 1.32rem);
    font-weight: 500;
    color: #cbd5e1;
    max-width: 500px;
    line-height: 1.55;
    margin-bottom: 26px;
  }
  .hero-sub em {
    font-style: normal;
    color: #facc15;
    font-weight: 700;
  }

  .checks {
    display: flex;
    flex-wrap: wrap;
    gap: 11px 20px;
    margin-bottom: 30px;
  }
  .check {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-weight: 600;
    font-size: 0.96rem;
    color: #e2e8f0;
  }
  .check i {
    width: 23px;
    height: 23px;
    border-radius: 50%;
    background: #22c55e;
    display: grid;
    place-items: center;
    box-shadow: 0 0 12px -1px #22c55e;
  }

  .hero-btns {
    display: flex;
    flex-wrap: wrap;
    gap: 13px;
  }
  .btn-primary {
    display: inline-flex !important;
    align-items: center;
    gap: 9px;
    padding: 15px 28px;
    border-radius: 999px;
    background: linear-gradient(90deg, #7c3aed, #d946ef, #22d3ee);
    color: white;
    font-weight: 700;
    font-size: 1.02rem;
    box-shadow: 0 12px 30px -8px rgba(217,70,239,0.55);
    transition: transform 0.2s;
  }
  .btn-primary:hover { transform: translateY(-2px); }
  .btn-ghost {
    display: inline-flex !important;
    align-items: center;
    gap: 9px;
    padding: 15px 28px;
    border-radius: 999px;
    border: 1.5px solid rgba(255,255,255,0.2);
    color: white;
    font-weight: 600;
    font-size: 1.02rem;
    background: rgba(255,255,255,0.03);
    transition: all 0.2s;
  }
  .btn-ghost:hover {
    background: rgba(255,255,255,0.08);
    transform: translateY(-2px);
  }

  .visual {
    position: relative;
  }
  .think {
    position: absolute;
    top: -6px;
    right: 0;
    transform: rotate(-7deg);
    font-weight: 800;
    font-style: italic;
    font-size: clamp(1.05rem, 1.9vw, 1.5rem);
    line-height: 1.2;
    text-align: right;
    z-index: 2;
  }
  .think span {
    display: block;
    color: #facc15;
  }

  /* ===== SEARCH ===== */
  .search-wrap {
    margin-top: -36px;
    position: relative;
    z-index: 20;
    padding: 0 12px;
  }
  .search {
    max-width: 620px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    gap: 10px;
    background: rgba(255,255,255,0.06);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 999px;
    padding: 7px 7px 7px 20px;
    box-shadow: 0 18px 40px -16px rgba(0,0,0,0.55);
  }
  .search input {
    flex: 1;
    min-width: 0;
    border: 0;
    outline: 0;
    background: transparent;
    color: white;
    font-family: inherit;
    font-size: 0.96rem;
    padding: 12px 0;
  }
  .search input::placeholder { color: #94a3b8; }
  .search-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 12px 22px;
    border-radius: 999px;
    border: 0;
    background: linear-gradient(90deg, #6d28d9, #7c3aed);
    color: white;
    font-weight: 700;
    font-family: inherit;
    font-size: 0.9rem;
    cursor: pointer;
    white-space: nowrap;
  }

  /* ===== FEATURES ===== */
  .features {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 14px;
    margin: 48px 0 16px;
  }
  .feat {
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 18px;
    padding: 18px 16px;
    display: flex;
    align-items: center;
    gap: 14px;
    transition: all 0.25s;
  }
  .feat:hover {
    background: rgba(255,255,255,0.055);
    border-color: rgba(255,255,255,0.11);
    transform: translateY(-3px);
  }
  .feat-ico {
    flex: 0 0 46px;
    width: 46px;
    height: 46px;
    border-radius: 13px;
    display: grid;
    place-items: center;
  }
  .feat b {
    display: block;
    font-size: 0.98rem;
    margin-bottom: 2px;
  }
  .feat small {
    color: var(--muted);
    font-size: 0.82rem;
  }

  /* ===== TOOLS ===== */
  .section-head {
    text-align: center;
    margin: 56px 0 30px;
  }
  .section-title {
    font-weight: 800;
    font-size: clamp(1.75rem, 3.3vw, 2.25rem);
    margin: 0 0 8px;
  }
  .section-sub {
    color: var(--muted);
    font-size: 1.02rem;
  }

  .g-purple { background: linear-gradient(90deg,#a855f7,#ec4899); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .g-green  { background: linear-gradient(90deg,#10b981,#22d3ee); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .g-orange { background: linear-gradient(90deg,#f97316,#ef4444); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .g-blue   { background: linear-gradient(90deg,#3b82f6,#8b5cf6); -webkit-background-clip: text; background-clip: text; color: transparent; }

  .card {
    position: relative;
    overflow: hidden;
    height: 100%;
    min-height: 255px;
    border-radius: 22px;
    padding: 22px;
    background: var(--bg);
    border: 1px solid var(--bd);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 16px;
    transition: all 0.3s ease;
  }
  .card::before {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 90% 10%, var(--accent), transparent 55%);
    opacity: 0.12;
    pointer-events: none;
  }
  .card:hover {
    transform: translateY(-7px);
    box-shadow: 0 22px 44px -16px var(--sh);
    border-color: var(--accent);
  }
  .card-top {
    display: flex;
    gap: 13px;
    align-items: flex-start;
  }
  .card-logo {
    flex: 0 0 46px;
    width: 46px;
    height: 46px;
  }
  .card-title {
    font-weight: 800;
    font-size: 1.22rem;
    line-height: 1.2;
  }
  .card-tag {
    font-size: 0.83rem;
    color: #94a3b8;
    margin-top: 3px;
    font-weight: 500;
  }
  .card-desc {
    margin-top: 11px;
    font-size: 0.9rem;
    line-height: 1.55;
    color: #cbd5e1;
  }
  .card-bottom {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 10px;
  }
  .card-big {
    filter: drop-shadow(0 6px 12px rgba(0,0,0,0.3));
    opacity: 0.92;
  }
  .open-btn {
    display: inline-flex !important;
    align-items: center;
    gap: 7px;
    padding: 10px 18px;
    border-radius: 999px;
    background: var(--btn);
    color: white;
    font-weight: 700;
    font-size: 0.87rem;
    box-shadow: 0 7px 18px -6px var(--sh);
    transition: all 0.2s;
  }
  .open-btn:hover {
    transform: translateY(-2px) scale(1.03);
    filter: brightness(1.1);
  }

  .empty {
    text-align: center;
    padding: 42px 0;
    color: var(--muted);
    font-weight: 600;
  }

  /* ===== CTA ===== */
  .cta {
    margin: 60px 0 0;
    padding: 40px 0;
    background: linear-gradient(90deg, #15122e, #2a2160 45%, #1a2a6e);
    border-top: 1px solid rgba(255,255,255,0.06);
  }
  .cta-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 26px;
  }
  .cta-left h3 {
    margin: 0;
    font-weight: 800;
    font-size: clamp(1.3rem, 2.4vw, 1.65rem);
  }
  .cta-left p {
    margin: 6px 0 0;
    color: #c7d2fe;
    font-size: 0.96rem;
  }
  .why h4 {
    margin: 0 0 13px;
    font-weight: 700;
    font-size: 1.02rem;
  }
  .why-row {
    display: flex;
    gap: 22px;
    flex-wrap: wrap;
  }
  .why-item {
    display: flex;
    align-items: center;
    gap: 9px;
    font-size: 0.9rem;
    font-weight: 600;
    line-height: 1.3;
  }

  .footer {
    text-align: center;
    padding: 24px 0 30px;
    font-size: 0.86rem;
    color: var(--muted);
  }

  /* ===== MOBILE DRAWER ===== */
  .drawer-link {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 14px 16px;
    border-radius: 14px;
    font-weight: 600;
    font-size: 1.05rem;
    color: #e2e8f0;
    transition: background 0.2s;
  }
  .drawer-link:hover, .drawer-link.active {
    background: rgba(139,92,246,0.18);
  }

  /* ===== RESPONSIVE ===== */
  @media (max-width: 991px) {
    .nav-links { display: none; }
    .menu-btn { display: grid; }
    .hero-grid {
      grid-template-columns: 1fr;
      gap: 30px;
    }
    .visual {
      max-width: 420px;
      margin: 0 auto;
      order: -1;
    }
    .think { display: none; }
    .features {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 640px) {
    .logo { font-size: 1.28rem; }
    .logo-mark { width: 36px; height: 36px; }
    .cta-btn { padding: 10px 16px; font-size: 0.86rem; }
    .hero { padding: 30px 0 64px; }
    .hero-title {
      font-size: 2.65rem;
      letter-spacing: -1.6px;
    }
    .hero-sub { font-size: 1.06rem; }
    .btn-primary, .btn-ghost {
      padding: 14px 22px;
      font-size: 0.96rem;
      width: 100%;
      justify-content: center;
    }
    .hero-btns { flex-direction: column; }
    .features {
      grid-template-columns: 1fr;
      gap: 11px;
    }
    .feat { padding: 16px; }
    .search { padding-left: 15px; }
    .search-btn {
      padding: 11px 15px;
      font-size: 0.86rem;
    }
    .section-head { margin: 42px 0 24px; }
    .card {
      min-height: auto;
      padding: 18px;
    }
    .cta-inner {
      flex-direction: column;
      text-align: center;
      align-items: center;
    }
    .why-row { justify-content: center; }
  }

  @media (max-width: 400px) {
    .hero-title { font-size: 2.35rem; }
    .checks { gap: 8px 14px; }
    .check { font-size: 0.9rem; }
  }
`;

/* ===================== PAGE ===================== */
export default function Home() {
  const [query, setQuery] = useState("");
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 991) setOpened(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return cards;
    return cards.filter((c) =>
      `${c.name} ${c.tagline} ${c.desc} ${c.keywords}`.toLowerCase().includes(q)
    );
  }, [query]);

  const features = [
    {
      icon: <IconBolt size={22} color="#fff" fill="#fff" />,
      bg: "linear-gradient(135deg,#7c3aed,#a855f7)",
      title: "Super Fast",
      text: "Results in seconds",
    },
    {
      icon: <IconShieldCheck size={24} color="#fff" />,
      bg: "linear-gradient(135deg,#16a34a,#22c55e)",
      title: "100% Secure",
      text: "Your data stays safe",
    },
    {
      icon: <IconInfinity size={24} color="#fff" />,
      bg: "linear-gradient(135deg,#0ea5e9,#3b82f6)",
      title: "Unlimited Access",
      text: "No limits, no worries",
    },
    {
      icon: <IconHeart size={22} color="#fff" fill="#fff" />,
      bg: "linear-gradient(135deg,#ec4899,#f43f5e)",
      title: "Loved by Millions",
      text: "Join the community",
    },
  ];

  const navLinks = [
    { href: "#home", label: "Home", icon: <IconHome size={20} /> },
    { href: "#features", label: "Features", icon: <IconStar size={20} /> },
    { href: "#tools", label: "Tools", icon: <IconBolt size={20} /> },
    { href: "https://www.fastzlive.com/", label: "Blog", icon: <IconCloud size={20} />, external: true },
  ];

  return (
    <MantineProvider theme={theme} forceColorScheme="dark">
      <style>{css}</style>

      <div className="page" id="home">
        {/* NAV */}
        <div className="nav-wrap">
          <Container size={1140} px="md">
            <nav className="nav">
              <a href="#home" className="logo">
                <div className="logo-mark">
                  <LumexazLogo size={22} />
                </div>
                Parsanal<span className="grad">AI</span>
              </a>

              <div className="nav-links">
                <a href="#home" className="nav-item active">
                  <IconHome size={17} /> Home
                </a>

                <Menu trigger="hover" openDelay={80} closeDelay={150} withinPortal>
                  <Menu.Target>
                    <button type="button" className="nav-item">
                      <IconStar size={17} /> Tools <IconChevronDown size={14} />
                    </button>
                  </Menu.Target>
                  <Menu.Dropdown>
                    {cards.map((c) => (
                      <Menu.Item
                        key={c.id}
                        component="a"
                        href={c.href}
                        
                        rel="noopener noreferrer"
                      >
                        {c.name}
                      </Menu.Item>
                    ))}
                  </Menu.Dropdown>
                </Menu>

                <a href="#features" className="nav-item">
                  Features
                </a>
                <a href="https://www.fastzlive.com/" className="nav-item"  rel="noopener noreferrer">
                  Blog
                </a>
              </div>

              <div className="nav-right">
                <a href="#tools" className="cta-btn">
                  Get Started <IconArrowRight size={15} stroke={2.5} />
                </a>
                <button
                  type="button"
                  className="menu-btn"
                  onClick={() => setOpened(true)}
                  aria-label="Open menu"
                >
                  <IconMenu2 size={22} />
                </button>
              </div>
            </nav>
          </Container>
        </div>

        {/* MOBILE DRAWER */}
        <Drawer
          opened={opened}
          onClose={() => setOpened(false)}
          title={
            <div style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 800 }}>
              <div className="logo-mark" style={{ width: 32, height: 32 }}>
                <LumexazLogo size={18} />
              </div>
              Parsanal<span className="grad">AI</span>
            </div>
          }
          padding="md"
          size="85%"
          position="right"
          styles={{
            content: { background: "#0a0e1a" },
            header: { background: "#0a0e1a", borderBottom: "1px solid rgba(255,255,255,0.07)" },
            title: { color: "white" },
            close: { color: "white" },
          }}
        >
          <Stack gap={6} mt="md">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="drawer-link"
                
                rel={link.external ? "noopener noreferrer" : undefined}
                onClick={() => setOpened(false)}
              >
                {link.icon}
                {link.label}
              </a>
            ))}

            <Divider my="sm" color="rgba(255,255,255,0.08)" />

            <Text size="sm" c="dimmed" mb={4} px={8}>
              AI Tools
            </Text>
            {cards.map((c) => (
              <a
                key={c.id}
                href={c.href}
                className="drawer-link"
                
                rel="noopener noreferrer"
                onClick={() => setOpened(false)}
              >
                <div style={{ width: 28, height: 28 }}>{c.logo}</div>
                {c.name}
              </a>
            ))}

            <Divider my="sm" color="rgba(255,255,255,0.08)" />

            <a
              href="#tools"
              className="cta-btn"
              style={{ justifyContent: "center", marginTop: 8 }}
              onClick={() => setOpened(false)}
            >
              Get Started <IconArrowRight size={16} stroke={2.5} />
            </a>
          </Stack>
        </Drawer>

        {/* HERO */}
        <section className="hero">
          <Container size={1140} px="md">
            <div className="hero-grid">
              <div>
                <div className="badge">
                  
                  4 Powerful AI Tools • 100% Free
                </div>

                <Title order={1} className="hero-title">
                  Parsanal<span className="grad">AI</span>
                </Title>

                <Text className="hero-sub">
                  Powerful AI tools to boost your productivity, creativity and{" "}
                  <em>work smarter</em> — with Jarvis.
                </Text>

                <div className="checks">
                  {["Fast", "Secure", "Easy to Use", "100% Free"].map((t) => (
                    <span key={t} className="check">
                      <i>
                        <IconCheck size={13} color="#fff" stroke={3.5} />
                      </i>
                      {t}
                    </span>
                  ))}
                </div>

                <div className="hero-btns">
                  <a href="#tools" className="btn-primary">
                    Explore Tools <IconArrowRight size={17} stroke={2.5} />
                  </a>
                  <a href={DEMO_URL} className="btn-ghost">
                    Watch Demo
                  </a>
                </div>
              </div>

              
            </div>
          </Container>
        </section>

        {/* SEARCH */}
        <div className="search-wrap">
          <div className="search">
            <IconSearch size={20} color="#a5b4fc" />
            <input
              type="text"
              placeholder="Search AI Tools..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search AI tools"
            />
            <a href="#tools" className="search-btn">
              Search <IconArrowRight size={15} stroke={2.5} />
            </a>
          </div>
        </div>

        <Container size={1140} px="md">
          {/* FEATURES */}
          <div className="features" id="features">
            {features.map((f) => (
              <div key={f.title} className="feat">
                <div className="feat-ico" style={{ background: f.bg }}>
                  {f.icon}
                </div>
                <div>
                  <b>{f.title}</b>
                  <small>{f.text}</small>
                </div>
              </div>
            ))}
          </div>

          {/* TOOLS */}
          <div id="tools" style={{ scrollMarginTop: 70 }}>
            <div className="section-head">
              <h2 className="section-title">
                Popular A<span className="g-purple">I Tools</span>
              </h2>
            </div>

            {filtered.length === 0 ? (
              <div className="empty">Koi tool nahi mila. Dusra keyword try karo.</div>
            ) : (
              <SimpleGrid
                cols={{ base: 1, xs: 1, sm: 2, lg: 4 }}
                spacing={{ base: 14, sm: 16, lg: 18 }}
                verticalSpacing={{ base: 14, sm: 16, lg: 18 }}
              >
                {filtered.map((c) => (
                  <div key={c.id} className="card" style={c.vars as CSSProperties}>
                    <div>
                      <div className="card-top">
                        <div className="card-logo">{c.logo}</div>
                        <div>
                          <div className="card-title">{c.title}</div>
                          <div className="card-tag">{c.tagline}</div>
                        </div>
                      </div>
                      <div className="card-desc">{c.desc}</div>
                    </div>

                    <div className="card-bottom">
                      <div className="card-big">{c.bigLogo}</div>
                      <UnstyledButton
                        component="a"
                        href={c.href}
                        
                        rel="noopener noreferrer"
                        className="open-btn"
                      >
                        Open Tool <IconArrowRight size={15} stroke={2.5} />
                      </UnstyledButton>
                    </div>
                  </div>
                ))}
              </SimpleGrid>
            )}
          </div>
        </Container>

        {/* CTA */}
        <section className="cta">
          <Container size={1140} px="md">
            <div className="cta-inner">
              <div className="cta-left">
                <h3>Free AI • 4 Tools</h3>
                <p>Start building smarter today — no credit card needed.</p>
              </div>

              <div className="why">
                <h4>Why Choose Parsanal AI?</h4>
                <div className="why-row">
                  <div className="why-item">
                    <IconShieldCheck size={26} color="#a5b4fc" />
                    <span>
                      Trusted
                      <br />& Secure
                    </span>
                  </div>
                  <div className="why-item">
                    <IconBolt size={26} color="#facc15" fill="#facc15" />
                    <span>
                      Always
                      <br />
                      Free
                    </span>
                  </div>
                  <div className="why-item">
                    <IconHeart size={26} color="#f472b6" fill="#f472b6" />
                    <span>
                      24/7
                      <br />
                      Support
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        <div className="footer">
          © {new Date().getFullYear()} Parsanal AI. All rights reserved.
        </div>
      </div>
    </MantineProvider>
  );
}