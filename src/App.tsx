import React, { useState } from 'react';
import Filme from './components/Filme';
import SearchBar from './components/SearchBar';
import { Filme as FilmeType } from './types';

const filmesIniciais: FilmeType[] = [
  {
    id: 1,
    titulo: 'Os Vingadores',
    ano: 2012,
    posterUrl: 'https://i0.wp.com/cinegrandiose.com/wp-content/uploads/Avengers-1.png?fit=960%2C540&ssl=1',
    descricao: '"Os Vingadores" (2012), é um filme de super-heróis da Marvel que reúne os principais personagens do Universo Cinematográfico Marvel (UCM)',
    diretor: "",
    genero: 'Ficção Científica'
  },
  {
    id: 2,
    titulo: 'Vingadores: Era de Ultron',
    ano: 2015,
    posterUrl: 'https://sm.ign.com/t/ign_br/articlepage/b/behold-the-new-poster-for-marvels-avengers-age-of/behold-the-new-poster-for-marvels-avengers-age-of_qrch.1280.jpg',
    descricao: 'Ao tentar proteger o planeta de ameaças, Tony Stark constrói um sistema de inteligência artificial que cuidaria da paz mundial.',
    diretor: "",
    genero: 'Ficção Científica'
  },
  {
    id: 3,
    titulo: 'Vingadores Guerra Infinita',
    ano: 2018,
    posterUrl: 'https://loggado.com/wp-content/uploads/2018/04/guerra-infinita.jpg',
    descricao: 'Em Vingadores: Guerra Infinita, Thanos enfim chega à Terra, disposto a reunir as Joias do Infinito.',
    diretor: "",
    genero: 'Ficção Científica'
  },
  {
    id: 4,
    titulo: 'Vingadores Ultimato',
    ano: 2019,
    posterUrl: 'https://lbatistaautor.com/wp-content/uploads/2023/06/scale.jpg',
    descricao: 'Após Thanos eliminar metade das criaturas vivas em Vingadores: Guerra Infinita, os heróis precisam lidar com a dor da perda de amigos e seus entes queridos.',
    diretor: "",
    genero: 'Ficção Científica'
  },
];

const App: React.FC = () => {
  const [filmes] = useState<FilmeType[]>(filmesIniciais);
  const [termoBusca, setTermoBusca] = useState<string>('');

  const filmesFiltrados = filmes.filter(filme =>
    filme.titulo.toLowerCase().includes(termoBusca.toLowerCase()) ||
    filme.diretor.toLowerCase().includes(termoBusca.toLowerCase()) ||
    filme.genero.toLowerCase().includes(termoBusca.toLowerCase())
  );

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Catálogo de Filmes</h1>
      <SearchBar termoBusca={termoBusca} setTermoBusca={setTermoBusca} />

      {filmesFiltrados.length > 0 ? (
        <div className="row">
          {filmesFiltrados.map((filme) => (
            <div key={filme.id} className="col-md-6 col-lg-4" style={{ padding: '10px 10px 10px 10px' }}>
              <Filme filme={filme} />
            </div>
          ))}
        </div>
      ) : (
        <div className="alert alert-warning text-center" role="alert">
          Nenhum filme encontrado com o termo de busca "<strong>{termoBusca}</strong>".
        </div>
      )}
    </div>
  );
};

export default App;