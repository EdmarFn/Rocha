import { Dns } from 'src/commons/commons-rocha/interceptor/mfIntegration/types/dns';
import { SessaoService } from './../../../services/core/sessao.service';
import { Component, OnInit, Inject } from '@angular/core';
import { Validators, FormGroup, FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.sass']
})
export class LoginComponent implements OnInit{


  public loginForm: FormGroup;
  public GOOGLE_AUTH_URL = '';
  public urlToRedirectAfterLogin = window.location.origin + '/centrais';
  public urlRkMsCentralUsuarios = '';
  title = 'Rocha';

  constructor(private formBuilder: FormBuilder, private route: ActivatedRoute, @Inject('getDnsWhenLoaded') private getDnsWhenLoaded: (() => Promise<Dns>), private sessaoService: SessaoService,  private router: Router) {

  }

  ngOnInit(): void {
    this.loginForm = this.formBuilder.group({
      userName: ['', Validators.required],
      password: ['', Validators.required]
    });
    const currentUrlParam = this.route.snapshot.queryParamMap.get('currentUrl');
    this.urlToRedirectAfterLogin = currentUrlParam ? currentUrlParam : this.urlToRedirectAfterLogin;
    this.sessaoService.seUsuarioEstaLogado().then((flagSeUsuarioEstaLogado => {
      if (flagSeUsuarioEstaLogado === true) {
        this.router.navigateByUrl('/home');
      }
    }));
    this.getDnsWhenLoaded().then((dns: Dns) => {
      this.urlRkMsCentralUsuarios = dns.rkMsCentralUsuarios;
    });
  }

  obterUrlLoginCompleta(): string {
    return this.urlRkMsCentralUsuarios + 'oauth2/authorize/google?redirect_uri=' + this.urlToRedirectAfterLogin;
  }
}

