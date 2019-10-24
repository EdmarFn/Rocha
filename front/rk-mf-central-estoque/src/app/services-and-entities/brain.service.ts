import { ClasseProduto } from 'src/app/services-and-entities/entities/classe-produto';
import { ObjetoSpringDataRestIdentificavelENomeavel } from './../../commons/interfaces/utils/ObjetoSpringDataRestIdentificavel';
import { SpringBootService } from 'src/commons/classes/core/spring.boot.service';
import { MetadataClass } from './../specific-commons/utils/metadata-class';
import { ClassesProdutoService } from './services/classes-produto.service';
import { Metadata } from './../metadata';
import { Injectable, Injector, Type, InjectionToken } from '@angular/core';
interface MapeamentoServiceEntidade {
  metadataClass: MetadataClass;
  service: Type<SpringBootService<any>> | InjectionToken<SpringBootService<any>>;
  newInstance: () => ObjetoSpringDataRestIdentificavelENomeavel<any>;
}



@Injectable({
  providedIn: 'root'
})
export class BrainService {

  mapeamentos = new Array<MapeamentoServiceEntidade>();

  constructor(private injector: Injector) {
    this.carregarMapeamentos();
  }


  private carregarMapeamentos() {
    this.mapeamentos.push({metadataClass: Metadata.Classes.ClasseProduto,
      service: ClassesProdutoService,
      newInstance: () => new ClasseProduto()});
  }

  newInstance(metadataClass: MetadataClass) {
    return this.obterMapeamento(metadataClass).newInstance();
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
