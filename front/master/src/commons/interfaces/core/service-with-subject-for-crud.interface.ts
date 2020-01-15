import { Subject } from "rxjs";
import { Identificavel } from "../utils/Identificavel";
import { ServiceWithSubjectForSaveObjects } from "./service-with-subject-for-success.interface";

export interface ServiceWithSubjectForCrud<T extends Identificavel<any>> extends ServiceWithSubjectForSaveObjects {
    getSubjectParaRemocaoDeObjetos(): Subject<T>;
    getSubjectParaErroAoSalvarObjetos(): Subject<any>;
    getSubjectParaErroAoExcluirObjetos(): Subject<any>;
    getSubjectParaErroAoFazerLoadDeObjetos(): Subject<any>;
}
