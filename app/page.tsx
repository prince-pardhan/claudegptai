"use client";

import "@mantine/core/styles.css";
import { useId } from "react";
import type { CSSProperties, ReactNode } from "react";
import {
  Container,
  MantineProvider,
  SimpleGrid,
  Text,
  Title,
  UnstyledButton,
  createTheme,
} from "@mantine/core";
import {
  IconArrowRight,
  IconBolt,
  IconBrain,
  IconBrandOpenai,
  IconChevronsLeft,
  IconChevronsRight,
  IconCloud,
  IconDiamond,
  IconHeart,
  IconHexagonLetterC,
  IconMessageDots,
  IconNetwork,
  IconRocket,
  IconShieldCheck,
  IconStar,
  IconWorld,
} from "@tabler/icons-react";

const theme = createTheme({
  fontFamily: "Poppins, system-ui, sans-serif",
  headings: { fontFamily: "Poppins, system-ui, sans-serif" },
});

/* ===================== LOGOS ===================== */
// 1. Lumexaz Logo (Same as before)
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

// 2. Lumexaz Base44 Logo (A unique variation for the second app)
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

// 3. Jarvis AI Logo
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

// 4. CloudGPT AI Logo
function CloudGPTLogo({ size = "100%", bare = false }: { size?: number | string; bare?: boolean }) {
  if (bare) return <IconCloud size={size} color="#0f766e" stroke={2} />;
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        borderRadius: "50%",
        background: "linear-gradient(145deg,#14b8a6,#0f766e)",
        display: "grid",
        placeItems: "center",
        boxShadow: "0 10px 30px -8px rgba(20,184,166,0.6)",
      }}
    >
      <IconCloud size="65%" color="#fff" stroke={1.8} />
    </div>
  );
}

/* ===================== DATA ===================== */
type Chip = { icon: ReactNode; label: string };

type AICard = {
  id: string;
  title: ReactNode;
  italic?: boolean;
  tagline: string;
  desc: string;
  logo: ReactNode;
  btnLogo: ReactNode;
  chips: Chip[];
  href: string;
  vars: Record<string, string>;
};

const ic = 18;

const cards: AICard[] = [
  {
    id: "lumexaz-ai",
    title: (
      <>
        Lumex<span className="g-blue">az</span>
      </>
    ),
    italic: true,
    tagline: "Think Smart. Build More.",
    desc: "A next-gen AI assistant for coding, content and creativity.",
    logo: <LumexazLogo />,
    btnLogo: <LumexazLogo size={26} />,
    chips: [
      { icon: <IconBolt size={ic} color="#3b82f6" fill="#3b82f6" />, label: "Fast" },
      { icon: <IconShieldCheck size={ic} color="#22c55e" />, label: "Secure" },
      { icon: <IconRocket size={ic} color="#fb923c" />, label: "Smart" },
    ],
    href: "https://lumexaz.ai.studio/", // Updated URL
    vars: {
      "--border": "linear-gradient(135deg,#a855f7,#3b82f6 45%,#22d3ee)",
      "--bg": "linear-gradient(135deg,rgba(60,40,170,.55),rgba(10,14,55,.92) 70%)",
      "--glow": "rgba(99,102,241,.55)",
      "--shine": "rgba(168,85,247,.28)",
      "--btn": "linear-gradient(90deg,#e0e7ff,#c4b5fd)",
      "--btn-text": "#1e1b4b",
    },
  },
  {
    id: "lumexaz-base",
    title: (
      <>
        Lumex<span className="g-green">az</span>
      </>
    ),
    italic: true,
    tagline: "Next Level AI. Seamlessly.",
    desc: "Experience the next iteration of the Lumexaz engine.",
    logo: <LumexazBaseLogo />,
    btnLogo: <LumexazBaseLogo size={26} />,
    chips: [
      { icon: <IconNetwork size={ic} color="#38bdf8" />, label: "Connected" },
      { icon: <IconBolt size={ic} color="#facc15" fill="#facc15" />, label: "Fast" },
      { icon: <IconRocket size={ic} color="#2dd4bf" />, label: "Advanced" },
    ],
    href: "https://lumexaz.base44.app/", // Updated URL
    vars: {
      "--border": "linear-gradient(135deg,#10b981,#06b6d4 50%,#3b82f6)",
      "--bg": "linear-gradient(135deg,rgba(8,100,80,.5),rgba(10,24,64,.92) 70%)",
      "--glow": "rgba(20,184,166,.45)",
      "--shine": "rgba(59,130,246,.28)",
      "--btn": "linear-gradient(90deg,#f1f5ff,#c7d2fe)",
      "--btn-text": "#1e1b4b",
    },
  },
  {
    id: "jarvis",
    title: (
      <>
        Jarvis<span className="g-orange">AI</span>
      </>
    ),
    tagline: "Your Personal AI Assistant.",
    desc: "Advanced AI to automate tasks, analyze data and more.",
    logo: <JarvisLogo />,
    btnLogo: <JarvisLogo size={24} />,
    chips: [
      { icon: <IconBrain size={ic} color="#f472b6" />, label: "Genius" },
      { icon: <IconBolt size={ic} color="#facc15" fill="#facc15" />, label: "Hyper" },
      { icon: <IconStar size={ic} color="#facc15" fill="#facc15" />, label: "Elite" },
    ],
    href: "https://jarvisai-18.base44.app/", // Updated URL
    vars: {
      "--border": "linear-gradient(135deg,#f97316,#ef4444 50%,#d946ef)",
      "--bg": "linear-gradient(135deg,rgba(150,55,10,.6),rgba(28,12,22,.93) 70%)",
      "--glow": "rgba(249,115,22,.5)",
      "--shine": "rgba(217,70,239,.25)",
      "--btn": "linear-gradient(90deg,#fde8ef,#e9d5ff)",
      "--btn-text": "#3b0a2e",
    },
  },
  {
    id: "cloudgpt",
    title: (
      <>
        Cloud<span className="g-green">GPT</span> AI
      </>
    ),
    tagline: "Powering The Cloud Revolution.",
    desc: "Your intelligent cloud-based AI companion for any task.",
    logo: <CloudGPTLogo />,
    btnLogo: <CloudGPTLogo size={24} bare />,
    chips: [
      { icon: <IconMessageDots size={ic} color="#38bdf8" />, label: "Smart" },
      { icon: <IconBolt size={ic} color="#facc15" fill="#facc15" />, label: "Cloud" },
      { icon: <IconHeart size={ic} color="#f43f5e" fill="#f43f5e" />, label: "Helpful" },
    ],
    href: "https://cloudgpt-ai.ai.studio/", // Updated URL
    vars: {
      "--border": "linear-gradient(135deg,#14b8a6,#10b981 50%,#06b6d4)",
      "--bg": "linear-gradient(135deg,rgba(10,110,95,.5),rgba(8,34,44,.93) 70%)",
      "--glow": "rgba(16,185,129,.5)",
      "--shine": "rgba(20,184,166,.28)",
      "--btn": "linear-gradient(90deg,#a7f3d0,#5eead4)",
      "--btn-text": "#064e3b",
    },
  },
];

/* ===================== CSS ===================== */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,700;1,800;1,900&display=swap');

  html { scroll-behavior: smooth; }
  body { margin: 0; background: #04050d; font-family: Poppins, system-ui, sans-serif; }

  .page {
    position: relative;
    min-height: 100vh;
    overflow: hidden;
    color: #fff;
    padding: 36px 0 50px;
    background:
      radial-gradient(900px 500px at 15% 0%, rgba(88,28,200,.28), transparent 60%),
      radial-gradient(900px 500px at 90% 0%, rgba(37,99,235,.3), transparent 60%),
      #04050d;
  }

  /* ---------- background decorations ---------- */
  .wave { position: absolute; top: 0; width: min(620px, 70vw); height: 300px; pointer-events: none; }
  .wave-left { left: 0; }
  .wave-right { right: 0; transform: scaleX(-1); }
  .dots {
    position: absolute; top: 0; right: 0; width: 520px; max-width: 70vw; height: 280px; pointer-events: none;
    background-image: radial-gradient(circle, #3b82f6 1.6px, transparent 1.9px);
    background-size: 16px 16px;
    -webkit-mask-image: radial-gradient(ellipse at top right, #000 0%, transparent 70%);
    mask-image: radial-gradient(ellipse at top right, #000 0%, transparent 70%);
    opacity: .75;
  }

  /* ---------- header ---------- */
  .pill-badge {
    position: relative;
    display: inline-flex; align-items: center; gap: 10px;
    padding: 10px 26px; border-radius: 999px;
    background: linear-gradient(90deg, rgba(76,29,149,.55), rgba(30,58,138,.55));
    font-weight: 600; font-size: 1.05rem;
    box-shadow: 0 0 30px -4px rgba(99,102,241,.7);
  }
  .pill-badge::before, .explore::before {
    content: ""; position: absolute; inset: 0; border-radius: inherit; padding: 1.5px;
    background: linear-gradient(90deg, #a855f7, #3b82f6, #22d3ee);
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    -webkit-mask-composite: xor; mask-composite: exclude; pointer-events: none;
  }

  .main-title {
    font-weight: 900; font-style: italic; letter-spacing: -2px; line-height: 1.05;
    font-size: clamp(2.8rem, 8vw, 5.6rem); margin: 18px 0 6px; text-align: center;
  }
  .grad-title {
    background: linear-gradient(90deg, #22d3ee, #3b82f6 50%, #a855f7);
    -webkit-background-clip: text; background-clip: text; color: transparent;
  }
  .sub-title { color: #b5bad0; text-align: center; font-size: clamp(.95rem, 2vw, 1.3rem); }

  .sep { display: flex; align-items: center; gap: 14px; margin: 26px auto 38px; max-width: 520px; }
  .sep i { flex: 1; height: 1.5px; background: linear-gradient(90deg, transparent, #38bdf8); }
  .sep i:last-child { background: linear-gradient(90deg, #38bdf8, transparent); }

  /* ---------- cards ---------- */
  .ai-card {
    position: relative; border-radius: 28px; padding: 30px 30px 26px;
    background: var(--bg);
    box-shadow: 0 0 0 0 transparent, 0 20px 50px -25px var(--glow);
    transition: transform .3s ease, box-shadow .3s ease;
    overflow: hidden; height: 100%;
    display: flex; flex-direction: column; justify-content: space-between; gap: 26px;
  }
  .ai-card::before {
    content: ""; position: absolute; inset: 0; border-radius: inherit; padding: 1.6px;
    background: var(--border);
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    -webkit-mask-composite: xor; mask-composite: exclude; pointer-events: none;
  }
  .ai-card::after {
    content: ""; position: absolute; inset: 0; pointer-events: none; border-radius: inherit;
    background: radial-gradient(520px 260px at 100% 100%, var(--shine), transparent 65%);
  }
  .ai-card:hover { transform: translateY(-8px); box-shadow: 0 0 40px -6px var(--glow), 0 25px 60px -20px var(--glow); }

  .ai-top { position: relative; z-index: 1; display: flex; align-items: center; gap: 26px; }
  .ai-logo { flex: 0 0 130px; width: 130px; height: 130px; display: grid; place-items: center; }
  .ai-divider { width: 1.5px; align-self: stretch; min-height: 150px; background: linear-gradient(180deg, transparent, rgba(255,255,255,.3), transparent); }
  .ai-info { flex: 1; min-width: 0; }

  .ai-title { font-size: clamp(1.9rem, 3vw, 2.7rem); font-weight: 800; line-height: 1.1; letter-spacing: -1px; color: #fff; }
  .ai-title.italic { font-style: italic; }
  .g-blue   { background: linear-gradient(90deg,#3b82f6,#8b5cf6); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .g-blue2  { background: linear-gradient(90deg,#3b82f6,#60a5fa); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .g-orange { background: linear-gradient(90deg,#ff8a1f,#ff4d2e); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .g-green  { background: linear-gradient(90deg,#10e0a0,#2dd4bf); -webkit-background-clip: text; background-clip: text; color: transparent; }

  .ai-tagline { margin-top: 8px; font-weight: 600; font-size: 1.12rem; color: #fff; }
  .ai-desc { margin-top: 16px; color: #b9bfd3; font-size: 1rem; line-height: 1.55; max-width: 320px; }

  .ai-bottom { position: relative; z-index: 1; display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap; }
  .chips { display: flex; gap: 10px; flex-wrap: wrap; }
  .chip {
    display: inline-flex; align-items: center; gap: 8px; padding: 9px 16px; border-radius: 14px;
    background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.08);
    font-size: .95rem; font-weight: 500; color: #e6e8f2;
  }
  .open-btn {
    display: inline-flex !important; align-items: center; gap: 10px;
    padding: 13px 24px; border-radius: 16px;
    background: var(--btn); color: var(--btn-text);
    font-weight: 700; font-size: 1.08rem;
    box-shadow: 0 10px 28px -10px var(--glow);
    transition: transform .2s ease, filter .2s ease;
    text-decoration: none;
  }
  .open-btn:hover { transform: translateY(-2px) scale(1.03); filter: brightness(1.05); }

  /* ---------- footer bar ---------- */
  .footer-bar { display: flex; align-items: center; gap: 18px; margin-top: 46px; }
  .footer-bar .line { flex: 1; height: 1.5px; background: linear-gradient(90deg, transparent, #a855f7); }
  .footer-bar .line.r { background: linear-gradient(90deg, #38bdf8, transparent); }
  .explore {
    position: relative; display: inline-flex !important; align-items: center; gap: 12px;
    padding: 13px 28px; border-radius: 999px; font-weight: 600; font-size: 1.05rem; white-space: nowrap;
    background: rgba(40,20,90,.45); color: #fff;
    box-shadow: 0 0 30px -6px rgba(168,85,247,.6);
    transition: transform .2s ease;
    text-decoration: none;
  }
  .explore:hover { transform: translateY(-3px); }
  .explore::before { background: linear-gradient(90deg, #a855f7, #ec4899, #3b82f6); }

  /* ---------- responsive ---------- */
  @media (max-width: 575px) {
    .ai-card { padding: 22px 18px 20px; border-radius: 22px; }
    .ai-top { gap: 14px; }
    .ai-logo { flex: 0 0 82px; width: 82px; height: 82px; }
    .ai-divider { min-height: 110px; }
    .ai-desc { font-size: .9rem; }
    .ai-tagline { font-size: 1rem; }
    .ai-bottom { flex-direction: column; align-items: stretch; }
    .open-btn { justify-content: center; }
    .footer-bar .line, .footer-bar .chev { display: none; }
    .footer-bar { justify-content: center; }
  }
`;

/* ===================== PAGE ===================== */
export default function Home() {
  return (
    <MantineProvider theme={theme} forceColorScheme="dark">
      <style>{css}</style>

      <div className="page">
        {/* decorative waves */}
        <svg className="wave wave-left" viewBox="0 0 600 300" preserveAspectRatio="none">
          <defs>
            <linearGradient id="wl" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#7c3aed" stopOpacity=".85" />
              <stop offset="1" stopColor="#2563eb" stopOpacity=".1" />
            </linearGradient>
          </defs>
          <path d="M0 50 C120 20 220 130 330 95 C400 72 435 25 475 0 L0 0 Z" fill="url(#wl)" />
          <path d="M0 125 C100 60 230 195 350 122 C410 86 452 40 482 0" stroke="#a78bfa" strokeWidth="2.5" fill="none" opacity=".85" />
          <path d="M0 165 C110 100 240 232 372 152 C432 114 472 60 502 0" stroke="#6366f1" strokeWidth="1.5" fill="none" opacity=".5" />
        </svg>

        <svg className="wave wave-right" viewBox="0 0 600 300" preserveAspectRatio="none">
          <defs>
            <linearGradient id="wr" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#2563eb" stopOpacity=".85" />
              <stop offset="1" stopColor="#22d3ee" stopOpacity=".1" />
            </linearGradient>
          </defs>
          <path d="M0 40 C120 15 230 140 340 100 C410 74 440 28 480 0 L0 0 Z" fill="url(#wr)" />
          <path d="M0 120 C100 55 230 190 350 118 C410 84 452 40 482 0" stroke="#38bdf8" strokeWidth="2.5" fill="none" opacity=".85" />
          <path d="M0 160 C110 98 240 228 372 150 C432 112 472 58 502 0" stroke="#3b82f6" strokeWidth="1.5" fill="none" opacity=".5" />
        </svg>
        <div className="dots" />

        <Container size={1240} px="md" style={{ position: "relative", zIndex: 1 }}>
          {/* Header */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <span className="pill-badge">
             
              Free AI Tools
            </span>
          </div>

          <Title order={1} className="main-title">
            cLAUDE <span className="grad-title">GPTAI</span>
          </Title>
          <Text className="sub-title">
            Powerful AI tools to boost your productivity, creativity and work smarter.
          </Text>

          <div className="sep">
            <i />
            <svg width="30" height="30" viewBox="0 0 24 24" fill="#22d3ee" style={{ filter: "drop-shadow(0 0 8px #22d3ee)" }}>
              <path d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z" />
            </svg>
            <i />
          </div>

          {/* 4 Cards */}
          <SimpleGrid cols={{ base: 1, lg: 2 }} spacing={{ base: "lg", lg: 30 }} verticalSpacing={{ base: "lg", lg: 30 }}>
            {cards.map((c) => (
              <div key={c.id} className="ai-card" style={c.vars as CSSProperties}>
                <div className="ai-top">
                  <div className="ai-logo">{c.logo}</div>
                  <div className="ai-divider" />
                  <div className="ai-info">
                    <div className={`ai-title ${c.italic ? "italic" : ""}`}>{c.title}</div>
                    <div className="ai-tagline">{c.tagline}</div>
                    <div className="ai-desc">{c.desc}</div>
                  </div>
                </div>

                <div className="ai-bottom">
                  <div className="chips">
                    {c.chips.map((chip) => (
                      <span key={chip.label} className="chip">
                        {chip.icon}
                        {chip.label}
                      </span>
                    ))}
                  </div>

                  <UnstyledButton component="a" href={c.href}  rel="noopener noreferrer" className="open-btn">
                    {c.btnLogo}
                    Open Tool
                    <IconArrowRight size={20} stroke={2.5} />
                  </UnstyledButton>
                </div>
              </div>
            ))}
          </SimpleGrid>

          {/* Footer bar */}
          <div className="footer-bar">
            <IconChevronsRight className="chev" size={44} stroke={3} color="#a855f7" />
            <span className="line" />
            <UnstyledButton component="a" href="#" className="explore">
              
              Explore More AI Tools
              
            </UnstyledButton>
            <span className="line r" />
            <IconChevronsLeft className="chev" size={44} stroke={3} color="#3b82f6" />
          </div>
        </Container>
      </div>
    </MantineProvider>
  );
}