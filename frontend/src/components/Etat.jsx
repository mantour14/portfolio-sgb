// Affiche l'état de chargement ou d'erreur
export default function Etat({ loading, error }) {
  if (error) {
    return (
      <p className="etat erreur" role="alert">
        ⚠️ {error}
      </p>
    );
  }
  if (loading) return <p className="etat">Chargement…</p>;
  return null;
}
