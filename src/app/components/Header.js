import Link from "next/link";
export default function header() {
    return (
        <header style={{ padding: "20px", background: "#ddd" }}>
            <h1>Mon application Next.js</h1>
            <nav style={{ display: "flex", gap: "20px", color: "red" }}>
                <Link href="/">Accueil</Link>
                <Link href="/about">À propos</Link>
                <Link href="/dashboard">Dashboard</Link>
                <Link href="/user">user</Link>
                <Link href="/compteur">compteur</Link>
                <Link href="/produit">produit</Link>
            </nav>
        </header>
    );

}

