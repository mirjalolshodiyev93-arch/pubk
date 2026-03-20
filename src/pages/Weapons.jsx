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
    image: "https://photo.weaponsystems.net/image/s-carousel/n-fa_sr_aw_v3.jpg/--/img/ws/fa_sr_aw_v3.jpg",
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
    image: "https://strzelnicabojowa.pl/uploads/guns/AKM-20160430-WEB-WIDE_v2.JPG",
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
    image: "https://upload.wikimedia.org/wikipedia/commons/e/ea/Kar_98K_AM021488_noBG.png",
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
    image: "https://www.battlefieldvegas.com/wp-content/uploads/sites/1507/2018/06/HK-UMP-45-SMG.jpg",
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
    image: "https://wstatic-prod.pubg.com/web/live/static/game-info/weapons/images/viewer/img-weapons-pan.webp",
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
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTszNxBnV-CCh42aCQ8O4Px8OhOP3PmnvJ5fg&s",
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
    image: "https://assets.basspro.com/image/list/fn_select:jq:first(.%5B%5D%7Cselect(.public_id%20%7C%20endswith(%22main%22)))/4803205.json",
  },
  {
    id: 9,
    name: "SCAR-L",
    category: "AR",
    damage: 43,
    range: 68,
    stability: 78,
    fireRate: 75,
    ammo: "5.56mm",
    image: "https://s.alicdn.com/@sc04/kf/H663fea63a3d244a38dccaa130aefb8fbM/For-Mould-King-14015-SCAR-Rifle-Gun-Toy-Building-Block-Model-1369PCS-Military-Serie-Technical-Educational-Toy-Festival-Gift.jpg",
  },
  {
    id: 10,
    name: "M24",
    category: "Sniper",
    damage: 85,
    range: 88,
    stability: 50,
    fireRate: 25,
    ammo: "7.62mm",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWSHPaOepgzEpFQGLs_HX1rInk1l4eDy0obw&s",
  },
  {
    id: 11,
    name: "Vector",
    category: "SMG",
    damage: 31,
    range: 30,
    stability: 85,
    fireRate: 97,
    ammo: ".45 ACP",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/KRISS_Vector_CRB_Gen2.jpg/1200px-KRISS_Vector_CRB_Gen2.jpg",
  },
  {
    id: 12,
    name: "DP-28",
    category: "LMG",
    damage: 51,
    range: 70,
    stability: 60,
    fireRate: 65,
    ammo: "7.62mm",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/DP_machine_gun_2.jpg/1200px-DP_machine_gun_2.jpg",
  },
  {
    id: 13,
    name: "S12K",
    category: "Shotgun",
    damage: 80,
    range: 18,
    stability: 60,
    fireRate: 45,
    ammo: "12 Gauge",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Saiga-12.jpg/1200px-Saiga-12.jpg",
  },
  {
    id: 14,
    name: "Mini 14",
    category: "Sniper",
    damage: 46,
    range: 80,
    stability: 65,
    fireRate: 55,
    ammo: "5.56mm",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Ruger_Mini-14.jpg/1200px-Ruger_Mini-14.jpg",
  },
  {
    id: 15,
    name: "Crossbow",
    category: "Sniper",
    damage: 85,
    range: 55,
    stability: 30,
    fireRate: 8,
    ammo: "Bolt",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Crossbow_-_Vienna_-_Museum_of_Military_History_%28Heeresgeschichtliches_Museum%29.jpg/800px-Crossbow_-_Vienna_-_Museum_of_Military_History_%28Heeresgeschichtliches_Museum%29.jpg",
  },
  {
    id: 16,
    name: "Tommy Gun",
    category: "SMG",
    damage: 40,
    range: 35,
    stability: 65,
    fireRate: 90,
    ammo: ".45 ACP",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/M1928A1_Thompson.jpg/1200px-M1928A1_Thompson.jpg",
  },
  {
    id: 17,
    name: "Win94",
    category: "Sniper",
    damage: 66,
    range: 75,
    stability: 55,
    fireRate: 22,
    ammo: ".45 ACP",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Winchester_Model_1894.jpg/1200px-Winchester_Model_1894.jpg",
  },
  {
    id: 18,
    name: "Groza",
    category: "AR",
    damage: 47,
    range: 58,
    stability: 62,
    fireRate: 88,
    ammo: "7.62mm",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/OTs-14-4A-01_Groza.jpg/1200px-OTs-14-4A-01_Groza.jpg",
  },
  {
    id: 19,
    name: "P18C",
    category: "Pistol",
    damage: 23,
    range: 20,
    stability: 55,
    fireRate: 92,
    ammo: "9mm",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Glock_18.jpg/800px-Glock_18.jpg",
  },
  {
    id: 20,
    name: "Machete",
    category: "Melee",
    damage: 60,
    range: 4,
    stability: 95,
    fireRate: 40,
    ammo: "None",
    image: "https://wiki.warframe.com/images/thumb/MacheteWraith.png/300px-MacheteWraith.png?1c3b6",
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