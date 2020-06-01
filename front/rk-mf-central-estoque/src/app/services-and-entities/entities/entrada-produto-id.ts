import { ObjetoSpringDataRest } from '../../../commons/interfaces/utils/ObjetoSpringDataRest';
import { GenerateMetadata } from '../../../commons/metadata-generator/annotations/generate-metadata';
import { IdentificavelENomeavel } from '../../../commons/interfaces/utils/IdentificavelENomeavel';
import { Id } from '../../../commons/metadata-generator/annotations/id';
import { DropDown } from '../../../commons/metadata-generator/annotations/dropdown';
import { Money } from '../../../commons/metadata-generator/annotations/money';
import { BigText } from '../../../commons/metadata-generator/annotations/big-text';
import { IdPiece } from '../../../commons/metadata-generator/annotations/id-piece';
// central-estoque

@GenerateMetadata()
export class EntradaProdutoID extends ObjetoSpringDataRest implements IdentificavelENomeavel<string> {

    @IdPiece('entrada', 'Entrada')
    idEntrada: number;

    @IdPiece('produto', 'Produto')
    idProduto: number;

    getId(): string {
        if (this.idEntrada && this.idProduto) {
            return this.idEntrada + '' + this.idProduto;
        }
        // else if (this.idVariavelEOperacao) {
        //     return this.idVariavelEOperacao + '';
        // }
        return null;
    }
    getNome(): string {
        return this.getId();
    }
}
