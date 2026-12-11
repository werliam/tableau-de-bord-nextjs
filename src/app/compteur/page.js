'use client'
import { useState } from 'react';
import ButtonCmp from '../components/ButtonCmp'

export default function Compteur() {
    const [n, setN] = useState(0);
    return (
        <div>
            <button onClick={() => setN(n + 1)}>
                Clics : {n}
            </button>
            <ButtonCmp />
        </div>


    );
}
