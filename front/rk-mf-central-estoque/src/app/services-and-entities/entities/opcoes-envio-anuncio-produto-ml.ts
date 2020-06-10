// tslint:disable:indent
// tslint:disable:variable-name
import { ObjetoSpringDataRest } from '../../../commons/interfaces/utils/ObjetoSpringDataRest';
import { GenerateMetadata } from '../../../commons/metadata-generator/annotations/generate-metadata';
import { IdentificavelENomeavel } from '../../../commons/interfaces/utils/IdentificavelENomeavel';
import { Id } from '../../../commons/metadata-generator/annotations/id';
// ml
@GenerateMetadata()
export class OpcoesEnvioAnuncioProdutoML extends ObjetoSpringDataRest implements IdentificavelENomeavel<number> {

    @Id()
    id: number;
    nome: string;
	store_pick_up: boolean;
	local_pick_up: boolean;

    getId(): number {
        return this.id;
    }
    getNome(): string {
        return this.nome;
    }

}
