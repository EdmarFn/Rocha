import { Component, OnInit } from '@angular/core';
import { MetadataClass } from '../../commons/metadata-generator/metadata-class';
import { Metadata } from '../metadata';

@Component({
  selector: 'app-entrada',
  templateUrl: './entrada.component.html',
  styleUrls: ['./entrada.component.scss']
})
export class EntradaComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

  getMetadataClass(): MetadataClass {
    return Metadata.Classes.Entrada;
  }
}
