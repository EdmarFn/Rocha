import { Component, OnInit } from '@angular/core';
import { Metadata } from '../metadata';
import { RepositoryMetadata } from '../../commons/metadata-generator/repository-metadata';
import { Router } from '@angular/router';

@Component({
  selector: 'app-entrada',
  templateUrl: './entrada.component.html',
  styleUrls: ['./entrada.component.scss']
})
export class EntradaComponent implements OnInit {

    constructor(private router: Router) { }

    ngOnInit() {
    }

    getMetadataClass() {
      return Metadata.Classes.Entrada;
    }

    getRepositoryMetadata(): RepositoryMetadata {
      return Metadata;
    }

}


