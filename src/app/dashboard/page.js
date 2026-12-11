import Link from "next/link";

const dashboards = [
  { id: 1, nom: "Ventes" },
  { id: 2, nom: "Marketing" },
];

export default function Liste() {
  return dashboards.map((p) => (
    <Link key={p.id}
      href={`/dashboards/${p.id}`}>
      {p.nom}
    </Link>
  ));
}
