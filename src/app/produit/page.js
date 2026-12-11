import Panier from '@/_components/Panier';
import ListeProduits from '@/_components/ListProduits';
 
export default function Page() {
  return (
    <div>
        <h1>Produits</h1>
    <Panier>
      <ListeProduits />  {/* serveur */}
    </Panier>
 
    </div>
  );
}