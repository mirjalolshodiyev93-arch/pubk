import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth }  from "../context/AuthContext";
import { useTheme, useLang } from "../context/AppContext";
 
const EyeIcon = ({ open }) => open
  ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
  : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>;
 
function validate({ email, password }) {
  const errs = {};
  if (!email)                       errs.email    = "Email is required";
  else if (!/\S+@\S+\.\S+/.test(email)) errs.email = "Enter a valid email";
  if (!password)                    errs.password = "Password is required";
  else if (password.length < 6)     errs.password = "Min 6 characters";
  return errs;
}
 
export default function SignIn() {
  const { signIn, loading, error, clearError } = useAuth();
  const { dark }   = useTheme();
  const { t }      = useLang();
  const navigate   = useNavigate();
 
  const [form,    setForm]    = useState({ email: "", password: "" });
  const [errors,  setErrors]  = useState({});
  const [showPw,  setShowPw]  = useState(false);
  const [remember, setRemember] = useState(false);
  const [success, setSuccess] = useState(false);
 
  const c = {
    bg:       dark ? "#0a0a0a" : "#f8f4ee",
    card:     dark ? "#0f0f0f" : "#fff",
    border:   dark ? "rgba(255,255,255,0.08)"  : "rgba(0,0,0,0.1)",
    focusBorder: "#facc15",
    text:     dark ? "#fff"     : "#111",
    muted:    dark ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.45)",
    input:    dark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)",
    label:    dark ? "rgba(255,255,255,0.65)" : "rgba(0,0,0,0.65)",
    errCol:   "#ef4444",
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
    const res = await signIn(form);
    if (res.success) {
      setSuccess(true);
      setTimeout(() => navigate("/"), 900);
    }
  };
 
  const InputField = ({ name, label, type = "text", placeholder, right }) => (
    <div style={{ marginBottom: 18 }}>
      <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: c.label, letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: 7 }}>
        {label}
      </label>
      <div style={{ position: "relative" }}>
        <input
          name={name}
          type={type}
          value={form[name]}
          onChange={handleChange}
          placeholder={placeholder}
          autoComplete={name}
          style={{
            width: "100%", boxSizing: "border-box",
            background: c.input,
            border: `1px solid ${errors[name] ? c.errCol : c.border}`,
            borderRadius: 7, padding: right ? "11px 40px 11px 14px" : "11px 14px",
            fontSize: 14, color: c.text, outline: "none",
            transition: "border-color 0.2s",
          }}
          onFocus={e => { e.target.style.borderColor = errors[name] ? c.errCol : c.focusBorder; }}
          onBlur={e  => { e.target.style.borderColor = errors[name] ? c.errCol : c.border; }}
        />
        {right && (
          <button type="button" onClick={() => setShowPw(s => !s)} style={{
            position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
            background: "none", border: "none", cursor: "pointer", color: c.muted,
            display: "flex",
          }}>
            <EyeIcon open={showPw} />
          </button>
        )}
      </div>
      {errors[name] && <p style={{ fontSize: 12, color: c.errCol, marginTop: 5 }}>⚠ {errors[name]}</p>}
    </div>
  );
 
  return (
    <div style={{
      minHeight: "100vh", background: c.bg,
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "5rem 1.5rem 2rem",
      backgroundImage: dark
        ? "radial-gradient(ellipse at 60% 20%, rgba(250,204,21,0.08) 0%, transparent 60%)"
        : "radial-gradient(ellipse at 60% 20%, rgba(250,204,21,0.2) 0%, transparent 60%)",
    }}>
      <div style={{
        width: "100%", maxWidth: 420,
        background: c.card,
        border: `1px solid ${c.border}`,
        borderRadius: 14, padding: "2.5rem",
        boxShadow: dark ? "0 24px 80px rgba(0,0,0,0.6)" : "0 24px 80px rgba(0,0,0,0.12)",
        position: "relative", overflow: "hidden",
      }}>
        {/* Top accent line */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "linear-gradient(90deg, #facc15, #f59e0b)" }} />
 
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{
            width: 52, height: 52, borderRadius: 12,
            background: "linear-gradient(135deg, #facc15, #f59e0b)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 26, margin: "0 auto 14px",
          }}>🎯</div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: c.text, margin: "0 0 6px" }}>
            {success ? "✓ Signed in!" : t("auth.signinTitle")}
          </h1>
          <p style={{ fontSize: 13, color: c.muted, margin: 0 }}>
            {t("auth.signinSub")}
          </p>
        </div>
 
        {success ? (
          <div style={{ textAlign:"center", padding:"1rem 0" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🏆</div>
            <p style={{ color: "#4ade80", fontWeight: 700 }}>Redirecting to home…</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            {/* Server error */}
            {error && (
              <div style={{
                background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)",
                borderRadius: 7, padding: "10px 14px", marginBottom: 18,
                fontSize: 13, color: "#ef4444",
              }}>
                ⚠ {error}
              </div>
            )}
 
            <InputField name="email"    label={t("auth.emailLabel")}    type="email"    placeholder={t("auth.emailPh")} />
            <InputField name="password" label={t("auth.passwordLabel")} type={showPw ? "text" : "password"} placeholder={t("auth.passwordPh")} right />
 
            {/* Remember + Forgot */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
              <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 13, color: c.muted }}>
                <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)}
                  style={{ accentColor: "#facc15", width: 14, height: 14 }} />
                {t("auth.rememberMe")}
              </label>
              <a href="#" style={{ fontSize: 13, color: "#facc15", textDecoration: "none" }}>
                {t("auth.forgotPw")}
              </a>
            </div>
 
            {/* Submit */}
            <button type="submit" disabled={loading} style={{
              width: "100%", padding: "13px",
              background: loading ? "rgba(250,204,21,0.5)" : "linear-gradient(135deg, #facc15, #f59e0b)",
              border: "none", borderRadius: 8,
              fontSize: 14, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase",
              color: "#000", cursor: loading ? "not-allowed" : "pointer",
              transition: "all 0.2s",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            }}>
              {loading ? (
                <>
                  <span style={{ width:16, height:16, border:"2px solid #000", borderTopColor:"transparent", borderRadius:"50%", animation:"spin 0.7s linear infinite", display:"inline-block" }} />
                  Signing in…
                </>
              ) : t("auth.signinBtn")}
            </button>
 
            {/* Divider */}
            <div style={{ display:"flex", alignItems:"center", gap:12, margin:"20px 0" }}>
              <div style={{ flex:1, height:1, background:c.border }} />
              <span style={{ fontSize:12, color:c.muted }}>{t("auth.orDivider")}</span>
              <div style={{ flex:1, height:1, background:c.border }} />
            </div>
 
            {/* Social stubs */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:20 }}>
              {[["🟦","Discord"],["🟥","Google"]].map(([icon,label]) => (
                <button key={label} type="button" style={{
                  padding:"10px", borderRadius:8,
                  background:c.input, border:`1px solid ${c.border}`,
                  fontSize:13, color:c.text, cursor:"pointer",
                  display:"flex", alignItems:"center", justifyContent:"center", gap:7, fontWeight:600,
                }}>
                  {icon} {label}
                </button>
              ))}
            </div>
 
            {/* Redirect to sign up */}
            <p style={{ textAlign:"center", fontSize:13, color:c.muted }}>
              {t("auth.noAccount")}{" "}
              <Link to="/signup" style={{ color:"#facc15", fontWeight:700, textDecoration:"none" }}>
                {t("auth.signupLink")}
              </Link>
            </p>
          </form>
        )}
      </div>
 
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}