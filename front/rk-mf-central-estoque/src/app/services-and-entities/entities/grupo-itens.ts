import { Distinguivel } from './../../../commons/interfaces/utils/Distinguivel';
import { ClasseProduto } from './classe-produto';
import { Id } from '../../../commons/metadata-generator/annotations/id';
import { GenerateMetadata } from '../../../commons/metadata-generator/annotations/generate-metadata';
import { IdentificavelENomeavel } from 'src/commons/interfaces/utils/IdentificavelENomeavel';
import { ObjetoSpringDataRest } from 'src/commons/interfaces/utils/ObjetoSpringDataRest';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';

@GenerateMetadata()
export class GrupoItens extends ObjetoSpringDataRest implements IdentificavelENomeavel<number>, Distinguivel {

  getValorDistinto() {
    return this.getNome && this.getNome();
  }

  getId(): number {
    return this.id;
  }
  getNome(): string {
    return 'Grupo '
    + this.getId()
    // + ' de '
    // + this.classeProduto.getNome()
    // + ' com '
    + this.quantidadeItens
    + ' itens';
  }
  @Id()
	id: number;

	classeProduto: ClasseProduto;

	quantidadeItens: number;
}
