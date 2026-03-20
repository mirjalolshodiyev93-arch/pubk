import { useState, useEffect, useRef } from "react";
import { useTheme, useLang } from "../context/AppContext";

// --- Video Ma'lumotlari ---
const trailersData = [
  { 
    id: 1, featured: true, category: "Oyun Treylar", catKey: "game",
    title: "PUBG — Official Launch Cinematic Trailer",
    desc: "PUBG: BATTLEGROUNDS rasmiy chiqish treylari. Battle Royale janrini yaratgan o'yin.",
    duration: "2:03", date: "Dec 21, 2017", views: "18.4M",
    videoId: "Qvd2YbP8j64", 
    thumb: "https://img.youtube.com/vi/Qvd2YbP8j64/hqdefault.jpg" 
  },
  { 
    id: 2, featured: false, category: "Oyun Treylar", catKey: "game",
    title: "PUBG — Sanhok Map Official Trailer",
    desc: "Tropik o'rmon xaritasi Sanhok — tez temp, kichik maydon, katta janglar.",
    duration: "1:47", date: "Jun 22, 2018", views: "6.2M",
    videoId: "Ur2WcFDQqRE", 
    thumb: "https://img.youtube.com/vi/Ur2WcFDQqRE/hqdefault.jpg" 
  },
  { 
    id: 3, featured: false, category: "Oyun Treylar", catKey: "game",
    title: "PUBG — Vikendi Snow Map Cinematic Trailer",
    desc: "Qor bilan qoplangan Vikendi xaritasi. Qishki manzaralar, yangi qo'yilma janglar.",
    duration: "2:15", date: "Jan 22, 2019", views: "5.8M",
    videoId: "mCQe6c4IfDo", 
    thumb: "https://img.youtube.com/vi/mCQe6c4IfDo/hqdefault.jpg" 
  },
  { 
    id: 4, featured: false, category: "Oyun Treylar", catKey: "game",
    title: "PUBG — Karakin Map Official Trailer",
    desc: "O'rta Sharq cho'li — Karakin. Vayron bo'luvchi devorlar va yangi portlovchi o'qlar.",
    duration: "1:58", date: "Jan 22, 2020", views: "4.1M",
    videoId: "ucaURY2Nr_g", 
    thumb: "https://img.youtube.com/vi/ucaURY2Nr_g/hqdefault.jpg" 
  },
  { 
    id: 5, featured: false, category: "Turnir Highlights", catKey: "tournament",
    title: "PUBG Global Championship 2023 — Grand Finals",
    desc: "Dunyoning eng yaxshi PUBG jamoalari PGC 2023 grand finalida to'qnashdi.",
    duration: "7:34", date: "Dec 10, 2023", views: "3.2M",
    videoId: "gqZl-OUBuEU", 
    thumb: "https://img.youtube.com/vi/gqZl-OUBuEU/hqdefault.jpg" 
  },
  { 
    id: 6, featured: false, category: "Turnir Highlights", catKey: "tournament",
    title: "PUBG Nations Cup 2023 — Best Moments",
    desc: "Milliy jamoalarning eng yaxshi momentlari — Seoul, 2023.",
    duration: "5:50", date: "Sep 3, 2023", views: "1.9M",
    videoId: "7-niA4rH38Y", 
    thumb: "https://img.youtube.com/vi/7-niA4rH38Y/hqdefault.jpg" 
  },
  { 
    id: 7, featured: false, category: "Patch Notes", catKey: "patch",
    title: "PUBG — Free to Play Launch Trailer",
    desc: "PUBG bepul bo'ldi! Barcha o'yinchilar uchun yangi davr boshlanmoqda.",
    duration: "1:32", date: "Jan 12, 2022", views: "9.7M",
    videoId: "8bc09kRrS78", 
    thumb: "https://img.youtube.com/vi/8bc09kRrS78/hqdefault.jpg" 
  },
  { 
    id: 8, featured: false, category: "Behind the Scenes", catKey: "bts",
    title: "PUBG — Taego Map Dev Behind the Scenes",
    desc: "Koreya ilhomidagi Taego xaritasining yaratilish jarayoni. Dizaynerlar bilan suhbat.",
    duration: "4:22", date: "Jul 7, 2021", views: "820K",
    videoId: "nJVlgD5TSHw", 
    thumb: "https://img.youtube.com/vi/nJVlgD5TSHw/hqdefault.jpg" 
  },
];

const catColors = {
  game:       { bg:"rgba(250,204,21,0.1)", border:"rgba(250,204,21,0.35)", text:"#facc15" },
  tournament: { bg:"rgba(59,130,246,0.1)", border:"rgba(59,130,246,0.35)", text:"#60a5fa" },
  patch:      { bg:"rgba(34,197,94,0.1)",  border:"rgba(34,197,94,0.35)",  text:"#4ade80" },
  bts:        { bg:"rgba(168,85,247,0.1)", border:"rgba(168,85,247,0.35)", text:"#c084fc" },
};

const filterTabs = ["Barchasi", "Oyun Treylar", "Turnir Highlights", "Patch Notes", "Behind the Scenes"];

// --- Modal Component ---
function VideoModal({ trailer, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const h = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", h); };
  }, [onClose]);

  const cc = catColors[trailer.catKey];

  return (
    <div onClick={onClose} style={{ position:"fixed", inset:0, zIndex:3000, background:"rgba(0,0,0,0.96)", backdropFilter:"blur(12px)", display:"flex", alignItems:"center", justifyContent:"center", padding:"1rem", animation:"vmBackdrop 0.2s ease" }}>
      <div onClick={e => e.stopPropagation()} style={{ width:"100%", maxWidth:900, animation:"vmSlideUp 0.3s cubic-bezier(.22,.68,0,1.15)" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1rem" }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <span style={{ background:cc.bg, border:`1px solid ${cc.border}`, borderRadius:4, padding:"3px 10px", fontSize:10, fontWeight:700, letterSpacing:"0.1em", color:cc.text, textTransform:"uppercase" }}>{trailer.category}</span>
            <span style={{ fontSize:12, color:"rgba(255,255,255,0.35)" }}>{trailer.date} · {trailer.duration}</span>
          </div>
          <button onClick={onClose} style={{ width:34, height:34, borderRadius:8, border:"1px solid rgba(255,255,255,0.12)", background:"rgba(255,255,255,0.06)", color:"rgba(255,255,255,0.5)", fontSize:15, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>✕</button>
        </div>
        <div style={{ position:"relative", width:"100%", paddingBottom:"56.25%", background:"#000", borderRadius:12, overflow:"hidden", border:`1px solid ${cc.border}`, boxShadow:`0 0 60px ${cc.text}18` }}>
          <iframe src={`https://www.youtube.com/embed/${trailer.videoId}?autoplay=1&rel=0`} title={trailer.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen style={{ position:"absolute", inset:0, width:"100%", height:"100%", border:"none" }} />
        </div>
        <div style={{ marginTop:"1rem", color: "#fff" }}>
           <h2 style={{ fontFamily:"'Bebas Neue'", fontSize:24, margin:"0 0 4px", letterSpacing: "0.03em" }}>{trailer.title}</h2>
           <p style={{ fontSize:13, color:"rgba(255,255,255,0.5)", lineHeight: 1.5 }}>{trailer.desc}</p>
        </div>
      </div>
    </div>
  );
}

// --- Main Component ---
export default function Trailers() {
  const { dark } = useTheme();
  const [activeFilter, setActiveFilter] = useState("Barchasi");
  const [playing, setPlaying]           = useState(null);
  const [hoveredId, setHoveredId]       = useState(null);

  const c = {
    bg:     dark ? "#0a0a0a" : "#f8f4ee",
    bg2:    dark ? "#0d0d0d" : "#f0ebe0",
    text:   dark ? "#fff"    : "#111",
    muted:  dark ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.45)",
    card:   dark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.03)",
    border: dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.08)",
  };

  const featured = trailersData.find(t => t.featured);
  const filtered = trailersData.filter(t => !t.featured && (activeFilter === "Barchasi" || t.category === activeFilter));

  return (
    <div style={{ background:c.bg, minHeight:"100vh", paddingBottom: "100px" }}>
      {/* Header */}
      <section style={{ padding:"7rem 1.5rem 3rem" }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <p style={{ color: "#facc15", fontWeight: 700, fontSize: 12, letterSpacing: "0.2em", marginBottom: 10 }}>MEDIA MARKAZI</p>
          <h1 style={{ fontFamily:"'Bebas Neue', Impact, sans-serif", fontSize:"clamp(48px, 7vw, 88px)", color:c.text, margin:0, lineHeight:0.95 }}>
            TREYLARLAR<br /><span style={{ color:"#facc15" }}>& HIGHLIGHTS</span>
          </h1>
        </div>
      </section>

      {/* --- TO'G'IRLANGAN FEATURED SECTION --- */}
      {featured && (
        <section style={{ padding:"0 1.5rem 4rem" }}>
          <div style={{ maxWidth:1200, margin:"0 auto" }}>
            <div 
              onClick={() => setPlaying(featured)} 
              onMouseEnter={() => setHoveredId("featured")} 
              onMouseLeave={() => setHoveredId(null)}
              style={{ 
                position:"relative", 
                borderRadius:20, 
                overflow:"hidden", 
                cursor:"pointer", 
                border:`1px solid ${hoveredId === "featured" ? "rgba(250,204,21,0.5)" : "rgba(255,255,255,0.1)"}`, 
                transition:"0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                boxShadow: hoveredId === "featured" ? "0 20px 50px rgba(0,0,0,0.5), 0 0 20px rgba(250,204,21,0.2)" : "0 10px 30px rgba(0,0,0,0.3)"
              }}
            >
              <div style={{ position:"relative", width:"100%", paddingBottom:"45%", background:"#111" }}>
                <img 
                  src={featured.thumb} 
                  alt={featured.title} 
                  style={{ 
                    position:"absolute", 
                    inset:0, 
                    width:"100%", 
                    height:"100%", 
                    objectFit:"cover", 
                    filter: hoveredId === "featured" ? "brightness(0.7) scale(1.03)" : "brightness(0.5) scale(1)",
                    transition: "1s ease"
                  }} 
                />
                
                {/* Overlay gradient */}
                <div style={{ position:"absolute", inset:0, background: "linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 60%)" }} />

                {/* Play Button */}
                <div style={{ 
                  position:"absolute", 
                  top:"50%", 
                  left:"50%", 
                  transform: hoveredId === "featured" ? "translate(-50%, -50%) scale(1.1)" : "translate(-50%, -50%) scale(1)", 
                  width:80, 
                  height:80, 
                  borderRadius:"50%", 
                  background:"#facc15", 
                  display:"flex", 
                  alignItems:"center", 
                  justifyContent:"center",
                  boxShadow: "0 0 30px rgba(250,204,21,0.4)",
                  transition: "0.3s ease"
                }}>
                   <span style={{ fontSize:28, color:"#000", marginLeft:6 }}>▶</span>
                </div>

                {/* Content Info */}
                <div style={{ position:"absolute", bottom:30, left:30, right:30 }}>
                   <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10 }}>
                      <span style={{ background: "#facc15", color: "#000", padding: "4px 12px", borderRadius: 4, fontWeight: 800, fontSize: 10, textTransform: "uppercase" }}>Asosiy Treylar</span>
                      <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, fontWeight: 600 }}>{featured.category}</span>
                   </div>
                   <h2 style={{ color:"#fff", fontSize:"clamp(24px, 4vw, 42px)", fontFamily:"'Bebas Neue'", margin: 0, textShadow: "2px 2px 10px rgba(0,0,0,0.5)" }}>{featured.title}</h2>
                   <p style={{ color:"rgba(255,255,255,0.6)", fontSize: 14, marginTop: 5 }}>{featured.date} · {featured.views} ko'rilgan</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Grid and Filters */}
      <section style={{ padding:"4rem 1.5rem", background:c.bg2 }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          {/* Tabs */}
          <div style={{ display:"flex", gap:10, marginBottom:"3rem", flexWrap:"wrap" }}>
            {filterTabs.map(tab => (
              <button 
                key={tab} 
                onClick={() => setActiveFilter(tab)} 
                style={{ 
                  background: activeFilter === tab ? "#facc15" : "rgba(255,255,255,0.05)", 
                  color: activeFilter === tab ? "#000" : c.muted, 
                  border: "none", 
                  padding: "10px 20px", 
                  borderRadius: 8, 
                  cursor: "pointer", 
                  fontWeight: 700, 
                  fontSize: 12,
                  transition: "0.2s"
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Video Grid */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(300px, 1fr))", gap:25 }}>
            {filtered.map(trailer => (
              <div 
                key={trailer.id} 
                onClick={() => setPlaying(trailer)} 
                onMouseEnter={() => setHoveredId(trailer.id)} 
                onMouseLeave={() => setHoveredId(null)}
                style={{ 
                  background: c.card, 
                  border: `1px solid ${hoveredId === trailer.id ? "#facc15" : c.border}`, 
                  borderRadius:12, 
                  overflow:"hidden", 
                  cursor:"pointer", 
                  transition:"0.3s transform ease",
                  transform: hoveredId === trailer.id ? "translateY(-8px)" : "translateY(0)"
                }}
              >
                <div style={{ position:"relative", paddingBottom:"56.25%", background:"#111" }}>
                  <img src={trailer.thumb} alt={trailer.title} style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover", opacity: hoveredId === trailer.id ? 0.8 : 1 }} />
                  <div style={{ position:"absolute", bottom:10, right:10, background:"rgba(0,0,0,0.8)", padding:"3px 8px", borderRadius:4, color:"#fff", fontSize:11, fontWeight: 600 }}>{trailer.duration}</div>
                  {hoveredId === trailer.id && (
                    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.2)" }}>
                       <div style={{ width: 50, height: 50, borderRadius: "50%", background: "#facc15", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <span style={{ color: "#000", fontSize: 18, marginLeft: 3 }}>▶</span>
                       </div>
                    </div>
                  )}
                </div>
                <div style={{ padding:"1.25rem" }}>
                  <span style={{ color: "#facc15", fontSize: 10, fontWeight: 800, textTransform: "uppercase" }}>{trailer.category}</span>
                  <h3 style={{ fontSize:15, fontWeight:700, color:c.text, margin:"5px 0 10px", lineHeight: 1.4 }}>{trailer.title}</h3>
                  <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, color:c.muted }}>
                    <span>{trailer.date}</span><span>👁 {trailer.views}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {playing && <VideoModal trailer={playing} onClose={() => setPlaying(null)} />}

      <style>{`
        @keyframes vmBackdrop { from{opacity:0} to{opacity:1} }
        @keyframes vmSlideUp  { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
      `}</style>
    </div>
  );
}