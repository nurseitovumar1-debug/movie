import { NavLink } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <NavLink to="/" className="logo">
          🎬 Кино Билет
        </NavLink>

        <nav className="nav">
          <NavLink to="/" className="nav-link">
            Главная
          </NavLink>
          <NavLink to="/favorites" className="nav-link">
            Избранное
          </NavLink>
          <NavLink to="/my-bookings" className="nav-link">
            Мои билеты
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;
