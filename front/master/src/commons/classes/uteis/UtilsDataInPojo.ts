import { PaginaDeObjetos, InformacoesPaginacao } from '../pojos/PaginaDeObjetos';

export class UtilsDataInPojo {


public static getDataInDateFormat(_dataInicialInDateFormat: Date, dataInicial: number, setInDateFormatFunction: (valor: Date) => void): Date {
  if (
    _dataInicialInDateFormat &&
    dataInicial &&
    _dataInicialInDateFormat.getTime() === dataInicial
  ) {
    return _dataInicialInDateFormat;
  } else {
    const retorno  = dataInicial ? new Date(dataInicial) : null;
    setInDateFormatFunction(retorno);
    return _dataInicialInDateFormat;
  }
}


public static setDataInDateFormat(data: Date, setFunction: (valor: number) => void): void {
  if (data) {
    setFunction(data.getTime());
  }
}

  public static copiarPropriedadesDoObjetos<T>(objetoDestino: T, objetoOrigem: any) {
    objetoOrigem && objetoDestino && Object.keys(objetoOrigem).forEach((propName) => objetoDestino[propName] = objetoOrigem[propName]);
  }




}
