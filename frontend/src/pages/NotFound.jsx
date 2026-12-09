import { Link } from "react-router";

export default function NotFound() {
  return (
    <section>
      <title>Page introuvable — Portfolio Mandaw Toure Seck</title>
      <h1>404 — Page introuvable</h1>
      <p>Cette page n'existe pas (ou plus).</p>
      <Link to="/">← Retour à l'accueil</Link>
    </section>
  );
}
