export class UtilsListagemEnum {

  public static getListaSituacaoAlienacao(): Array<string> {
    const listaSituacaoAlienacao: string[] = [
      "Alienado",
      "Desalienado",
      "Substituido"
    ];
    return listaSituacaoAlienacao;
  }

  public static obterValoresEnum(objetoEnum: any): Array<string> {
    const retorno: Array<string> = new Array<string>();
    Object.keys(objetoEnum).forEach(key => {
      retorno.push(objetoEnum[key]);
    });
    return retorno;
  }
}
