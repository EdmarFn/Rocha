import { TipoOrdenacao } from "../../enums/TipoOrdenacao";
import { GrupoDeParametrosParaListagemLazy } from "./GrupoDeParametrosParaListagemLazy";
import { UtilsArray } from "../uteis/UtilsArray";

export class GrupoDeParametrosParaListagemLazyBuilder {
  private constructor(private grupoDeParametrosParaListagemLazy: GrupoDeParametrosParaListagemLazy) {

  }
  public static toParametroBusca(nomeCampo: String, textoBusca: String, tipoComparacao: String = 'like'): String {
    return nomeCampo + ',' + textoBusca + ',' + tipoComparacao;
  }

  static new(grupo?: GrupoDeParametrosParaListagemLazy): GrupoDeParametrosParaListagemLazyBuilder {
    return new GrupoDeParametrosParaListagemLazyBuilder(grupo ? grupo : new GrupoDeParametrosParaListagemLazy());
  }

  addParametroOrdenacao(nomeCampo: String, tipoOrdenacao: TipoOrdenacao): GrupoDeParametrosParaListagemLazyBuilder {
    this.grupoDeParametrosParaListagemLazy.parametrosDeOrdenacao.push(nomeCampo + ',' + tipoOrdenacao);
    return this;
  }

  addParametroBusca(nomeCampo: String, textoBusca: String, tipoComparacao?: String): GrupoDeParametrosParaListagemLazyBuilder {
    this.grupoDeParametrosParaListagemLazy.parametrosDeBusca.push(GrupoDeParametrosParaListagemLazyBuilder.toParametroBusca(nomeCampo, textoBusca, tipoComparacao));
    return this;
  }

  replaceParametroBusca(nomeCampo: String, textoBusca: String, tipoComparacao: String = 'like'): GrupoDeParametrosParaListagemLazyBuilder {
    const parametros = this.grupoDeParametrosParaListagemLazy.parametrosDeBusca;
    const posicaoNaLista = UtilsArray.obterIndiceDoObjetoNaListaPorFuncaoDeComparacao(parametros,
      (parametro) => {
        return parametro.indexOf(nomeCampo + ',') != -1;
      });

    posicaoNaLista != -1 && UtilsArray.removerIndiceDeUmArray(parametros, posicaoNaLista);
    this.grupoDeParametrosParaListagemLazy.parametrosDeBusca.push(nomeCampo + ',' + textoBusca + ',' + tipoComparacao);
    return this;
  }

  setGlobalSearch(textoBusca: String): GrupoDeParametrosParaListagemLazyBuilder {
    this.grupoDeParametrosParaListagemLazy.buscaGlobal = textoBusca;
    return this;
  }

  setOffSet(offSet: Number): GrupoDeParametrosParaListagemLazyBuilder {
    this.grupoDeParametrosParaListagemLazy.offSet = offSet;
    return this;
  }

  setLimit(limit: Number): GrupoDeParametrosParaListagemLazyBuilder {
    this.grupoDeParametrosParaListagemLazy.limit = limit;
    return this;
  }

  build(): GrupoDeParametrosParaListagemLazy {
    return this.grupoDeParametrosParaListagemLazy;
  }


}




