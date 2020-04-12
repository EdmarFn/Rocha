import { forkJoin } from 'rxjs';
import { AnuncioProdutoService } from './services/anuncio-produto.service';
import { AnuncioProduto } from './entities/anuncio-produto';
import { GrupoItensService } from './services/grupo-itens.service';
import { SpringBootService } from 'src/commons/classes/core/spring.boot.service';
import { MetadataClass } from '../../commons/metadata-generator/metadata-class';
import { ClassesProdutoService } from './services/classes-produto.service';
import { Metadata } from './../metadata';
import { Injectable, Injector, Type, InjectionToken } from '@angular/core';
import { EntradaService } from './services/entrada.service';
import { stringify } from 'querystring';
import { getUrlRkMsCentralMercadoLivreWhenLoaded } from '../../commons/commons-rocha/functions/getUrlRkMsCentraMercadoLivre';
interface MapeamentoServiceEntidade {
  metadataClass: MetadataClass;
  service: Type<SpringBootService<any>> | InjectionToken<SpringBootService<any>>;
}

class MapeamentosUtils {
  static getMapeamentos() {
    const mapeamentos = new Array<MapeamentoServiceEntidade>();
    mapeamentos.push(
      {metadataClass: Metadata.Classes.ClasseProduto, service: ClassesProdutoService},
      {metadataClass: Metadata.Classes.Entrada, service: EntradaService},
      {metadataClass: Metadata.Classes.GrupoItens, service: GrupoItensService},
      // ml
      {metadataClass: Metadata.Classes.AnuncioProduto, service: AnuncioProdutoService});
    return mapeamentos;
  }
}

interface MapeamentoElExpression {
  name: string;
  value: any;
}

@Injectable({
  providedIn: 'root',
})
export class BrainService {

  mapeamentos = new Array<MapeamentoServiceEntidade>();
  mapeamentosElExpression = new Array<MapeamentoElExpression>();

  constructor(private injector: Injector) {
    this.mapeamentos = MapeamentosUtils.getMapeamentos();
    this.mapeamentosElExpression = this.getMapeamentosElExpression();
  }


  // private carregarMapeamentos() {
  //   this.mapeamentos.push(
  //     {metadataClass: Metadata.Classes.ClasseProduto, service: ClassesProdutoService},
  //     {metadataClass: Metadata.Classes.Entrada, service: EntradaService},
  //     {metadataClass: Metadata.Classes.GrupoItens, service: GrupoItensService});
  // }

  newInstance(metadataClass: MetadataClass) {
    return metadataClass.newInstance();
  }

  obterService(metadataClass: MetadataClass): SpringBootService<any> {
    const mapeamentoEncontrado: MapeamentoServiceEntidade = this.obterMapeamento(metadataClass);
    if (mapeamentoEncontrado) {
      return this.injetar(mapeamentoEncontrado.service);
    }
  }

  private obterMapeamento(metadataClass: MetadataClass): MapeamentoServiceEntidade {
    let mapeamentoEncontrado: MapeamentoServiceEntidade = null;
    this.mapeamentos.forEach(mapeamento => {
      if (mapeamento.metadataClass === metadataClass) {
        mapeamentoEncontrado = mapeamento;
      }
    });
    return mapeamentoEncontrado;
  }

  private injetar(classe: Type<any> | InjectionToken<any>) {
    return this.injector.get(classe);
  }

  interpretarTextoComElExpression(elExpression: string): Promise<string> {
    let retorno = elExpression;  
    return this.obterMapaComValoresElExpressionDoTextoESemPromises(elExpression).then(mapeamentos => {
      retorno = this.interpretarTextoComElExpressionComMapaSemPromises(mapeamentos, retorno);
      return retorno;
    });
  }

  private obterMapaComValoresElExpressionDoTextoESemPromises(elExpression: string): Promise<Array<MapeamentoElExpression>> {
    const regexpElExpression = /[$][{](.+)[}]/g;
    let match = null;
    const promises = new Array<Promise<any>>();
    const mapeamentosElInner = new Array<MapeamentoElExpression>();
    // let inicioString = 0;
    // tslint:disable-next-line:no-conditional-assignment
    while ((match = regexpElExpression.exec(elExpression)) !== null) {
      // retorno = retorno + elExpression.substring(inicioString, match.index);
      const conteudoElExpression = match[1];
      const valorElExpression = this.obterValorElExpression(conteudoElExpression);
      if (valorElExpression
        && valorElExpression.constructor
        && (valorElExpression.constructor.name === 'Promise' || valorElExpression.constructor.name === 'ZoneAwarePromise')) {
        promises.push((valorElExpression as Promise<any>).then((response) => {
          mapeamentosElInner.push({ name: conteudoElExpression, value: response });
          return response;
        }));
      } else {
        mapeamentosElInner.push({ name: conteudoElExpression, value: valorElExpression });
      }
    }
    let promiseRetorno = null;
    if (promises.length > 0) {
      promiseRetorno = forkJoin(promises).toPromise().then(response => {
        return mapeamentosElInner;
      });
    } else {
      promiseRetorno = new Promise((resolve, reject ) => {
        resolve(mapeamentosElInner);
      });
    }


    return promiseRetorno;
  }

  private obterValorElExpression(elExpression: string): any {
    let retorno = null;
    this.mapeamentosElExpression.forEach((mapeamento: MapeamentoElExpression) => {
      if (mapeamento.name === elExpression) {
        retorno = mapeamento.value;
      }
    });
    return retorno;
  }

  getMapeamentosElExpression() {
    const retorno = new Array<MapeamentoElExpression>();
    retorno.push({name: 'getUrlRkMsCentralMercadoLivreWhenLoaded()', value: getUrlRkMsCentralMercadoLivreWhenLoaded()});
    return retorno;
  }
  private interpretarTextoComElExpressionComMapaSemPromises(mapeamentosElInner: MapeamentoElExpression[], retorno: string) {
    mapeamentosElInner.forEach(mapeamento => {
      retorno = retorno.replace('${' + mapeamento.name + '}', mapeamento.value);
    });
    return retorno;
  }
}

