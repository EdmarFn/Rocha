import { ObjetoSpringDataRest } from './../../../commons/interfaces/utils/ObjetoSpringDataRest';
import { GenerateMetadata } from '../../../commons/metadata-generator/annotations/generate-metadata';
import { IdentificavelENomeavel } from 'src/commons/interfaces/utils/IdentificavelENomeavel';
import { Id } from '../../../commons/metadata-generator/annotations/id';

@GenerateMetadata()
export class AnuncioProduto extends ObjetoSpringDataRest implements IdentificavelENomeavel<number> {

    
    @Id()
    idRK: number;
	id: number;
	title: string;
	category_id: string;
	price: number;
	currency_id: string;
	ailable_quantity: number;
	buying_mode: string;
	condition: string;
	listing_type_id: string;
	descricao: string;
	video_id: string;
	warranty: string;
	imagensUrls: Array<string>;

    getNome(): string {
        return this.title;
    }

	getId(): number {
		return this.id;
    }
}


