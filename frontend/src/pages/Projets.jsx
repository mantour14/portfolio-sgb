import { useState } from "react";
import ProjetCard from "../components/ProjetCard.jsx";
import FiltreTags from "../components/FiltreTags.jsx";
import BarreRecherche from "../components/BarreRecherche.jsx";
import Etat from "../components/Etat.jsx";
import useApi from "../hooks/useApi.js";

// Texte d'un projet dans lequel on cherche, en minuscules
const texteDe = (p) =>
  [p.titre, p.resume, ...p.tags, ...p.technos].join(" ").toLowerCase();

export default function Projets() {
  const { data: projets, loading, error } = useApi("/api/projets");
  const [tagActif, setTagActif] = useState("Tous");
  const [recherche, setRecherche] = useState("");

  if (!projets) return <Etat loading={loading} error={error} />;

  // Tous les tags, sans doublons, triés
  const tags = [...new Set(projets.flatMap((p) => p.tags))].sort();
  const mot = recherche.trim().toLowerCase();

  // Les deux filtres se combinent
  const visibles = projets
    .filter((p) => tagActif === "Tous" || p.tags.includes(tagActif))
    .filter((p) => texteDe(p).includes(mot))
    .sort((a, b) => b.annee - a.annee);

  return (
    <section>
      <title>Projets — Portfolio Mandaw Toure Seck</title>
      <h1 className="section-title">Projets</h1>
      <BarreRecherche valeur={recherche} onChange={setRecherche} />
      <FiltreTags tags={tags} actif={tagActif} onChange={setTagActif} />
      <p className="compteur">{visibles.length} projet(s)</p>
      {visibles.length === 0 && <p>Aucun projet ne correspond.</p>}
      <div className="grid">
        {visibles.map((p, i) => (
          <ProjetCard key={p.slug} projet={p} niveauTitre="h2" prioritaire={i === 0} />
        ))}
      </div>
    </section>
  );
}
