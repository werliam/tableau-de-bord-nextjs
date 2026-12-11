import UserItem from '../components/UserItem'
import ListeProduits from '../components/ListeProduits'
import Panier from '../components/Panier';
export default async function Page() {
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    const users = await res.json();

    return (
        <div>
            <ul>
                {users.map(u => (
                    <UserItem key={u.id} user={u} />
                ))}
            </ul>
            <Panier>
                <ListeProduits />  {/* serveur */}
            </Panier>

        </div>

    );
}
