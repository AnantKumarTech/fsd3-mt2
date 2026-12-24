import { NavLink } from "react-router-dom";
export default function Navbar() {
  return <header className="topbar"><NavLink to="/" className="brand"><span className="brand-mark">C</span><span>Campus<span className="brand-light">Care</span><small>FACILITY SUPPORT PORTAL</small></span></NavLink><nav><NavLink to="/">Dashboard</NavLink><NavLink to="/submit">Submit complaint</NavLink><NavLink to="/complaints">All complaints</NavLink></nav></header>;
}
