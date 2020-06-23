// tslint:disable:max-line-length
// tslint:disable:variable-name
import { ObjetoSpringDataRest } from '../../../commons/interfaces/utils/ObjetoSpringDataRest';
import { GenerateMetadata } from '../../../commons/metadata-generator/annotations/generate-metadata';
import { IdentificavelENomeavel } from '../../../commons/interfaces/utils/IdentificavelENomeavel';
import { Id } from '../../../commons/metadata-generator/annotations/id';
import { DropDown } from '../../../commons/metadata-generator/annotations/dropdown';
import { Money } from '../../../commons/metadata-generator/annotations/money';
import { OnlyInt } from '../../../commons/metadata-generator/annotations/only-int';

@GenerateMetadata()
export class ConfiguracaoMultiplicadorAnuncioProduto extends ObjetoSpringDataRest implements IdentificavelENomeavel<number> {

    @Id()
    id: number;
    @OnlyInt()
    available_quantity: number;
    @Money()
    price: number;
    @DropDown({uriToGetList: 'https://api.mercadolibre.com/sites/MLB/listing_types', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'name'})
    listing_type_id: string;


    getId(): number {
        return this.id;
    }
    getNome(): string {
        return this.listing_type_id;
    }

}
