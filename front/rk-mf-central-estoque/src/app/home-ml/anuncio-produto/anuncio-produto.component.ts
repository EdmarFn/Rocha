import { Metadata } from './../../metadata';
import { Component, OnInit } from '@angular/core';
import { RepositoryMetadata } from 'src/commons/metadata-generator/repository-metadata';

@Component({
  selector: 'app-anuncio-produto',
  templateUrl: './anuncio-produto.component.html',
  styleUrls: ['./anuncio-produto.component.scss']
})
export class AnuncioProdutoComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

  getMetadataClass() {
    return Metadata.Classes.AnuncioProduto;
  }

  getRepositoryMetadata(): RepositoryMetadata {
    return Metadata;
  }

}
