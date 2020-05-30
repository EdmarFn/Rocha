import { ObjetoSpringDataRest } from './../../../commons/interfaces/utils/ObjetoSpringDataRest';
import { GenerateMetadata } from '../../../commons/metadata-generator/annotations/generate-metadata';
import { IdentificavelENomeavel } from 'src/commons/interfaces/utils/IdentificavelENomeavel';
import { Id } from '../../../commons/metadata-generator/annotations/id';

@GenerateMetadata()
export class ClasseProduto extends ObjetoSpringDataRest implements IdentificavelENomeavel<number> {

  @Id()
  id: number;
  nome: string;
  classeProdutoSuperior: ClasseProduto;

  getNome(): string {
    return this.nome;
  }

  getId(): number {
    return this.id;
  }



}



