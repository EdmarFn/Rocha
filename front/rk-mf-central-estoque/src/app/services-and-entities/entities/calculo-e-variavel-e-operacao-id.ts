import { VariavelEOperacao } from 'src/app/services-and-entities/entities/variavel-e-operacao';
import { Calculo } from 'src/app/services-and-entities/entities/calculo';
import { GenerateMetadata } from '../../../commons/metadata-generator/annotations/generate-metadata';
import { IdentificavelENomeavel } from '../../../commons/interfaces/utils/IdentificavelENomeavel';
import { IdPiece } from '../../../commons/metadata-generator/annotations/id-piece';
import { Metadata } from '../../metadata';

@GenerateMetadata()
export class CalculoEVariavelOperacaoID implements IdentificavelENomeavel<string> {

    @IdPiece('variavelEOperacao', 'VariavelEOperacao')
    idVariavelEOperacao: number;

    @IdPiece('calculo', 'Calculo')
    idCalculo: number;

    getId(): string {
        if (this.idCalculo && this.idVariavelEOperacao) {
            return this.idCalculo + '' + this.idVariavelEOperacao;
        }
        // else if (this.idVariavelEOperacao) {
        //     return this.idVariavelEOperacao + '';
        // }
        return null;
    }
    getNome(): string {
        return this.getId();
    }

}
