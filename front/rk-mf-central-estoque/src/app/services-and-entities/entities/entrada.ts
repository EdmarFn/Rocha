import { ObjetoSpringDataRest } from '../../../commons/interfaces/utils/ObjetoSpringDataRest';
import { GenerateMetadata } from '../../../commons/metadata-generator/annotations/generate-metadata';
import { IdentificavelENomeavel } from '../../../commons/interfaces/utils/IdentificavelENomeavel';
import { Id } from '../../../commons/metadata-generator/annotations/id';
import { DropDown } from '../../../commons/metadata-generator/annotations/dropdown';
import { Money } from '../../../commons/metadata-generator/annotations/money';
import { BigText } from '../../../commons/metadata-generator/annotations/big-text';
import { EntradaProduto } from './entrada-produto';
// central-estoque
@GenerateMetadata()
export class Entrada extends ObjetoSpringDataRest implements IdentificavelENomeavel<number> {

  @Id()
  id: number;
  nome: string;
  descricao: string;
  produtos: Array<EntradaProduto>;

    getId(): number {
        return this.id;
    }
    getNome(): string {
        return this.nome;
    }

}
