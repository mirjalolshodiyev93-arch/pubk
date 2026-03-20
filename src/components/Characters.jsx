const skins = [
  { id: 1, name: "Lone Survivor", rarity: "Legendary", season: "S1", color: "#f39c12", emoji: "🪖", type: "Military" },
  { id: 2, name: "Shadow Ops", rarity: "Epic", season: "S5", color: "#9b59b6", emoji: "🥷", type: "Stealth" },
  { id: 3, name: "Arctic Wolf", rarity: "Legendary", season: "S12", color: "#3498db", emoji: "🐺", type: "Winter" },
  { id: 4, name: "Desert Eagle", rarity: "Rare", season: "S8", color: "#e67e22", emoji: "🦅", type: "Desert" },
  { id: 5, name: "Neon Viper", rarity: "Epic", season: "S20", color: "#2ecc71", emoji: "🐍", type: "Cyber" },
  { id: 6, name: "Iron Sentinel", rarity: "Legendary", season: "S15", color: "#e74c3c", emoji: "🤖", type: "Mech" },
  { id: 7, name: "Forest Ghost", rarity: "Uncommon", season: "S3", color: "#4a7c59", emoji: "👻", type: "Jungle" },
  { id: 8, name: "Gold Commander", rarity: "Legendary", season: "S25", color: "#f1c40f", emoji: "⭐", type: "Elite" },
];
 
const rarityOrder = { "Legendary": 0, "Epic": 1, "Rare": 2, "Uncommon": 3 };
const rarityColors = {
  "Legendary": "#f39c12",
  "Epic": "#9b59b6",
  "Rare": "#3498db",
  "Uncommon": "#2ecc71",
};
 
export default function Characters() {
  return (
    <section id="characters" style={{ background: "#0a0a0a", minHeight: "100vh", padding: "7rem 1.5rem 5rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ marginBottom: "2.5rem" }}>
          <p style={{ fontSize: 12, color: "#f39c12", letterSpacing: "0.15em", textTransform: "uppercase", margin: "0 0 8px" }}>
            Cosmetics Collection
          </p>
          <h2 style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif", fontSize: 52, color: "#fff", margin: "0 0 0.5rem", letterSpacing: "0.06em" }}>
            Skins & Characters
          </h2>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.4)", margin: 0 }}>
            Iconic outfits and legendary characters from across the seasons.
          </p>
        </div>
 
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 14 }}>
          {skins.sort((a, b) => rarityOrder[a.rarity] - rarityOrder[b.rarity]).map(skin => {
            const rc = rarityColors[skin.rarity];
            return (
              <div key={skin.id} style={{
                background: "rgba(255,255,255,0.025)",
                border: `1px solid rgba(255,255,255,0.07)`,
                borderRadius: 10,
                overflow: "hidden",
                transition: "all 0.25s",
                cursor: "pointer",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.borderColor = rc + "55"; e.currentTarget.style.boxShadow = `0 12px 32px ${rc}15`; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                {/* Skin visual */}
                <div style={{
                  height: 180,
                  background: `radial-gradient(ellipse at center, ${rc}18 0%, transparent 70%), rgba(255,255,255,0.02)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderBottom: `1px solid ${rc}18`,
                  position: "relative",
                }}>
                  <div style={{ fontSize: 64 }}>{skin.emoji}</div>
                  {/* Rarity glow */}
                  <div style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0, right: 0,
                    height: 2,
                    background: `linear-gradient(90deg, transparent, ${rc}, transparent)`,
                  }} />
                </div>
 
                <div style={{ padding: "1rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                    <h3 style={{ fontSize: 14, fontWeight: 700, color: "#fff", margin: 0, lineHeight: 1.3 }}>
                      {skin.name}
                    </h3>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{
                      fontSize: 11,
                      color: rc,
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                    }}>
                      {skin.rarity}
                    </span>
                    <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)" }}>
                      {skin.season}
                    </span>
                  </div>
                  <div style={{
                    marginTop: 8,
                    fontSize: 11,
                    color: "rgba(255,255,255,0.3)",
                    background: "rgba(255,255,255,0.04)",
                    borderRadius: 4,
                    padding: "3px 8px",
                    display: "inline-block",
                    letterSpacing: "0.06em",
                  }}>
                    {skin.type}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
 
        {/* Rarity legend */}
        <div style={{
          marginTop: "3rem",
          padding: "1.5rem",
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: 8,
          display: "flex",
          gap: 24,
          flexWrap: "wrap",
          alignItems: "center",
        }}>
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", letterSpacing: "0.08em", textTransform: "uppercase" }}>Rarity:</span>
          {Object.entries(rarityColors).map(([rarity, color]) => (
            <div key={rarity} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: color }} />
              <span style={{ fontSize: 13, color, fontWeight: 600 }}>{rarity}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}