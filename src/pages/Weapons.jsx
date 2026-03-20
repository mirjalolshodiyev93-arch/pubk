import { useState, useEffect, useRef } from "react";
import { useTheme, useLang } from "../context/AppContext";
 
const weapons = [
  {
    id: 1,
    name: "M416",
    category: "AR",
    damage: 43,
    range: 70,
    stability: 75,
    fireRate: 80,
    ammo: "5.56mm",
    image: "https://m.media-amazon.com/images/I/41rX2UV-gfL._AC_UF1000,1000_QL80_.jpg",
  },
  {
    id: 2,
    name: "AWM",
    category: "Sniper",
    damage: 100,
    range: 100,
    stability: 40,
    fireRate: 15,
    ammo: ".300 Magnum",
    image: "https://static.wikia.nocookie.net/pubg/images/f/f8/Item_weapon_AWM_C_01.png/revision/latest/scale-to-width-down/200?cb=20180302134007",
  },
  {
    id: 3,
    name: "AKM",
    category: "AR",
    damage: 50,
    range: 60,
    stability: 50,
    fireRate: 70,
    ammo: "7.62mm",
    image: "https://static.wikia.nocookie.net/pubg/images/5/5e/Item_weapon_AKM_C_01.png/revision/latest/scale-to-width-down/200?cb=20180302133928",
  },
  {
    id: 4,
    name: "Kar98k",
    category: "Sniper",
    damage: 88,
    range: 90,
    stability: 45,
    fireRate: 20,
    ammo: "7.62mm",
    image: "https://static.wikia.nocookie.net/pubg/images/2/2d/Item_weapon_Kar98k_C_01.png/revision/latest/scale-to-width-down/200?cb=20180302134020",
  },
  {
    id: 5,
    name: "UMP45",
    category: "SMG",
    damage: 39,
    range: 40,
    stability: 80,
    fireRate: 75,
    ammo: ".45 ACP",
    image: "https://static.wikia.nocookie.net/pubg/images/0/08/Item_weapon_UMP_C_01.png/revision/latest/scale-to-width-down/200?cb=20180302134153",
  },
  {
    id: 6,
    name: "Pan",
    category: "Melee",
    damage: 90,
    range: 5,
    stability: 100,
    fireRate: 30,
    ammo: "None",
    image: "https://static.wikia.nocookie.net/pubg/images/4/47/Item_weapon_Pan_C_01.png/revision/latest/scale-to-width-down/200?cb=20180302134047",
  },
  {
    id: 7,
    name: "M249",
    category: "LMG",
    damage: 45,
    range: 65,
    stability: 55,
    fireRate: 95,
    ammo: "5.56mm",
    image: "https://static.wikia.nocookie.net/pubg/images/7/74/Item_weapon_M249_C_01.png/revision/latest/scale-to-width-down/200?cb=20180302134032",
  },
  {
    id: 8,
    name: "S686",
    category: "Shotgun",
    damage: 95,
    range: 15,
    stability: 70,
    fireRate: 20,
    ammo: "12 Gauge",
    image: "https://static.wikia.nocookie.net/pubg/images/6/60/Item_weapon_S686_C_01.png/revision/latest/scale-to-width-down/200?cb=20180302134102",
  },
];
 
const catColors = {
  AR:      "#facc15",
  Sniper:  "#ef4444",
  SMG:     "#3b82f6",
  LMG:     "#a855f7",
  Shotgun: "#f97316",
  Melee:   "#22c55e",
};
const categories = ["All", "AR", "Sniper", "SMG", "LMG", "Shotgun", "Melee"];
const statColors = {
  damage:    "#ef4444",
  range:     "#3b82f6",
  stability: "#22c55e",
  fireRate:  "#facc15",
};
 
function AnimatedBar({ value, color }) {
  const [w, setW] = useState(0);
  const ref = useRef(null);
 
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setW(value); },
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [value]);
 
  return (
    <div ref={ref} style={{ height: 3, background: "rgba(255,255,255,0.08)", borderRadius: 2 }}>
      <div style={{
        height: "100%",
        width: `${w}%`,
        background: `linear-gradient(90deg, ${color}66, ${color})`,
        borderRadius: 2,
        transition: "width 0.7s ease",
      }} />
    </div>
  );
}
 
// ── Weapon image with fallback ──────────────────────────────
function WeaponImage({ src, name, accentColor }) {
  const [loaded, setLoaded] = useState(false);
  const [error,  setError]  = useState(false);
 
  return (
    <div style={{
      position: "absolute",
      inset: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
    }}>
      {/* Dark gradient overlay — always visible */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: `
          radial-gradient(ellipse at center, ${accentColor}18 0%, transparent 70%),
          linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.55) 100%)
        `,
        zIndex: 1,
      }} />
 
      {/* Actual weapon image */}
      {!error ? (
        <img
          src={src}
          alt={name}
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          style={{
            maxWidth: "80%",
            maxHeight: "80%",
            objectFit: "contain",
            position: "relative",
            zIndex: 2,
            opacity: loaded ? 1 : 0,
            transition: "opacity 0.4s ease",
            filter: "drop-shadow(0 4px 16px rgba(0,0,0,0.7))",
            transform: "scale(1.05)",
          }}
        />
      ) : (
        // Fallback: styled text name when image fails to load
        <span style={{
          fontFamily: "'Bebas Neue', Impact, sans-serif",
          fontSize: 28,
          color: accentColor,
          letterSpacing: "0.1em",
          opacity: 0.6,
          position: "relative",
          zIndex: 2,
        }}>
          {name}
        </span>
      )}
 
      {/* Skeleton shimmer while loading */}
      {!loaded && !error && (
        <div style={{
          position: "absolute",
          inset: 0,
          zIndex: 3,
          background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.04) 50%, transparent 100%)",
          backgroundSize: "200% 100%",
          animation: "shimmer 1.4s infinite",
        }} />
      )}
    </div>
  );
}
 
export default function Weapons() {
  const { dark } = useTheme();
  const { t }    = useLang();
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [sel,    setSel]    = useState(null);
 
  const c = {
    bg:     dark ? "#0a0a0a" : "#f8f4ee",
    card:   dark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.03)",
    border: dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.08)",
    text:   dark ? "#fff"    : "#111",
    muted:  dark ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.45)",
    input:  dark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)",
    modal:  dark ? "#0f0f0f" : "#fff",
    imgBg:  dark ? "#111"    : "#e8e3d8",
  };
 
  const filtered = weapons.filter(w =>
    (filter === "All" || w.category === filter) &&
    w.name.toLowerCase().includes(search.toLowerCase())
  );
 
  return (
    <section style={{ background: c.bg, minHeight: "100vh", padding: "7rem 1.5rem 5rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
 
        {/* Header */}
        <div style={{ marginBottom: "2.5rem" }}>
          <p style={{ fontSize: 11, color: "#facc15", letterSpacing: "0.15em", textTransform: "uppercase", margin: "0 0 8px" }}>
            {t("weapons.label")}
          </p>
          <h2 style={{ fontFamily: "'Bebas Neue', Impact, sans-serif", fontSize: 52, color: c.text, margin: 0, letterSpacing: "0.05em" }}>
            {t("weapons.title")}
          </h2>
        </div>
 
        {/* Controls */}
        <div style={{ display: "flex", gap: 10, marginBottom: "1.5rem", flexWrap: "wrap", alignItems: "center" }}>
          <div style={{ position: "relative", flex: "1 1 200px" }}>
            <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: c.muted, fontSize: 14, pointerEvents: "none" }}>
              🔍
            </span>
            <input
              type="text"
              placeholder={t("weapons.searchPh")}
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{
                width: "100%",
                boxSizing: "border-box",
                background: c.input,
                border: `1px solid ${c.border}`,
                borderRadius: 7,
                padding: "10px 14px 10px 36px",
                fontSize: 13,
                color: c.text,
                outline: "none",
                transition: "border-color 0.2s",
              }}
              onFocus={e => e.target.style.borderColor = "#facc15"}
              onBlur={e  => e.target.style.borderColor = c.border}
            />
          </div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                style={{
                  background: filter === cat ? "rgba(250,204,21,0.13)" : c.input,
                  border: `1px solid ${filter === cat ? "rgba(250,204,21,0.45)" : c.border}`,
                  borderRadius: 5,
                  padding: "7px 13px",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.07em",
                  textTransform: "uppercase",
                  color: filter === cat ? "#facc15" : c.muted,
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
 
        <p style={{ fontSize: 12, color: c.muted, marginBottom: "1.5rem" }}>
          {filtered.length} weapon{filtered.length !== 1 ? "s" : ""} found
        </p>
 
        {/* Cards grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: 14 }}>
          {filtered.map(w => {
            const wc = catColors[w.category] || "#facc15";
            return (
              <div
                key={w.id}
                onClick={() => setSel(w)}
                style={{
                  background: c.card,
                  border: `1px solid ${c.border}`,
                  borderRadius: 8,
                  overflow: "hidden",
                  cursor: "pointer",
                  transition: "all 0.25s",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = wc + "66";
                  e.currentTarget.style.transform = "translateY(-3px)";
                  e.currentTarget.style.boxShadow = `0 12px 32px ${wc}14`;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = c.border;
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {/* ── Image area (replaces emoji) ── */}
                <div style={{
                  height: 150,
                  position: "relative",
                  background: c.imgBg,
                  borderBottom: `1px solid ${wc}22`,
                }}>
                  <WeaponImage src={w.image} name={w.name} accentColor={wc} />
 
                  {/* Category badge */}
                  <div style={{
                    position: "absolute",
                    top: 10,
                    right: 10,
                    zIndex: 10,
                    background: "rgba(0,0,0,0.65)",
                    backdropFilter: "blur(6px)",
                    border: `1px solid ${wc}55`,
                    borderRadius: 4,
                    padding: "3px 8px",
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: "0.09em",
                    color: wc,
                    textTransform: "uppercase",
                  }}>
                    {w.category}
                  </div>
                </div>
 
                {/* Card body */}
                <div style={{ padding: "1rem" }}>
                  <div style={{ fontSize: 17, fontWeight: 700, color: c.text, marginBottom: 2 }}>
                    {w.name}
                  </div>
                  <div style={{ fontSize: 11, color: c.muted, letterSpacing: "0.05em", marginBottom: 12 }}>
                    {w.ammo}
                  </div>
                  {[
                    ["damage",    t("weapons.damage")],
                    ["range",     t("weapons.range")],
                    ["stability", t("weapons.stability")],
                    ["fireRate",  t("weapons.fireRate")],
                  ].map(([key, label]) => (
                    <div key={key} style={{ marginBottom: 7 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                        <span style={{ fontSize: 10, color: c.muted, textTransform: "uppercase", letterSpacing: "0.08em" }}>
                          {label}
                        </span>
                        <span style={{ fontSize: 10, fontWeight: 700, color: statColors[key] }}>
                          {w[key]}
                        </span>
                      </div>
                      <AnimatedBar value={w[key]} color={statColors[key]} />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
 
      {/* ── Detail Modal ── */}
      {sel && (
        <div
          onClick={() => setSel(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.88)",
            backdropFilter: "blur(8px)",
            zIndex: 1100,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1rem",
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: c.modal,
              border: `1px solid ${(catColors[sel.category] || "#facc15")}33`,
              borderRadius: 14,
              padding: "2rem",
              maxWidth: 440,
              width: "100%",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Top accent bar */}
            <div style={{
              position: "absolute",
              top: 0, left: 0, right: 0,
              height: 3,
              background: `linear-gradient(90deg, ${catColors[sel.category] || "#facc15"}, ${catColors[sel.category] || "#facc15"}55)`,
            }} />
 
            {/* Close button */}
            <button
              onClick={() => setSel(null)}
              style={{
                position: "absolute",
                top: 14,
                right: 14,
                background: c.input,
                border: "none",
                borderRadius: 6,
                width: 28,
                height: 28,
                cursor: "pointer",
                color: c.muted,
                fontSize: 14,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 10,
              }}
            >
              ✕
            </button>
 
            {/* Modal image */}
            <div style={{
              height: 180,
              position: "relative",
              background: c.imgBg,
              borderRadius: 8,
              overflow: "hidden",
              marginBottom: "1.25rem",
            }}>
              <WeaponImage src={sel.image} name={sel.name} accentColor={catColors[sel.category] || "#facc15"} />
            </div>
 
            {/* Name + meta */}
            <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
              <h2 style={{ fontSize: 28, fontWeight: 800, color: c.text, margin: "0 0 4px" }}>
                {sel.name}
              </h2>
              <p style={{ fontSize: 12, color: catColors[sel.category] || "#facc15", letterSpacing: "0.08em", margin: 0 }}>
                {sel.category} · {sel.ammo}
              </p>
            </div>
 
            {/* Stats */}
            <div style={{ borderTop: `1px solid ${c.border}`, paddingTop: "1.5rem" }}>
              {[
                ["damage",    t("weapons.damage"),    "#ef4444"],
                ["range",     t("weapons.range"),     "#3b82f6"],
                ["stability", t("weapons.stability"), "#22c55e"],
                ["fireRate",  t("weapons.fireRate"),  "#facc15"],
              ].map(([key, label, col]) => (
                <div key={key} style={{ marginBottom: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontSize: 13, color: c.muted, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                      {label}
                    </span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: col }}>
                      {sel[key]}/100
                    </span>
                  </div>
                  <div style={{ height: 4, background: c.border, borderRadius: 2 }}>
                    <div style={{
                      height: "100%",
                      width: `${sel[key]}%`,
                      background: `linear-gradient(90deg, ${col}66, ${col})`,
                      borderRadius: 2,
                      transition: "width 0.6s ease",
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
 
      <style>{`
        @keyframes shimmer {
          0%   { background-position: -200% 0; }
          100% { background-position:  200% 0; }
        }
      `}</style>
    </section>
  );
}