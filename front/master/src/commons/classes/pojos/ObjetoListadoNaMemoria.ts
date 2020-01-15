export abstract class ObjetoListadoNaMemoria<T> {
    _identificadorNaMemoria: T;
    
    get identificadorNaMemoria(): T {
        return this._identificadorNaMemoria;
    }

    set identificadorNaMemoria(identificadorNaMemoria : T) {
        this._identificadorNaMemoria = identificadorNaMemoria;
    }
}