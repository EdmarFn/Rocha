import { Subject } from "rxjs";
import { Identificavel } from "../utils/Identificavel";

export interface ServiceWithNomeRecurso {
    obterNomeRecurso(): String;
}
