import "./Navbar.css";

function Navbar() {
    return (
        <nav className="navbar">

            <div className="logo">
                🔗 LinkForge
            </div>

            <ul className="navLinks">
                <li>Home</li>
                <li>Analytics</li>
                <li>Features</li>
                <li>About</li>
            </ul>

            <button className="loginBtn">
                Login
            </button>

        </nav>
    );
}

export default Navbar;