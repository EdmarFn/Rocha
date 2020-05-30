import { CalculoEVariavelEOperacao } from 'src/app/services-and-entities/entities/calculo-e-variavel-e-operacao';
import { ObjetoSpringDataRest } from '../../../commons/interfaces/utils/ObjetoSpringDataRest';
import { GenerateMetadata } from '../../../commons/metadata-generator/annotations/generate-metadata';
import { IdentificavelENomeavel } from '../../../commons/interfaces/utils/IdentificavelENomeavel';
import { Id } from '../../../commons/metadata-generator/annotations/id';

@GenerateMetadata()
export class Calculo extends ObjetoSpringDataRest implements IdentificavelENomeavel<number> {

    @Id()
    id: number;
    nome: string;
    variaveisEOperacoes: Array<CalculoEVariavelEOperacao> = new Array<CalculoEVariavelEOperacao>();

    getId(): number {
        return this.id;
    }
    getNome(): string {
        return this.nome;
    }
}
