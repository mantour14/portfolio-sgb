// Reçoit le thème et la fonction de bascule depuis App (hook useTheme)
export default function BoutonTheme({ theme, basculer }) {
  const sombre = theme === "sombre";
  return (
    <button
      type="button"
      className="btn-theme"
      onClick={basculer}
      aria-label={sombre ? "Passer au thème clair" : "Passer au thème sombre"}
      title={sombre ? "Thème clair" : "Thème sombre"}
    >
      {sombre ? "☀" : "☾"}
    </button>
  );
}
