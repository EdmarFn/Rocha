import { ObjetoSpringDataRest } from '../../../commons/interfaces/utils/ObjetoSpringDataRest';
import { GenerateMetadata } from '../../../commons/metadata-generator/annotations/generate-metadata';
import { IdentificavelENomeavel } from '../../../commons/interfaces/utils/IdentificavelENomeavel';
import { Id } from '../../../commons/metadata-generator/annotations/id';
import { DropDown } from '../../../commons/metadata-generator/annotations/dropdown';
import { Money } from '../../../commons/metadata-generator/annotations/money';
import { BigText } from '../../../commons/metadata-generator/annotations/big-text';

@GenerateMetadata()
export class VariavelEOperacao extends ObjetoSpringDataRest implements IdentificavelENomeavel<number> {

    @Id()
    id: number;
    nome: string;
    @DropDown({uriToGetList: '${getUrlRkMsCentralVendasWhenLoaded()}calculos/operacoes'})
    operacao: string;
    @DropDown({uriToGetList: '${getUrlRkMsCentralVendasWhenLoaded()}calculos/tiposValor'})
    tipoValorEmQueIncide: string;
    @Money()
    valor: number;
    @BigText()
    descricao: string;


    getId(): number {
        return this.id;
    }
    getNome(): string {
        return this.nome;
    }

}
