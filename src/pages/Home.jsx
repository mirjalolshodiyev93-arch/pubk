import { useState, useEffect, useRef } from "react";
import { useTheme, useLang } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
 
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
  community: { bg:"rgba(34,197,94,0.1)",  border:"rgba(34,197,94,0.3)",  text:"#4ade80" },
};
 
/* ═══════════════════════════════════════════════════════════
   TOURNAMENT JOIN MODAL
═══════════════════════════════════════════════════════════ */
function TournamentJoinModal({ onClose }) {
  const { dark }                    = useTheme();
  const [step, setStep]             = useState(1);
  const [teamName, setTeamName]     = useState("");
  const [region, setRegion]         = useState("");
  const [mode, setMode]             = useState("");
  const [agreed, setAgreed]         = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const canvasRef                   = useRef(null);
  const animRef                     = useRef(null);
 
  // ── dark / light color tokens ──
  const m = {
    bg:        dark ? "#0c0c0c"                    : "#ffffff",
    bg2:       dark ? "rgba(255,255,255,0.04)"     : "rgba(0,0,0,0.04)",
    bg3:       dark ? "rgba(255,255,255,0.03)"     : "rgba(0,0,0,0.03)",
    border:    dark ? "rgba(255,255,255,0.08)"     : "rgba(0,0,0,0.1)",
    border2:   dark ? "rgba(255,255,255,0.05)"     : "rgba(0,0,0,0.07)",
    text:      dark ? "#ffffff"                    : "#111111",
    muted:     dark ? "rgba(255,255,255,0.35)"     : "rgba(0,0,0,0.45)",
    muted2:    dark ? "rgba(255,255,255,0.25)"     : "rgba(0,0,0,0.3)",
    inputBg:   dark ? "rgba(255,255,255,0.04)"     : "rgba(0,0,0,0.04)",
    inputBdr:  dark ? "rgba(255,255,255,0.1)"      : "rgba(0,0,0,0.15)",
    closeBg:   dark ? "rgba(255,255,255,0.04)"     : "rgba(0,0,0,0.05)",
    closeClr:  dark ? "rgba(255,255,255,0.45)"     : "rgba(0,0,0,0.4)",
    rowBdr:    dark ? "rgba(255,255,255,0.04)"     : "rgba(0,0,0,0.06)",
    warnBg:    dark ? "rgba(239,68,68,0.05)"       : "rgba(239,68,68,0.06)",
    warnBdr:   dark ? "rgba(239,68,68,0.12)"       : "rgba(239,68,68,0.2)",
    warnText:  dark ? "rgba(255,255,255,0.4)"      : "rgba(0,0,0,0.5)",
    warnBold:  dark ? "rgba(255,255,255,0.65)"     : "rgba(0,0,0,0.75)",
    stepInact: dark ? "rgba(255,255,255,0.06)"     : "rgba(0,0,0,0.06)",
    stepLine:  dark ? "rgba(255,255,255,0.06)"     : "rgba(0,0,0,0.08)",
    slotBg:    dark ? "rgba(255,255,255,0.06)"     : "rgba(0,0,0,0.08)",
    scanLine:  dark
      ? "repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.12) 2px,rgba(0,0,0,0.12) 4px)"
      : "repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.03) 2px,rgba(0,0,0,0.03) 4px)",
  };
 
  const tournament = {
    name:    "PUBG GLOBAL CHAMPIONSHIP",
    season:  "SEASON 2026",
    prize:   "$250,000",
    date:    "April 12–20, 2026",
    slots:   { total: 64, filled: 57 },
    modes:   ["Solo", "Duo", "Squad"],
    regions: ["Asia", "Europe", "North America", "South America", "Middle East"],
  };
 
  const slotsLeft = tournament.slots.total - tournament.slots.filled;
  const fillPct   = (tournament.slots.filled / tournament.slots.total) * 100;
 
  /* particles */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    const pts = Array.from({ length: 40 }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      r: Math.random() * 1.2 + 0.3,
      vx: (Math.random() - 0.5) * 0.25, vy: -Math.random() * 0.3 - 0.05,
      a: Math.random() * 0.4 + 0.1,
    }));
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.forEach(p => {
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(250,204,21,${p.a})`; ctx.fill();
        p.x += p.vx; p.y += p.vy;
        if (p.y < 0) { p.y = canvas.height; p.x = Math.random() * canvas.width; }
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      });
      animRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, []);
 
  /* ESC close + body scroll lock */
  useEffect(() => {
    const h = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    document.body.style.overflow = "hidden"; // ← body scrollni bloklash
    return () => {
      window.removeEventListener("keydown", h);
      document.body.style.overflow = ""; // ← modal yopilganda qaytarish
    };
  }, [onClose]);
 
  const handleSubmit = () => {
    if (!teamName || !region || !mode || !agreed) return;
    setSubmitting(true);
    setTimeout(() => { setSubmitting(false); setStep(3); }, 1800);
  };
 
  const inputStyle = {
    width: "100%", boxSizing: "border-box",
    background: m.inputBg,
    border: `1px solid ${m.inputBdr}`,
    borderRadius: 7, padding: "11px 14px",
    fontSize: 13, color: m.text, outline: "none",
    fontFamily: "'Barlow Condensed', sans-serif",
    transition: "border-color 0.2s",
  };
 
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 2000,
        background: "rgba(0,0,0,0.92)",
        backdropFilter: "blur(10px)",
        display: "flex", alignItems: "flex-start", justifyContent: "center",
        overflowY: "auto",        /* ← scroll */
        padding: "1rem",
        animation: "backdropIn 0.25s ease",
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          position: "relative", width: "100%", maxWidth: 520,
          marginTop: "100px",
          marginBottom: "100px",
          background: m.bg,
          border: "1px solid rgba(250,204,21,0.2)",
          borderRadius: 14, overflow: "hidden",
          animation: "modalIn 0.3s cubic-bezier(.22,.68,0,1.2)",
        }}
      >
        {/* canvas bg */}
        <canvas ref={canvasRef} style={{
          position:"absolute", inset:0, width:"100%", height:"100%",
          pointerEvents:"none", zIndex:0,
        }} />
 
        {/* scanlines */}
        <div style={{
          position:"absolute", inset:0, zIndex:0, pointerEvents:"none",
          backgroundImage: m.scanLine,
        }} />
 
        {/* top glow bar */}
        <div style={{
          position:"absolute", top:0, left:0, right:0, height:3, zIndex:5,
          background:"linear-gradient(90deg,transparent,#facc15,#facc1555,transparent)",
        }} />
 
        {/* scan sweep */}
        <div style={{
          position:"absolute", left:0, right:0, height:60,
          background:"linear-gradient(180deg,transparent,rgba(250,204,21,0.03),transparent)",
          animation:"scanMove 3s linear infinite",
          zIndex:1, pointerEvents:"none",
        }} />
 
        {/* ── HEADER ── */}
        <div style={{
          position:"relative", zIndex:2,
          padding:"1.5rem 1.75rem 1.25rem",
          borderBottom:`1px solid ${m.border2}`,
          display:"flex", justifyContent:"space-between", alignItems:"flex-start",
        }}>
          <div>
            <div style={{
              fontSize:10, letterSpacing:"0.22em", color:"#facc15",
              textTransform:"uppercase", fontWeight:700, marginBottom:6,
              animation:"modalPulse 2.4s ease infinite",
            }}>
              ● LIVE REGISTRATION
            </div>
            <h2 style={{
              fontFamily:"'Bebas Neue', Impact, sans-serif",
              fontSize:28, color:m.text, margin:0, letterSpacing:"0.06em", lineHeight:1.1,
            }}>
              {tournament.name}
            </h2>
            <p style={{ fontSize:11, color:m.muted, margin:"4px 0 0", letterSpacing:"0.12em" }}>
              {tournament.season} · {tournament.date}
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              width:30, height:30, borderRadius:6,
              border:`1px solid ${m.border}`,
              background: m.closeBg,
              color: m.closeClr,
              fontSize:14, cursor:"pointer",
              display:"flex", alignItems:"center", justifyContent:"center",
              flexShrink:0, marginLeft:12,
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor="rgba(250,204,21,0.4)"; e.currentTarget.style.color="#facc15"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor=m.border; e.currentTarget.style.color=m.closeClr; }}
          >✕</button>
        </div>
 
        {/* ── PRIZE + SLOTS ── */}
        <div style={{
          position:"relative", zIndex:2,
          display:"grid", gridTemplateColumns:"1fr 1fr",
          borderBottom:`1px solid ${m.border2}`,
        }}>
          <div style={{ padding:"1rem 1.75rem", borderRight:`1px solid ${m.border2}` }}>
            <div style={{ fontSize:9, letterSpacing:"0.2em", color:m.muted, textTransform:"uppercase", marginBottom:4 }}>Prize Pool</div>
            <div style={{
              fontFamily:"'Bebas Neue', Impact, sans-serif",
              fontSize:30, color:"#facc15", lineHeight:1,
              textShadow:"0 0 20px rgba(250,204,21,0.4)",
            }}>{tournament.prize}</div>
          </div>
          <div style={{ padding:"1rem 1.75rem" }}>
            <div style={{ fontSize:9, letterSpacing:"0.2em", color:m.muted, textTransform:"uppercase", marginBottom:6 }}>
              Slots — {slotsLeft} qoldi
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              <div style={{ flex:1, height:5, background:m.slotBg, borderRadius:3 }}>
                <div style={{
                  width:`${fillPct}%`, height:"100%", borderRadius:3,
                  background: slotsLeft<=5
                    ? "linear-gradient(90deg,#ef444466,#ef4444)"
                    : "linear-gradient(90deg,#facc1566,#facc15)",
                  transition:"width 1s ease",
                }} />
              </div>
              <span style={{ fontSize:11, fontWeight:700, color: slotsLeft<=5?"#ef4444":"#facc15" }}>
                {tournament.slots.filled}/{tournament.slots.total}
              </span>
            </div>
          </div>
        </div>
 
        {/* ── STEP INDICATOR ── */}
        {step < 3 && (
          <div style={{
            position:"relative", zIndex:2,
            display:"flex", alignItems:"center",
            padding:"1rem 1.75rem 0",
          }}>
            {[1,2].map((s,i) => (
              <div key={s} style={{ display:"flex", alignItems:"center", flex: i<1?"none":1 }}>
                <div style={{
                  width:26, height:26, borderRadius:6,
                  background: step>=s ? "#facc15" : m.stepInact,
                  border:`1px solid ${step>=s?"#facc15":m.border}`,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  fontSize:10, fontWeight:800,
                  color: step>=s?"#000":m.muted2,
                  transition:"all 0.3s", flexShrink:0,
                }}>{s}</div>
                {i<1 && (
                  <div style={{
                    flex:1, height:1, margin:"0 8px",
                    background: step>1?"#facc1555":m.stepLine,
                    transition:"background 0.3s",
                  }} />
                )}
              </div>
            ))}
            <div style={{ flex:1 }} />
            <span style={{ fontSize:10, color:m.muted2, letterSpacing:"0.1em" }}>
              {step===1 ? "TURNIR MA'LUMOTLARI" : "RO'YXATDAN O'TISH"}
            </span>
          </div>
        )}
 
        {/* ── STEP 1 ── */}
        {step===1 && (
          <div style={{ position:"relative", zIndex:2, padding:"1.25rem 1.75rem 1.75rem" }}>
            <div style={{
              background:"rgba(250,204,21,0.04)", border:"1px solid rgba(250,204,21,0.1)",
              borderRadius:10, padding:"1.25rem", marginBottom:"1.25rem",
            }}>
              {[
                ["📅","Sana",tournament.date],
                ["🗺","Format","Squad · TPP · 6 matches"],
                ["💰","Mukofot",tournament.prize+" prize pool"],
                ["🌍","Mintaqalar",tournament.regions.length+" region qabul qilinadi"],
              ].map(([icon,label,val]) => (
                <div key={label} style={{
                  display:"flex", justifyContent:"space-between", alignItems:"center",
                  padding:"0.55rem 0", borderBottom:`1px solid ${m.rowBdr}`,
                }}>
                  <span style={{ fontSize:12, color:m.muted }}>{icon} {label}</span>
                  <span style={{ fontSize:12, color:m.text, fontWeight:600 }}>{val}</span>
                </div>
              ))}
            </div>
            <div style={{
              background: m.warnBg, border:`1px solid ${m.warnBdr}`,
              borderRadius:8, padding:"0.9rem 1.1rem", marginBottom:"1.5rem",
            }}>
              <p style={{ fontSize:11, color:m.warnText, margin:0, lineHeight:1.7 }}>
                ⚠ Qatnashish uchun <b style={{ color:m.warnBold }}>Gold tier</b> yoki yuqori bo'lish talab etiladi.
                Cheat yoki ban bo'lgan akkauntlar avtomatik diskvalifikatsiya qilinadi.
              </p>
            </div>
            <button
              onClick={() => setStep(2)}
              style={{
                width:"100%", padding:"13px 0",
                background:"#facc15", border:"none", borderRadius:8,
                fontFamily:"'Barlow Condensed', sans-serif",
                fontSize:13, fontWeight:800, letterSpacing:"0.2em",
                textTransform:"uppercase", color:"#000", cursor:"pointer",
                transition:"all 0.2s",
              }}
              onMouseEnter={e => { e.currentTarget.style.background="#fde047"; e.currentTarget.style.boxShadow="0 8px 24px rgba(250,204,21,0.3)"; e.currentTarget.style.transform="translateY(-1px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background="#facc15"; e.currentTarget.style.boxShadow="none"; e.currentTarget.style.transform="translateY(0)"; }}
            >
              Davom etish →
            </button>
          </div>
        )}
 
        {/* ── STEP 2 ── */}
        {step===2 && (
          <div style={{ position:"relative", zIndex:2, padding:"1.25rem 1.75rem 1.75rem" }}>
            {/* Team name */}
            <div style={{ marginBottom:"1rem" }}>
              <label style={{ fontSize:10, letterSpacing:"0.18em", color:m.muted, textTransform:"uppercase", display:"block", marginBottom:7 }}>
                Jamoa nomi
              </label>
              <input
                value={teamName}
                onChange={e => setTeamName(e.target.value)}
                placeholder="e.g. Ghost Squad"
                maxLength={24}
                style={inputStyle}
                onFocus={e => e.target.style.borderColor="rgba(250,204,21,0.45)"}
                onBlur={e  => e.target.style.borderColor=m.inputBdr}
              />
            </div>
 
            {/* Mode */}
            <div style={{ marginBottom:"1rem" }}>
              <label style={{ fontSize:10, letterSpacing:"0.18em", color:m.muted, textTransform:"uppercase", display:"block", marginBottom:7 }}>
                O'yin rejimi
              </label>
              <div style={{ display:"flex", gap:7 }}>
                {tournament.modes.map(md => (
                  <button key={md} onClick={() => setMode(md)} style={{
                    flex:1, padding:"9px 0",
                    background: mode===md ? "rgba(250,204,21,0.12)" : m.bg2,
                    border:`1px solid ${mode===md?"rgba(250,204,21,0.45)":m.border}`,
                    borderRadius:7, color: mode===md?"#facc15":m.muted,
                    fontSize:12, fontWeight:700, letterSpacing:"0.05em",
                    cursor:"pointer", transition:"all 0.2s",
                    fontFamily:"'Barlow Condensed', sans-serif",
                  }}>{md}</button>
                ))}
              </div>
            </div>
 
            {/* Region */}
            <div style={{ marginBottom:"1.25rem" }}>
              <label style={{ fontSize:10, letterSpacing:"0.18em", color:m.muted, textTransform:"uppercase", display:"block", marginBottom:7 }}>
                Mintaqa
              </label>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:7 }}>
                {tournament.regions.map(r => (
                  <button key={r} onClick={() => setRegion(r)} style={{
                    padding:"9px 12px", textAlign:"left",
                    background: region===r ? "rgba(250,204,21,0.1)" : m.bg3,
                    border:`1px solid ${region===r?"rgba(250,204,21,0.4)":m.border}`,
                    borderRadius:7,
                    color: region===r?"#facc15":m.muted,
                    fontSize:11, fontWeight:600, letterSpacing:"0.04em",
                    cursor:"pointer", transition:"all 0.2s",
                    display:"flex", alignItems:"center", gap:7,
                    fontFamily:"'Barlow Condensed', sans-serif",
                  }}>
                    <span style={{
                      width:6, height:6, borderRadius:"50%", flexShrink:0,
                      background: region===r?"#facc15":m.muted,
                      transition:"background 0.2s",
                    }} />
                    {r}
                  </button>
                ))}
              </div>
            </div>
 
            {/* Agree */}
            <label style={{ display:"flex", alignItems:"flex-start", gap:10, cursor:"pointer", marginBottom:"1.5rem" }}>
              <div
                onClick={() => setAgreed(a => !a)}
                style={{
                  width:16, height:16, borderRadius:4, flexShrink:0, marginTop:1,
                  background: agreed?"#facc15":m.bg2,
                  border:`1px solid ${agreed?"#facc15":m.border}`,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  transition:"all 0.2s", cursor:"pointer",
                }}
              >
                {agreed && <span style={{ fontSize:9, color:"#000", fontWeight:900 }}>✓</span>}
              </div>
              <span style={{ fontSize:11, color:m.muted, lineHeight:1.6 }}>
                Turnir qoidalari va shartlariga roziman. Barcha qarorlar tashkilotchilar tomonidan qabul qilinadi.
              </span>
            </label>
 
            {/* Buttons */}
            <div style={{ display:"flex", gap:8 }}>
              <button
                onClick={() => setStep(1)}
                style={{
                  padding:"12px 20px",
                  background: m.bg2,
                  border:`1px solid ${m.border}`,
                  borderRadius:7, color:m.muted,
                  fontSize:12, fontWeight:700, cursor:"pointer",
                  fontFamily:"'Barlow Condensed', sans-serif", letterSpacing:"0.1em",
                }}
              >← Orqaga</button>
              <button
                onClick={handleSubmit}
                disabled={!teamName||!region||!mode||!agreed||submitting}
                style={{
                  flex:1, padding:"12px 0",
                  background: (!teamName||!region||!mode||!agreed)
                    ? "rgba(250,204,21,0.2)"
                    : submitting ? "rgba(250,204,21,0.6)" : "#facc15",
                  border:"none", borderRadius:7,
                  fontFamily:"'Barlow Condensed', sans-serif",
                  fontSize:13, fontWeight:800, letterSpacing:"0.2em",
                  textTransform:"uppercase",
                  color:(!teamName||!region||!mode||!agreed)?"rgba(0,0,0,0.35)":"#000",
                  cursor:(!teamName||!region||!mode||!agreed)?"not-allowed":"pointer",
                  transition:"all 0.2s", position:"relative", overflow:"hidden",
                }}
              >
                {submitting ? (
                  <span style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
                    <span style={{
                      width:14, height:14, border:"2px solid #00000033",
                      borderTopColor:"#000", borderRadius:"50%",
                      display:"inline-block", animation:"modalSpin 0.7s linear infinite",
                    }} />
                    Yuklanmoqda...
                  </span>
                ) : "⚔ Ro'yxatdan O'tish"}
              </button>
            </div>
          </div>
        )}
 
        {/* ── STEP 3: Success ── */}
        {step===3 && (
          <div style={{ position:"relative", zIndex:2, padding:"2.5rem 1.75rem 2rem", textAlign:"center" }}>
            <div style={{
              width:72, height:72, borderRadius:"50%",
              background:"rgba(250,204,21,0.1)",
              border:"2px solid rgba(250,204,21,0.3)",
              display:"flex", alignItems:"center", justifyContent:"center",
              fontSize:34, margin:"0 auto 1.25rem",
              boxShadow:"0 0 40px rgba(250,204,21,0.15)",
              animation:"modalGlow 2s ease infinite",
            }}>🏆</div>
            <h3 style={{
              fontFamily:"'Bebas Neue', Impact, sans-serif",
              fontSize:28, color:"#facc15", margin:"0 0 8px", letterSpacing:"0.06em",
              textShadow:"0 0 20px rgba(250,204,21,0.4)",
            }}>Tabriklaymiz!</h3>
            <p style={{ fontSize:13, color:"rgba(255,255,255,0.5)", margin:"0 0 1.75rem", lineHeight:1.6 }}>
              <b style={{ color:"#fff" }}>{teamName}</b> jamoasi turnirga muvaffaqiyatli ro'yxatdan o'tdi.
            </p>
            <div style={{
              background: m.bg2, border:`1px solid ${m.border2}`,
              borderRadius:10, padding:"1rem 1.25rem", marginBottom:"1.5rem", textAlign:"left",
            }}>
              {[["Jamoa",teamName],["Rejim",mode],["Mintaqa",region],["Holat","✅ Tasdiqlandi"]].map(([k,v]) => (
                <div key={k} style={{
                  display:"flex", justifyContent:"space-between",
                  padding:"0.45rem 0", borderBottom:`1px solid ${m.rowBdr}`,
                }}>
                  <span style={{ fontSize:11, color:m.muted }}>{k}</span>
                  <span style={{ fontSize:11, color:m.text, fontWeight:600 }}>{v}</span>
                </div>
              ))}
            </div>
            <button
              onClick={onClose}
              style={{
                width:"100%", padding:"12px 0",
                background:"rgba(250,204,21,0.1)",
                border:"1px solid rgba(250,204,21,0.25)",
                borderRadius:7, color:"#facc15",
                fontSize:12, fontWeight:800,
                letterSpacing:"0.18em", textTransform:"uppercase",
                cursor:"pointer", fontFamily:"'Barlow Condensed', sans-serif",
                transition:"all 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.background="rgba(250,204,21,0.18)"}
              onMouseLeave={e => e.currentTarget.style.background="rgba(250,204,21,0.1)"}
            >Yopish</button>
          </div>
        )}
      </div>
    </div>
  );
}
 
/* ═══════════════════════════════════════════════════════════
   HOME PAGE
═══════════════════════════════════════════════════════════ */
export default function Home() {
  const { dark }       = useTheme();
  const { t }          = useLang();
  const navigate       = useNavigate();
  const [slide, setSlide]     = useState(0);
  const [entered, setEntered] = useState(false);
  const [modalOpen, setModalOpen] = useState(false); // ← NEW
 
  useEffect(() => {
    setEntered(true);
    const iv = setInterval(() => setSlide(s => (s + 1) % slides.length), 5500);
    return () => clearInterval(iv);
  }, []);
 
  const c = {
    bg:     dark ? "#0a0a0a" : "#f8f4ee",
    text:   dark ? "#fff"    : "#111",
    muted:  dark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)",
    card:   dark ? "rgba(255,255,255,0.028)" : "rgba(0,0,0,0.03)",
    border: dark ? "rgba(255,255,255,0.07)"  : "rgba(0,0,0,0.08)",
  };
 
  return (
    <div style={{ background: c.bg }}>
 
      {/* ── HERO ── */}
      <section style={{
        minHeight: "100vh", position: "relative", overflow: "hidden",
        display: "flex", alignItems: "center",
        background: dark ? slides[slide].bg : "linear-gradient(135deg, #f8f4ee 0%, #e8e0d0 100%)",
        transition: "background 1.2s ease",
      }}>
        {/* Grid texture */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `linear-gradient(${dark?"rgba(255,255,255,0.018)":"rgba(0,0,0,0.04)"} 1px, transparent 1px),
                            linear-gradient(90deg, ${dark?"rgba(255,255,255,0.018)":"rgba(0,0,0,0.04)"} 1px, transparent 1px)`,
          backgroundSize: "56px 56px", pointerEvents: "none",
        }} />
 
        {/* Left accent bar */}
        <div style={{
          position: "absolute", left: 0, top: 0, bottom: 0, width: 4,
          background: "linear-gradient(180deg, transparent, #facc15, transparent)",
        }} />
 
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "8rem 1.5rem 4rem", position: "relative", width: "100%" }}>
          <div style={{
            maxWidth: 680,
            opacity: entered ? 1 : 0,
            transform: entered ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.8s ease, transform 0.8s ease",
          }}>
            {/* Season badge */}
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "rgba(250,204,21,0.1)", border: "1px solid rgba(250,204,21,0.3)",
              borderRadius: 4, padding: "5px 14px", marginBottom: "1.5rem",
            }}>
              <span style={{ width:6, height:6, borderRadius:"50%", background:"#facc15", animation:"pulse 2s infinite", display:"inline-block" }} />
              <span style={{ fontSize:11, color:"#facc15", fontWeight:700, letterSpacing:"0.15em", textTransform:"uppercase" }}>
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
 
              {/* ── PRIMARY CTA — opens modal ── */}
              <button
                onClick={() => setModalOpen(true)}
                style={{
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
 
              <button
                onClick={() => navigate("/VideoModal")}
                style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                background: "transparent",
                border: `1px solid ${dark?"rgba(255,255,255,0.2)":"rgba(0,0,0,0.2)"}`,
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
                  padding: "0 2rem 0 0", marginRight: "2rem",
                  borderRight: i < arr.length-1 ? `1px solid ${c.border}` : "none",
                  marginBottom: "1rem",
                }}>
                  <div style={{ fontSize:28, fontWeight:800, color:c.text, lineHeight:1 }}>{s.val}</div>
                  <div style={{ fontSize:12, color:c.muted, marginTop:4, letterSpacing:"0.05em" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
 
        {/* Slide dots */}
        <div style={{ position:"absolute", bottom:28, right:"1.5rem", display:"flex", gap:8 }}>
          {slides.map((_,i) => (
            <button key={i} onClick={() => setSlide(i)} style={{
              height:7, width: i===slide?22:7, borderRadius:4,
              background: i===slide?"#facc15":(dark?"rgba(255,255,255,0.22)":"rgba(0,0,0,0.2)"),
              border:"none", cursor:"pointer", padding:0, transition:"all 0.3s",
            }} />
          ))}
        </div>
      </section>
 
      {/* ── NEWS ── */}
      <section style={{ padding:"5rem 1.5rem", background: dark?"#0d0d0d":"#f0ebe0" }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom:"2.5rem", flexWrap:"wrap", gap:12 }}>
            <div>
              <p style={{ fontSize:11, color:"#facc15", letterSpacing:"0.15em", textTransform:"uppercase", margin:"0 0 8px" }}>
                {t("news.label")}
              </p>
              <h2 style={{ fontFamily:"'Bebas Neue', Impact, sans-serif", fontSize:48, color:c.text, margin:0, letterSpacing:"0.05em" }}>
                {t("news.title")}
              </h2>
            </div>
            <button style={{
              background:"transparent", border:"1px solid rgba(250,204,21,0.4)",
              borderRadius:4, padding:"8px 18px", fontSize:11, color:"#facc15",
              cursor:"pointer", letterSpacing:"0.08em", textTransform:"uppercase", fontWeight:700,
            }}>
              {t("news.viewAll")} ›
            </button>
          </div>
 
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))", gap:14 }}>
            {newsData.map(item => {
              const cs = catStyle[item.catKey];
              return (
                <article key={item.id} style={{
                  background:c.card, border:`1px solid ${c.border}`,
                  borderRadius:8, padding:"1.25rem", cursor:"pointer",
                  transition:"all 0.25s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.background=dark?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.05)"; e.currentTarget.style.transform="translateY(-2px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background=c.card; e.currentTarget.style.transform="translateY(0)"; }}
                >
                  <div style={{ display:"inline-block", background:cs.bg, border:`1px solid ${cs.border}`, borderRadius:4, padding:"3px 10px", fontSize:11, color:cs.text, fontWeight:700, letterSpacing:"0.08em", marginBottom:10 }}>
                    {item.cat}
                  </div>
                  <h3 style={{ fontSize:14, fontWeight:600, color:c.text, lineHeight:1.45, marginBottom:12 }}>{item.title}</h3>
                  <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:c.muted }}>
                    <span>{item.date}</span><span>{item.time} read</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
 
      {/* ── MODAL ── */}
      {modalOpen && <TournamentJoinModal onClose={() => setModalOpen(false)} />}
 
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow+Condensed:wght@400;600;700;800&display=swap');
        @keyframes pulse       { 0%,100%{opacity:1}  50%{opacity:0.35} }
        @keyframes backdropIn  { from{opacity:0}      to{opacity:1}     }
        @keyframes modalIn     { from{opacity:0;transform:scale(0.92) translateY(20px)} to{opacity:1;transform:scale(1) translateY(0)} }
        @keyframes scanMove    { 0%{transform:translateY(-100%)} 100%{transform:translateY(400%)} }
        @keyframes modalPulse  { 0%,100%{opacity:.6} 50%{opacity:1} }
        @keyframes modalGlow   { 0%,100%{box-shadow:0 0 12px rgba(250,204,21,0.15)} 50%{box-shadow:0 0 28px rgba(250,204,21,0.35)} }
        @keyframes modalSpin   { to{transform:rotate(360deg)} }
      `}</style>
    </div>
  );
}