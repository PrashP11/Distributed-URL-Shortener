import { useState } from "react";
import { authApi } from "../api/urlApi";

export default function AuthModal({ onClose, onAuthenticated }) {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault(); setError("");
    if (mode === "register" && !name.trim()) return setError("Please enter your name.");
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError("Please enter a valid email address.");
    if (password.length < 8) return setError("Password must contain at least 8 characters.");
    setBusy(true);
    try {
      const payload = mode === "register" ? { name: name.trim(), email: email.trim(), password } : { email: email.trim(), password };
      const { data } = await (mode === "register" ? authApi.register(payload) : authApi.login(payload));
      localStorage.setItem("linkforge_token", data.token);
      const user = { name: data.name, email: data.email };
      localStorage.setItem("linkforge_user", JSON.stringify(user));
      onAuthenticated(user); onClose();
    } catch (e) { setError(e.userMessage || "Authentication failed. Please try again."); }
    finally { setBusy(false); }
  };

  return <div className="lf-overlay" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
    <section className="lf-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title">
      <button className="lf-modal-close" onClick={onClose} aria-label="Close">×</button>
      <h2 id="auth-title">{mode === "login" ? "Welcome back" : "Create your account"}</h2>
      <p>{mode === "login" ? "Sign in to manage your short links and analytics." : "Register to save and manage your short links."}</p>
      <form onSubmit={submit}>
        {mode === "register" && <label>Name<input value={name} onChange={(e) => setName(e.target.value)} maxLength={100} autoComplete="name" required /></label>}
        <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required /></label>
        <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={8} maxLength={72} autoComplete={mode === "login" ? "current-password" : "new-password"} required /></label>
        {error && <div className="lf-error" role="alert">{error}</div>}
        <button className="lf-primary" disabled={busy}>{busy ? "Please wait…" : mode === "login" ? "Sign in" : "Create account"}</button>
      </form>
      <div className="lf-switch">{mode === "login" ? "New to LinkForge?" : "Already have an account?"} <button onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}>{mode === "login" ? "Create account" : "Sign in"}</button></div>
    </section>
  </div>;
}
