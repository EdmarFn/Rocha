import { RelacaoCategoriaProdutoCategoriaB2WService } from './services/relacao-categoria-produto-categoria-b2w.service';
import { DefinicoesMarketPlaceService } from './services/definicoes-market-place.service';
import { RelacaoCategoriaProdutoCategoriaMlService } from './services/relacao-categoria-produto-categoria-ml.service';
import { AtributoProdutoService } from './services/atributo-produto.service';
import { CategoriaProdutoService } from './services/categoria-produto.service';
import { ConfiguracaoMultiplicadorAnuncioProdutoService } from './services/configuracao-multiplicador-anuncio-produto.service';
import { PalavrasChavePesquisaPrecoMercadoService } from './services/palavras-chave-pesquisa-preco-mercado.service';
import { AtributoAnuncioProdutoMLService } from './services/atributo-anuncio-produto-ml.service';
import { OpcoesEnvioAnuncioProdutoMlService } from './services/opcoes-envio-anuncio-produto-ml.service';
import { CalculoService } from './services/calculo.service';
import { CalculoEVariavelEOperacaoService } from './services/calculo-e-variavel-e-operacao.service';
import { VariavelEOperacaoService } from './services/variavel-e-operacao.service';
import { forkJoin } from 'rxjs';
import { AnuncioProdutoService } from './services/anuncio-produto.service';
import { SpringBootService } from 'src/commons/classes/core/spring.boot.service';
import { MetadataClass } from '../../commons/metadata-generator/metadata-class';
import { Metadata } from './../metadata';
import { Injectable, Injector, Type, InjectionToken } from '@angular/core';
import { EntradaService } from './services/entrada.service';
import { getUrlRkMsCentralMercadoLivreWhenLoaded } from '../../commons/commons-rocha/functions/getUrlRkMsCentraMercadoLivre';
import { getUrlRkMsCentralVendasWhenLoaded } from '../../commons/commons-rocha/functions/getUrlRkMsCentraVendas';
import { ProdutoService } from './services/produto.service';
import { EntradaProdutoService } from './services/entrada-produto.service';
import { FabricanteService } from './services/fabricante.service';
import { getUrlRkMsCentralEstoqueWhenLoaded } from '../../commons/commons-rocha/functions/getUrlRkMsCentralEstoque';
import { getIdEstabelecimentoAtivo } from '../../commons/commons-rocha/functions/getIdEstabelecimentoAtivo';
interface MapeamentoServiceEntidade {
  metadataClass: MetadataClass;
  service: Type<SpringBootService<any>> | InjectionToken<SpringBootService<any>>;
}

class MapeamentosUtils {
  static getMapeamentos() {
    const mapeamentos = new Array<MapeamentoServiceEntidade>();
    mapeamentos.push(
      // central-estoque
      {metadataClass: Metadata.Classes.Entrada, service: EntradaService},
      {metadataClass: Metadata.Classes.EntradaProduto, service: EntradaProdutoService},
      {metadataClass: Metadata.Classes.Produto, service: ProdutoService},
      {metadataClass: Metadata.Classes.Fabricante, service: FabricanteService},
      {metadataClass: Metadata.Classes.CategoriaProduto, service: CategoriaProdutoService},
      {metadataClass: Metadata.Classes.AtributoProduto, service: AtributoProdutoService},
      // vendas
      {metadataClass: Metadata.Classes.VariavelEOperacao, service: VariavelEOperacaoService},
      {metadataClass: Metadata.Classes.CalculoEVariavelEOperacao, service: CalculoEVariavelEOperacaoService},
      {metadataClass: Metadata.Classes.Calculo, service: CalculoService},
      {metadataClass: Metadata.Classes.PalavrasChavePesquisaPrecoMercado, service: PalavrasChavePesquisaPrecoMercadoService},
      {metadataClass: Metadata.Classes.AnuncioProduto, service: AnuncioProdutoService},
      {metadataClass: Metadata.Classes.DefinicoesMarketPlace, service: DefinicoesMarketPlaceService},
      // b2w
      {metadataClass: Metadata.Classes.RelacaoCategoriaProdutoCategoriaB2W, service: RelacaoCategoriaProdutoCategoriaB2WService},
      // ml
      {metadataClass: Metadata.Classes.OpcoesEnvioAnuncioProdutoML, service: OpcoesEnvioAnuncioProdutoMlService},
      {metadataClass: Metadata.Classes.ConfiguracaoMultiplicadorAnuncioProduto, service: ConfiguracaoMultiplicadorAnuncioProdutoService},
      {metadataClass: Metadata.Classes.RelacaoCategoriaProdutoCategoriaMl, service: RelacaoCategoriaProdutoCategoriaMlService},
      {metadataClass: Metadata.Classes.AtributoAnuncioProdutoML, service: AtributoAnuncioProdutoMLService});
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

  interpretarTextoComElExpression(elExpression: string, objeto?: any): Promise<string> {
    let retorno = elExpression;
    return this.obterMapaComValoresElExpressionDoTextoESemPromises(elExpression, objeto).then(mapeamentos => {
      retorno = this.interpretarTextoComElExpressionComMapaSemPromises(mapeamentos, retorno);
      return retorno;
    });
  }

  private obterMapaComValoresElExpressionDoTextoESemPromises(elExpression: string, objeto?: any): Promise<Array<MapeamentoElExpression>> {
    const regexpElExpression = /[$][{](((?![}]).)+)[}]/g;
    let match = null;
    const promises = new Array<Promise<any>>();
    const mapeamentosElInner = new Array<MapeamentoElExpression>();
    // let inicioString = 0;
    // tslint:disable-next-line:no-conditional-assignment
    while ((match = regexpElExpression.exec(elExpression)) !== null) {
      // retorno = retorno + elExpression.substring(inicioString, match.index);
      const conteudoElExpression = match[1];
      const valorElExpression = this.obterValorElExpression(conteudoElExpression, objeto);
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

  private obterValorElExpression(elExpression: string, objeto?: any): any {
    let retorno = null;
    if (this.ifElWithThis(elExpression)) {
      const retornoThis = this.obterValorThis(elExpression, objeto);
      retorno = retornoThis;
    } else {
      this.mapeamentosElExpression.forEach((mapeamento: MapeamentoElExpression) => {
        if (mapeamento.name === elExpression) {
          retorno = mapeamento.value;
        }
      });
    }
    return retorno;
  }

  private obterValorThis(elExpression: string, objeto: any) {
    let retornoThis = null;
    if (this.ifElWithThis(elExpression) && objeto !== null && objeto !== undefined) {
      const elExpressionSplitted = elExpression.split('.');
      // tslint:disable-next-line:prefer-for-of
      for (let index = 0; index < elExpressionSplitted.length; index++) {
        const chunckEl: string = elExpressionSplitted[index].trim();
        if (index === 0) {
          retornoThis = objeto;
        } else {
          retornoThis = retornoThis[chunckEl];
        }
      }
    }
    return retornoThis;
  }

  private ifElWithThis(elExpression: string) {
    return elExpression.indexOf('#this') === 0;
  }

  getMapeamentosElExpression() {
    const retorno = new Array<MapeamentoElExpression>();
    retorno.push({name: 'getUrlRkMsCentralMercadoLivreWhenLoaded()', value: getUrlRkMsCentralMercadoLivreWhenLoaded()});
    retorno.push({name: 'getUrlRkMsCentralVendasWhenLoaded()', value: getUrlRkMsCentralVendasWhenLoaded()});
    retorno.push({name: 'getUrlRkMsCentralEstoqueWhenLoaded()', value: getUrlRkMsCentralEstoqueWhenLoaded()});
    retorno.push({name: 'getIdEstabelecimentoAtivo()', value: getIdEstabelecimentoAtivo()});
    return retorno;
  }
  private interpretarTextoComElExpressionComMapaSemPromises(mapeamentosElInner: MapeamentoElExpression[], retorno: string) {
    mapeamentosElInner.forEach(mapeamento => {
      retorno = retorno.replace('${' + mapeamento.name + '}', mapeamento.value);
    });
    return retorno;
  }
}

