import { Link } from "react-router";
import Hero from "../components/Hero.jsx";
import ProjetCard from "../components/ProjetCard.jsx";
import Etat from "../components/Etat.jsx";
import useApi from "../hooks/useApi.js";

export default function Accueil({ profil }) {
  const { data: projets, loading, error } = useApi("/api/projets");
  return (
    <>
      <title>{`${profil.nom} — Portfolio Mandaw Toure Seck`}</title>
      <Hero profil={profil} />
      <section>
        <h2 className="section-title">Projets récents</h2>
        {!projets ? (
          <Etat loading={loading} error={error} />
        ) : (
          <div className="grid">
            {projets.slice(0, 3).map((p, i) => (
              <ProjetCard key={p.slug} projet={p} prioritaire={i === 0} />
            ))}
          </div>
        )}
        <p><Link to="/projets">Tous les projets →</Link></p>
      </section>
    </>
  );
}
