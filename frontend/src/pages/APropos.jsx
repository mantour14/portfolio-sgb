import Timeline from "../components/Timeline.jsx";
import Etat from "../components/Etat.jsx";
import useApi from "../hooks/useApi.js";

// Petite carte réutilisable : un titre + une liste
function Bloc({ titre, items, rendu = (x) => x }) {
  if (!items?.length) return null;
  return (
    <div className="card bloc">
      <h2>{titre}</h2>
      <ul>
        {items.map((x, i) => (
          <li key={i}>{rendu(x)}</li>
        ))}
      </ul>
    </div>
  );
}

export default function APropos({ profil }) {
  const parcours = useApi("/api/parcours");
  const initiales = profil.nom
    .split(" ")
    .map((m) => m[0])
    .join(""); // "MTS"

  return (
    <section className="apropos">
      <title>{`À propos — ${profil.nom}`}</title>

      <header className="apropos-tete">
        <div className="avatar" aria-hidden="true">{initiales}</div>
        <div>
          <h1>À propos</h1>
          {profil.sousTitre && <p className="sous-titre">{profil.sousTitre}</p>}
        </div>
      </header>

      {profil.apropos?.map((t) => (
        <p key={t}>{t}</p>
      ))}

      {profil.cv && (
        <p>
          <a className="btn" href={profil.cv} download>
            Télécharger mon CV (PDF)
          </a>
        </p>
      )}

      <div className="blocs">
        <Bloc
          titre="Langues"
          items={profil.langues}
          rendu={(l) => (
            <>
              <strong>{l.langue}</strong> : {l.niveau}
            </>
          )}
        />
        <Bloc titre="Habilitations" items={profil.habilitations} />
        <Bloc titre="Qualités" items={profil.qualites} />
        <Bloc titre="Centres d'intérêt" items={profil.interets} />
      </div>

      <h2>Parcours</h2>
      {parcours.data ? (
        <Timeline etapes={parcours.data} />
      ) : (
        <Etat loading={parcours.loading} error={parcours.error} />
      )}
    </section>
  );
}
