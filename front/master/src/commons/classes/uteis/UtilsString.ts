export class UtilsString {
  static toTitleCase(texto: string): string {
    if (texto && texto.length > 0) {
      return texto.substr(0, 1).toUpperCase() + texto.substr(1, texto.length);
    }
    return texto;
  }

  static toTitleCaseWithSpace(texto: string): string {
    if (texto) {
      return texto.split('[A-Z][a-z0-9]+').join(' ');
    }
  }

  static toNamePropertyWithoutTrace(texto: string): string {
    let retorno = '';
    if (!texto) {
      return retorno;
    }
    retorno = texto.toLowerCase();
    // retorno = retorno.replace(/^([a-z])/,(group) => group.toUpperCase());
    retorno = retorno.replace(/-([a-z])/g,(result, group1) => group1.toUpperCase());
    return retorno;
  }
}
