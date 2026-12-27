import { useState } from "react";
import "./Navbar.css";
function Navbar({ onLogin, user, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);
  return <header className="navbar">
    <a href="#home" className="logo" aria-label="LinkForge Home" onClick={close}><span className="logoIcon">🔗</span><span className="logoText">LinkForge</span></a>
    <nav className={`navMenu ${menuOpen ? "open" : ""}`} aria-label="Main navigation" id="main-navigation">
      <ul className="navLinks"><li><a href="#home" onClick={close}>Home</a></li>{user && <li><a href="#my-links" onClick={close}>My Links</a></li>}</ul>
      {user ? <button type="button" className="loginBtn mobileLogin" onClick={() => { close(); onLogout?.(); }}>Sign out</button> : <button type="button" className="loginBtn mobileLogin" onClick={() => { close(); onLogin?.(); }}>Sign in</button>}
    </nav>
    {user ? <div className="nav-user"><span title={user.email}>{user.name || user.email}</span><button type="button" className="loginBtn desktopLogin" onClick={onLogout}>Sign out</button></div> : <button type="button" className="loginBtn desktopLogin" onClick={onLogin}>Sign in</button>}
    <button type="button" className={`menuToggle ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen((v) => !v)} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="main-navigation"><span /><span /><span /></button>
  </header>;
}
export default Navbar;
