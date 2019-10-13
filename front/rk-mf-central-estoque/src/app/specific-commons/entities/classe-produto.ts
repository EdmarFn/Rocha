import {Identificavel} from 'src/commons/interfaces/utils/Identificavel';
import { GenerateMetadata } from '../utils/generate-metadata';

@GenerateMetadata()
export class ClasseProduto implements Identificavel<number>{
	getId(): number {
		return this.id;
	}
	id: number;
	idEstabelecimento: number;
	nome: string;
	classeProdutoSuperior: ClasseProduto;
}



