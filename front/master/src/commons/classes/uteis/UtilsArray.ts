import { UtilsObjeto } from './UtilsObjeto';
import { ItemDropDown } from './../../interfaces/utils/ItemDropDown';
import { Identificavel } from 'src/commons/interfaces/utils/Identificavel';
import { Distinguivel } from 'src/commons/interfaces/utils/Distinguivel';
//@dynamic
export class UtilsArray {
    public static removerIndiceDeUmArray(array: Array<any>, indice: number) {
        array.splice(indice, 1);
    }

    public static obterArraySemItensRepetidos<T>(array: Array<T>): Array<T> {
      const arrayRetorno: Array<T> = new Array<T>();
      if(!array) {
        return arrayRetorno;
      }
      for (let index = 0; index < array.length; index++) {
        const element = array[index];
        if(arrayRetorno.indexOf(element) === -1) {
          arrayRetorno.push(element);
        }
      }

      return arrayRetorno;
    }

    public static getCompareOfNumbers(): (a: any, b: any) => number {
      return (a: number, b: number) => a > b ? 1 : -1;
    }

   public static toListOfProperty<T>(array: Array<T>, nameOfProperty: string, distinct: boolean = false): Array<any> {
     const retorno: Array<any> = new Array<any>();
     array.forEach(itemArray => {
       if ((itemArray && distinct && retorno.indexOf(itemArray[nameOfProperty]) !== -1) || !itemArray ) {
         return;
       }

       retorno.push(itemArray[nameOfProperty]);
     })
     return retorno;
   }

    public static removerObjetoDoArray<T>(array: Array<T>, objeto: T): void {
      const posicaoObjetoNoArray = array.indexOf(objeto);
      posicaoObjetoNoArray !== -1 && array.splice(posicaoObjetoNoArray, 1);
    }

    public static clear<T>(lista: Array<T>) {
      lista.splice(0, lista.length);
    }

    public static clone<T>(lista: Array<T>) {
      const myClonedArray  = Object.assign([], lista);
      return myClonedArray;
    }


    public static obterIndiceDoObjetoNaLista<T>(lista: Array<T>, chave: string, valor: any): number {
        if(!lista) {
            return -1;
        }

        for (let index: number = 0; index < lista.length; index++) {
            const element: T = lista[index];
            if (valor === UtilsObjeto.obterValorDeUmaPropriedadeNoObjeto(element, chave)) {
                return index;
            }
        }

        return -1;
    }

    public static obterIndiceDoObjetoNaListaPorFuncaoDeComparacao<T>(lista: Array<T>, funcaoDeComparacao: (T) => boolean): number {
      if (!lista) {
          return -1;
      }

      for (let index: number = 0; index < lista.length; index++) {
          const element: T = lista[index];
          if (funcaoDeComparacao(element)) {
              return index;
          }
      }

      return -1;
  }


  public static obterObjetoDaListaPorChaveEValor<T>(lista: Array<T>, chave: string, valor: any): T {
    const indice: number = UtilsArray.obterIndiceDoObjetoNaLista(lista, chave, valor);
    if(indice == -1) {
      return null;
    }
    return lista[indice];
  }

  public static listStringToDropdownItem(listString: Array<string>): Array<ItemDropDown>{
    const retorno = new Array<ItemDropDown>();
    listString.forEach((texto) => {
      retorno.push({value: texto, label: texto});
    });
    return retorno;
  }

  public static seAlgumNomeNoArrayDeStringIniciaComOTextoReferencia(array: Array<string>, textoReferencia: string) {
    if(!array) {
      return false;
    }
    for (let index = 0; index < array.length; index++) {
      const element: string = array[index];
      if(element.indexOf(textoReferencia) === 0) {
        return true;
      }
    }

  }

  public static excluirDoArray(array: Array<Identificavel<any> | Distinguivel>, item: Identificavel<any> | Distinguivel) {
    const itemAsIdentificavel = (item as Identificavel<any>);
    const itemAsDistinguivel = (item as Distinguivel);
    UtilsArray.removerIndiceDeUmArray(array, UtilsArray.obterIndiceDoObjetoNaListaPorFuncaoDeComparacao(array, (objeto: Identificavel<any> | Distinguivel) => {
      const objetoAsIdentificavel = (objeto as Identificavel<any>);
      const objetoAsDistinguivel = (objeto as Distinguivel);
      if (!objeto
        || !item
        || ((!itemAsIdentificavel.getId
          || !itemAsIdentificavel.getId())
          && (!itemAsDistinguivel.getValorDistinto
            || !itemAsDistinguivel.getValorDistinto()))) {
        throw new Error('Item para exclusão não contém os parâmetros necessários.');
      }
      return itemAsIdentificavel.getId && itemAsIdentificavel.getId() ? itemAsIdentificavel.getId() === objetoAsIdentificavel.getId() : itemAsDistinguivel.getValorDistinto() === objetoAsDistinguivel.getValorDistinto();
    }));
  }


  public static seAlgumNomeNoArrayDeStringTemOMesmoInicioQueOTextoReferencia(array: Array<string>, textoReferencia: string) {
    if(!array || !textoReferencia) {
      return false;
    }
    for (let index = 0; index < array.length; index++) {
      const element: string = array[index];
      if(textoReferencia.indexOf(element) === 0) {
        return true;
      }
    }

  }

  public static forEachPropertiesOfObject(object: any, callback: (valorPropriedade: any, nomePropriedade?: string) => void) {
    Object.keys(object).forEach((key: string) => {
      callback(object[key], key);
    });
  }
}
