import { PaginaDeObjetos, InformacoesPaginacao } from '../pojos/PaginaDeObjetos';

export class UtilsObjeto {


  public static copiarPropriedadesDoObjetos<T>(objetoDestino: T, objetoOrigem: any) {
    objetoOrigem && objetoDestino && Object.keys(objetoOrigem).forEach((propName) => objetoDestino[propName] = objetoOrigem[propName]);
  }

  public static seObjetoIsVazio(objeto): Boolean {
    return objeto && Object.keys(objeto).length == 0;
  }


  public static seObjetosTemMesmosValoresNasSeguintesPropriedades <T> (objetoComparacao1: T, objetoComparacao2: T, ...nomesPropriedades: string[]): boolean {
    if(!objetoComparacao1 || !objetoComparacao2) {
      return false;
    }
    for (let index = 0; index < nomesPropriedades.length; index++) {
      const nomePropriedade = nomesPropriedades[index];
      if(objetoComparacao1[nomePropriedade] !== objetoComparacao2[nomePropriedade]) {
        return false;
      }
    }
    return true;
  }


  public static seObjetoSoTemArraysVaziosEPropriedadesIndefinidas(objeto): Boolean {
    if (UtilsObjeto.seObjetoIsVazio(objeto)) {
      return true;
    }

    let retorno = true;
    objeto && Object.keys(objeto).forEach(key => {
      const propriedade: any = objeto[key];
      if ((!UtilsObjeto.isArray(propriedade) && propriedade) || (UtilsObjeto.isArray(propriedade) && (<Array<any>>propriedade).length > 0)) {
        retorno = false;
      }
    });
    return retorno;
  }


  public static isArray(objeto) {
    return objeto && objeto.constructor && objeto.constructor.name === 'Array';
  }

  public static isPromise(objeto) {
    return objeto && objeto instanceof Promise;
  }

  public static obterValorDeUmaPropriedadeNoObjeto(objeto, nomePropriedade) {
    if (!nomePropriedade) {
      return null;
    }

    let retorno: any = null;
    const nomeCampoArray = (<string>nomePropriedade).split('.');
    for (let index = 0; index < nomeCampoArray.length; index++) {
      const pedacoNomeCampo = nomeCampoArray[index];
      if (UtilsObjeto.isArray(retorno)) {
        let novoRetorno = [];
        retorno.forEach(itemRetorno => novoRetorno.push(itemRetorno[pedacoNomeCampo]));
        retorno = novoRetorno;
      } else {
        retorno = retorno ? retorno[pedacoNomeCampo] : objeto[pedacoNomeCampo];
      }
      if (!retorno) {
        break;
      }
    }

    if (UtilsObjeto.isArray(retorno)) {
      return (<Array<any>>retorno).join(', ');
    } else {
      return retorno;
    }
  }




}
