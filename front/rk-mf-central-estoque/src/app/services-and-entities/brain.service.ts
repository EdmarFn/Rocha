import { SpringBootService } from 'src/commons/classes/core/spring.boot.service';
import { MetadataClass } from './../specific-commons/utils/metadata-class';
import { ClassesProdutoService } from './services/classes-produto.service';
import { Metadata } from './../metadata';
import { Injectable, Injector, Type, InjectionToken } from '@angular/core';
interface MapeamentoServiceEntidade {
  metadataClass: MetadataClass;
  service: Type<SpringBootService<any>> | InjectionToken<SpringBootService<any>>;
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
    this.mapeamentos.push({metadataClass: Metadata.Classes.ClasseProduto, service: ClassesProdutoService});
  }

  obterService(metadataClass: MetadataClass): SpringBootService<any> {
    let mapeamentoEncontrado: MapeamentoServiceEntidade = null;
    this.mapeamentos.forEach(mapeamento => {
      if (mapeamento.metadataClass === metadataClass) {
        mapeamentoEncontrado = mapeamento;
      }
    });
    if (mapeamentoEncontrado) {
      return this.injetar(mapeamentoEncontrado.service);
    }
  }

  private injetar(classe: Type<any> | InjectionToken<any>) {
    return this.injector.get(classe);
  }
}
