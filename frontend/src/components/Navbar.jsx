import { NavLink } from "react-router";
import BoutonTheme from "./BoutonTheme.jsx";

export default function Navbar({ nom, theme, basculer }) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <NavLink to="/" className="logo">
          {nom}
        </NavLink>
        <nav aria-label="Navigation principale">
          <NavLink to="/" end>Accueil</NavLink>
          <NavLink to="/projets">Projets</NavLink>
          <NavLink to="/competences">Compétences</NavLink>
          <NavLink to="/a-propos">À propos</NavLink>
        </nav>
        <BoutonTheme theme={theme} basculer={basculer} />
      </div>
    </header>
  );
}
