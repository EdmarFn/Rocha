import { AnuncioProdutoService } from './services/anuncio-produto.service';
import { AnuncioProduto } from './entities/anuncio-produto';
import { GrupoItensService } from './services/grupo-itens.service';
import { SpringBootService } from 'src/commons/classes/core/spring.boot.service';
import { MetadataClass } from '../../commons/metadata-generator/metadata-class';
import { ClassesProdutoService } from './services/classes-produto.service';
import { Metadata } from './../metadata';
import { Injectable, Injector, Type, InjectionToken } from '@angular/core';
import { EntradaService } from './services/entrada.service';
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

@Injectable({
  providedIn: 'root',
})
export class BrainService {

  mapeamentos = new Array<MapeamentoServiceEntidade>();

  constructor(private injector: Injector) {
    this.mapeamentos = MapeamentosUtils.getMapeamentos();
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
}
