import { Subject } from "rxjs";
import { Identificavel } from "../utils/Identificavel";

export interface ServiceWithSubjectForSaveObjects {
    getSubjectParaObjetosSalvos(): Subject<any>;
    getSubjectParaErroAoSalvarObjetos(): Subject<any>;
}
