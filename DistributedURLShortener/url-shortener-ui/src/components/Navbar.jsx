import { useState } from "react";
import "./Navbar.css";

function Navbar({ onLogin }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    {
      id: "home",
      label: "Home",
      href: "#home",
    },
    {
      id: "analytics",
      label: "Analytics",
      href: "#analytics",
    },
    {
      id: "features",
      label: "Features",
      href: "#features",
    },
    {
      id: "about",
      label: "About",
      href: "#about",
    },
  ];

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  const handleLogin = () => {
    setMenuOpen(false);

    if (typeof onLogin === "function") {
      onLogin();
    } else {
      console.log("Login clicked");
    }
  };

  return (
    <header className="navbar">

      {/* Logo */}

      <a
        href="#home"
        className="logo"
        aria-label="LinkForge Home"
        onClick={handleNavClick}
      >
        <span className="logoIcon">🔗</span>

        <span className="logoText">
          LinkForge
        </span>
      </a>

      {/* Desktop Navigation */}

      <nav
        className={`navMenu ${
          menuOpen ? "open" : ""
        }`}
        aria-label="Main navigation"
      >
        <ul className="navLinks">

          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                className={
                  item.id === "home"
                    ? "active"
                    : ""
                }
                onClick={handleNavClick}
              >
                {item.label}
              </a>
            </li>
          ))}

        </ul>

        {/* Mobile Login */}

        <button
          type="button"
          className="loginBtn mobileLogin"
          onClick={handleLogin}
        >
          Login
        </button>
      </nav>

      {/* Desktop Login */}

      <button
        type="button"
        className="loginBtn desktopLogin"
        onClick={handleLogin}
      >
        Login
      </button>

      {/* Mobile Menu Button */}

      <button
        type="button"
        className={`menuToggle ${
          menuOpen ? "open" : ""
        }`}
        onClick={() =>
          setMenuOpen((previous) => !previous)
        }
        aria-label={
          menuOpen
            ? "Close navigation menu"
            : "Open navigation menu"
        }
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

    </header>
  );
}

export default Navbar;