import { ObjetoSpringDataRest } from '../../../commons/interfaces/utils/ObjetoSpringDataRest';
import { GenerateMetadata } from '../../../commons/metadata-generator/annotations/generate-metadata';
import { IdentificavelENomeavel } from '../../../commons/interfaces/utils/IdentificavelENomeavel';
import { Id } from '../../../commons/metadata-generator/annotations/id';
import { DropDown } from '../../../commons/metadata-generator/annotations/dropdown';

@GenerateMetadata()
export class AtributoProduto extends ObjetoSpringDataRest implements IdentificavelENomeavel<number> {

    @Id()
    id: number;
    @DropDown({uriToGetList: '${getUrlRkMsCentralEstoqueWhenLoaded()}tiposAtributoProduto'})
    tipoAtributoProdutoEnum: string;
    value: string;


    getId(): number {
        return this.id;
    }
    getNome(): string {
        return this.tipoAtributoProdutoEnum;
    }

}
