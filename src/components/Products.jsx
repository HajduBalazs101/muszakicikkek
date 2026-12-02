import React from 'react'
import { useState } from 'react';
import Card from '../components/Card.jsx';
import { useEffect } from 'react';
export default function Products() {
    const [termekek, setTermekek] = useState([]);

    useEffect(() => {
        fetch('https://localhost:7082/api/Tipusok')
            .then((res) => res.json())
            .then((data) => setTermekek(data));
    }, []);

    return (
        <div className='row g-4'>
                {termekek.map((termek) => {
                    return <Card key= {termek.id} termek= {termek}/>
                })}
        </div>
    )
}