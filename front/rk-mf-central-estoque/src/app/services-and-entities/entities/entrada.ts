import { GrupoItens } from './grupo-itens';
import { Id } from './utils/annotations/id';
import { GenerateMetadata } from './utils/annotations/generate-metadata';
import { IdentificavelENomeavel } from 'src/commons/interfaces/utils/IdentificavelENomeavel';
import { ObjetoSpringDataRest } from 'src/commons/interfaces/utils/ObjetoSpringDataRest';

@GenerateMetadata()
export class Entrada extends ObjetoSpringDataRest implements IdentificavelENomeavel<number> {
  getId(): number {
    return this.id;
  }
  getNome(): string {
    return 'Entrada :' + this.getId();
  }

  @Id()
	id: number;

  gruposDeItens: Array<GrupoItens>;
  informacoes: string;

}
