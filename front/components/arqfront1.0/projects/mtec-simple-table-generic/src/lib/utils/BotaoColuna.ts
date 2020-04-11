export class BotaoColuna {
  // public nomeIcone: string;
  // public classBotao: string;
  // public condicaoRestricaoDeVisibilidade: (item: any) => boolean | [string[], any];
  // public callbackWhenClicarNoBotao: (item) => void;
  constructor(public nomeIcone: string, public classBotao: string, public condicaoRestricaoDeVisibilidade: (item: any) => boolean | [string[], any], public callbackWhenClicarNoBotao: (item) => void, public tooltipText?: string) {

  }
}
