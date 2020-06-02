import { Component, OnInit } from '@angular/core';
import { Metadata } from '../../metadata';
import { RepositoryMetadata } from '../../../commons/metadata-generator/repository-metadata';

@Component({
  selector: 'app-produtos',
  templateUrl: './produtos.component.html',
  styleUrls: ['./produtos.component.scss']
})
export class ProdutosComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

  getMetadataClass() {
    return Metadata.Classes.Produto;
  }

  getRepositoryMetadata(): RepositoryMetadata {
    return Metadata;
  }
}
