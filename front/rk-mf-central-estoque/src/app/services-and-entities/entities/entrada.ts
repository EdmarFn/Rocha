import { GrupoItensService } from './../services/grupo-itens.service';
import { GrupoItens } from './grupo-itens';
import { Id } from '../../../commons/metadata-generator/annotations/id';
import { GenerateMetadata } from '../../../commons/metadata-generator/annotations/generate-metadata';
import { IdentificavelENomeavel } from 'src/commons/interfaces/utils/IdentificavelENomeavel';
import { ObjetoSpringDataRest } from 'src/commons/interfaces/utils/ObjetoSpringDataRest';
import { BigText } from '../../../commons/metadata-generator/annotations/big-text';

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

  gruposDeItens: Array<GrupoItens> = new Array<GrupoItens>();

  @BigText()
  informacoes: string;



}
