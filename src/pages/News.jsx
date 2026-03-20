import { useTheme, useLang } from "../context/AppContext";
 
const newsData = [
  { id:1, cat:"Patch Notes", catKey:"patch", title:"Update 28.2 — New Weapon Balance & Anti-Cheat Improvements", excerpt:"Major weapon rebalancing hits all ARs and snipers. The AKM gets a damage nerf while the M416 sees improved handling.", date:"March 15, 2025", time:"5 min", featured:true },
  { id:2, cat:"Event",       catKey:"event", title:"PUBG Global Championship 2025 — Bracket Revealed", excerpt:"32 teams from around the world will compete for the $2 million prize pool. Brackets are now live.", date:"March 10, 2025", time:"3 min", featured:true },
  { id:3, cat:"Community",   catKey:"community", title:"Season 30 Ranked Reset — New Rewards Leaked", excerpt:"Data miners discovered new exclusive cosmetics tied to the upcoming ranked season reset.", date:"March 8, 2025", time:"4 min", featured:false },
  { id:4, cat:"Patch Notes", catKey:"patch", title:"Rondo Map Update — New Safe Zone Mechanics", excerpt:"The Rondo map receives a major overhaul with new blue zone patterns and updated loot tables.", date:"March 5, 2025", time:"6 min", featured:false },
  { id:5, cat:"Event",       catKey:"event", title:"Lunar New Year Event — Limited Skins & XP Boost", excerpt:"Celebrate the Lunar New Year with special challenges, limited-edition items, and double XP weekends.", date:"March 1, 2025", time:"2 min", featured:false },
  { id:6, cat:"Community",   catKey:"community", title:"Developer Q&A — Road to 2025 and Beyond", excerpt:"The PUBG development team answers community questions about upcoming features and long-term vision.", date:"Feb 25, 2025", time:"8 min", featured:false },
];
 
const catStyle = {
  patch:     { bg:"rgba(250,204,21,0.1)", border:"rgba(250,204,21,0.3)", text:"#facc15" },
  event:     { bg:"rgba(59,130,246,0.1)", border:"rgba(59,130,246,0.3)", text:"#60a5fa" },
  community: { bg:"rgba(34,197,94,0.1)",  border:"rgba(34,197,94,0.3)", text:"#4ade80" },
};
 
export default function News() {
  const { dark } = useTheme();
  const { t }    = useLang();
 
  const c = {
    bg:     dark ? "#0a0a0a" : "#f8f4ee",
    bg2:    dark ? "#0d0d0d" : "#f0ebe0",
    text:   dark ? "#fff"    : "#111",
    muted:  dark ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.45)",
    card:   dark ? "rgba(255,255,255,0.028)" : "rgba(0,0,0,0.03)",
    border: dark ? "rgba(255,255,255,0.07)"  : "rgba(0,0,0,0.08)",
  };
 
  return (
    <section style={{ background:c.bg, minHeight:"100vh", padding:"7rem 1.5rem 5rem" }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <div style={{ marginBottom:"2.5rem" }}>
          <p style={{ fontSize:11, color:"#facc15", letterSpacing:"0.15em", textTransform:"uppercase", margin:"0 0 8px" }}>
            {t("news.label")}
          </p>
          <h2 style={{ fontFamily:"'Bebas Neue', Impact, sans-serif", fontSize:52, color:c.text, margin:0, letterSpacing:"0.05em" }}>
            {t("news.title")}
          </h2>
        </div>
 
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(300px, 1fr))", gap:16 }}>
          {newsData.map(item => {
            const cs = catStyle[item.catKey];
            return (
              <article key={item.id} style={{
                background:c.card, border:`1px solid ${c.border}`,
                borderRadius:8, padding:"1.25rem", cursor:"pointer",
                transition:"all 0.25s", position:"relative", overflow:"hidden",
              }}
                onMouseEnter={e=>{e.currentTarget.style.background=dark?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.05)";e.currentTarget.style.transform="translateY(-2px)";}}
                onMouseLeave={e=>{e.currentTarget.style.background=c.card;e.currentTarget.style.transform="translateY(0)";}}
              >
                {item.featured && (
                  <div style={{ position:"absolute", top:0, right:0, background:"#facc15", padding:"3px 10px", fontSize:10, fontWeight:800, color:"#000", letterSpacing:"0.1em", textTransform:"uppercase", borderBottomLeftRadius:6 }}>
                    Featured
                  </div>
                )}
                <div style={{ display:"inline-block", background:cs.bg, border:`1px solid ${cs.border}`, borderRadius:4, padding:"3px 10px", fontSize:11, fontWeight:700, letterSpacing:"0.08em", color:cs.text, marginBottom:10 }}>
                  {item.cat}
                </div>
                <h3 style={{ fontSize:14, fontWeight:600, color:c.text, lineHeight:1.45, marginBottom:8 }}>{item.title}</h3>
                <p style={{ fontSize:12, color:c.muted, lineHeight:1.65, marginBottom:"1rem" }}>{item.excerpt}</p>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <span style={{ fontSize:11, color:c.muted }}>{item.date} · {item.time} read</span>
                  <span style={{ fontSize:11, color:"#facc15", fontWeight:600, cursor:"pointer" }}>
                    {t("news.readMore")} →
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
 