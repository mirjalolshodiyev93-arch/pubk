import { useState, useEffect } from "react";
import { useTheme, useLang } from "../context/AppContext";
 
const slides = [
  { bg: "radial-gradient(ellipse at 65% 35%, rgba(250,204,21,0.18) 0%, rgba(8,8,8,0.98) 68%)" },
  { bg: "radial-gradient(ellipse at 35% 55%, rgba(239,68,68,0.18) 0%, rgba(8,8,8,0.98) 68%)" },
  { bg: "radial-gradient(ellipse at 55% 30%, rgba(34,197,94,0.15) 0%, rgba(8,8,8,0.98) 68%)" },
];
 
const newsData = [
  { id:1, cat:"Patch Notes", title:"Update 28.2 — Weapon Balance & New Scope", date:"Mar 15, 2025", time:"5 min", catKey:"patch" },
  { id:2, cat:"Event",       title:"PUBG Global Championship 2025 Bracket",   date:"Mar 10, 2025", time:"3 min", catKey:"event" },
  { id:3, cat:"Community",   title:"Season 30 Ranked Reset & New Rewards",     date:"Mar 8, 2025",  time:"4 min", catKey:"community" },
  { id:4, cat:"Patch Notes", title:"Rondo Map — New Safe Zone Mechanics",      date:"Mar 5, 2025",  time:"6 min", catKey:"patch" },
  { id:5, cat:"Event",       title:"Lunar New Year — Double XP Weekend",       date:"Mar 1, 2025",  time:"2 min", catKey:"event" },
  { id:6, cat:"Community",   title:"Dev Q&A — Road to 2025 and Beyond",        date:"Feb 25, 2025", time:"8 min", catKey:"community" },
];
 
const catStyle = {
  patch:     { bg:"rgba(250,204,21,0.1)", border:"rgba(250,204,21,0.3)", text:"#facc15" },
  event:     { bg:"rgba(59,130,246,0.1)", border:"rgba(59,130,246,0.3)", text:"#60a5fa" },
  community: { bg:"rgba(34,197,94,0.1)", border:"rgba(34,197,94,0.3)", text:"#4ade80" },
};
 
export default function Home() {
  const { dark } = useTheme();
  const { t }    = useLang();
  const [slide, setSlide] = useState(0);
  const [entered, setEntered] = useState(false);
 
  useEffect(() => {
    setEntered(true);
    const iv = setInterval(() => setSlide(s => (s + 1) % slides.length), 5500);
    return () => clearInterval(iv);
  }, []);
 
  const c = {
    bg:     dark ? "#0a0a0a" : "#f8f4ee",
    text:   dark ? "#fff"     : "#111",
    muted:  dark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)",
    card:   dark ? "rgba(255,255,255,0.028)" : "rgba(0,0,0,0.03)",
    border: dark ? "rgba(255,255,255,0.07)"  : "rgba(0,0,0,0.08)",
    statBg: dark ? "rgba(255,255,255,0.04)"  : "rgba(0,0,0,0.04)",
  };
 
  return (
    <div style={{ background: c.bg }}>
 
      {/* ── HERO ───────────────────────────────────────────── */}
      <section style={{
        minHeight: "100vh", position: "relative", overflow: "hidden",
        display: "flex", alignItems: "center",
        background: dark ? slides[slide].bg : "linear-gradient(135deg, #f8f4ee 0%, #e8e0d0 100%)",
        transition: "background 1.2s ease",
      }}>
        {/* Grid texture */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `linear-gradient(${dark ? "rgba(255,255,255,0.018)" : "rgba(0,0,0,0.04)"} 1px, transparent 1px),
                            linear-gradient(90deg, ${dark ? "rgba(255,255,255,0.018)" : "rgba(0,0,0,0.04)"} 1px, transparent 1px)`,
          backgroundSize: "56px 56px",
          pointerEvents: "none",
        }} />
 
        {/* Left accent bar */}
        <div style={{
          position: "absolute", left: 0, top: 0, bottom: 0, width: 4,
          background: "linear-gradient(180deg, transparent, #facc15, transparent)",
        }} />
 
        <div style={{
          maxWidth: 1200, margin: "0 auto", padding: "8rem 1.5rem 4rem",
          position: "relative", width: "100%",
        }}>
          <div style={{
            maxWidth: 680,
            opacity: entered ? 1 : 0,
            transform: entered ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.8s ease, transform 0.8s ease",
          }}>
            {/* Season badge */}
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "rgba(250,204,21,0.1)",
              border: "1px solid rgba(250,204,21,0.3)",
              borderRadius: 4, padding: "5px 14px", marginBottom: "1.5rem",
            }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#facc15", animation: "pulse 2s infinite", display: "inline-block" }} />
              <span style={{ fontSize: 11, color: "#facc15", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase" }}>
                {t("hero.badge")}
              </span>
            </div>
 
            {/* Title */}
            <h1 style={{
              fontFamily: "'Bebas Neue', Impact, sans-serif",
              fontSize: "clamp(56px, 9.5vw, 108px)",
              lineHeight: 0.92, color: c.text, letterSpacing: "0.03em", margin: 0,
            }}>
              {t("hero.titleLine1")}
              <br />
              <span style={{ color: "#facc15" }}>{t("hero.titleLine2")}</span>
            </h1>
 
            <p style={{
              fontSize: "clamp(14px, 1.8vw, 17px)", color: c.muted,
              maxWidth: 480, margin: "1.5rem 0 2.5rem", lineHeight: 1.75,
            }}>
              {t("hero.subtitle")}
            </p>
 
            {/* CTAs */}
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                background: "linear-gradient(135deg, #facc15, #f59e0b)",
                border: "none", borderRadius: 5, padding: "14px 28px",
                fontSize: 13, fontWeight: 800, letterSpacing: "0.1em",
                textTransform: "uppercase", color: "#000", cursor: "pointer",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform="scale(1.04)"; e.currentTarget.style.boxShadow="0 8px 28px rgba(250,204,21,0.38)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform="scale(1)";    e.currentTarget.style.boxShadow="none"; }}
              >
                🏆 {t("hero.cta")}
              </button>
              <button style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                background: "transparent",
                border: `1px solid ${dark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.2)"}`,
                borderRadius: 5, padding: "14px 28px",
                fontSize: 13, fontWeight: 700, letterSpacing: "0.1em",
                textTransform: "uppercase", color: c.muted, cursor: "pointer",
                transition: "all 0.2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor=dark?"rgba(255,255,255,0.5)":"rgba(0,0,0,0.5)"; e.currentTarget.style.color=c.text; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor=dark?"rgba(255,255,255,0.2)":"rgba(0,0,0,0.2)"; e.currentTarget.style.color=c.muted; }}
              >
                ▶ {t("hero.ctaSub")}
              </button>
            </div>
 
            {/* Stats row */}
            <div style={{
              display: "flex", flexWrap: "wrap", gap: 0,
              marginTop: "5rem", borderTop: `1px solid ${c.border}`, paddingTop: "2rem",
            }}>
              {[
                { val: t("hero.stat1Val"), label: t("hero.stat1Label") },
                { val: t("hero.stat2Val"), label: t("hero.stat2Label") },
                { val: t("hero.stat3Val"), label: t("hero.stat3Label") },
              ].map((s, i, arr) => (
                <div key={i} style={{
                  flex: "1 1 130px",
                  padding: "0 2rem 0 0",
                  marginRight: "2rem",
                  borderRight: i < arr.length-1 ? `1px solid ${c.border}` : "none",
                  marginBottom: "1rem",
                }}>
                  <div style={{ fontSize: 28, fontWeight: 800, color: c.text, lineHeight: 1 }}>{s.val}</div>
                  <div style={{ fontSize: 12, color: c.muted, marginTop: 4, letterSpacing: "0.05em" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
 
        {/* Slide dots */}
        <div style={{ position: "absolute", bottom: 28, right: "1.5rem", display: "flex", gap: 8 }}>
          {slides.map((_, i) => (
            <button key={i} onClick={() => setSlide(i)} style={{
              height: 7, width: i === slide ? 22 : 7, borderRadius: 4,
              background: i === slide ? "#facc15" : (dark ? "rgba(255,255,255,0.22)" : "rgba(0,0,0,0.2)"),
              border: "none", cursor: "pointer", padding: 0, transition: "all 0.3s",
            }} />
          ))}
        </div>
      </section>
 
      {/* ── NEWS ───────────────────────────────────────────── */}
      <section style={{ padding: "5rem 1.5rem", background: dark ? "#0d0d0d" : "#f0ebe0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "2.5rem", flexWrap: "wrap", gap: 12 }}>
            <div>
              <p style={{ fontSize: 11, color: "#facc15", letterSpacing: "0.15em", textTransform: "uppercase", margin: "0 0 8px" }}>
                {t("news.label")}
              </p>
              <h2 style={{ fontFamily: "'Bebas Neue', Impact, sans-serif", fontSize: 48, color: c.text, margin: 0, letterSpacing: "0.05em" }}>
                {t("news.title")}
              </h2>
            </div>
            <button style={{
              background: "transparent",
              border: "1px solid rgba(250,204,21,0.4)",
              borderRadius: 4, padding: "8px 18px",
              fontSize: 11, color: "#facc15", cursor: "pointer",
              letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 700,
            }}>
              {t("news.viewAll")} ›
            </button>
          </div>
 
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 14 }}>
            {newsData.map(item => {
              const cs = catStyle[item.catKey];
              return (
                <article key={item.id} style={{
                  background: c.card, border: `1px solid ${c.border}`,
                  borderRadius: 8, padding: "1.25rem", cursor: "pointer",
                  transition: "all 0.25s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = c.card; e.currentTarget.style.transform = "translateY(0)"; }}
                >
                  <div style={{ display:"inline-block", background:cs.bg, border:`1px solid ${cs.border}`, borderRadius:4, padding:"3px 10px", fontSize:11, color:cs.text, fontWeight:700, letterSpacing:"0.08em", marginBottom:10 }}>
                    {item.cat}
                  </div>
                  <h3 style={{ fontSize: 14, fontWeight: 600, color: c.text, lineHeight: 1.45, marginBottom: 12 }}>{item.title}</h3>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: c.muted }}>
                    <span>{item.date}</span><span>{item.time} read</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
 
      <style>{`
        @keyframes pulse { 0%,100%{opacity:1}50%{opacity:0.35} }
      `}</style>
    </div>
  );
}
 