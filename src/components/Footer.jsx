import { Crosshair, Github, Twitter, Youtube, Twitch } from "lucide-react";
 
export default function Footer() {
  return (
    <footer style={{
      background: "#050505",
      borderTop: "1px solid rgba(243,156,18,0.12)",
      padding: "3rem 1.5rem 2rem",
      marginTop: "auto",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "2rem",
          marginBottom: "2.5rem",
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div style={{
                width: 32,
                height: 32,
                background: "linear-gradient(135deg, #f39c12, #e67e22)",
                borderRadius: 6,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <Crosshair size={18} color="#0a0a0a" />
              </div>
              <span style={{
                fontFamily: "'Bebas Neue', 'Impact', sans-serif",
                fontSize: 20,
                letterSpacing: "0.1em",
                color: "#fff",
              }}>
                PUBG<span style={{ color: "#f39c12" }}>FAN</span>
              </span>
            </div>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", lineHeight: 1.7, margin: 0 }}>
              Unofficial fan site. Not affiliated with KRAFTON, Inc. All game content belongs to their respective owners.
            </p>
          </div>
 
          {/* Links */}
          <div>
            <h4 style={{ fontSize: 12, color: "#f39c12", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16 }}>
              Explore
            </h4>
            {["Home", "News Hub", "Armory", "Battlegrounds", "Skins"].map(link => (
              <div key={link} style={{ marginBottom: 8 }}>
                <a href="#" style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => e.target.style.color = "#f39c12"}
                  onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.5)"}
                >
                  {link}
                </a>
              </div>
            ))}
          </div>
 
          {/* Community */}
          <div>
            <h4 style={{ fontSize: 12, color: "#f39c12", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16 }}>
              Community
            </h4>
            {["Discord Server", "Reddit", "Leaderboards", "Fan Art", "Tournaments"].map(link => (
              <div key={link} style={{ marginBottom: 8 }}>
                <a href="#" style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => e.target.style.color = "#f39c12"}
                  onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.5)"}
                >
                  {link}
                </a>
              </div>
            ))}
          </div>
 
          {/* Social */}
          <div>
            <h4 style={{ fontSize: 12, color: "#f39c12", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16 }}>
              Follow Us
            </h4>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              {[
                { icon: <Twitter size={16} />, label: "Twitter" },
                { icon: <Youtube size={16} />, label: "YouTube" },
                { icon: <Twitch size={16} />, label: "Twitch" },
                { icon: <Github size={16} />, label: "GitHub" },
              ].map(({ icon, label }) => (
                <a key={label} href="#" title={label} style={{
                  width: 36, height: 36,
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 6,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "rgba(255,255,255,0.5)",
                  textDecoration: "none",
                  transition: "all 0.2s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = "rgba(243,156,18,0.12)"; e.currentTarget.style.borderColor = "#f39c12"; e.currentTarget.style.color = "#f39c12"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "rgba(255,255,255,0.5)"; }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>
 
        <div style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          paddingTop: "1.5rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
        }}>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.25)", margin: 0 }}>
            © 2025 PUBGFan. Built with ❤️ by the community.
          </p>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.25)", margin: 0 }}>
            PUBG® is a trademark of KRAFTON, Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
 