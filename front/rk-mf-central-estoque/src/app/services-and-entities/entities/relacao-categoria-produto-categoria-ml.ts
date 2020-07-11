import { ObjetoSpringDataRest } from '../../../commons/interfaces/utils/ObjetoSpringDataRest';
import { GenerateMetadata } from '../../../commons/metadata-generator/annotations/generate-metadata';
import { IdentificavelENomeavel } from '../../../commons/interfaces/utils/IdentificavelENomeavel';
import { Id } from '../../../commons/metadata-generator/annotations/id';
import { DropDown } from '../../../commons/metadata-generator/annotations/dropdown';
import { NotShowInList } from '../../../commons/metadata-generator/annotations/not-show-in-list';
import { NotRequired } from '../../../commons/metadata-generator/annotations/not-required';
// tslint:disable:variable-name
// tslint:disable:max-line-length
@GenerateMetadata()
export class RelacaoCategoriaProdutoCategoriaMl extends ObjetoSpringDataRest implements IdentificavelENomeavel<number> {

    @Id()
    @DropDown({uriToGetList: '${getUrlRkMsCentralEstoqueWhenLoaded()}categoriasProdutos/search/findByFlagAtivoAndIdEstabelecimento?flagAtivo=true&idEstabelecimento=${getIdEstabelecimentoAtivo()}', nameOfPropertyLabel: 'nome', nameOfPropertyValue: 'id', propertyOfReturnWithList: '_embedded.objetos'})
    idCategoriaProduto: number;

    @NotShowInList()
    @DropDown({uriToGetList: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/categoriasRaiz', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'name'})
    category_id_root: string;

    @NotShowInList()
    @DropDown({uriToGetList: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/categorias/${#this.category_id_root}', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'name'})
    category_after_root: string;

    @NotShowInList()
    @DropDown({uriToGetList: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/categorias/${#this.category_after_root}', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'name'})
    category_before_leaf: string;

    @NotRequired()
    @NotShowInList()
    @DropDown({uriToGetList: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/categorias/${#this.category_before_leaf}', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'name'})
    category_id: string;

    getId(): number {
        return this.idCategoriaProduto;
    }
    getNome(): string {
        return this.idCategoriaProduto + '';
    }

}
