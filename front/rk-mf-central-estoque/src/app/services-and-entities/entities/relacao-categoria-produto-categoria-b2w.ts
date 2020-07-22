import { ObjetoSpringDataRest } from '../../../commons/interfaces/utils/ObjetoSpringDataRest';
import { GenerateMetadata } from '../../../commons/metadata-generator/annotations/generate-metadata';
import { IdentificavelENomeavel } from '../../../commons/interfaces/utils/IdentificavelENomeavel';
import { Id } from '../../../commons/metadata-generator/annotations/id';

@GenerateMetadata()
export class RelacaoCategoriaProdutoCategoriaB2W extends ObjetoSpringDataRest implements IdentificavelENomeavel<number> {

    @Id()
    idCategoriaProduto: number;
    categoryId: string;
    subCategoryId: string;
    familyId: string;
    subFamilyId: string;

    getId(): number {
        return this.idCategoriaProduto;
    }
    getNome(): string {
        return this.idCategoriaProduto + '';
    }

}
