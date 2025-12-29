import { NavLink } from "react-router-dom";
import "./Header.css";

const Header = () => (
    <header className="header">
        <span>Static Pages</span>
        <nav>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contacts">Contacts</NavLink>
            <NavLink to="/divisions">Divisions</NavLink>
            <NavLink to="/admin">Admin</NavLink>

        </nav>
    </header>
);

export default Header;
