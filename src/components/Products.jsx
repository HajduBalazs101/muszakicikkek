import { useEffect, useState } from 'react';
import Card from '../components/Card.jsx';
import axios from 'axios';

export default function Products() {
    const [termekek, setTermekek] = useState([]);

    useEffect(() => {
        axios.get('/api/Tipusok')
            .then((valasz) => setTermekek(valasz.data));
    }, []);

    return (
        <div className='row g-4'>
            {termekek.map((termek) => (
                <Card key={termek.id} termek={termek} />
            ))}
        </div>
    )
}