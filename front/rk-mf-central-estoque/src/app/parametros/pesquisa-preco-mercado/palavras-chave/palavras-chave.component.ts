import { Component, OnInit } from '@angular/core';
import { Metadata } from '../../../metadata';
import { RepositoryMetadata } from '../../../../commons/metadata-generator/repository-metadata';

@Component({
  selector: 'app-palavras-chave',
  templateUrl: './palavras-chave.component.html',
  styleUrls: ['./palavras-chave.component.scss']
})
export class PalavrasChaveComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

  getMetadataClass() {
    return Metadata.Classes.PalavrasChavePesquisaPrecoMercado;
  }

  getRepositoryMetadata(): RepositoryMetadata {
    return Metadata;
  }
}
