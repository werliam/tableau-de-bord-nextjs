"use client"
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function DashboardLayout({ children }) {
  const curPat = usePathname();
  const router = useRouter();
const dashboards = [
  { id: 1, nom: "Ventes" },
  { id: 2, nom: "Marketing" },
  { id: 3, nom: "marcher" },
  { id: 4, nom: "velo" },
  { id: 5, nom: "train" },
  { id: 6, nom: "voler" },
];
  console.log(curPat);
  return (
    <div style={{ display: "flex" }}>
      <div style={{ width: "200px", background: "#f2f21f", padding: "20px" }}>
        <h2>Menu Dashboard</h2>

        <Link style={{ color: curPat === "/dashboard/autrePage1" ? "blue" : "black" }} href="/dashboard/autrePage1">autrePage1</Link><br />        <Link href="/dashboard/autrePage2">autrePage2</Link><br />
        <button onClick={() => router.push('/')}>home</button>

        <br /><br />
        {dashboards.map((p) => (
          <div key={p.id} >
            <Link href={`/dashboard/${p.id}`}>{p.nom}</Link>
          </div>
        ))}
      </div>

      <main style={{ padding: "20px" }}>
        {children}
      </main>

    </div >
  );
}
