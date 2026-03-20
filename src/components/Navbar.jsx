import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme, useLang } from "../context/AppContext";

// --- Ikonkalar ---
const SunIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);
const MoonIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);
const GlobeIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);
const MenuIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);
const XIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export default function Navbar() {
  const { user, signOut } = useAuth();
  const { dark, toggleTheme } = useTheme();
  const { lang, changeLang, t, langLabels } = useLang();
  const location = useLocation();
  const navigate = useNavigate();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const fn = (e) => { if (langRef.current && !langRef.current.contains(e.target)) setLangOpen(false); };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  useEffect(() => setMobileOpen(false), [location]);

  const navLinks = [
    { path: "/", label: t("nav.home") },
    { path: "/news", label: t("nav.news") },
    { path: "/weapons", label: t("nav.weapons") },
  ];

  const isActive = (path) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  const handleSignOut = () => { signOut(); navigate("/"); };

  // --- Ranglar va Stillar (Yangilangan) ---
  const c = {
    accent: "#facc15",
    text: dark ? "#fff" : "#111",
    muted: dark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)",
    border: dark ? "rgba(250,204,21,0.12)" : "rgba(0,0,0,0.1)",
    inputBg: dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)",
    // Siz so'ragan bg-color: #efe9de
    glass: dark 
      ? (scrolled ? "rgba(10,10,10,0.95)" : "transparent") 
      : (scrolled ? "rgba(239, 233, 222, 0.95)" : "#efe9de"), 
  };

  const NavLink = ({ path, label }) => (
    <Link to={path} style={{
      textDecoration: "none",
      padding: "5px 12px",
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: "0.09em",
      textTransform: "uppercase",
      color: isActive(path) ? c.accent : c.muted,
      borderBottom: `2px solid ${isActive(path) ? c.accent : "transparent"}`,
      transition: "all 0.2s",
    }}>
      {label}
    </Link>
  );

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      background: c.glass,
      backdropFilter: scrolled ? "blur(18px) saturate(180%)" : "none",
      borderBottom: `1px solid ${scrolled ? c.border : "transparent"}`,
      transition: "all 0.35s",
    }}>
      <div style={{
        maxWidth: 1200,
        margin: "0 auto",
        padding: "0 1.5rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between", // Elementlar ikki chetga surildi
        height: 64
      }}>

        {/* --- Logo --- */}
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <div style={{
            width: 34, height: 34, borderRadius: 7,
            background: "linear-gradient(135deg, #facc15, #f59e0b)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 17,
          }}>🎯</div>
          <span style={{
            fontFamily: "'Bebas Neue', Impact, sans-serif",
            fontSize: 21, letterSpacing: "0.1em", color: c.text,
          }}>
            PUBG<span style={{ color: c.accent }}>FAN</span>
          </span>
        </Link>

        {/* --- O'ng tarafdagi Kontent (Nav + Controls) --- */}
        <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
          
          {/* Menu Linklari */}
          <div style={{ display: "flex", alignItems: "center", gap: 4 }} className="desk-nav">
            {navLinks.map(l => <NavLink key={l.path} {...l} />)}
          </div>

          {/* Tugmalar va Sozlamalar */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }} className="desk-nav">
            
            {/* Dark Mode */}
            <button onClick={toggleTheme} style={{
              width: 34, height: 34, borderRadius: 8,
              background: c.inputBg, border: `1px solid ${c.border}`,
              color: dark ? "#facc15" : "#64748b",
              cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
              transition: "all 0.2s",
            }}>
              {dark ? <SunIcon /> : <MoonIcon />}
            </button>

            {/* Til Tanlash */}
            <div ref={langRef} style={{ position: "relative" }}>
              <button onClick={() => setLangOpen(o => !o)} style={{
                display: "flex", alignItems: "center", gap: 6,
                height: 34, padding: "0 10px", borderRadius: 8,
                background: c.inputBg, border: `1px solid ${langOpen ? c.accent : c.border}`,
                color: c.text, cursor: "pointer", fontSize: 12, fontWeight: 600,
              }}>
                <GlobeIcon />
                <span>{langLabels[lang].flag}</span>
                <span style={{ fontSize: 11, color: c.muted }}>{lang.toUpperCase()}</span>
              </button>

              {langOpen && (
                <div style={{
                  position: "absolute", top: "calc(100% + 8px)", right: 0,
                  background: dark ? "#111" : "#fff",
                  border: `1px solid ${c.border}`,
                  borderRadius: 10, overflow: "hidden", minWidth: 140,
                  boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                }}>
                  {Object.entries(langLabels).map(([code, info]) => (
                    <button key={code} onClick={() => { changeLang(code); setLangOpen(false); }} style={{
                      display: "flex", alignItems: "center", gap: 10,
                      width: "100%", padding: "10px 14px",
                      background: code === lang ? "rgba(250,204,21,0.1)" : "transparent",
                      border: "none", cursor: "pointer", fontSize: 13, textAlign: "left",
                      color: code === lang ? c.accent : c.text,
                      fontWeight: code === lang ? 700 : 400,
                    }}>
                      <span>{info.flag} {info.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Auth: User yoki Login/Signup */}
            {user ? (
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: "50%",
                  background: "linear-gradient(135deg, #facc15, #f59e0b)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 13, fontWeight: 800, color: "#000",
                }}>{user.avatar}</div>
                <button onClick={handleSignOut} style={{
                  background: "rgba(250,204,21,0.1)", border: "1px solid rgba(250,204,21,0.3)",
                  borderRadius: 6, padding: "6px 14px", fontSize: 12, fontWeight: 700, color: c.accent, cursor: "pointer",
                }}>{t("nav.signout")}</button>
              </div>
            ) : (
              <div style={{ display: "flex", gap: 6 }}>
                <Link to="/signin" style={{
                  padding: "7px 14px", borderRadius: 6, textDecoration: "none",
                  fontSize: 12, fontWeight: 700, color: c.muted, border: `1px solid ${c.border}`,
                }}>{t("nav.signin")}</Link>
                <Link to="/signup" style={{
                  padding: "7px 14px", borderRadius: 6, textDecoration: "none",
                  fontSize: 12, fontWeight: 700, background: "linear-gradient(135deg, #facc15, #f59e0b)", color: "#000",
                }}>{t("nav.signup")}</Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setMobileOpen(o => !o)} className="mob-btn" style={{
            background: "none", border: "none", cursor: "pointer",
            color: c.text, display: "none",
          }}>
            {mobileOpen ? <XIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* --- Mobile Drawer --- */}
      {mobileOpen && (
        <div style={{
          background: dark ? "rgba(10,10,10,0.98)" : "rgba(239, 233, 222, 0.98)",
          backdropFilter: "blur(20px)", borderTop: `1px solid ${c.border}`, padding: "1rem 1.5rem 1.5rem",
        }}>
          {navLinks.map(l => (
            <Link key={l.path} to={l.path} style={{
              display: "block", padding: "12px 0", textDecoration: "none", fontSize: 15, fontWeight: 600,
              color: isActive(l.path) ? c.accent : c.muted, borderBottom: `1px solid ${c.border}`,
            }}>{l.label}</Link>
          ))}
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 16 }}>
             <button onClick={toggleTheme} style={{
               height: 40, borderRadius: 8, background: c.inputBg, border: `1px solid ${c.border}`,
               color: c.text, display: "flex", alignItems: "center", justifyContent: "center", gap: 8
             }}>
               {dark ? <SunIcon /> : <MoonIcon />} {dark ? t("common.lightMode") : t("common.darkMode")}
             </button>
             <div style={{ display: "flex", gap: 6 }}>
                {Object.entries(langLabels).map(([code, info]) => (
                  <button key={code} onClick={() => changeLang(code)} style={{
                    flex: 1, height: 40, borderRadius: 8, background: code === lang ? "rgba(250,204,21,0.15)" : c.inputBg,
                    border: `1px solid ${code === lang ? c.accent : c.border}`, color: code === lang ? c.accent : c.muted,
                  }}>{info.flag} {code.toUpperCase()}</button>
                ))}
             </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desk-nav { display: none !important; }
          .mob-btn  { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}