import { BotaoColuna } from "./BotaoColuna";

// nameFieldInView serve para mostrar outro campo no valor da linha
// apesar de manter o nameField para todas as outras coisas, como ordenacao, paginação, etc

export class ConfiguracaoColuna {
  public isColunaComIconeDeEdicao = false;
  public isColunaComIconeDeExclusao = false;
  public isColunaComIconeDeEnvio = false;
  public isColunaGeneric = false;
  public botoes: BotaoColuna[] = new Array<BotaoColuna>();
  public colunaGenericClass:string = '';
  public colunaGenericIcon:string = '';
  public isColunaComIconeDeEnvioComVisibilidadeRestringivel = false;
  public isColunaComIconeDeHistoricoComVisibilidadeRestringivel = false;
  public callbackWhenClicarNoIconeDeEdicao: Function = null;
  public callbackWhenClicarNoIconeDeExclusao: Function = null;
  public callbackWhenClicarNoIconeDeEnvio: Function = null;
  public callbackWhenClicarGeneric: Function = null;
  // public nameFieldInView: String;
  public getValueField: (item) => String;
  public condicaoRestricaoDeVisibilidade: (item: any) => boolean | [string[], any]

  constructor(public nameField: String, public nameHeader: String, public ordenavel: Boolean, public typeSearch?: String, public nameFieldInView: String | ((rowData) => String  | Promise<string>) = nameField, public isDefaultOrder: boolean = false) {

  }

}
