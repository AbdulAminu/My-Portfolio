import "./Navbar.css";
import { NavLink } from "react-router-dom";

export function Navbar() {
  return (
    <div>
      <nav className="Navbar-Container">
        <section className="Heading">
          <h1 className="Name">
            Aminu <span>Abdulrasheed</span>
          </h1>
        </section>

        <section className="Navigation-elements">
          <ul className="elements">
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/About">About</NavLink></li>
            <li><NavLink to="/skills">Skills</NavLink></li>
            <li><NavLink to="/Project">Projects</NavLink></li>
          </ul>
        </section>
      </nav>
     
    </div>
  );
}