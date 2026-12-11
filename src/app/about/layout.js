import Link from "next/link";

export default function AboutLayout({ children }) {
  return (
    <div>
      <header>
        <h2>Section a propos</h2>
        <Link href="/">Retour a l'accueil</Link>
      </header>
      <main>
        {children}
      </main>
      <footer>
        Footer About
      </footer>
    </div>
  );
}
