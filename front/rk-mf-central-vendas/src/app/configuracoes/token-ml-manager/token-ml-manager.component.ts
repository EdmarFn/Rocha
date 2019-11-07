import { AutenticacaoMlService } from './../../services-and-entities/services/autenticacao-ml.service';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-token-ml-manager',
  templateUrl: './token-ml-manager.component.html',
  styleUrls: ['./token-ml-manager.component.scss']
})
export class TokenMlManagerComponent implements OnInit {

  constructor(private route: ActivatedRoute, private autenticacaoMlService: AutenticacaoMlService) { }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const token = params.code;
      // const urlToRedirect = params.urlToRedirect;

      if (!token) {
        throw new Error('Token não foi informado');
      }

      // if (!urlToRedirect) {
        // throw new Error('Url não foi informada');
      // }

      this.autenticacaoMlService.salvarToken(token).then((resp) => {
        window.location.href = 'http://localhost:4201/configuracoes';
      });
   });
  }

}
