import { ObjetoSpringDataRest } from '../../../commons/interfaces/utils/ObjetoSpringDataRest';
import { GenerateMetadata } from '../../../commons/metadata-generator/annotations/generate-metadata';
import { IdentificavelENomeavel } from '../../../commons/interfaces/utils/IdentificavelENomeavel';
import { Id } from '../../../commons/metadata-generator/annotations/id';
import { DefinicoesMarketPlace } from './definicoes-market-place';
import { MappedBy } from '../../../commons/metadata-generator/annotations/mapped-by';
import { DefaultValue } from '../../../commons/metadata-generator/annotations/default-value';
import { NotShowInList } from '../../../commons/metadata-generator/annotations/not-show-in-list';
import { DropDown } from '../../../commons/metadata-generator/annotations/dropdown';
import { BigText } from '../../../commons/metadata-generator/annotations/big-text';
// tslint:disable:max-line-length
@GenerateMetadata()
export class AnuncioProduto extends ObjetoSpringDataRest implements IdentificavelENomeavel<number> {

    @Id()
    id: number;

    @NotShowInList()
    @DropDown({uriToGetList: '${getUrlRkMsCentralEstoqueWhenLoaded()}produtos/ativos', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'codigoENome'})
    idProduto: string;

    @DefaultValue({uriToGet: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}produtosML/${#this.idProduto}/title'})
    title: string;

    @NotShowInList()
    @DropDown({uriToGetList: '${getUrlRkMsCentralEstoqueWhenLoaded()}entradasProdutos/?idProduto=${#this.idProduto}', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'nomeEntrada'})
    sku: string;
    @NotShowInList()
    @BigText()
    @DefaultValue({uriToGet: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}produtosML/${#this.idProduto}/descricao'})
    descricao: string;
    @NotShowInList()
    @DefaultValue({uriToGet: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}produtosML/${#this.idProduto}/imagensUrls'})
    imagensUrls: Array<string> = new Array<string>();
    @MappedBy('anuncioProduto')
    definicoesMarketPlace: Array<DefinicoesMarketPlace>;

    getId(): number {
        return this.id;
    }
    getNome(): string {
        return this.title;
    }

}
