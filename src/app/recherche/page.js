export default async function Recherche({ searchParams }) {
  const { q } = await searchParams;
  return <h1>Résultats pour : {q}</h1>;
}
