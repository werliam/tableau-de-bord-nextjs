'use client'
import { useState } from 'react';
 
export default function Panier({ children }) {
  const [ouvert, setOuvert] = useState(false);
  return (
    <div>
      <button onClick={() => setOuvert(!ouvert)}>Panier</button>
      {ouvert && children}
    </div>
  );
}