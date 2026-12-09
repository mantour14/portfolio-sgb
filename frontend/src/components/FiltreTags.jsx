export default function FiltreTags({ tags, actif, onChange }) {
  const tous = ["Tous", ...tags];
  return (
    <div className="filtres" role="group" aria-label="Filtrer par thème">
      {tous.map((tag) => (
        <button
          key={tag}
          type="button"
          className={tag === actif ? "filtre actif" : "filtre"}
          aria-pressed={tag === actif}
          onClick={() => onChange(tag)}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}
