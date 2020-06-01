import { ObjetoSpringDataRest } from '../../../commons/interfaces/utils/ObjetoSpringDataRest';
import { GenerateMetadata } from '../../../commons/metadata-generator/annotations/generate-metadata';
import { IdentificavelENomeavel } from '../../../commons/interfaces/utils/IdentificavelENomeavel';
import { Id } from '../../../commons/metadata-generator/annotations/id';
import { DropDown } from '../../../commons/metadata-generator/annotations/dropdown';
import { Money } from '../../../commons/metadata-generator/annotations/money';
import { BigText } from '../../../commons/metadata-generator/annotations/big-text';
import { Produto } from './produto';
import { OnlyInt } from '../../../commons/metadata-generator/annotations/only-int';
import { CompositeId } from '../../../commons/metadata-generator/annotations/composite-id';
import { EntradaProdutoID } from './entrada-produto-id';
import { Distinguivel } from '../../../commons/interfaces/utils/Distinguivel';
// central-estoque


@GenerateMetadata()
export class EntradaProduto extends ObjetoSpringDataRest implements IdentificavelENomeavel<string>, Distinguivel {

    @CompositeId()
    entradaProdutoID: EntradaProdutoID = new EntradaProdutoID();
    produto: Produto;
    @Money()
    valorTotal: number;
    @OnlyInt()
    quantidade: number;

    getId(): string {
        return this.entradaProdutoID ? this.entradaProdutoID.getId() : null;
    }

    getNome(): string {
        return this.valorTotal + '' + this.quantidade;
    }

    getValorDistinto() {
        return this.getId() ? this.getId() : this.getNome();
    }

}
