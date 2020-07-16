import { ObjetoSpringDataRest } from '../../../commons/interfaces/utils/ObjetoSpringDataRest';
import { GenerateMetadata } from '../../../commons/metadata-generator/annotations/generate-metadata';
import { IdentificavelENomeavel } from '../../../commons/interfaces/utils/IdentificavelENomeavel';
import { Id } from '../../../commons/metadata-generator/annotations/id';
import { DropDown } from '../../../commons/metadata-generator/annotations/dropdown';
import { Money } from '../../../commons/metadata-generator/annotations/money';

@GenerateMetadata()
export class DefinicoesMarketPlace extends ObjetoSpringDataRest implements IdentificavelENomeavel<number> {

    @Id()
    id: number;
    @DropDown({uriToGetList: '${getUrlRkMsCentralVendasWhenLoaded()}anuncioProduto/marketPlaces'})
    marketPlace: string;
    @DropDown({uriToGetList: '${getUrlRkMsCentralVendasWhenLoaded()}anuncioProduto/tipos?marketPlace=${#this.marketPlace}'})
    tipoAnuncio: string;
    quantidade: number;
    @Money()
    preco: number;
    getId(): number {
        return this.id;
    }
    getNome(): string {
        return this.marketPlace;
    }

}
