export default async function page1() {
   await new Promise(resolve => setTimeout(resolve, 3000));
  return (
    <div>
      <h1>page1</h1>
      <p>allo1</p>
    </div>
  );
}
