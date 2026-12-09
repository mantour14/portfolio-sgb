import CompetenceGroupe from "../components/CompetenceGroupe.jsx";
import Etat from "../components/Etat.jsx";
import useApi from "../hooks/useApi.js";

export default function Competences() {
  const { data: groupes, loading, error } = useApi("/api/competences");
  if (!groupes) return <Etat loading={loading} error={error} />;

  return (
    <section>
      <title>Compétences — Portfolio Mandaw Toure Seck</title>
      <h1 className="section-title">Compétences</h1>
      <div className="grid">
        {groupes.map((g) => (
          <CompetenceGroupe key={g.groupe} groupe={g.groupe} items={g.items} />
        ))}
      </div>
    </section>
  );
}
