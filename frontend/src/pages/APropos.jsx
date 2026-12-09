import Timeline from "../components/Timeline.jsx";
import useApi from "../hooks/useApi.js";

export default function APropos({ profil }) {
  const parcours = useApi("/api/parcours");
  const initiales = profil.nom
    .split(" ")
    .map((m) => m[0])
    .join(""); // "PN"

  return (
    <section className="apropos">
      <title>À propos — Portfolio Mandaw Toure Seck</title>
      <div className="avatar" aria-hidden="true">{initiales}</div>
      <h1 className="section-title">À propos</h1>
      {profil.apropos?.map((t) => (
        <p key={t}>{t}</p>
      ))}

      <h2>Habilitations</h2>
      <ul>
        {profil.habilitations?.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>

      <h2>Langues</h2>
      <ul>
        {profil.langues?.map((l) => (
          <li key={l.langue}>{l.langue} : {l.niveau}</li>
        ))}
      </ul>

      <h2>Centres d'intérêt</h2>
      <ul>
        {profil.interets?.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>

      <h2>Parcours</h2>
      {parcours.data && <Timeline etapes={parcours.data} />}

      {profil.cv && (
        <p>
          <a className="btn btn-ghost" href={profil.cv} download>
            Télécharger mon CV (PDF)
          </a>
        </p>
      )}
    </section>
  );
}
