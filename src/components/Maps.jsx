import { useState } from "react";
import { MapPin, Users, Maximize, X } from "lucide-react";
import { maps } from "../data/maps";
 
export default function Maps() {
  const [selected, setSelected] = useState(null);
 
  return (
    <section id="maps" style={{ background: "#0c0c0c", minHeight: "100vh", padding: "7rem 1.5rem 5rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ marginBottom: "2.5rem" }}>
          <p style={{ fontSize: 12, color: "#f39c12", letterSpacing: "0.15em", textTransform: "uppercase", margin: "0 0 8px" }}>
            Choose Your Battlefield
          </p>
          <h2 style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif", fontSize: 52, color: "#fff", margin: "0 0 0.5rem", letterSpacing: "0.06em" }}>
            Battlegrounds
          </h2>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.4)", margin: 0 }}>
            {maps.length} unique maps — each with its own terrain, pace, and strategy.
          </p>
        </div>
 
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 16 }}>
          {maps.map(map => (
            <div key={map.id}
              onClick={() => setSelected(map)}
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 10,
                overflow: "hidden",
                cursor: "pointer",
                transition: "all 0.25s",
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.borderColor = map.color + "66"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; }}
            >
              {/* Map visual */}
              <div style={{
                height: 160,
                background: `linear-gradient(135deg, ${map.color}33, ${map.color}11)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                borderBottom: `1px solid ${map.color}22`,
              }}>
                <div style={{
                  position: "absolute", inset: 0,
                  backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }} />
                <div style={{
                  fontFamily: "'Bebas Neue', 'Impact', sans-serif",
                  fontSize: 52,
                  color: map.color + "44",
                  letterSpacing: "0.1em",
                  userSelect: "none",
                  position: "relative",
                }}>
                  {map.name.toUpperCase()}
                </div>
                <div style={{
                  position: "absolute", top: 10, right: 10,
                  background: map.color + "22",
                  border: `1px solid ${map.color}55`,
                  borderRadius: 4,
                  padding: "3px 8px",
                  fontSize: 11,
                  color: map.color,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                }}>
                  {map.type}
                </div>
              </div>
 
              <div style={{ padding: "1.25rem" }}>
                <h3 style={{ fontSize: 20, fontWeight: 700, color: "#fff", margin: "0 0 6px" }}>{map.name}</h3>
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", lineHeight: 1.6, margin: "0 0 1rem" }}>
                  {map.description}
                </p>
 
                <div style={{ display: "flex", gap: 16 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "rgba(255,255,255,0.4)" }}>
                    <Maximize size={13} color={map.color} />
                    {map.size}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "rgba(255,255,255,0.4)" }}>
                    <Users size={13} color={map.color} />
                    {map.players} players
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "rgba(255,255,255,0.4)" }}>
                    <MapPin size={13} color={map.color} />
                    {map.terrain}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
 
      {/* Detail modal */}
      {selected && (
        <div onClick={() => setSelected(null)} style={{
          position: "fixed", inset: 0,
          background: "rgba(0,0,0,0.88)",
          backdropFilter: "blur(8px)",
          zIndex: 1000,
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: "1rem",
        }}>
          <div onClick={e => e.stopPropagation()} style={{
            background: "#0f0f0f",
            border: `1px solid ${selected.color}33`,
            borderRadius: 12,
            padding: "2rem",
            maxWidth: 480,
            width: "100%",
            position: "relative",
          }}>
            <button onClick={() => setSelected(null)} style={{
              position: "absolute", top: 14, right: 14,
              background: "rgba(255,255,255,0.06)", border: "none",
              borderRadius: 6, padding: "6px", cursor: "pointer",
              color: "rgba(255,255,255,0.5)", display: "flex",
            }}>
              <X size={16} />
            </button>
 
            <div style={{
              display: "inline-block",
              background: selected.color + "22",
              border: `1px solid ${selected.color}55`,
              borderRadius: 4, padding: "3px 10px",
              fontSize: 11, color: selected.color,
              fontWeight: 700, letterSpacing: "0.1em",
              marginBottom: 12,
            }}>
              {selected.type} · {selected.terrain}
            </div>
            <h2 style={{ fontSize: 32, color: "#fff", margin: "0 0 8px", fontWeight: 700 }}>{selected.name}</h2>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.7, marginBottom: "1.5rem" }}>
              {selected.description}
            </p>
 
            <div style={{ display: "flex", gap: 16, marginBottom: "1.5rem" }}>
              <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 8, padding: "12px 16px", flex: 1, textAlign: "center" }}>
                <div style={{ fontSize: 18, fontWeight: 700, color: "#fff" }}>{selected.size}</div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>Map Size</div>
              </div>
              <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 8, padding: "12px 16px", flex: 1, textAlign: "center" }}>
                <div style={{ fontSize: 18, fontWeight: 700, color: "#fff" }}>{selected.players}</div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>Max Players</div>
              </div>
            </div>
 
            <div>
              <p style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10 }}>
                Key Locations
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {selected.keyLocations.map(loc => (
                  <span key={loc} style={{
                    background: selected.color + "14",
                    border: `1px solid ${selected.color}33`,
                    borderRadius: 4,
                    padding: "4px 10px",
                    fontSize: 12,
                    color: selected.color,
                    fontWeight: 500,
                  }}>
                    {loc}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}