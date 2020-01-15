import { Identificavel } from './utils/Identificavel';

export interface PropertyWithTypeClassChangeable {
  name: string;
  novoValor: string | Identificavel<any> | Array<Identificavel<any>>;
  enderecoHateoas: string;
}
