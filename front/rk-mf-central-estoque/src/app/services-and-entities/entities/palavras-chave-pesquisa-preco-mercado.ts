// tslint:disable:max-line-length
import { ObjetoSpringDataRest } from '../../../commons/interfaces/utils/ObjetoSpringDataRest';
import { GenerateMetadata } from '../../../commons/metadata-generator/annotations/generate-metadata';
import { IdentificavelENomeavel } from '../../../commons/interfaces/utils/IdentificavelENomeavel';
import { Id } from '../../../commons/metadata-generator/annotations/id';
import { DropDown } from '../../../commons/metadata-generator/annotations/dropdown';
import { BigText } from '../../../commons/metadata-generator/annotations/big-text';

@GenerateMetadata()
export class PalavrasChavePesquisaPrecoMercado extends ObjetoSpringDataRest implements IdentificavelENomeavel<number> {

    @Id()
    id: number;

    @DropDown({uriToGetList: '${getUrlRkMsCentralEstoqueWhenLoaded()}produtos/ativos', nameOfPropertyValue: 'id', nameOfPropertyLabel: 'codigoENome'})
    idProduto: number;

    @BigText()
    palavras: string;

    getId(): number {
        return this.id;
    }
    getNome(): string {
        return this.palavras;
    }

}
