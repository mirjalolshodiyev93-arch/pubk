import { useState } from "react";
import { Search, X } from "lucide-react";
import { weapons, categories } from "../data/weapons";
import WeaponCard from "./WeaponCard";
 
export default function Weapons() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
 
  const filtered = weapons.filter(w => {
    const matchCat = filter === "All" || w.category === filter;
    const matchSearch = w.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });
 
  const StatBar = ({ label, value, color }) => (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <span style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", letterSpacing: "0.06em", textTransform: "uppercase" }}>
          {label}
        </span>
        <span style={{ fontSize: 13, color, fontWeight: 700 }}>{value}/100</span>
      </div>
      <div style={{ height: 4, background: "rgba(255,255,255,0.08)", borderRadius: 2, overflow: "hidden" }}>
        <div style={{
          height: "100%",
          width: `${value}%`,
          background: `linear-gradient(90deg, ${color}66, ${color})`,
          borderRadius: 2,
        }} />
      </div>
    </div>
  );
 
  return (
    <section id="weapons" style={{ background: "#0a0a0a", minHeight: "100vh", padding: "7rem 1.5rem 5rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "2.5rem" }}>
          <p style={{ fontSize: 12, color: "#f39c12", letterSpacing: "0.15em", textTransform: "uppercase", margin: "0 0 8px" }}>
            Weapon Database
          </p>
          <h2 style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif", fontSize: 52, color: "#fff", margin: "0 0 0.5rem", letterSpacing: "0.06em" }}>
            Armory
          </h2>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.4)", margin: 0 }}>
            {weapons.length} weapons in the database. Filter by type or search by name.
          </p>
        </div>
 
        {/* Controls */}
        <div style={{ display: "flex", gap: 12, marginBottom: "2rem", flexWrap: "wrap", alignItems: "center" }}>
          {/* Search */}
          <div style={{ position: "relative", flex: "1 1 220px" }}>
            <Search size={14} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.3)" }} />
            <input
              type="text"
              placeholder="Search weapon..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{
                width: "100%",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 6,
                padding: "10px 36px",
                fontSize: 13,
                color: "#fff",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
            {search && (
              <button onClick={() => setSearch("")} style={{
                position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)",
                background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.4)",
              }}>
                <X size={14} />
              </button>
            )}
          </div>
 
          {/* Category filters */}
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {categories.map(cat => (
              <button key={cat} onClick={() => setFilter(cat)} style={{
                background: filter === cat ? "rgba(243,156,18,0.15)" : "rgba(255,255,255,0.04)",
                border: `1px solid ${filter === cat ? "rgba(243,156,18,0.5)" : "rgba(255,255,255,0.08)"}`,
                borderRadius: 4,
                padding: "7px 14px",
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: filter === cat ? "#f39c12" : "rgba(255,255,255,0.4)",
                cursor: "pointer",
                transition: "all 0.2s",
              }}>
                {cat}
              </button>
            ))}
          </div>
        </div>
 
        <p style={{ fontSize: 12, color: "rgba(255,255,255,0.25)", marginBottom: "1.5rem" }}>
          {filtered.length} weapon{filtered.length !== 1 ? "s" : ""} found
        </p>
 
        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16 }}>
          {filtered.map(w => (
            <WeaponCard key={w.id} weapon={w} onClick={() => setSelected(w)} />
          ))}
        </div>
 
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "4rem", color: "rgba(255,255,255,0.3)" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
            <p>No weapons found for "{search}"</p>
          </div>
        )}
      </div>
 
      {/* Detail modal */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: "fixed", inset: 0,
            background: "rgba(0,0,0,0.85)",
            backdropFilter: "blur(8px)",
            zIndex: 1000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1rem",
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: "#111",
              border: "1px solid rgba(243,156,18,0.25)",
              borderRadius: 12,
              padding: "2rem",
              maxWidth: 440,
              width: "100%",
              position: "relative",
            }}
          >
            <button onClick={() => setSelected(null)} style={{
              position: "absolute", top: 16, right: 16,
              background: "rgba(255,255,255,0.06)",
              border: "none", borderRadius: 6, padding: "6px",
              cursor: "pointer", color: "rgba(255,255,255,0.5)",
              display: "flex",
            }}>
              <X size={16} />
            </button>
 
            <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
              <div style={{ fontSize: 56, marginBottom: 8 }}>
                {selected.category === "Melee" ? "🍳" : selected.category === "Sniper" ? "🎯" : "🔫"}
              </div>
              <h2 style={{ fontSize: 28, color: "#fff", margin: "0 0 4px", fontWeight: 700 }}>{selected.name}</h2>
              <p style={{ fontSize: 13, color: "#f39c12", margin: 0, letterSpacing: "0.08em" }}>
                {selected.category} · {selected.ammo}
              </p>
            </div>
 
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", textAlign: "center", marginBottom: "1.5rem", lineHeight: 1.6 }}>
              {selected.description}
            </p>
 
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "1.5rem" }}>
              <StatBar label="Damage" value={selected.damage} color="#e74c3c" />
              <StatBar label="Range" value={selected.range} color="#3498db" />
              <StatBar label="Stability" value={selected.stability} color="#2ecc71" />
              <StatBar label="Fire Rate" value={selected.fireRate} color="#f39c12" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
 