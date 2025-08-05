export interface Filme {
    id: number;
    titulo: string;
    diretor: string;
    ano: number;
    genero: string;
    posterUrl: string;
    descricao: string;
}

export interface SearchBarProps {
    termoBusca: string;
    setTermoBusca: (termo: string) => void;
}

export interface FilmeProps {
    filme: Filme;
}