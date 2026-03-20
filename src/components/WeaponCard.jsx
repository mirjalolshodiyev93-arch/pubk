export default function WeaponCard({ weapon, onClick }) {
  const StatBar = ({ label, value, color = "#f39c12" }) => (
    <div style={{ marginBottom: 8 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
        <span style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
          {label}
        </span>
        <span style={{ fontSize: 11, color, fontWeight: 700 }}>{value}</span>
      </div>
      <div style={{
        height: 3,
        background: "rgba(255,255,255,0.08)",
        borderRadius: 2,
        overflow: "hidden",
      }}>
        <div style={{
          height: "100%",
          width: `${value}%`,
          background: `linear-gradient(90deg, ${color}88, ${color})`,
          borderRadius: 2,
          transition: "width 0.6s ease",
        }} />
      </div>
    </div>
  );
 
  const categoryColors = {
    AR: "#f39c12",
    Sniper: "#e74c3c",
    SMG: "#3498db",
    LMG: "#9b59b6",
    Shotgun: "#e67e22",
    Melee: "#2ecc71",
  };
 
  const catColor = categoryColors[weapon.category] || "#f39c12";
 
  return (
    <div
      onClick={onClick}
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 8,
        overflow: "hidden",
        cursor: "pointer",
        transition: "all 0.25s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "rgba(255,255,255,0.06)";
        e.currentTarget.style.borderColor = catColor + "55";
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "rgba(255,255,255,0.03)";
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {/* Image area */}
      <div style={{
        height: 140,
        background: `linear-gradient(135deg, rgba(20,20,20,0.9), rgba(30,30,20,0.8))`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        borderBottom: `1px solid ${catColor}22`,
      }}>
        {/* Decorative grid */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }} />
        <div style={{
          fontSize: 48,
          filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.5))",
          position: "relative",
        }}>
          {weapon.category === "Melee" ? "🍳" : weapon.category === "Sniper" ? "🎯" : "🔫"}
        </div>
        <div style={{
          position: "absolute", top: 10, right: 10,
          background: catColor + "22",
          border: `1px solid ${catColor}55`,
          borderRadius: 4,
          padding: "3px 8px",
          fontSize: 11,
          fontWeight: 700,
          color: catColor,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
        }}>
          {weapon.category}
        </div>
      </div>
 
      {/* Content */}
      <div style={{ padding: "1rem" }}>
        <div style={{ marginBottom: 12 }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: "#fff", margin: "0 0 4px", letterSpacing: "0.04em" }}>
            {weapon.name}
          </h3>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", margin: 0, letterSpacing: "0.06em" }}>
            {weapon.ammo}
          </p>
        </div>
 
        <StatBar label="Damage" value={weapon.damage} color="#e74c3c" />
        <StatBar label="Range" value={weapon.range} color="#3498db" />
        <StatBar label="Stability" value={weapon.stability} color="#2ecc71" />
        <StatBar label="Fire Rate" value={weapon.fireRate} color={catColor} />
      </div>
    </div>
  );
}