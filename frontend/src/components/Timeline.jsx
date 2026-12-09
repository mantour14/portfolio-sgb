// Frise du parcours : période, type (badge), titre, organisme, description.
const LIBELLES = { formation: "Formation", experience: "Expérience" };

export default function Timeline({ etapes }) {
  return (
    <ol className="timeline">
      {etapes.map(({ periode, titre, organisme, lieu, description, type }) => (
        <li key={`${periode}-${titre}`} className={`etape ${type}`}>
          <div className="etape-tete">
            <span className="periode">{periode}</span>
            <span className={`badge ${type}`}>{LIBELLES[type] ?? type}</span>
          </div>
          <h3>{titre}</h3>
          {(organisme ?? lieu) && <p className="lieu">{organisme ?? lieu}</p>}
          {description && <p className="description">{description}</p>}
        </li>
      ))}
    </ol>
  );
}
