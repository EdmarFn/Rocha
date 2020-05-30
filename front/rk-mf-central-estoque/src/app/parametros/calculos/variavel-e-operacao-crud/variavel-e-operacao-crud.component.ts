import { VariavelEOperacao } from 'src/app/services-and-entities/entities/variavel-e-operacao';
import { Component, OnInit } from '@angular/core';
import { Metadata } from '../../../metadata';
import { RepositoryMetadata } from '../../../../commons/metadata-generator/repository-metadata';

@Component({
  selector: 'app-variavel-e-operacao-crud',
  templateUrl: './variavel-e-operacao-crud.component.html',
  styleUrls: ['./variavel-e-operacao-crud.component.scss']
})
export class VariavelEOperacaoCrudComponent implements OnInit {

    constructor() { }

    ngOnInit() {
    }

    getMetadataClass() {
      return Metadata.Classes.VariavelEOperacao;
    }

    getRepositoryMetadata(): RepositoryMetadata {
      return Metadata;
    }

}
