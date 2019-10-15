import { Nomeavel } from './../../../commons/interfaces/utils/Nomeavel';
import {Identificavel} from 'src/commons/interfaces/utils/Identificavel';
import { GenerateMetadata } from './utils/generate-metadata';
import { IdentificavelENomeavel } from 'src/commons/interfaces/utils/IdentificavelENomeavel';

@GenerateMetadata()
export class ClasseProduto implements IdentificavelENomeavel<number> {
  getNome(): string {
    return this.nome;
  }

	getId(): number {
		return this.id;
  }

	id: number;
	idEstabelecimento: number;
	nome: string;
	classeProdutoSuperior: ClasseProduto;
}



