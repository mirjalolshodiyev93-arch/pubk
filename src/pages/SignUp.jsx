import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth }  from "../context/AuthContext";
import { useTheme, useLang } from "../context/AppContext";
 
function validate({ username, email, password, confirmPw }) {
  const e = {};
  if (!username || username.length < 3) e.username = "Min 3 characters";
  if (!email || !/\S+@\S+\.\S+/.test(email)) e.email = "Enter a valid email";
  if (!password || password.length < 6) e.password = "Min 6 characters";
  if (password !== confirmPw) e.confirmPw = "Passwords do not match";
  return e;
}
 
export default function SignUp() {
  const { signUp, loading, error, clearError } = useAuth();
  const { dark } = useTheme();
  const { t }    = useLang();
  const navigate = useNavigate();
 
  const [form,   setForm]   = useState({ username:"", email:"", password:"", confirmPw:"" });
  const [errors, setErrors] = useState({});
  const [showPw, setShowPw] = useState(false);
  const [success, setSuccess] = useState(false);
 
  const c = {
    bg:     dark ? "#0a0a0a" : "#f8f4ee",
    card:   dark ? "#0f0f0f" : "#fff",
    border: dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.1)",
    text:   dark ? "#fff"    : "#111",
    muted:  dark ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.45)",
    input:  dark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)",
    label:  dark ? "rgba(255,255,255,0.65)" : "rgba(0,0,0,0.65)",
  };
 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: null }));
    if (error) clearError();
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const res = await signUp({ username: form.username, email: form.email, password: form.password });
    if (res.success) { setSuccess(true); setTimeout(() => navigate("/"), 900); }
  };
 
  // Password strength indicator
  const strength = (() => {
    const p = form.password;
    if (!p) return 0;
    let s = 0;
    if (p.length >= 6)  s++;
    if (p.length >= 10) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  })();
  const strengthColors = ["#ef4444","#f97316","#facc15","#86efac","#4ade80"];
  const strengthLabels = ["","Weak","Fair","Good","Strong","Very strong"];
 
  const Field = ({ name, label, type="text", placeholder }) => (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display:"block", fontSize:12, fontWeight:600, color:c.label, letterSpacing:"0.07em", textTransform:"uppercase", marginBottom:7 }}>
        {label}
      </label>
      <div style={{ position:"relative" }}>
        <input
          name={name} type={type === "pw" ? (showPw ? "text" : "password") : type}
          value={form[name]} onChange={handleChange} placeholder={placeholder}
          style={{
            width:"100%", boxSizing:"border-box",
            background:c.input, border:`1px solid ${errors[name] ? "#ef4444" : c.border}`,
            borderRadius:7, padding: type==="pw" ? "11px 40px 11px 14px" : "11px 14px",
            fontSize:14, color:c.text, outline:"none", transition:"border-color 0.2s",
          }}
          onFocus={e => e.target.style.borderColor = errors[name] ? "#ef4444" : "#facc15"}
          onBlur={e  => e.target.style.borderColor = errors[name] ? "#ef4444" : c.border}
        />
        {type === "pw" && (
          <button type="button" onClick={() => setShowPw(s=>!s)} style={{
            position:"absolute", right:12, top:"50%", transform:"translateY(-50%)",
            background:"none", border:"none", cursor:"pointer", color:c.muted, display:"flex",
          }}>
            👁
          </button>
        )}
      </div>
      {errors[name] && <p style={{ fontSize:12, color:"#ef4444", marginTop:5 }}>⚠ {errors[name]}</p>}
    </div>
  );
 
  return (
    <div style={{
      minHeight:"100vh", background:c.bg,
      display:"flex", alignItems:"center", justifyContent:"center",
      padding:"5rem 1.5rem 2rem",
      backgroundImage: dark
        ? "radial-gradient(ellipse at 40% 20%, rgba(250,204,21,0.07) 0%, transparent 60%)"
        : "radial-gradient(ellipse at 40% 20%, rgba(250,204,21,0.18) 0%, transparent 60%)",
    }}>
      <div style={{
        width:"100%", maxWidth:440,
        background:c.card, border:`1px solid ${c.border}`,
        borderRadius:14, padding:"2.5rem",
        boxShadow: dark ? "0 24px 80px rgba(0,0,0,0.6)" : "0 24px 80px rgba(0,0,0,0.1)",
        position:"relative", overflow:"hidden",
      }}>
        <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:"linear-gradient(90deg, #facc15, #f59e0b)" }} />
 
        <div style={{ textAlign:"center", marginBottom:"2rem" }}>
          <div style={{
            width:52, height:52, borderRadius:12,
            background:"linear-gradient(135deg, #facc15, #f59e0b)",
            display:"flex", alignItems:"center", justifyContent:"center",
            fontSize:26, margin:"0 auto 14px",
          }}>🏆</div>
          <h1 style={{ fontSize:22, fontWeight:800, color:c.text, margin:"0 0 6px" }}>
            {success ? "✓ Account Created!" : t("auth.signupTitle")}
          </h1>
          <p style={{ fontSize:13, color:c.muted, margin:0 }}>{t("auth.signupSub")}</p>
        </div>
 
        {success ? (
          <div style={{ textAlign:"center", padding:"1rem 0" }}>
            <div style={{ fontSize:48, marginBottom:12 }}>🎖️</div>
            <p style={{ color:"#4ade80", fontWeight:700 }}>Redirecting…</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            {error && (
              <div style={{ background:"rgba(239,68,68,0.1)", border:"1px solid rgba(239,68,68,0.3)", borderRadius:7, padding:"10px 14px", marginBottom:16, fontSize:13, color:"#ef4444" }}>
                ⚠ {error}
              </div>
            )}
 
            <Field name="username"  label={t("auth.usernameLabel")} type="text"     placeholder={t("auth.usernamePh")} />
            <Field name="email"     label={t("auth.emailLabel")}    type="email"    placeholder={t("auth.emailPh")} />
            <Field name="password"  label={t("auth.passwordLabel")} type="pw"       placeholder={t("auth.passwordPh")} />
 
            {/* Password strength */}
            {form.password && (
              <div style={{ marginTop:-10, marginBottom:14 }}>
                <div style={{ display:"flex", gap:4, marginBottom:5 }}>
                  {[1,2,3,4,5].map(i => (
                    <div key={i} style={{
                      flex:1, height:3, borderRadius:2,
                      background: i <= strength ? strengthColors[strength-1] : c.border,
                      transition:"background 0.3s",
                    }} />
                  ))}
                </div>
                <span style={{ fontSize:11, color: strengthColors[strength-1] || c.muted }}>
                  {strengthLabels[strength]}
                </span>
              </div>
            )}
 
            <Field name="confirmPw" label={t("auth.confirmPwLabel")} type={showPw?"text":"password"} placeholder={t("auth.confirmPwPh")} />
 
            <button type="submit" disabled={loading} style={{
              width:"100%", padding:"13px", marginTop:6,
              background: loading ? "rgba(250,204,21,0.5)" : "linear-gradient(135deg, #facc15, #f59e0b)",
              border:"none", borderRadius:8,
              fontSize:14, fontWeight:800, letterSpacing:"0.1em", textTransform:"uppercase",
              color:"#000", cursor: loading ? "not-allowed" : "pointer",
              display:"flex", alignItems:"center", justifyContent:"center", gap:8,
              transition:"all 0.2s",
            }}>
              {loading ? (
                <>
                  <span style={{ width:16, height:16, border:"2px solid #000", borderTopColor:"transparent", borderRadius:"50%", animation:"spin 0.7s linear infinite", display:"inline-block" }} />
                  Creating…
                </>
              ) : t("auth.signupBtn")}
            </button>
 
            <p style={{ textAlign:"center", fontSize:13, color:c.muted, marginTop:20 }}>
              {t("auth.hasAccount")}{" "}
              <Link to="/signin" style={{ color:"#facc15", fontWeight:700, textDecoration:"none" }}>
                {t("auth.signinLink")}
              </Link>
            </p>
          </form>
        )}
      </div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
 