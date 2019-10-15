import { MetadataClass } from './../specific-commons/utils/metadata-class';
import { ClasseProduto } from 'src/app/services-and-entities/entities/classe-produto';
import { ClassesProdutoService } from './services/classes-produto.service';
import { Metadata } from './../metadata';
import { Injectable, Injector, Type, InjectionToken } from '@angular/core';
import { GenericService } from 'src/commons/classes/core/generic.service';
interface MapeamentoServiceEntidade {
  metadataClass: MetadataClass;
  service: Type<GenericService<any>> | InjectionToken<GenericService<any>>;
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

  obterService(metadataClass: MetadataClass): GenericService<any> {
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
