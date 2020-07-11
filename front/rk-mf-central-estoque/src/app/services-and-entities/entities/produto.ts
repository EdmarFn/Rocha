import { CategoriaProduto } from 'src/app/services-and-entities/entities/categoria-produto';
import { Fabricante } from './fabricante';
import { ObjetoSpringDataRest } from '../../../commons/interfaces/utils/ObjetoSpringDataRest';
import { GenerateMetadata } from '../../../commons/metadata-generator/annotations/generate-metadata';
import { IdentificavelENomeavel } from '../../../commons/interfaces/utils/IdentificavelENomeavel';
import { Id } from '../../../commons/metadata-generator/annotations/id';
import { DropDown } from '../../../commons/metadata-generator/annotations/dropdown';
import { Money } from '../../../commons/metadata-generator/annotations/money';
import { BigText } from '../../../commons/metadata-generator/annotations/big-text';
import { AtributoProduto } from './atributo-produto';
import { NotShowInList } from '../../../commons/metadata-generator/annotations/not-show-in-list';
// central-estoque

@GenerateMetadata()
export class Produto extends ObjetoSpringDataRest implements IdentificavelENomeavel<number> {

    @Id()
    id: number;
    nome: string;
    @BigText()
    descricao: string;
    codigo: string;
    codigoModelo: string;
    @NotShowInList()
    categoriaProduto: CategoriaProduto;
    fabricante: Fabricante;
    atributos: Array<AtributoProduto>;

    getId(): number {
        return this.id;
    }
    getNome(): string {
        return this.nome;
    }

}
