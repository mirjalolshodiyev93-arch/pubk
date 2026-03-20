import { useState, useEffect, useRef } from "react";
 
const socialLinks = [
  {
    name: "YouTube",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
    href: "#",
    color: "#ff0000",
  },
  {
    name: "Twitter",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
    href: "#",
    color: "#1da1f2",
  },
  {
    name: "Instagram",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
      </svg>
    ),
    href: "#",
    color: "#e1306c",
  },
  {
    name: "Discord",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.08.115 18.1.133 18.113a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
      </svg>
    ),
    href: "#",
    color: "#5865f2",
  },
  {
    name: "Twitch",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714z"/>
      </svg>
    ),
    href: "#",
    color: "#9146ff",
  },
];
 
const navLinks = [
  { label: "Home", href: "#" },
  { label: "Weapons", href: "#" },
  { label: "Maps", href: "#" },
  { label: "Vehicles", href: "#" },
  { label: "News", href: "#" },
  { label: "Leaderboard", href: "#" },
];
 
const legalLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Cookie Policy", href: "#" },
  { label: "EULA", href: "#" },
];
 
const stats = [
  { label: "ACTIVE PLAYERS", value: "75M+" },
  { label: "MAPS", value: "9" },
  { label: "WEAPONS", value: "80+" },
  { label: "PEAK PLAYERS", value: "3.2M" },
];
 
export default function Footer() {
  const [hoveredSocial, setHoveredSocial] = useState(null);
  const [glitchActive, setGlitchActive] = useState(false);
  const canvasRef = useRef(null);
  const animRef = useRef(null);
 
  // Particle canvas animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
 
    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -Math.random() * 0.4 - 0.1,
      alpha: Math.random() * 0.5 + 0.1,
    }));
 
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(250, 204, 21, ${p.alpha})`;
        ctx.fill();
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < 0) { p.y = canvas.height; p.x = Math.random() * canvas.width; }
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      });
      animRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, []);
 
  // Glitch effect interval
  useEffect(() => {
    const id = setInterval(() => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 200);
    }, 5000);
    return () => clearInterval(id);
  }, []);
 
  return (
    <footer style={{
      position: "relative",
      background: "#050505",
      borderTop: "1px solid rgba(250,204,21,0.15)",
      overflow: "hidden",
      fontFamily: "'Segoe UI', sans-serif",
    }}>
      {/* Scanline overlay */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none",
        backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 4px)",
      }} />
 
      {/* Particle canvas */}
      <canvas ref={canvasRef} style={{
        position: "absolute", inset: 0, width: "100%", height: "100%",
        zIndex: 0, pointerEvents: "none",
      }} />
 
      {/* Top glow bar */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 2,
        background: "linear-gradient(90deg, transparent, #facc15, #facc15aa, transparent)",
        zIndex: 1,
      }} />
 
      {/* ── STATS BAND ── */}
      <div style={{
        position: "relative", zIndex: 2,
        borderBottom: "1px solid rgba(255,255,255,0.04)",
        background: "rgba(250,204,21,0.03)",
        padding: "2rem 1.5rem",
      }}>
        <div style={{
          maxWidth: 1200, margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          gap: "1rem",
          textAlign: "center",
        }}>
          {stats.map((s) => (
            <div key={s.label} style={{ padding: "0.5rem" }}>
              <div style={{
                fontFamily: "'Bebas Neue', Impact, sans-serif",
                fontSize: 38,
                color: "#facc15",
                lineHeight: 1,
                marginBottom: 4,
                textShadow: "0 0 20px rgba(250,204,21,0.4)",
              }}>
                {s.value}
              </div>
              <div style={{
                fontSize: 10, letterSpacing: "0.2em",
                color: "rgba(255,255,255,0.35)",
                textTransform: "uppercase",
              }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
 
      {/* ── MAIN FOOTER BODY ── */}
      <div style={{
        position: "relative", zIndex: 2,
        maxWidth: 1200, margin: "0 auto",
        padding: "3.5rem 1.5rem 2rem",
        display: "grid",
        gridTemplateColumns: "1.8fr 1fr 1fr",
        gap: "3rem",
      }}>
 
        {/* Brand column */}
        <div>
          {/* PUBG Logo / wordmark */}
          <div style={{ marginBottom: "1.25rem" }}>
            <div style={{
              fontFamily: "'Bebas Neue', Impact, sans-serif",
              fontSize: 48,
              letterSpacing: "0.08em",
              lineHeight: 1,
              position: "relative",
              display: "inline-block",
            }}>
              <span style={{
                color: "#facc15",
                textShadow: glitchActive
                  ? "3px 0 #ef4444, -3px 0 #3b82f6"
                  : "0 0 30px rgba(250,204,21,0.5)",
                transition: "text-shadow 0.1s",
              }}>PUBG</span>
              <span style={{
                display: "block",
                fontSize: 11,
                fontFamily: "'Segoe UI', sans-serif",
                fontWeight: 700,
                letterSpacing: "0.35em",
                color: "rgba(255,255,255,0.4)",
                marginTop: 2,
              }}>
                BATTLEGROUNDS
              </span>
            </div>
          </div>
 
          <p style={{
            fontSize: 13,
            color: "rgba(255,255,255,0.38)",
            lineHeight: 1.75,
            maxWidth: 300,
            margin: "0 0 1.75rem",
          }}>
            The original Battle Royale. Drop in, loot up, and outlast 99 others to claim the Chicken Dinner. Every match is a new story.
          </p>
 
          {/* Social icons */}
          <div style={{ display: "flex", gap: 10 }}>
            {socialLinks.map((s) => (
              <a
                key={s.name}
                href={s.href}
                title={s.name}
                onMouseEnter={() => setHoveredSocial(s.name)}
                onMouseLeave={() => setHoveredSocial(null)}
                style={{
                  width: 38, height: 38,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  borderRadius: 6,
                  border: `1px solid ${hoveredSocial === s.name ? s.color + "88" : "rgba(255,255,255,0.08)"}`,
                  background: hoveredSocial === s.name ? s.color + "18" : "rgba(255,255,255,0.03)",
                  color: hoveredSocial === s.name ? s.color : "rgba(255,255,255,0.4)",
                  transition: "all 0.22s ease",
                  textDecoration: "none",
                  transform: hoveredSocial === s.name ? "translateY(-2px)" : "none",
                  boxShadow: hoveredSocial === s.name ? `0 6px 20px ${s.color}33` : "none",
                  cursor: "pointer",
                }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
 
        {/* Nav links column */}
        <div>
          <div style={{
            fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase",
            color: "#facc15", marginBottom: "1.25rem", fontWeight: 700,
          }}>
            Navigation
          </div>
          <nav style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {navLinks.map((l) => (
              <a key={l.label} href={l.href} style={{
                fontSize: 13,
                color: "rgba(255,255,255,0.45)",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: 8,
                transition: "color 0.2s, gap 0.2s",
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = "#facc15";
                  e.currentTarget.style.gap = "12px";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = "rgba(255,255,255,0.45)";
                  e.currentTarget.style.gap = "8px";
                }}
              >
                <span style={{
                  width: 4, height: 4,
                  background: "currentColor",
                  borderRadius: "50%",
                  flexShrink: 0,
                }} />
                {l.label}
              </a>
            ))}
          </nav>
        </div>
 
        {/* Newsletter column */}
        <div>
          <div style={{
            fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase",
            color: "#facc15", marginBottom: "1.25rem", fontWeight: 700,
          }}>
            Stay in the Zone
          </div>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", lineHeight: 1.7, marginBottom: "1rem" }}>
            Get patch notes, drop zone updates, and tournament alerts.
          </p>
          <div style={{ position: "relative", marginBottom: "1rem" }}>
            <input
              type="email"
              placeholder="your@email.com"
              style={{
                width: "100%", boxSizing: "border-box",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 6,
                padding: "10px 14px",
                fontSize: 12,
                color: "#fff",
                outline: "none",
              }}
              onFocus={e => e.target.style.borderColor = "rgba(250,204,21,0.5)"}
              onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
            />
          </div>
          <button style={{
            width: "100%",
            background: "#facc15",
            border: "none",
            borderRadius: 6,
            padding: "10px 0",
            fontSize: 11,
            fontWeight: 800,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#000",
            cursor: "pointer",
            transition: "all 0.2s",
          }}
            onMouseEnter={e => {
              e.currentTarget.style.background = "#fde047";
              e.currentTarget.style.transform = "translateY(-1px)";
              e.currentTarget.style.boxShadow = "0 6px 20px rgba(250,204,21,0.35)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = "#facc15";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            Subscribe
          </button>
 
          {/* Rating badges */}
          <div style={{ display: "flex", gap: 8, marginTop: "1.5rem" }}>
            {["PEGI 16", "ESRB T"].map((badge) => (
              <div key={badge} style={{
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 5,
                padding: "4px 10px",
                fontSize: 10,
                letterSpacing: "0.1em",
                color: "rgba(255,255,255,0.35)",
              }}>
                {badge}
              </div>
            ))}
          </div>
        </div>
      </div>
 
      {/* ── BOTTOM BAR ── */}
      <div style={{
        position: "relative", zIndex: 2,
        borderTop: "1px solid rgba(255,255,255,0.05)",
        padding: "1.25rem 1.5rem",
      }}>
        <div style={{
          maxWidth: 1200, margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.75rem",
        }}>
          <p style={{ fontSize: 11, color: "rgba(255,255,255,0.2)", margin: 0 }}>
            © {new Date().getFullYear()} PUBG Corporation. All rights reserved. BATTLEGROUNDS™ is a registered trademark.
          </p>
          <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
            {legalLinks.map((l) => (
              <a key={l.label} href={l.href} style={{
                fontSize: 10, letterSpacing: "0.08em",
                color: "rgba(255,255,255,0.22)",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
                onMouseEnter={e => e.currentTarget.style.color = "rgba(250,204,21,0.7)"}
                onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.22)"}
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
 
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap');
      `}</style>
    </footer>
  );
}