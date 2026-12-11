const dashboards = [
  { id: 1, nom: "Ventes" },
  { id: 2, nom: "Marketing" },
  { id: 3, nom: "marcher" },
  { id: 4, nom: "velo" },
  { id: 5, nom: "train" },
  { id: 6, nom: "voler" },
];

export default async function Detail({ params }) {
  const { id } = await params;
  const p = dashboards.find(
    (x) => x.id === Number(id)
  );
  return <h1>{p ? p.nom : "Introuvable"}</h1>;
}
