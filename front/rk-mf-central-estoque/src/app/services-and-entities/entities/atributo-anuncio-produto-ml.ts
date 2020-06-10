// tslint:disable:variable-name
import { ObjetoSpringDataRest } from '../../../commons/interfaces/utils/ObjetoSpringDataRest';
import { GenerateMetadata } from '../../../commons/metadata-generator/annotations/generate-metadata';
import { IdentificavelENomeavel } from '../../../commons/interfaces/utils/IdentificavelENomeavel';
import { Id } from '../../../commons/metadata-generator/annotations/id';
import { DropDown } from '../../../commons/metadata-generator/annotations/dropdown';
import { Money } from '../../../commons/metadata-generator/annotations/money';
import { BigText } from '../../../commons/metadata-generator/annotations/big-text';

@GenerateMetadata()
export class AtributoAnuncioProdutoML extends ObjetoSpringDataRest implements IdentificavelENomeavel<number> {
    @Id()
    pk: number;
    @DropDown({uriToGetList: '${getUrlRkMsCentralMercadoLivreWhenLoaded()}ml/anuncioProduto/atributos/tipos'})
    id: string;

    value_name: string;


    getId(): number {
        return this.pk;
    }
    getNome(): string {
        return this.value_name;
    }

}
