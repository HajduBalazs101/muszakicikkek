import React from 'react';
import Products from './Products';
export default function Card({termek}) {
    return (
            
                    <div key={termek.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                        <div className="card h-100 shadow-sm">
                            <p className="card-text">{termek.leiras}</p>
                            <img src={termek.kepek} className="card-img-top" alt={termek.name} style={{ height: '220px', objectFit: 'cover' }} />
                            <div className="card-body d-flex flex-column">
                                <h5 className="card-title">{termek.megnevezes}</h5>
                            </div>
                        </div>
                    </div>
            
        
    );
}