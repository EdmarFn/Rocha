import { ObjetoSpringDataRest } from './../../../commons/interfaces/utils/ObjetoSpringDataRest';
import { GenerateMetadata } from '../../../commons/metadata-generator/annotations/generate-metadata';
import { IdentificavelENomeavel } from 'src/commons/interfaces/utils/IdentificavelENomeavel';
import { Id } from '../../../commons/metadata-generator/annotations/id';
import { DropDown } from '../../../commons/metadata-generator/annotations/dropdown';

@GenerateMetadata()
export class AnuncioProduto extends ObjetoSpringDataRest implements IdentificavelENomeavel<number> {


  @Id()
  idRK: number;
  id: number;
  title: string;
  // tslint:disable-next-line:max-line-length
  @DropDown({uriToGetList: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/categoriasRaiz', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'name'})
  // tslint:disable-next-line:variable-name
  category_id: string;
  price: number;
  // tslint:disable-next-line:variable-name
  currency_id: string;
  // tslint:disable-next-line:variable-name
  available_quantity: number;
  // tslint:disable-next-line:variable-name
  buying_mode: string;
  condition: string;
  // tslint:disable-next-line:max-line-length
  @DropDown({uriToGetList: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/categorias/${#this.category_id}/listing_types', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'name'})
  // tslint:disable-next-line:variable-name
  listing_type_id: string;
  descricao: string;
// tslint:disable-next-line:variable-name
  video_id: string;
  warranty: string;
  imagensUrls: Array<string>;

  getNome(): string {
      return this.title;
  }

  getId(): number {
    return this.id;
  }
}


