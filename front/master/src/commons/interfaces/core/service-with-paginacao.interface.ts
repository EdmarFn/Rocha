import { GrupoDeParametrosParaListagemLazy } from '../../classes/pojos/GrupoDeParametrosParaListagemLazy';
export interface ServiceComPaginacao {
  obterPaginaDeObjetos(parametrosParaBusca: GrupoDeParametrosParaListagemLazy): Promise<any>;
}
