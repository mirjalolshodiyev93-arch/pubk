import { useState, useEffect } from "react";
import { ChevronRight, Play, Trophy, Users, Zap } from "lucide-react";
import { news } from "../data/news";
 
const heroSlides = [
  {
    title: "SURVIVE THE",
    accent: "BATTLEGROUND",
    sub: "100 players. One island. No rules. The last one standing wins.",
    bg: "radial-gradient(ellipse at 60% 40%, rgba(139,69,19,0.3) 0%, rgba(10,10,10,0.95) 70%)",
  },
  {
    title: "MASTER EVERY",
    accent: "WEAPON",
    sub: "From the iconic Kar98k to the legendary pan — know your arsenal.",
    bg: "radial-gradient(ellipse at 40% 50%, rgba(243,156,18,0.2) 0%, rgba(10,10,10,0.95) 70%)",
  },
  {
    title: "CONQUER ALL",
    accent: "MAPS",
    sub: "Eight unique battlegrounds. Each one demands a different strategy.",
    bg: "radial-gradient(ellipse at 50% 30%, rgba(46,204,113,0.2) 0%, rgba(10,10,10,0.95) 70%)",
  },
];
 
const stats = [
  { icon: <Users size={20} />, value: "75M+", label: "Players Worldwide" },
  { icon: <Trophy size={20} />, value: "$10M", label: "Prize Pool 2025" },
  { icon: <Zap size={20} />, value: "8", label: "Unique Maps" },
];
 
const catColors = {
  "Patch Notes": { bg: "rgba(243,156,18,0.1)", border: "rgba(243,156,18,0.3)", text: "#f39c12" },
  "Event": { bg: "rgba(52,152,219,0.1)", border: "rgba(52,152,219,0.3)", text: "#3498db" },
  "Community": { bg: "rgba(46,204,113,0.1)", border: "rgba(46,204,113,0.3)", text: "#2ecc71" },
};
 
export default function Home() {
  const [slide, setSlide] = useState(0);
 
  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % heroSlides.length), 5000);
    return () => clearInterval(t);
  }, []);
 
  const current = heroSlides[slide];
 
  return (
    <div id="home" style={{ background: "#0a0a0a" }}>
      {/* Hero */}
      <section style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        background: current.bg,
        transition: "background 1s ease",
      }}>
        {/* Grid texture */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }} />
 
        {/* Orange accent line */}
        <div style={{
          position: "absolute",
          left: 0, top: 0, bottom: 0,
          width: 4,
          background: "linear-gradient(180deg, transparent, #f39c12, transparent)",
        }} />
 
        {/* Content */}
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "8rem 1.5rem 4rem", position: "relative" }}>
          <div style={{ maxWidth: 700 }}>
            {/* Tag */}
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "rgba(243,156,18,0.1)",
              border: "1px solid rgba(243,156,18,0.3)",
              borderRadius: 4,
              padding: "5px 14px",
              marginBottom: "1.5rem",
            }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#f39c12", animation: "pulse 2s infinite" }} />
              <span style={{ fontSize: 11, color: "#f39c12", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase" }}>
                Season 30 Live Now
              </span>
            </div>
 
            {/* Title */}
            <h1 style={{
              fontFamily: "'Bebas Neue', 'Impact', sans-serif",
              fontSize: "clamp(52px, 9vw, 100px)",
              lineHeight: 0.95,
              color: "#fff",
              margin: "0 0 0.5rem",
              letterSpacing: "0.04em",
            }}>
              {current.title}
              <br />
              <span style={{ color: "#f39c12" }}>{current.accent}</span>
            </h1>
 
            <p style={{
              fontSize: "clamp(15px, 2vw, 18px)",
              color: "rgba(255,255,255,0.55)",
              lineHeight: 1.7,
              margin: "1.5rem 0 2.5rem",
              maxWidth: 480,
            }}>
              {current.sub}
            </p>
 
            {/* CTAs */}
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button style={{
                display: "flex", alignItems: "center", gap: 8,
                background: "linear-gradient(135deg, #f39c12, #e67e22)",
                border: "none",
                borderRadius: 4,
                padding: "14px 28px",
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#0a0a0a",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.04)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(243,156,18,0.35)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <Play size={16} fill="#0a0a0a" />
                Download Now
              </button>
              <button style={{
                display: "flex", alignItems: "center", gap: 8,
                background: "transparent",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: 4,
                padding: "14px 28px",
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.7)",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.5)"; e.currentTarget.style.color = "#fff"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)"; e.currentTarget.style.color = "rgba(255,255,255,0.7)"; }}
              >
                Watch Trailer
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
 
          {/* Stats */}
          <div style={{
            display: "flex",
            gap: 0,
            marginTop: "5rem",
            borderTop: "1px solid rgba(255,255,255,0.06)",
            paddingTop: "2rem",
            flexWrap: "wrap",
          }}>
            {stats.map((s, i) => (
              <div key={i} style={{
                flex: "1 1 160px",
                padding: "0 2rem 0 0",
                borderRight: i < stats.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
                marginRight: i < stats.length - 1 ? "2rem" : 0,
                marginBottom: "1rem",
              }}>
                <div style={{ color: "#f39c12", marginBottom: 8 }}>{s.icon}</div>
                <div style={{ fontSize: 28, fontWeight: 700, color: "#fff", lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 4, letterSpacing: "0.06em" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
 
        {/* Slide dots */}
        <div style={{
          position: "absolute", bottom: 32, right: "1.5rem",
          display: "flex", gap: 8,
        }}>
          {heroSlides.map((_, i) => (
            <button key={i} onClick={() => setSlide(i)} style={{
              width: i === slide ? 24 : 8,
              height: 8,
              borderRadius: 4,
              background: i === slide ? "#f39c12" : "rgba(255,255,255,0.25)",
              border: "none", cursor: "pointer",
              transition: "all 0.3s",
              padding: 0,
            }} />
          ))}
        </div>
      </section>
 
      {/* News Section */}
      <section id="news" style={{ padding: "5rem 1.5rem", background: "#0c0c0c" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "2.5rem", flexWrap: "wrap", gap: 12 }}>
            <div>
              <p style={{ fontSize: 12, color: "#f39c12", letterSpacing: "0.15em", textTransform: "uppercase", margin: "0 0 8px" }}>
                Latest Updates
              </p>
              <h2 style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif", fontSize: 42, color: "#fff", margin: 0, letterSpacing: "0.06em" }}>
                News Hub
              </h2>
            </div>
            <button style={{
              background: "transparent",
              border: "1px solid rgba(243,156,18,0.4)",
              borderRadius: 4,
              padding: "8px 20px",
              fontSize: 12,
              color: "#f39c12",
              cursor: "pointer",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              fontWeight: 600,
              display: "flex", alignItems: "center", gap: 6,
            }}>
              View All <ChevronRight size={14} />
            </button>
          </div>
 
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: 16,
          }}>
            {news.map(item => {
              const colors = catColors[item.category] || catColors["Community"];
              return (
                <article key={item.id} style={{
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: 8,
                  padding: "1.25rem",
                  cursor: "pointer",
                  transition: "all 0.25s",
                  position: "relative",
                  overflow: "hidden",
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.borderColor = "rgba(243,156,18,0.2)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.025)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; e.currentTarget.style.transform = "translateY(0)"; }}
                >
                  {item.featured && (
                    <div style={{
                      position: "absolute", top: 0, right: 0,
                      background: "#f39c12",
                      padding: "3px 10px",
                      fontSize: 10,
                      fontWeight: 700,
                      color: "#0a0a0a",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      borderBottomLeftRadius: 6,
                    }}>Featured</div>
                  )}
                  <div style={{
                    display: "inline-block",
                    background: colors.bg,
                    border: `1px solid ${colors.border}`,
                    borderRadius: 4,
                    padding: "3px 10px",
                    fontSize: 11,
                    color: colors.text,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    marginBottom: 12,
                  }}>
                    {item.category}
                  </div>
                  <h3 style={{ fontSize: 15, fontWeight: 600, color: "#fff", margin: "0 0 8px", lineHeight: 1.4 }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", lineHeight: 1.6, margin: "0 0 1rem" }}>
                    {item.excerpt}
                  </p>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "rgba(255,255,255,0.3)" }}>
                    <span>{item.date}</span>
                    <span>{item.readTime}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
 
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </div>
  );
}