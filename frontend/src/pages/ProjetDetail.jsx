import { Link, useParams } from "react-router";
import Etat from "../components/Etat.jsx";
import useApi from "../hooks/useApi.js";

export default function ProjetDetail() {
  const { slug } = useParams(); // /projets/plans-exe-autocad
  const { data: projet, loading, error } = useApi(`/api/projets/${slug}`);

  if (!projet) return <Etat loading={loading} error={error} />;

  return (
    <article className="detail">
      {/* React 19 : <title> et <meta> sont placés dans <head> */}
      <title>{`${projet.titre} — Portfolio Mandaw Toure Seck`}</title>
      <meta name="description" content={projet.resume} />

      <Link to="/projets">← Retour aux projets</Link>
      <h1>{projet.titre}</h1>
      {projet.image && (
        <img
          className="projet-image detail-image"
          src={projet.image}
          alt={projet.imageAlt ?? ""}
          width="800"
          height="450"
        />
      )}
      <ul className="tags">
        {projet.tags.map((t) => (
          <li key={t} className="tag">{t}</li>
        ))}
      </ul>
      {projet.contexte && (
        <>
          <h2>Contexte</h2>
          <p>{projet.contexte}</p>
        </>
      )}
      <h2>Ce que j'ai réalisé</h2>
      <ul>
        {projet.realisations.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
      <p className="resultat">{projet.resultat}</p>
      <p className="technos">{projet.technos.join(" · ")}</p>
    </article>
  );
}
