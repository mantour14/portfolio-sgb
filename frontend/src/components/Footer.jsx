export default function Footer({ profil }) {
  const { nom, github, linkedin, email } = profil;
  return (
    <footer className="footer">
      <div className="container">
        <p>© {new Date().getFullYear()} {nom}</p>
        <p className="liens">
          {github && <a href={github} target="_blank" rel="noreferrer">GitHub</a>}
          {linkedin && <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
          {email && <a href={`mailto:${email}`}>E-mail</a>}
        </p>
      </div>
    </footer>
  );
}
