import { Component, OnInit } from '@angular/core';
import { RepositoryMetadata } from '../../../commons/metadata-generator/repository-metadata';
import { Metadata } from '../../metadata';

@Component({
  selector: 'app-opcoes-envio-anuncio-produto-ml',
  templateUrl: './opcoes-envio-anuncio-produto-ml.component.html',
  styleUrls: ['./opcoes-envio-anuncio-produto-ml.component.scss']
})
export class OpcoesEnvioAnuncioProdutoMlComponent implements OnInit {


    constructor() { }

    ngOnInit() {
    }

    getMetadataClass() {
      return Metadata.Classes.OpcoesEnvioAnuncioProdutoML;
    }

    getRepositoryMetadata(): RepositoryMetadata {
      return Metadata;
    }

}
