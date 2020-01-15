import { UtilsArray } from "../uteis/UtilsArray";

// tslint:disable-next-line: no-shadowed-variable
export class Cacheador<E, T> {
    public cache: Array<T> = new Array<T>();
    constructor(public newItem: (parametrosEntrada: E) => T, public compareItens: (item1: T, item2: E) => boolean) {

    }

    get(parametrosEntrada: E) {
        const indiceDoObjeto = UtilsArray.obterIndiceDoObjetoNaListaPorFuncaoDeComparacao(this.cache, (itemDaLista) => {
            return this.compareItens(itemDaLista, parametrosEntrada);
        });
        if (indiceDoObjeto !== -1) {
            return this.cache[indiceDoObjeto];
        } else {
            const item = this.newItem(parametrosEntrada);
            this.cache.push(item);
            return item;
        }
    }

    limparCache() {
        this.cache.splice(0,this.cache.length);
    }
}
