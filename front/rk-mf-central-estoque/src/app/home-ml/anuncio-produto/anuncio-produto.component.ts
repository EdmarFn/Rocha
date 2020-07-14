import { AnuncioProdutoService } from './../../services-and-entities/services/anuncio-produto.service';
import { Metadata } from './../../metadata';
import { Component, OnInit } from '@angular/core';
import { RepositoryMetadata } from 'src/commons/metadata-generator/repository-metadata';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-anuncio-produto',
  templateUrl: './anuncio-produto.component.html',
  styleUrls: ['./anuncio-produto.component.scss']
})
export class AnuncioProdutoComponent implements OnInit {

  constructor(private anuncioProdutoService: AnuncioProdutoService, private router: Router) { }

  ngOnInit() {
  }

  getMetadataClass() {
    return Metadata.Classes.AnuncioProduto;
  }

  getRepositoryMetadata(): RepositoryMetadata {
    return Metadata;
  }

  onClickBotaoPostarAnuncios() {
    // this.anuncioProdutoService.postarAnunciosAindaNaoPostados().then(response => {
    //   window.alert('Postando...');
    // }, (error) => {
    //   throw error;
    // });
  }

  onClickBotaoDeletarAnuncios() {
    // this.anuncioProdutoService.deletarAnunciosClosed().then(response => {
    //   window.alert('Postando...');
    // }, (error) => {
    //   throw error;
    // });
  }


  onClickBotaoOpcoesDeEnvio() {
    this.router.navigate(['/home-ml/opcoes-envio']);
  }

}
