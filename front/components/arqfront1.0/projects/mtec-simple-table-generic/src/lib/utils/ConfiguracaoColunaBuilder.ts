import { ConfiguracaoColuna } from "./ConfiguracaoColuna";
import { BotaoColuna } from "./BotaoColuna";

export class ConfiguracaoColunaBuilder {
    private configuracaoColuna: ConfiguracaoColuna;

    private constructor() {
        this.configuracaoColuna = new ConfiguracaoColuna(null, null, null);
    }

    setNameHeader(nomeHeader: string): ConfiguracaoColunaBuilder {
        this.configuracaoColuna.nameHeader = nomeHeader;
        return this;
    }

    isColunaComIconeDeEdicao(colunaComIconeDeEdicao, callbackEdicao: Function = () => { },  condicao?: (item: any) => boolean): ConfiguracaoColunaBuilder {
        this.configuracaoColuna.isColunaComIconeDeEdicao = colunaComIconeDeEdicao;
        this.configuracaoColuna.callbackWhenClicarNoIconeDeEdicao = callbackEdicao;
        this.configuracaoColuna.condicaoRestricaoDeVisibilidade = condicao;
        this.addBotao("fas fa-edit", "ui-button-success", condicao, <any> callbackEdicao);
        return this;
    }

    isColunaComIconeDeExclusao(colunaComIconeDeExclusao, callbackEdicao: Function = () => { },  condicao?: (item: any) => boolean): ConfiguracaoColunaBuilder {
        this.configuracaoColuna.isColunaComIconeDeExclusao = colunaComIconeDeExclusao;
        this.configuracaoColuna.callbackWhenClicarNoIconeDeExclusao = callbackEdicao;
        this.configuracaoColuna.condicaoRestricaoDeVisibilidade = condicao;
        this.addBotao("fa fa-trash", "ui-button-danger", condicao, <any> callbackEdicao);
        return this;
    }

    addBotao(nomeIcone: string, classBotao: string, condicaoRestricaoDeVisibilidade: (item: any) => boolean | [string[], any], callbackWhenClicarNoBotao: (item) => void, tooltipText?: string) {
      this.configuracaoColuna.botoes.push(new BotaoColuna(nomeIcone, classBotao, condicaoRestricaoDeVisibilidade, callbackWhenClicarNoBotao, tooltipText));
      return this;
    }

    isColunaComIconeDeEnvio(colunaComIconeDeEnvio, callbackEnvio: Function = () => { }, condicao?: (item: any) => boolean | [string[], any]): ConfiguracaoColunaBuilder {
      this.configuracaoColuna.isColunaComIconeDeEnvio = colunaComIconeDeEnvio;
      this.configuracaoColuna.callbackWhenClicarNoIconeDeEnvio = callbackEnvio;
        this.configuracaoColuna.condicaoRestricaoDeVisibilidade = condicao;
      this.addBotao("fas fa-arrow-alt-circle-right", "ui-button-success", condicao, <any> callbackEnvio);
      return this;
    }

    isColunaGeneric(colunaGeneric, callback: Function = () => { }, clazz: string, icon: string, condicao?: (item: any) => boolean | [string[], any]): ConfiguracaoColunaBuilder {
        this.configuracaoColuna.isColunaGeneric = colunaGeneric;
        this.configuracaoColuna.callbackWhenClicarGeneric = callback;
          this.configuracaoColuna.condicaoRestricaoDeVisibilidade = condicao;
          this.configuracaoColuna.colunaGenericIcon = icon;
          this.configuracaoColuna.colunaGenericClass = clazz;
          this.addBotao(icon, clazz, condicao, <any> callback);
        return this;
      }

    build(): ConfiguracaoColuna {
        return this.configuracaoColuna;
    }

    public static new(): ConfiguracaoColunaBuilder {
        return new ConfiguracaoColunaBuilder();
    }


}