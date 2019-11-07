

import { ObjetoSpringDataRest } from './../../../commons/interfaces/utils/ObjetoSpringDataRest';
import { GenerateMetadata } from '../../../commons/metadata-generator/annotations/generate-metadata';
import { IdentificavelENomeavel } from 'src/commons/interfaces/utils/IdentificavelENomeavel';
import { Id } from '../../../commons/metadata-generator/annotations/id';

@GenerateMetadata()
export class DadosAutenticacaoML extends ObjetoSpringDataRest implements IdentificavelENomeavel<number> {
  getId(): number {
    return this.id;
  }
  getNome(): string {
    return this.id + '' + this.idEstabelecimento;
  }

  @Id()
	id: number;
	idEstabelecimento: number;
	flagPadrao: boolean



}



