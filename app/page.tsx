"use client";

import "@mantine/core/styles.css";
import { useId, useMemo, useState } from "react";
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
} from "@mantine/core";
import {
  IconArrowRight,
  IconBolt,
  IconBrandOpenai,
  IconCheck,
  IconChevronDown,
  IconCloud,
  IconCrown,
  IconDiamond,
  IconGift,
  IconHeadset,
  IconHeart,
  IconHome,
  IconInfinity,
  IconLayoutGrid,
  IconMail,
  IconMoon,
  IconPlayerPlayFilled,
  IconRocket,
  IconSearch,
  IconShieldCheck,
  IconStar,
  IconSun,
} from "@tabler/icons-react";

const theme = createTheme({
  fontFamily: "Poppins, system-ui, sans-serif",
  headings: { fontFamily: "Poppins, system-ui, sans-serif" },
});

// Watch Demo ka link yahan daal dena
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
      <path d="M60 15 L60 30 M60 90 L60 105 M15 60 L30 60 M90 60 L105 60" stroke="#ef4444" strokeWidth="6" strokeLinecap="round" />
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

/* ===================== ROBOT (hero illustration) ===================== */
function Robot() {
  return (
    <svg viewBox="0 0 600 440" width="100%" style={{ display: "block" }}>
      <defs>
        <radialGradient id="rg-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#22d3ee" stopOpacity=".45" />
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

      {/* desk */}
      <ellipse cx="300" cy="402" rx="285" ry="26" fill="url(#rg-desk)" opacity=".9" />
      <circle cx="252" cy="92" r="120" fill="url(#rg-glow)" />

      {/* circuit lines */}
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

      {/* AI chip */}
      <rect x="205" y="45" width="95" height="95" rx="16" fill="#071447" stroke="#22d3ee" strokeWidth="3.5" filter="url(#rg-f)" />
      <rect x="215" y="55" width="75" height="75" rx="10" fill="none" stroke="#38bdf8" strokeWidth="1.5" opacity=".6" />
      <text x="252" y="112" fontSize="52" fontWeight="800" fill="#fff" textAnchor="middle" fontFamily="Poppins, sans-serif">
        AI
      </text>

      {/* laptop */}
      <polygon points="60,330 215,262 300,290 150,372" fill="#2b2f5c" stroke="#6366f1" strokeWidth="2" />
      <polygon points="150,372 300,290 380,318 235,392" fill="#1a1d45" stroke="#4f46e5" strokeWidth="1.5" />
      <circle cx="176" cy="318" r="22" fill="none" stroke="#e5e7ff" strokeWidth="4" />
      <circle cx="176" cy="318" r="8" fill="#e5e7ff" />

      {/* body */}
      <path d="M300 255 C300 205 455 205 472 255 L492 365 C440 395 335 395 292 365 Z" fill="url(#rg-body)" />
      <circle cx="388" cy="305" r="24" fill="none" stroke="#3b82f6" strokeWidth="5" />
      <circle cx="388" cy="305" r="9" fill="#3b82f6" />

      {/* pointing arm */}
      <path d="M322 255 C292 232 276 196 268 165" stroke="#e0e7ff" strokeWidth="26" strokeLinecap="round" fill="none" />
      <circle cx="266" cy="152" r="17" fill="#fff" />

      {/* headphones band + head */}
      <path d="M300 160 C300 70 470 70 470 160" stroke="#e0e7ff" strokeWidth="9" fill="none" />
      <rect x="300" y="100" width="170" height="135" rx="62" fill="url(#rg-body)" />
      <rect x="316" y="122" width="138" height="88" rx="40" fill="#070b2a" />
      <path d="M338 180 q16 -26 32 0" stroke="#22d3ee" strokeWidth="10" strokeLinecap="round" fill="none" filter="url(#rg-f)" />
      <path d="M400 180 q16 -26 32 0" stroke="#22d3ee" strokeWidth="10" strokeLinecap="round" fill="none" filter="url(#rg-f)" />
      <path d="M368 194 q17 14 34 0" stroke="#22d3ee" strokeWidth="5" strokeLinecap="round" fill="none" />
      <circle cx="298" cy="172" r="25" fill="#1d4ed8" stroke="#22d3ee" strokeWidth="4" />
      <circle cx="472" cy="172" r="25" fill="#1d4ed8" stroke="#22d3ee" strokeWidth="4" />

      {/* plant */}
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
    logo: <LumexazLogo size={50} />,
    bigLogo: <LumexazLogo size={84} />,
    href: "https://lumexaz.ai.studio/",
    vars: {
      "--bg": "linear-gradient(135deg,#fde4f3,#e6dcff)",
      "--bd": "#efc8ec",
      "--sh": "rgba(168,85,247,.55)",
      "--btn": "linear-gradient(90deg,#7c3aed,#c026d3)",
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
    logo: <LumexazBaseLogo size={50} />,
    bigLogo: <LumexazBaseLogo size={84} />,
    href: "https://lumexaz.base44.app/",
    vars: {
      "--bg": "linear-gradient(135deg,#d9fbe8,#cdf1f6)",
      "--bd": "#b5ecd2",
      "--sh": "rgba(16,185,129,.5)",
      "--btn": "linear-gradient(90deg,#059669,#10b981)",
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
    logo: <JarvisLogo size={50} />,
    bigLogo: <JarvisLogo size={84} />,
    href: "https://jarvisai-18.base44.app/",
    vars: {
      "--bg": "linear-gradient(135deg,#ffe8d2,#ffd9d2)",
      "--bd": "#ffd0b0",
      "--sh": "rgba(249,115,22,.5)",
      "--btn": "linear-gradient(90deg,#f97316,#ef4444)",
    },
  },
  {
    id: "cloudgpt",
    name: "CloudGPT AI",
    title: (
      <>
        Cloud<span className="g-blue">GPT</span> AI
      </>
    ),
    tagline: "Powering The Cloud Revolution.",
    desc: "Your intelligent cloud-based AI companion for any task.",
    keywords: "cloudgpt cloud chat gpt chatbot companion",
    logo: <CloudGPTLogo size={50} />,
    bigLogo: <CloudGPTLogo size={84} />,
    href: "https://cloudgpt-ai.ai.studio/",
    vars: {
      "--bg": "linear-gradient(135deg,#d7ecff,#d3dcff)",
      "--bd": "#bcd3ff",
      "--sh": "rgba(59,130,246,.5)",
      "--btn": "linear-gradient(90deg,#2563eb,#3b82f6)",
    },
  },
];

/* ===================== CSS ===================== */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,600;1,700;1,800;1,900&display=swap');

  html { scroll-behavior: smooth; }
  body { margin: 0; font-family: Poppins, system-ui, sans-serif; }
  * { box-sizing: border-box; }
  a { text-decoration: none; }

  .cg-page { min-height: 100vh; background: #eef0ff; color: #111827; transition: background .3s ease; }
  .cg-page.dark { background: #080a1a; color: #fff; }

  /* ---------- HERO ---------- */
  .cg-hero {
    position: relative; overflow: hidden; color: #fff;
    padding-bottom: 80px; border-radius: 0 0 44px 44px;
    background:
      radial-gradient(700px 420px at 12% 0%, rgba(124,58,237,.45), transparent 60%),
      radial-gradient(800px 480px at 95% 20%, rgba(37,99,235,.55), transparent 60%),
      radial-gradient(600px 300px at 60% 100%, rgba(139,92,246,.35), transparent 70%),
      linear-gradient(180deg, #050722, #0a0f3d 60%, #0c1250);
  }
  .cg-swoosh { position: absolute; pointer-events: none; opacity: .55; }
  .cg-swoosh.l { left: -40px; bottom: 30px; width: 520px; max-width: 60vw; }
  .cg-swoosh.r { right: -40px; top: 120px; width: 520px; max-width: 60vw; transform: scaleX(-1); }

  /* ---------- NAV ---------- */
  .cg-nav { position: relative; z-index: 5; display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 14px 0; }
  .cg-logo { display: flex; align-items: center; gap: 10px; color: #fff; }
  .cg-logo-mark {
    width: 48px; height: 48px; border-radius: 16px; display: grid; place-items: center;
    background: linear-gradient(135deg,#22d3ee,#7c3aed 60%,#ec4899);
    box-shadow: 0 0 24px -4px rgba(99,102,241,.8);
  }
  .cg-logo-text { font-weight: 800; font-size: 1.9rem; letter-spacing: -1px; }
  .grad-ai { background: linear-gradient(90deg,#22d3ee,#a855f7); -webkit-background-clip: text; background-clip: text; color: transparent; }

  .cg-menu {
    display: flex; align-items: center; gap: 4px; padding: 6px; border-radius: 999px;
    background: rgba(8,10,50,.7); border: 1px solid rgba(99,102,241,.55);
    box-shadow: 0 0 28px -10px rgba(99,102,241,.8);
  }
  .cg-nav-item {
    display: inline-flex; align-items: center; gap: 8px; padding: 10px 20px; border-radius: 999px;
    color: #fff; font-weight: 600; font-size: .98rem; background: transparent; border: 0; cursor: pointer;
    font-family: inherit; transition: background .2s ease;
  }
  .cg-nav-item:hover { background: rgba(255,255,255,.1); }
  .cg-nav-item.active { background: linear-gradient(90deg,#6d28d9,#8b5cf6); box-shadow: 0 0 18px -2px rgba(139,92,246,.9); }

  .cg-nav-right { display: flex; align-items: center; gap: 14px; }
  .cg-theme {
    width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center; cursor: pointer;
    background: rgba(8,10,50,.7); border: 1px solid rgba(99,102,241,.45); color: #fbbf24;
  }
  .cg-getstarted {
    display: inline-flex !important; align-items: center; gap: 8px; padding: 12px 24px; border-radius: 999px;
    background: linear-gradient(90deg,#7c3aed,#c026d3); color: #fff; font-weight: 700;
    box-shadow: 0 10px 28px -10px rgba(192,38,211,.9); transition: transform .2s ease;
  }
  .cg-getstarted:hover { transform: translateY(-2px); }

  /* ---------- HERO CONTENT ---------- */
  .cg-hero-grid { position: relative; z-index: 2; display: grid; grid-template-columns: 1.05fr .95fr; gap: 10px; align-items: center; padding-top: 24px; }
  .cg-badge {
    display: inline-flex; align-items: center; gap: 8px; padding: 6px 18px 6px 8px; border-radius: 999px;
    background: rgba(59,76,200,.45); border: 1px solid rgba(99,102,241,.6); font-weight: 600; font-size: .95rem;
  }
  .cg-badge i { width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; background: linear-gradient(135deg,#f59e0b,#8b5cf6); }

  .cg-title { font-weight: 900; font-style: italic; letter-spacing: -3px; line-height: 1.02; font-size: clamp(3rem, 8vw, 6rem); margin: 18px 0 10px; }
  .cg-sub { font-weight: 700; font-size: clamp(1.15rem, 2.4vw, 1.9rem); line-height: 1.25; max-width: 700px; }
  .cg-sub em { font-style: italic; color: #facc15; border-bottom: 3px solid #facc15; border-radius: 2px; padding-bottom: 2px; }

  .cg-checks { display: flex; flex-wrap: wrap; gap: 14px 26px; margin-top: 22px; }
  .cg-check { display: inline-flex; align-items: center; gap: 10px; font-weight: 600; font-size: 1.05rem; }
  .cg-check i { width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; background: #22c55e; box-shadow: 0 0 14px -2px #22c55e; }

  .cg-btns { display: flex; flex-wrap: wrap; gap: 16px; margin-top: 28px; }
  .cg-btn-primary {
    display: inline-flex !important; align-items: center; gap: 10px; padding: 16px 30px; border-radius: 999px;
    background: linear-gradient(90deg,#7c3aed,#d946ef,#22d3ee); color: #fff; font-weight: 700; font-size: 1.1rem;
    box-shadow: 0 12px 32px -10px rgba(217,70,239,.9); transition: transform .2s ease;
  }
  .cg-btn-primary:hover { transform: translateY(-3px); }
  .cg-btn-ghost {
    display: inline-flex !important; align-items: center; gap: 10px; padding: 16px 30px; border-radius: 999px;
    border: 2px solid rgba(255,255,255,.75); color: #fff; font-weight: 600; font-size: 1.1rem; background: rgba(0,0,0,.25);
    transition: transform .2s ease, background .2s ease;
  }
  .cg-btn-ghost:hover { transform: translateY(-3px); background: rgba(255,255,255,.1); }

  .cg-visual { position: relative; }
  .cg-think {
    position: absolute; top: 8px; right: 0; transform: rotate(-9deg); text-align: left;
    font-weight: 800; font-style: italic; font-size: clamp(1.1rem, 2vw, 1.8rem); line-height: 1.15;
  }
  .cg-think span { display: block; color: #facc15; }
  .cg-think svg { display: block; margin-top: 2px; }

  /* ---------- SEARCH ---------- */
  .cg-search-wrap { position: relative; z-index: 6; margin-top: -34px; padding: 0 16px; }
  .cg-search {
    max-width: 1060px; margin: 0 auto; display: flex; align-items: center; gap: 14px;
    background: #fff; border-radius: 999px; padding: 8px 8px 8px 26px;
    box-shadow: 0 20px 50px -18px rgba(79,70,229,.6);
  }
  .cg-search input { flex: 1; min-width: 0; border: 0; outline: 0; font-family: inherit; font-size: 1rem; color: #374151; background: transparent; padding: 12px 0; }
  .cg-search-btn {
    display: inline-flex; align-items: center; gap: 8px; padding: 14px 28px; border-radius: 999px; border: 0; cursor: pointer;
    background: linear-gradient(90deg,#6d28d9,#7c3aed); color: #fff; font-weight: 700; font-family: inherit; font-size: 1rem;
  }

  /* ---------- FEATURE STRIP ---------- */
  .cg-strip {
    margin-top: 22px; display: grid; grid-template-columns: repeat(4, 1fr); border-radius: 22px; padding: 14px 8px;
    background: rgba(255,255,255,.85); box-shadow: 0 12px 40px -22px rgba(79,70,229,.5);
  }
  .cg-page.dark .cg-strip { background: rgba(255,255,255,.06); }
  .cg-feat { display: flex; align-items: center; gap: 14px; padding: 8px 22px; border-right: 1px solid rgba(99,102,241,.25); }
  .cg-feat:last-child { border-right: 0; }
  .cg-feat-ico { flex: 0 0 52px; width: 52px; height: 52px; border-radius: 50%; display: grid; place-items: center; }
  .cg-feat b { display: block; font-size: 1.05rem; }
  .cg-feat small { color: #6b7280; font-size: .88rem; }
  .cg-page.dark .cg-feat small { color: #a3a9c4; }

  /* ---------- POPULAR TOOLS ---------- */
  .cg-pop-head { display: flex; align-items: center; justify-content: center; gap: 20px; margin-top: 40px; }
  .cg-pop-head .ln { flex: 1; max-width: 220px; height: 2px; background: linear-gradient(90deg, transparent, #7c3aed); }
  .cg-pop-head .ln.r { background: linear-gradient(90deg, #7c3aed, transparent); }
  .cg-pop-title { display: flex; align-items: center; gap: 10px; font-weight: 800; font-size: clamp(1.6rem, 3.2vw, 2.2rem); margin: 0; }
  .cg-pop-sub { text-align: center; color: #4b5563; font-weight: 500; margin: 4px 0 24px; }
  .cg-page.dark .cg-pop-sub { color: #a3a9c4; }
  .g-purple { background: linear-gradient(90deg,#7c3aed,#c026d3); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .g-green  { background: linear-gradient(90deg,#059669,#14b8a6); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .g-orange { background: linear-gradient(90deg,#f97316,#ef4444); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .g-blue   { background: linear-gradient(90deg,#2563eb,#6366f1); -webkit-background-clip: text; background-clip: text; color: transparent; }

  .cg-card {
    position: relative; overflow: hidden; height: 100%; min-height: 230px; border-radius: 24px; padding: 20px;
    background: var(--bg); border: 1px solid var(--bd); color: #111827;
    box-shadow: 0 14px 34px -18px var(--sh);
    display: flex; flex-direction: column; justify-content: space-between; gap: 18px;
    transition: transform .3s ease, box-shadow .3s ease;
  }
  .cg-card:hover { transform: translateY(-8px); box-shadow: 0 22px 44px -16px var(--sh); }
  .cg-card-top { display: flex; gap: 14px; align-items: flex-start; }
  .cg-card-logo { flex: 0 0 50px; width: 50px; height: 50px; }
  .cg-card-title { font-weight: 800; font-size: 1.3rem; line-height: 1.15; }
  .cg-card-tag { font-weight: 600; font-size: .86rem; color: #374151; margin-top: 4px; }
  .cg-card-desc { margin-top: 12px; font-size: .92rem; line-height: 1.5; color: #374151; }
  .cg-card-bottom { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px; }
  .cg-card-big { filter: drop-shadow(0 8px 14px rgba(0,0,0,.18)); }
  .cg-open {
    display: inline-flex !important; align-items: center; gap: 8px; padding: 10px 20px; border-radius: 999px;
    background: var(--btn); color: #fff; font-weight: 700; font-size: .92rem;
    box-shadow: 0 8px 20px -8px var(--sh); transition: transform .2s ease, filter .2s ease;
  }
  .cg-open:hover { transform: translateY(-2px) scale(1.04); filter: brightness(1.08); }

  .cg-empty { text-align: center; padding: 40px 0; color: #6b7280; font-weight: 600; }

  /* ---------- CTA BANNER ---------- */
  .cg-cta {
    margin-top: 44px; padding: 22px 0; color: #fff;
    background: linear-gradient(90deg,#150f5c,#3b1fa8 50%,#1d3fae);
  }
  .cg-cta-in { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 22px; }
  .cg-cta-left { display: flex; align-items: center; gap: 18px; }
  .cg-gift { width: 68px; height: 68px; border-radius: 20px; display: grid; place-items: center; background: linear-gradient(135deg,#ef4444,#f97316); box-shadow: 0 10px 26px -8px rgba(239,68,68,.8); }
  .cg-cta h3 { margin: 0; font-weight: 800; font-size: clamp(1.2rem, 2.4vw, 1.7rem); }
  .cg-cta p { margin: 4px 0 0; color: #d6d9f5; font-size: .98rem; }
  .cg-yellow {
    display: inline-flex !important; align-items: center; gap: 10px; padding: 16px 30px; border-radius: 999px;
    background: linear-gradient(90deg,#facc15,#f59e0b); color: #3b2300; font-weight: 800; font-size: 1.05rem;
    box-shadow: 0 12px 30px -10px rgba(250,204,21,.8); transition: transform .2s ease;
  }
  .cg-yellow:hover { transform: translateY(-3px); }
  .cg-why h4 { margin: 0 0 10px; font-weight: 700; font-size: 1.1rem; display: flex; align-items: center; gap: 8px; justify-content: center; }
  .cg-why-row { display: flex; gap: 22px; flex-wrap: wrap; justify-content: center; }
  .cg-why-item { display: flex; align-items: center; gap: 10px; font-size: .88rem; font-weight: 600; line-height: 1.25; }

  .cg-foot { text-align: center; padding: 18px 0 26px; font-size: .88rem; color: #6b7280; }
  .cg-page.dark .cg-foot { color: #a3a9c4; }

  /* ---------- RESPONSIVE ---------- */
  @media (max-width: 991px) {
    .cg-menu { display: none; }
    .cg-hero-grid { grid-template-columns: 1fr; }
    .cg-visual { max-width: 520px; margin: 0 auto; }
    .cg-strip { grid-template-columns: repeat(2, 1fr); gap: 6px 0; }
    .cg-feat:nth-child(2) { border-right: 0; }
  }
  @media (max-width: 575px) {
    .cg-logo-text { font-size: 1.4rem; }
    .cg-logo-mark { width: 40px; height: 40px; }
    .cg-theme { display: none; }
    .cg-getstarted { padding: 10px 16px; font-size: .9rem; }
    .cg-title { letter-spacing: -1.5px; }
    .cg-think { display: none; }
    .cg-btn-primary, .cg-btn-ghost { padding: 13px 22px; font-size: 1rem; }
    .cg-strip { grid-template-columns: 1fr; }
    .cg-feat { border-right: 0; border-bottom: 1px solid rgba(99,102,241,.2); }
    .cg-feat:last-child { border-bottom: 0; }
    .cg-search { padding-left: 16px; }
    .cg-search-btn { padding: 12px 18px; }
    .cg-pop-head .ln { display: none; }
    .cg-cta-in { justify-content: center; text-align: center; }
    .cg-cta-left { flex-direction: column; }
  }
`;

/* ===================== PAGE ===================== */
export default function Home() {
  const [query, setQuery] = useState("");
  const [dark, setDark] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return cards;
    return cards.filter((c) =>
      `${c.name} ${c.tagline} ${c.desc} ${c.keywords}`.toLowerCase().includes(q)
    );
  }, [query]);

  const features = [
    { icon: <IconBolt size={26} color="#fff" fill="#fff" />, bg: "linear-gradient(135deg,#6d28d9,#8b5cf6)", title: "Super Fast", text: "Get results in seconds" },
    { icon: <IconShieldCheck size={28} color="#fff" />, bg: "linear-gradient(135deg,#16a34a,#22c55e)", title: "100% Secure", text: "Your data is always safe" },
    { icon: <IconInfinity size={28} color="#fff" />, bg: "linear-gradient(135deg,#0ea5e9,#2563eb)", title: "Unlimited Access", text: "No limits, no worries" },
    { icon: <IconHeart size={26} color="#fff" fill="#fff" />, bg: "linear-gradient(135deg,#ec4899,#f43f5e)", title: "Loved by Millions", text: "Join our growing community" },
  ];

  return (
    <MantineProvider theme={theme} forceColorScheme="dark">
      <style>{css}</style>

      <div className={`cg-page ${dark ? "dark" : ""}`} id="home">
        {/* ================= HERO ================= */}
        <section className="cg-hero">
          <svg className="cg-swoosh l" viewBox="0 0 600 300" fill="none">
            <path d="M0 250 C120 180 240 300 360 220 C440 165 500 120 600 150" stroke="#a78bfa" strokeWidth="3" opacity=".8" />
            <path d="M0 280 C130 215 250 320 380 250 C450 210 520 170 600 190" stroke="#6366f1" strokeWidth="2" opacity=".5" />
          </svg>
          <svg className="cg-swoosh r" viewBox="0 0 600 300" fill="none">
            <path d="M0 40 C120 10 230 140 340 100 C410 74 440 28 480 0" stroke="#38bdf8" strokeWidth="3" opacity=".8" />
            <path d="M0 90 C110 50 240 170 360 120 C420 94 460 50 500 10" stroke="#3b82f6" strokeWidth="2" opacity=".5" />
          </svg>

          <Container size={1280} px="md" style={{ position: "relative", zIndex: 2 }}>
            {/* NAVBAR */}
            <nav className="cg-nav">
              <a href="#home" className="cg-logo">
                
                <span className="cg-logo-text">
                  ClaudeGPT<span className="grad-ai">AI</span>
                </span>
              </a>

              <div className="cg-menu">
                <a href="#home" className="cg-nav-item active">
                  <IconHome size={20} /> Home
                </a>

                <Menu trigger="hover" openDelay={80} closeDelay={150} withinPortal>
                  <Menu.Target>
                    <button type="button" className="cg-nav-item">
                      <IconStar size={20} /> Tools <IconChevronDown size={16} />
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

                <a href="#features" className="cg-nav-item">
                   Features
                </a>
                <a href="#" className="cg-nav-item">
                   Pricing
                </a>
                <a href="https://www.fastzlive.com/" className="cg-nav-item">
                   Blog
                </a>
                <a href="#" className="cg-nav-item">
                   Contact
                </a>
              </div>

              <div className="cg-nav-right">
               
                
              </div>
            </nav>

            {/* HERO CONTENT */}
            <div className="cg-hero-grid">
              <div>
                <span className="cg-badge">
                 
                  Next-Gen AI Platform
                </span>

                <Title order={1} className="cg-title">
                  ClaudeGPT<span className="grad-ai">AI</span>
                </Title>

                <Text className="cg-sub">
                  Powerful AI Tools to Boost Your Productivity, Creativity and <em>Work Smarter</em>.
                </Text>

                <div className="cg-checks">
                  {["Fast", "Secure", "Easy to Use", "100% Free"].map((t) => (
                    <span key={t} className="cg-check">
                      <i>
                        <IconCheck size={17} color="#fff" stroke={3.5} />
                      </i>
                      {t}
                    </span>
                  ))}
                </div>

                <div className="cg-btns">
                  <UnstyledButton component="a" href="#tools" className="cg-btn-primary">
                    <IconRocket size={24} /> Explore All Tools <IconArrowRight size={20} stroke={2.5} />
                  </UnstyledButton>
                  <UnstyledButton component="a" href={DEMO_URL} className="cg-btn-ghost">
                    <IconPlayerPlayFilled size={20} /> Watch Demo
                  </UnstyledButton>
                </div>
              </div>

              <div className="cg-visual">
                <div className="cg-think">
                  Think Bigger...
                  <span>Create Better...</span>
                  <svg width="190" height="14" viewBox="0 0 190 14" fill="none">
                    <path d="M2 10 C50 2 120 2 188 6" stroke="#facc15" strokeWidth="3.5" strokeLinecap="round" />
                  </svg>
                </div>
                <Robot />
              </div>
            </div>
          </Container>
        </section>

        {/* ================= SEARCH ================= */}
        <div className="cg-search-wrap">
          <div className="cg-search">
            <IconSearch size={26} color="#4f46e5" />
            <input
              type="text"
              placeholder="Search AI Tools... (e.g. Lumexaz, Jarvis, Chatbot)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search AI tools"
            />
            <a href="#tools" className="cg-search-btn">
              Search <IconArrowRight size={18} stroke={2.5} />
            </a>
          </div>
        </div>

        <Container size={1280} px="md">
          {/* ================= FEATURE STRIP ================= */}
          <div className="cg-strip" id="features">
            {features.map((f) => (
              <div key={f.title} className="cg-feat">
                <div className="cg-feat-ico" style={{ background: f.bg }}>
                  {f.icon}
                </div>
                <div>
                  <b>{f.title}</b>
                  <small>{f.text}</small>
                </div>
              </div>
            ))}
          </div>

          {/* ================= POPULAR TOOLS ================= */}
          <div id="tools" style={{ scrollMarginTop: 20 }}>
            <div className="cg-pop-head">
              <span className="ln" />
              <h2 className="cg-pop-title">
                {/* <IconStar size={38} color="#f59e0b" fill="#f59e0b" /> */}
                <span>
                  Popular <span className="g-purple">AI Tools</span>
                </span>
              </h2>
              <span className="ln r" />
            </div>
            <p className="cg-pop-sub">Explore our most popular AI tools and start creating today!</p>

            {filtered.length === 0 ? (
              <div className="cg-empty">Koi tool nahi mila. Dusra keyword try karo.</div>
            ) : (
              <SimpleGrid
                cols={{ base: 1, sm: 2, lg: 4 }}
                spacing={{ base: "md", lg: 22 }}
                verticalSpacing={{ base: "md", lg: 22 }}
              >
                {filtered.map((c) => (
                  <div key={c.id} className="cg-card" style={c.vars as CSSProperties}>
                    <div>
                      <div className="cg-card-top">
                        <div className="cg-card-logo">{c.logo}</div>
                        <div>
                          <div className="cg-card-title">{c.title}</div>
                          <div className="cg-card-tag">{c.tagline}</div>
                        </div>
                      </div>
                      <div className="cg-card-desc">{c.desc}</div>
                    </div>

                    <div className="cg-card-bottom">
                      <div className="cg-card-big">{c.bigLogo}</div>
                      <UnstyledButton
                        component="a"
                        href={c.href}
                        
                        rel="noopener noreferrer"
                        className="cg-open"
                      >
                        Open Tool <IconArrowRight size={18} stroke={2.5} />
                      </UnstyledButton>
                    </div>
                  </div>
                ))}
              </SimpleGrid>
            )}
          </div>
        </Container>

        {/* ================= CTA BANNER ================= */}
        <section className="cg-cta">
          <Container size={1280} px="md">
            <div className="cg-cta-in">
              <div className="cg-cta-left">
                
                <div>
                  <h3>Start Exploring Our AI Tools Today!</h3>
                  <p>Unlock the power of AI and take your creativity to the next level.</p>
                </div>
              </div>

              <UnstyledButton component="a" href="#tools" className="cg-yellow">
                Get Started Free 
              </UnstyledButton>

              <div className="cg-why">
                <h4>
                  <IconDiamond size={20} color="#22d3ee" fill="#22d3ee" /> Why Choose ClaudeGPTAI?
                </h4>
                <div className="cg-why-row">
                  <div className="cg-why-item">
                    <IconShieldCheck size={32} color="#22c55e" />
                    <span>
                      Trusted
                      <br />& Secure
                    </span>
                  </div>
                  <div className="cg-why-item">
                    <IconHeadset size={32} color="#38bdf8" />
                    <span>
                      24/7
                      <br />
                      Support
                    </span>
                  </div>
                  <div className="cg-why-item">
                    <IconBolt size={32} color="#facc15" fill="#facc15" />
                    <span>
                      Always
                      <br />
                      Free
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        
      </div>
    </MantineProvider>
  );
}