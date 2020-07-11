import { Component, OnInit } from '@angular/core';
import { Metadata } from '../../metadata';
import { RepositoryMetadata } from '../../../commons/metadata-generator/repository-metadata';

@Component({
  selector: 'app-categoria-produto',
  templateUrl: './categoria-produto.component.html',
  styleUrls: ['./categoria-produto.component.scss']
})
export class CategoriaProdutoComponent implements OnInit {
  constructor() { }

  ngOnInit() {
  }

  getMetadataClass() {
    return Metadata.Classes.CategoriaProduto;
  }

  getRepositoryMetadata(): RepositoryMetadata {
    return Metadata;
  }
}
