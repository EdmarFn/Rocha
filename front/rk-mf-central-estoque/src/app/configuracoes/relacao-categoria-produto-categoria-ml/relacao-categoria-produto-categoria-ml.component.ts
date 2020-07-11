import { Component, OnInit } from '@angular/core';
import { Metadata } from '../../metadata';
import { RepositoryMetadata } from '../../../commons/metadata-generator/repository-metadata';

@Component({
  selector: 'app-relacao-categoria-produto-categoria-ml',
  templateUrl: './relacao-categoria-produto-categoria-ml.component.html',
  styleUrls: ['./relacao-categoria-produto-categoria-ml.component.scss']
})
export class RelacaoCategoriaProdutoCategoriaMlComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

  getMetadataClass() {
    return Metadata.Classes.RelacaoCategoriaProdutoCategoriaMl;
  }

  getRepositoryMetadata(): RepositoryMetadata {
    return Metadata;
  }
}
