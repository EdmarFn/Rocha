import { Calculo } from 'src/app/services-and-entities/entities/calculo';
import { Component, OnInit } from '@angular/core';
import { Metadata } from '../../metadata';
import { RepositoryMetadata } from '../../../commons/metadata-generator/repository-metadata';
import { Router } from '@angular/router';

@Component({
  selector: 'app-calculos',
  templateUrl: './calculos.component.html',
  styleUrls: ['./calculos.component.scss']
})
export class CalculosComponent implements OnInit {

    constructor(private router: Router) { }
    ngOnInit() {
    }

    getMetadataClass() {
      return Metadata.Classes.Calculo;
    }

    getRepositoryMetadata(): RepositoryMetadata {
      return Metadata;
    }

    onClickBotaoIrParaVariaveisEOperacoes() {
      this.router.navigate(['/parametros/calculos/variavel-e-operacao-crud']);
    }

}
