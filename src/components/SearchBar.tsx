import React from 'react';
import { SearchBarProps } from '../types';

const SearchBar: React.FC<SearchBarProps> = ({ termoBusca, setTermoBusca }) => {
  return (
    <div className="mb-4">
      <input
        type="text"
        className="form-control"
        placeholder="Buscar filmes por título, diretor ou gênero..."
        value={termoBusca}
        onChange={(e) => setTermoBusca(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;