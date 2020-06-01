import { Distinguivel } from './../../../commons/interfaces/utils/Distinguivel';
import { ObjetoSpringDataRest } from '../../../commons/interfaces/utils/ObjetoSpringDataRest';
import { GenerateMetadata } from '../../../commons/metadata-generator/annotations/generate-metadata';
import { IdentificavelENomeavel } from '../../../commons/interfaces/utils/IdentificavelENomeavel';
import { Id } from '../../../commons/metadata-generator/annotations/id';
import { OnlyInt } from '../../../commons/metadata-generator/annotations/only-int';
import { VariavelEOperacao } from './variavel-e-operacao';
import { Calculo } from './calculo';
import { CalculoEVariavelOperacaoID } from './calculo-e-variavel-e-operacao-id';
import { CompositeId } from '../../../commons/metadata-generator/annotations/composite-id';
import { NotShowInList } from '../../../commons/metadata-generator/annotations/not-show-in-list';

@GenerateMetadata()
export class CalculoEVariavelEOperacao extends ObjetoSpringDataRest implements IdentificavelENomeavel<string>, Distinguivel {


    @CompositeId()
    calculoEVariavelEOperacaoID: CalculoEVariavelOperacaoID = new CalculoEVariavelOperacaoID();
    variavelEOperacao: VariavelEOperacao;

    @OnlyInt()
    posicao: number;

    getId(): string {
        return this.calculoEVariavelEOperacaoID ? this.calculoEVariavelEOperacaoID.getId() : null;
    }

    getNome(): string {
        return this.posicao + '';
    }

    getValorDistinto() {
        return this.getId() ? this.getId() : this.getNome();
    }
}
