export class UtilsNumber {
  public static seNumeroEstaDentroDaFaixaInformada(numero: number, numeroInicial: number, numeroFinal: number): boolean {
    return numeroInicial && numeroInicial <= numero
      && numeroFinal && numeroFinal >= numero;
  }
  public static toTextOnly2Decimals(numero: number): string {
    const retorno: string = numero ? numero.toFixed(2) : null;
    return retorno;
  }
  public static toMoneyFormat(valor: number): string {
    const retorno: string = this.toTextComPontoACadaTresCasas(this.toTextOnly2Decimals(valor).replace(".", ","));
    return retorno;
  }
  public static toTextComPontoACadaTresCasas(valor: number | string) {
    if (!valor) {
      return "";
    }
    return valor.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }
  
  public static obterPercentual(valor: number = 0, valor100: number = 0): number {
    const por100 = valor100 / 100;
    return valor / por100;
  }
  
  public static isNumber(value: any): boolean {
    return value ? !isNaN(Number(value.toString())) : false;
  }
  
  public static removeAllButNumbers(texto: string): number {
    if (texto) {
      return +texto.replace(/[^0-9]/, '');
    } else {
      return null;
    }
  }
}
