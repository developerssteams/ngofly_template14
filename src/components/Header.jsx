import { Link } from "react-router-dom";
import { NavA, LoginLink } from "./NavLinks";

export default function Header() {
  return (
    <header className="g-hd">
      <div className="w">
        <Link
          to="/"
          className="g-o"
          style={{ fontSize: "18.5px", fontWeight: "700", display: "flex", alignItems: "center", gap: "10px" }}
        >
          <span style={{ width: "14px", height: "30px", background: "#E03A3E", display: "block" }}></span>Umang Care
        </Link>
        <nav>
          <NavA to="/">Home</NavA>
          <NavA to="/about">About Us</NavA>
          <NavA to="/campaigns">Campaigns</NavA>
          <NavA to="/gallery">Gallery</NavA>
          <NavA to="/documents">Documents</NavA>
          <NavA to="/contact">Contact</NavA>
        </nav>
        <LoginLink className="g-o" style={{ padding: "12px 4px", fontSize: "13px", letterSpacing: ".06em" }}>
          Login
        </LoginLink>
        <Link to="/campaigns" className="g-btn" style={{ minHeight: "44px" }}>
          Donate Now
        </Link>
      </div>
    </header>
  );
}
