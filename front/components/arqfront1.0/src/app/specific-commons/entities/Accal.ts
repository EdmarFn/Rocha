import { GrupoAtivoCota } from './GrupoAtivoCota';
import { GrupoAtivo } from './GrupoAtivo';
export class Accal {
  codigoCota: string;
  codigoGrupo: string;
  chassi: string;
  placa: string;
  situacaoAlienacaoEnum: string;
  _cpf: string;
  _cnpj: string;
  numeroCredito: string;
  grupoAtivosCota: Array<GrupoAtivoCota>;
  descricao: string;


	codigoLiberacaoSng: string;
	codigoInclusaoSNG: string;
	estado: string;
	cidade: string;
	ufLicenciamento: string;
	observacao: string;
	moedaPCorrecao: string;
	anoModelo: string;
	anoFabricacao: string;
	contratoAlienacao: string;
	numeroRenavam: string;
	cor: string;
	fabricante: string;
	integraSng: string;
	linhaModelo: string;
	registraContrato: string;
	qntdMoeda: number;
	dataInclusaoSng: number;
	dataLiberacaoSng: number;
  dataSituacao: number;
  _dataSituacaoInDateFormat: Date;
  _dataLiberacaoSngInDateFormat: Date;
  _dataInclusaoSngInDateFormat: Date;
	nomeConsorciado: string;
	dataContemplacao: number;
  dataPagamentoCredito: number;
  _dataContemplacaoInDateFormat: number;
	_dataPagamentoCreditoInDateFormat: number;

	//DTCONTEMPLACAO está na saggrupoativo
	//DTCONTEMPLACAO
	//data entrega: DTPAGCREDITO - saggrupoativo


	// COD_BEM não encontado
	//COD_BEM não encontado
	//NRO NOTA não encontado
	//DATA NOTA não encontado
	//FORNECEDOR NÃO ENCONTRADO _-SAGA PANTANAL

get dataContemplacaoInDateFormat() {
  return null;
}

set dataContemplacaoInDateFormat(data: Date) {
}

get dataPagamentoCreditoInDateFormat() {
  return null;
}

set dataPagamentoCreditoInDateFormat(data: Date) {
}

get dataSituacaoInDateFormat() {
  return null;
}

set dataSituacaoInDateFormat(data: Date) {
}

get dataLiberacaoSngInDateFormat() {
  return null;
}

set dataLiberacaoSngInDateFormat(data: Date) {
}

get dataInclusaoSngInDateFormat() {
  return null;
}

set dataInclusaoSngInDateFormat(data: Date) {
}

get numeroNota() {
  return this.codigoGrupo;
}

set numeroNota(codigoGrupo: string) {
  this.codigoGrupo = codigoGrupo;
}

  get cpf() {
    return this._cpf;
  }

  set cpf(cpf: string) {
    if (cpf) {
      this._cnpj = undefined;
    }
    this._cpf = cpf;
  }

  get cnpj() {
    return this._cnpj;
  }

  set cnpj(cnpj: string) {
    if (cnpj) {
      this._cpf = undefined;
    }
    this._cnpj = cnpj;
  }

  //
  // @Column(name="ANO_FABR")
  // private String anoFabr;

  // private String anofabri;

  // private String bairro;

  // private String cartorio;

  // private String cep;

  // private String cidade;

  // @Column(name="COD_BEM")
  // private String codBem;

  // @Column(name="COD_INCLUI_SNG")
  // private String codIncluiSng;

  // @Column(name="COD_LIBERA_SNG")
  // private String codLiberaSng;

  // @Column(name="COD_MUNICIPIO")
  // private String codMunicipio;

  // @Column(name="COD_RET_CANCEL")
  // private String codRetCancel;

  // @Column(name="COD_RET_REG_CONTR")
  // private String codRetRegContr;

  // @Column(name="COD_RET_TRANS_PROP")
  // private String codRetTransProp;

  // private String comarca;

  // private String complemen;

  // @Column(name="CONTR_AL")
  // private String contrAl;

  // private String cor;

  // @Column(name="CPF_CNPJ_ORIGINAL")
  // private String cpfCnpjOriginal;



  // private String descrim1;

  // private String descrim2;

  // private String descrim3;

  // @Temporal(TemporalType.DATE)
  // @Column(name="DT_ALIE")
  // private Date dtAlie;

  // @Temporal(TemporalType.DATE)
  // @Column(name="DT_ALT_REG_CONTR")
  // private Date dtAltRegContr;

  // @Temporal(TemporalType.DATE)
  // @Column(name="DT_ATUAL")
  // private Date dtAtual;

  // @Temporal(TemporalType.DATE)
  // @Column(name="DT_AVERB")
  // private Date dtAverb;

  // @Temporal(TemporalType.DATE)
  // @Column(name="DT_DESAL")
  // private Date dtDesal;

  // @Temporal(TemporalType.DATE)
  // @Column(name="DT_ENVIO_DETRAN")
  // private Date dtEnvioDetran;

  // @Temporal(TemporalType.DATE)
  // @Column(name="DT_ESCRI")
  // private Date dtEscri;

  // @Temporal(TemporalType.DATE)
  // @Column(name="DT_INC_REG_CONTR")
  // private Date dtIncRegContr;

  // @Temporal(TemporalType.DATE)
  // @Column(name="DT_INC_TRANSF_PROP")
  // private Date dtIncTransfProp;

  // @Temporal(TemporalType.DATE)
  // @Column(name="DT_INCLUI_SNG")
  // private Date dtIncluiSng;

  // @Temporal(TemporalType.DATE)
  // @Column(name="DT_INCLUS_CANCEL")
  // private Date dtInclusCancel;

  // @Temporal(TemporalType.DATE)
  // @Column(name="DT_LIBER_DETRAN")
  // private Date dtLiberDetran;

  // @Temporal(TemporalType.DATE)
  // @Column(name="DT_LIBERA_SNG")
  // private Date dtLiberaSng;

  // @Temporal(TemporalType.DATE)
  // @Column(name="DT_RET_CANCEL")
  // private Date dtRetCancel;

  // @Temporal(TemporalType.DATE)
  // @Column(name="DT_RET_REG_CONTRAT")
  // private Date dtRetRegContrat;

  // @Temporal(TemporalType.DATE)
  // @Column(name="DT_RET_TRANS_PROP")
  // private Date dtRetTransProp;

  // @Temporal(TemporalType.DATE)
  // @Column(name="DT_SUBST")
  // private Date dtSubst;

  // @Temporal(TemporalType.DATE)
  // @Column(name="DT_TRANSF_COTA")
  // private Date dtTransfCota;

  // private String endereco;

  // private String estado;

  // private String fabrican;

  // @Column(name="FLAG_OPERACAO")
  // private String flagOperacao;

  // @Column(name="INTEGRA_SNG")
  // private String integraSng;

  // @Column(name="LIN_MOD")
  // private String linMod;

  // private String moeda;

  // @Column(name="NOME_ORIGINAL")
  // private String nomeOriginal;


  // @Column(name="NR_RENAV")
  // private String nrRenav;

  // private String numender;

  // private String observac;

  // private String processado;

  // @Column(name="QDE_PARCELAS")
  // private String qdeParcelas;

  // @Column(name="QT_MOEDA")
  // private BigDecimal qtMoeda;

  // @Column(name="REGISTRA_CONTRATO")
  // private String registraContrato;

  // @Column(name="SALDO_DEVEDOR")
  // private BigDecimal saldoDevedor;

  // private String status;

  // private String tipoender;

  // private String tpchassi;

  // private String uflicenc;

  // private String usuario;

  // @Column(name="VALOR_PARCELA")
  // private BigDecimal valorParcela;
}
