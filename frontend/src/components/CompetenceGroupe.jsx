// niveau : 1 = notions, 2 = autonome, 3 = avancé
const LIBELLES = ["", "Notions", "Autonome", "Avancé"];

export default function CompetenceGroupe({ groupe, items }) {
  return (
    <div className="card">
      <h2>{groupe}</h2>
      <ul className="skills">
        {items.map(({ nom, niveau }) => (
          <li key={nom}>
            <span>{nom}</span>
            <span className="niveau" role="img" title={LIBELLES[niveau]} aria-label={`Niveau : ${LIBELLES[niveau]}`}>
              {[1, 2, 3].map((n) => (
                <i key={n} className={n <= niveau ? "on" : ""} />
              ))}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
