export class PaginaDeObjetos<T> {
    informacoesDePaginacao: InformacoesPaginacao;
    objetos: Array<T>;
}

export class InformacoesPaginacao {
    total: number;
    offset: number;
    limit: number;
}
