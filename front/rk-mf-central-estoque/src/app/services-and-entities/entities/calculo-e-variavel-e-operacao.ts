import { ObjetoSpringDataRest } from '../../../commons/interfaces/utils/ObjetoSpringDataRest';
import { GenerateMetadata } from '../../../commons/metadata-generator/annotations/generate-metadata';
import { IdentificavelENomeavel } from '../../../commons/interfaces/utils/IdentificavelENomeavel';
import { Id } from '../../../commons/metadata-generator/annotations/id';
import { OnlyInt } from '../../../commons/metadata-generator/annotations/only-int';
import { VariavelEOperacao } from './variavel-e-operacao';
import { Calculo } from './calculo';

@GenerateMetadata()
export class CalculoEVariavelEOperacao extends ObjetoSpringDataRest implements IdentificavelENomeavel<number> {

    @Id()
    calculo: Calculo;
    variavelEOperacao: VariavelEOperacao;
    @OnlyInt()
    posicao: number;

    getId(): number {
        return this.calculo.getId();
    }
    getNome(): string {
        return this.calculo.getNome();
    }
}
