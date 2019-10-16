import { GenerateMetadata } from './utils/annotations/generate-metadata';
import { IdentificavelENomeavel } from 'src/commons/interfaces/utils/IdentificavelENomeavel';
import { id } from './utils/annotations/id';

@GenerateMetadata()
export class ClasseProduto implements IdentificavelENomeavel<number> {

  @id()
  @id()
  @teste()
  id: number;
	idEstabelecimento: number;
	nome: string;
	classeProdutoSuperior: ClasseProduto;

  getNome(): string {
    return this.nome;
  }

	getId(): number {
		return this.id;
  }



}



