import { Component, OnInit, Inject, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.sass']
})
export class AppComponent implements OnInit, AfterViewInit {


  public loginForm: FormGroup;
  public GOOGLE_AUTH_URL = '';

  @ViewChild('iframeMfIntegracao', {static: false}) private iframeMfIntegracao: ElementRef;

  title = 'Rocha';

  constructor(private formBuilder: FormBuilder,
              @Inject('urlMfIntegracaoCoordinator') public urlMfIntegracaoCoordinator: string,
              @Inject('urlsMicroFronts') private urlsMicroFronts: string[]) {

  }

  ngOnInit(): void {
  //   this.loginForm = this.formBuilder.group({
  //     userName: ['', Validators.required],
  //     password: ['', Validators.required]
  // });



  }

  ngAfterViewInit(): void {
    // this.inicializarMfIntegracao();
  }


  private inicializarMfIntegracao() {
    // this.iframeMfIntegracao.nativeElement.onload =
    //   () => this.getCoordinator().inicializar(this.urlsMicroFronts).then(resp => console.log('[INFO] MfIntegracao ok!'));
  }
}
