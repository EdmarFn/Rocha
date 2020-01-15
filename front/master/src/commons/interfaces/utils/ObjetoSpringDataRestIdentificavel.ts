import { ObjetoSpringDataRest } from './ObjetoSpringDataRest';
import { IdentificavelENomeavel } from './IdentificavelENomeavel';

export interface ObjetoSpringDataRestIdentificavelENomeavel<T> extends ObjetoSpringDataRest, IdentificavelENomeavel<T> {}
