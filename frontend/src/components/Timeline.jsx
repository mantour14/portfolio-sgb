export default function Timeline({ etapes }) {
  return (
    <ol className="timeline">
      {etapes.map(({ periode, titre, lieu, type }) => (
        <li key={`${periode}-${titre}`} className={`etape ${type}`}>
          <span className="periode">{periode}</span>
          <strong>{titre}</strong>
          <span className="lieu">{lieu}</span>
        </li>
      ))}
    </ol>
  );
}
