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

@GenerateMetadata()
export class AnuncioProduto extends ObjetoSpringDataRest implements IdentificavelENomeavel<number> {


  @Id()
  idRK: number;
  @DisabledToEdit()
  id: number;
  title: string;
  // tslint:disable-next-line:max-line-length

  @NotShowInList()
  @DropDown({uriToGetList: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/categoriasRaiz', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'name'})
  // tslint:disable-next-line:variable-name
  category_id_root: string;

  @NotShowInList()
  @DropDown({uriToGetList: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/categorias/${#this.category_id_root}', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'name'})
  // tslint:disable-next-line:variable-name
  category_after_root: string;
  
  @NotShowInList()
  @DropDown({uriToGetList: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/categorias/${#this.category_after_root}', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'name'})
  // tslint:disable-next-line:variable-name
  category_id: string;

  @Money()
  price: number;
  // tslint:disable-next-line:variable-name
  @OnlyInt()
  // tslint:disable-next-line:variable-name
  available_quantity: number;
  // tslint:disable-next-line:max-line-length
  @NotShowInList()
  @DropDown({uriToGetList: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/categorias/${#this.category_id}/listing_types', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'name'})
  // tslint:disable-next-line:variable-name
  listing_type_id: string;
  
  @NotShowInList()
  @BigText()
  descricao: string;
// tslint:disable-next-line:variable-name
  @NotShowInList()
  imagensUrls: Array<string> = new Array<string>();

  @HiddenIfNullOrEmpty()
  @DisabledToEdit()
  @BigText()
  mensagemDeErroNaPublicacao: string;

  getNome(): string {
      return this.title;
  }

  getId(): number {
    return this.idRK;
  }
}


