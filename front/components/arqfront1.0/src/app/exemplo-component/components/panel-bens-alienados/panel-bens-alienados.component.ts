import { AccalService } from './../../services/accal.service';
import { GrupoAtivoService } from "./../../services/grupo-ativo.service";
import { Component, OnInit, ViewChild } from "@angular/core";
import { UtilsArray } from "../../../commons/classes/uteis/UtilsArray";
import { UtilsListagemEnum } from "../../../commons/classes/uteis/UtilsListagemEnum";
import { Subject } from 'rxjs';
import { GrupoDeParametrosParaListagemLazy } from '../../../commons/classes/pojos/GrupoDeParametrosParaListagemLazy';
import { GrupoDeParametrosParaListagemLazyBuilder } from '../../../commons/classes/pojos/GrupoDeParametrosParaListagemLazyBuilder';
import { GenericServiceReadOnly } from '../../../commons/classes/core/generic.service.read-only';
import { ItemDropDown } from 'src/app/commons/interfaces/utils/ItemDropDown';
import { ConfiguracaoColuna, SimpleTableGenericComponent } from 'mtec-simple-table-generic';
import { Accal } from 'src/app/specific-commons/entities/Accal';

@Component({
  selector: "app-panel-bens-alienados",
  templateUrl: "./panel-bens-alienados.component.html",
  styleUrls: ["./panel-bens-alienados.component.css"]
})
export class PanelBensAlienadosComponent implements OnInit {
  public codigosDosGruposDisponiveis: Array<ItemDropDown>;
  public codigosDasCotasDisponiveis: Array<ItemDropDown>;
  public chassisDisponiveis: Array<ItemDropDown>;
  public situacoesAlienacaoDisponiveis: Array<ItemDropDown>;
  public configuracoesColunaTabela: Array<ConfiguracaoColuna> = new Array<ConfiguracaoColuna>();
  public filtro: Accal = new Accal();
  public modalExibicaoDadosVisivel: Boolean = false;
  public linhaSelecionadaSubject = new Subject<any>();
  public mudancaNoFiltroSubject = new Subject<any>();
  @ViewChild('tabelaDeBensAlienados') public simpleTable: SimpleTableGenericComponent;
  funcaoObterPaginaDeObjetosDoAccalService: (parametrosParaBusca: GrupoDeParametrosParaListagemLazy, service?: GenericServiceReadOnly<Accal>) => Promise<any>;

  constructor(public accalService: AccalService) {}

  ngOnInit() {
    this.carregarSituacoesAlienacaoDisponiveis();
    this.carregarConfiguracoesColuna();
  }

  onSelectSituacaoAlienacao(situacaoAlienacao: string) {
    this.filtro.codigoGrupo = '';
    this.filtro.codigoCota = '';
    this.filtro.chassi = '';
    this.carregarCodigosGruposDisponiveis(situacaoAlienacao);
    this.carregarDadosDaTabela(this.filtro);
  }

  onSelectCodigoGrupo(codigoGrupo: string) {
    this.filtro.codigoCota = '';
    this.filtro.chassi = '';
    this.carregarCodigosCotasDisponiveis(this.filtro.situacaoAlienacaoEnum, codigoGrupo);
    this.carregarDadosDaTabela(this.filtro);
  }

  onSelectCodigoCota(codigoCota: string) {
    this.filtro.chassi = '';
    this.carregarChassisDisponiveis(this.filtro.situacaoAlienacaoEnum, this.filtro.codigoGrupo, codigoCota);
    this.carregarDadosDaTabela(this.filtro);
  }

  onSelectChassi(chassi: string) {
    this.carregarDadosDaTabela(this.filtro);
  }

  carregarDadosDaTabela(filtro: Accal) {
    this.mudancaNoFiltroSubject.next(filtro);
  }

  carregarCodigosGruposDisponiveis(situacaoAlienacao: string) {
    this.accalService.obterCodigosGrupoPorSituacaoAlienacao(situacaoAlienacao).then(codigosDosGruposDisponiveis => {
      this.codigosDosGruposDisponiveis = UtilsArray.listStringToDropdownItem(codigosDosGruposDisponiveis);
    });
  }

pesquisar() {
  this.simpleTable.search();
}

  carregarChassisDisponiveis(situacao: string, codigoGrupo: string, codigotCota: string) {
    this.accalService.obterChassisPorSituacaoAlienacaCodigoGrupoECodigoCota(situacao, codigoGrupo, codigotCota).then(chassisDisponiveis => {
      this.chassisDisponiveis = UtilsArray.listStringToDropdownItem(chassisDisponiveis);
    });
  }

  carregarCodigosCotasDisponiveis(situacao: string, codigoGrupo: string) {
    this.accalService.obterCodigosCotaPorCodigoGrupoESituacao(situacao, codigoGrupo).then(codigosDasCotasDisponiveis => {
      this.codigosDasCotasDisponiveis = UtilsArray.listStringToDropdownItem(codigosDasCotasDisponiveis);
    });
  }

  carregarSituacoesAlienacaoDisponiveis() {
    const opcoes = UtilsArray.listStringToDropdownItem(UtilsListagemEnum.getListaSituacaoAlienacao());
    opcoes.forEach(dropDown => dropDown.value = dropDown.value ? dropDown.value.substring(0,1) : '');
    this.situacoesAlienacaoDisponiveis = opcoes;
  }

  carregarConfiguracoesColuna(): void {
    const promise = new Promise<string>((resolve, reject) => {
      resolve("teste");
    })


    this.configuracoesColunaTabela.push(new ConfiguracaoColuna('codigoGrupo', 'Grupo', true, 'string'));
    this.configuracoesColunaTabela.push(new ConfiguracaoColuna('codigoCota', 'Cota', true, 'string'));
    this.configuracoesColunaTabela.push(new ConfiguracaoColuna('nomeConsorciado', 'Nome Cliente', true, 'string'));
    this.configuracoesColunaTabela.push(new ConfiguracaoColuna('chassi', 'Chassi', true, 'string'));
    this.configuracoesColunaTabela.push(new ConfiguracaoColuna('integraSng', 'Integra SNG', false));
    this.configuracoesColunaTabela.push(new ConfiguracaoColuna('dataSituacaoInDateFormat', 'Data Situação', false));
    this.configuracoesColunaTabela.push(new ConfiguracaoColuna('numeroCredito', 'Crédito', true, 'string', (objeto) => promise));
  }

  abrirModal(objetoSelecionado: Accal) {
    this.modalExibicaoDadosVisivel = true;
    this.linhaSelecionadaSubject.next(objetoSelecionado);
  }
  abrirModalComFormulario(objetoSelecionado: Accal) {
    this.abrirModal(objetoSelecionado);
  }
}
