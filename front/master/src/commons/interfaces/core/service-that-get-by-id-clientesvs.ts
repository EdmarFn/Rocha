import { Subject } from "rxjs";
import { Identificavel } from "../utils/Identificavel";

export interface ServiceThatGetByIdClienteSvs<T> {
  obterPorIdClienteSvs(id: number): Promise<T>;
}
