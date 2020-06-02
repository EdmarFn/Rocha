import { Component, OnInit } from '@angular/core';
import { Metadata } from '../../metadata';
import { RepositoryMetadata } from '../../../commons/metadata-generator/repository-metadata';

@Component({
  selector: 'app-fabricantes',
  templateUrl: './fabricantes.component.html',
  styleUrls: ['./fabricantes.component.scss']
})
export class FabricantesComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

  getMetadataClass() {
    return Metadata.Classes.Fabricante;
  }

  getRepositoryMetadata(): RepositoryMetadata {
    return Metadata;
  }
}
