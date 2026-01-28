import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      {/* BRAND */}
      <div className="navbar-brand">
        🛡️ <span>MMP</span>
        <span className="age-badge">Age 8–13</span>
      </div>

      {/* LINKS */}
      <div className="navbar-links">
        <Link to="/watch">🎬 Watch</Link>
        <Link to="/age">🎯 Age Picks</Link>
        <Link to="/links">🔗 Unsafe Links</Link>
        <Link to="/language">🗣️ Language Safety</Link>
        <Link to="/mature">🚫 Mature Filter</Link>
        <Link to="/screentime">⏱️ Screen Time</Link>
      </div>

      {/* DASHBOARD */}
      <div className="navbar-dashboard">
        <Link to="/parent">📊 Dashboard</Link>
      </div>
    </nav>
  );
}

export default Navbar;
