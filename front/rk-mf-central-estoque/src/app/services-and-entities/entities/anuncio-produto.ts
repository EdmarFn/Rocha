// tslint:disable:max-line-length
// tslint:disable:variable-name
import { ObjetoSpringDataRest } from './../../../commons/interfaces/utils/ObjetoSpringDataRest';
import { GenerateMetadata } from '../../../commons/metadata-generator/annotations/generate-metadata';
import { IdentificavelENomeavel } from 'src/commons/interfaces/utils/IdentificavelENomeavel';
import { Id } from '../../../commons/metadata-generator/annotations/id';
import { DropDown } from '../../../commons/metadata-generator/annotations/dropdown';
import { Money } from '../../../commons/metadata-generator/annotations/money';
import { BigText } from '../../../commons/metadata-generator/annotations/big-text';
import { OnlyInt } from '../../../commons/metadata-generator/annotations/only-int';
import { DisabledToEdit } from '../../../commons/metadata-generator/annotations/disabled-to-edit';
import { HiddenIfNullOrEmpty } from '../../../commons/metadata-generator/annotations/hidden-if-null-or-empty';
import { NotShowInList } from '../../../commons/metadata-generator/annotations/not-show-in-list';
import { DefaultValue } from '../../../commons/metadata-generator/annotations/default-value';
import { NotRequired } from '../../../commons/metadata-generator/annotations/not-required';
import { AtributoAnuncioProdutoML } from './atributo-anuncio-produto-ml';
import { OpcoesEnvioAnuncioProdutoML } from './opcoes-envio-anuncio-produto-ml';
import { ConfiguracaoMultiplicadorAnuncioProduto } from './configuracao-multiplicador-anuncio-produto';
import { MappedBy } from '../../../commons/metadata-generator/annotations/mapped-by';
@GenerateMetadata()
export class AnuncioProduto extends ObjetoSpringDataRest implements IdentificavelENomeavel<number> {


  @Id()
  idRK: number;
  @DisabledToEdit()
  id: number;
  @DefaultValue({uriToGet: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}produtosML/${#this.idProduto}/title'})
  title: string;

  @NotShowInList()
  @DefaultValue({uriToGet: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}produtosML/${#this.idProduto}/categoryIdRoot'})
  @DropDown({uriToGetList: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/categoriasRaiz', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'name'})
  category_id_root: string;

  @NotShowInList()
  @DefaultValue({uriToGet: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}produtosML/${#this.idProduto}/categoryAfterRoot'})
  @DropDown({uriToGetList: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/categorias/${#this.category_id_root}', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'name'})
  category_after_root: string;

  @NotShowInList()
  @DefaultValue({uriToGet: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}produtosML/${#this.idProduto}/categoryBeforeLeaf'})
  @DropDown({uriToGetList: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/categorias/${#this.category_after_root}', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'name'})
  category_before_leaf: string;

  @NotRequired()
  @NotShowInList()
  @DefaultValue({uriToGet: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}produtosML/${#this.idProduto}/categoryId'})
  @DropDown({uriToGetList: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/categorias/${#this.category_before_leaf}', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'name'})
  category_id: string;

  @NotShowInList()
  @DropDown({uriToGetList: '${getUrlRkMsCentralEstoqueWhenLoaded()}produtos/ativos', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'codigoENome'})
  idProduto: string;

  @NotShowInList()
  @DropDown({uriToGetList: '${getUrlRkMsCentralEstoqueWhenLoaded()}entradasProdutos/?idProduto=${#this.idProduto}', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'nomeEntrada'})
  idEntradaProduto: string;
  
  @NotRequired()
  @NotShowInList()
  @DropDown({uriToGetList: '${getUrlRkMsCentralVendasWhenLoaded()}calculos', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'nome'})
  idCalculo: string;
  
  @NotRequired()
  @Money()
  price: number;

  @NotRequired()
  @OnlyInt()
  available_quantity: number;

  @NotRequired()
  @NotShowInList()
  @DropDown({uriToGetList: 'https://api.mercadolibre.com/sites/MLB/listing_types', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'name'})
  listing_type_id: string;
  
  @NotRequired()
  @NotShowInList()
  @DefaultValue({uriToGet: '${getUrlRkMsCentralVendasWhenLoaded()}pesquisaPrecoMercado/${#this.idProduto}/zoom/higher'})
  valorMercadoHigher: number;

  @NotRequired()
  @NotShowInList()
  @DefaultValue({uriToGet: '${getUrlRkMsCentralVendasWhenLoaded()}pesquisaPrecoMercado/${#this.idProduto}/zoom/lower'})
  valorMercadoLower: number;

  @NotRequired()
  @NotShowInList()
  @DefaultValue({uriToGet: '${getUrlRkMsCentralVendasWhenLoaded()}pesquisaPrecoMercado/${#this.idProduto}/zoom/moda'})
  valorMercadoModa: number;

  @NotRequired()
  @NotShowInList()
  @DefaultValue({uriToGet: '${getUrlRkMsCentralEstoqueWhenLoaded()}entradasProdutos/${#this.idEntradaProduto}/quantidadeDeProdutosDisponiveis'})
  quantidadeDeProdutosDisponiveis: number;

  @NotRequired()
  @NotShowInList()
  @DefaultValue({uriToGet: '${getUrlRkMsCentralEstoqueWhenLoaded()}entradasProdutos/${#this.idEntradaProduto}/valorUnitario'})
  valorUnitario: number;
  
  @NotRequired()
  @NotShowInList()
  @DefaultValue({uriToGet: '${getUrlRkMsCentralVendasWhenLoaded()}calculos/${#this.idCalculo}/resultado/?valor=${#this.valorUnitario}'})
  valorVendaSugerido: number;

  @NotShowInList()
  @BigText()
  @DefaultValue({uriToGet: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}produtosML/${#this.idProduto}/descricao'})
  descricao: string;

  @NotShowInList()
  @DefaultValue({uriToGet: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}produtosML/${#this.idProduto}/imagensUrls'})
  imagensUrls: Array<string> = new Array<string>();

  @HiddenIfNullOrEmpty()
  @DisabledToEdit()
  @BigText()
  mensagemDeErroNaPublicacao: string;

  @MappedBy('anuncioProduto')
  @NotShowInList()
  @DefaultValue({uriToGet: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}produtosML/${#this.idProduto}/atributos', typeReturn: ''})
  atributos: Array<AtributoAnuncioProdutoML>;

  @NotShowInList()
  opcoesEnvio: OpcoesEnvioAnuncioProdutoML;
  
  @MappedBy('anuncioProduto')
  @NotShowInList()
  configuracoesMultiplicador: Array<ConfiguracaoMultiplicadorAnuncioProduto>;

  getNome(): string {
      return this.title;
  }

  getId(): number {
    return this.idRK;
  }
}


