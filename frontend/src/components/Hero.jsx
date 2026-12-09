import { Link } from "react-router";

export default function Hero({ profil }) {
  const { nom, titre, accroche, disponibilite, cv } = profil;
  return (
    <section className="hero">
      <p className="dispo">{disponibilite}</p>
      <h1>{nom}</h1>
      <p className="titre">{titre}</p>
      <p className="accroche">{accroche}</p>
      <div className="actions">
        <Link className="btn" to="/projets">Voir mes projets</Link>
        {cv && (
          <a className="btn btn-ghost" href={cv} download>
            Télécharger mon CV (PDF)
          </a>
        )}
      </div>
    </section>
  );
}
