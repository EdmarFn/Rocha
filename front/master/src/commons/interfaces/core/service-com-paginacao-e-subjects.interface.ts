import { ServiceComPaginacao } from "./service-with-paginacao.interface";
import { ServiceWithSubjectForCrud } from "./service-with-subject-for-crud.interface";
import { Identificavel } from "../utils/Identificavel";

export interface ServiceComPaginacaoESubjects extends ServiceComPaginacao, ServiceWithSubjectForCrud<Identificavel<any>> {

}