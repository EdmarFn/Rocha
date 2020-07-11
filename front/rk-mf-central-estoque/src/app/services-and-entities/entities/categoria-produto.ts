import { ObjetoSpringDataRest } from '../../../commons/interfaces/utils/ObjetoSpringDataRest';
import { GenerateMetadata } from '../../../commons/metadata-generator/annotations/generate-metadata';
import { IdentificavelENomeavel } from '../../../commons/interfaces/utils/IdentificavelENomeavel';
import { Id } from '../../../commons/metadata-generator/annotations/id';
import { BigText } from '../../../commons/metadata-generator/annotations/big-text';
import { NotRequired } from '../../../commons/metadata-generator/annotations/not-required';
import { NotShowInList } from '../../../commons/metadata-generator/annotations/not-show-in-list';
// estoque
@GenerateMetadata()
export class CategoriaProduto extends ObjetoSpringDataRest implements IdentificavelENomeavel<number> {

    @Id()
    id: number;
    nome: string;
    @BigText()
    @NotRequired()
    descricao: string;
    @NotRequired()
    categoriaProdutoSuperior: CategoriaProduto;

    getId(): number {
        return this.id;
    }
    getNome(): string {
        return this.nome;
    }

}
