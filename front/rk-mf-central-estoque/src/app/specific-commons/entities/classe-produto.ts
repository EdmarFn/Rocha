import {Identificavel} from 'src/commons/interfaces/utils/Identificavel';
//@Teste


export class ClasseProduto implements Identificavel<number>{
	getId(): number {
		return this.id;
	}
	id: number;
	idEstabelecimento: number;
	nome: string;
	classeProdutoSuperior: ClasseProduto;
}

//@Teste
class ClasseProduto2 implements Identificavel<number>{
	getId(): number {
		return this.id;
  }
	id: number;
	idEstabelecimento: number;
	nome: string;
  classeProdutoSuperior: ClasseProduto;
  Metadata
}


