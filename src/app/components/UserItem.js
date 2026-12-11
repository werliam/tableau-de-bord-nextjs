//Client Component
'use client';

export default function UserItem({ user }) {
  const handleClick = () => {
       alert(`Utilisateur : ${user.name}`);
  };

  return (
    <li onClick={handleClick} style={{ cursor: 'pointer' }}>
      {user.name}
    </li>
  );
}
