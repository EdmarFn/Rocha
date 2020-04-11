import { Identificavel } from "src/app/commons/interfaces/utils/Identificavel";

export class GrupoAtivo implements Identificavel<string> {

	id: string;
  getId(): string {
    return this.id;
  }
}
