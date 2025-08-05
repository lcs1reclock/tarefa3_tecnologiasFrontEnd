import React from 'react';
import { FilmeProps } from '../types';

const Filme: React.FC<FilmeProps> = ({ filme }) => {
    return (
        <div className="card h-100 border-0 shadow-lg" style={{ borderRadius: '15px', overflow: 'auto', transition: 'transform 0.3s ease-in-out', marginBottom: '30px' }}>
            <img
                src={filme.posterUrl}
                className="card-img-top"
                alt={`Poster de ${filme.titulo}`}
                style={{ height: '280px', objectFit: 'cover' }}
            />
            <div className="card-body d-flex flex-column" style={{ backgroundColor: '#f8f9fa' }}>
                <h5 className="card-title text-truncate mb-1" title={filme.titulo} style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>
                    {filme.titulo}
                </h5>
                <h6 className="card-subtitle mb-2 text-muted" style={{ fontSize: '0.9rem' }}>
                    {filme.diretor} ({filme.ano})
                </h6>
                <p className="card-text mt-auto text-secondary" style={{ fontSize: '0.85rem' }}>
                    Gênero: {filme.genero}
                </p>
            </div>
            <style>{`.card:hover { transform: translateY(-5px);}`}</style>
        </div>
    );
};

export default Filme;