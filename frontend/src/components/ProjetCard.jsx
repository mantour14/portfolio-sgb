import { Link } from "react-router";

// niveauTitre : h2 sur la page Projets (sous le h1), h3 sous une section h2.
// prioritaire : 1re image visible -> chargée tout de suite (LCP).
export default function ProjetCard({ projet, niveauTitre = "h3", prioritaire = false }) {
  const Titre = niveauTitre;
  const { slug, titre, resume, tags, annee, technos, image, imageAlt } = projet;
  return (
    <article className="card projet-card">
      {image && (
        <img
          className="projet-image"
          src={image}
          alt={imageAlt ?? ""}
          width="800"
          height="450"
          loading={prioritaire ? "eager" : "lazy"}
          fetchPriority={prioritaire ? "high" : "auto"}
          decoding="async"
        />
      )}
      <div className="projet-head">
        <Titre>
          <Link to={`/projets/${slug}`}>{titre}</Link>
        </Titre>
        <span className="annee">{annee}</span>
      </div>
      <p>{resume}</p>
      <ul className="tags">
        {tags.map((tag) => (
          <li key={tag} className="tag">{tag}</li>
        ))}
      </ul>
      <p className="technos">{technos.join(" · ")}</p>
    </article>
  );
}
