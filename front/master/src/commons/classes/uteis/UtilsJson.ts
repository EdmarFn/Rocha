import { UtilsConstructors } from './UtilsConstructors';
import { PaginaDeObjetos, InformacoesPaginacao } from '../pojos/PaginaDeObjetos';

export class UtilsJson {


    public static fillFromJSON<T>(objeto: T, jsonObject: any) {
        objeto && jsonObject && Object.keys(jsonObject).forEach((propName) => {
          if(objeto[propName] && objeto[propName].constructor && UtilsConstructors.get().seExisteUmInstanciadorParaEsseTipo(objeto[propName].constructor.name)) {
            let instanciaDoTipo = UtilsConstructors.get().obterInstanciaDesseTipo(objeto[propName].constructor.name);
            this.fillFromJSON(instanciaDoTipo, jsonObject[propName])
            objeto[propName] = instanciaDoTipo;
          } else {
            objeto[propName] = jsonObject[propName]
          }
        });
        // for (var propName in jsonObject) {
        //       objeto[propName] = jsonObject[propName];
        //   }
    }


    public static criarListaDeObjetosPaginadosFromJSONDoMesmoTipo<T>(jsonObject: any, funcaoParaCriarNovaInstanciaDosObjetosDoResultado: any): PaginaDeObjetos<T> {
        const listaDeObjetosComPaginacaoRetorno: PaginaDeObjetos<T> = new PaginaDeObjetos<T>();
        const informacoesDePaginacao = new InformacoesPaginacao();
        listaDeObjetosComPaginacaoRetorno.informacoesDePaginacao = informacoesDePaginacao;
        const resultados: Array<T> = new Array<T>();
        UtilsJson.fillFromJSON(informacoesDePaginacao, jsonObject.informacoesDePaginacao);
        (<Array<T>>jsonObject.objetos).forEach(itemResultado => {
            const instanciaTipoItemResultado: T = funcaoParaCriarNovaInstanciaDosObjetosDoResultado();
            UtilsJson.fillFromJSON(instanciaTipoItemResultado, itemResultado);
            resultados.push(instanciaTipoItemResultado);
        });
        listaDeObjetosComPaginacaoRetorno.objetos = resultados;
        return listaDeObjetosComPaginacaoRetorno;
    }
}
