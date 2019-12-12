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

  title = 'Rocha';

  constructor(private formBuilder: FormBuilder,
              @Inject('urlMfIntegracaoCoordinator') public urlMfIntegracaoCoordinator: string,
              @Inject('urlMfIntegracaoDns') public urlMfIntegracaoDns: string,
              @Inject('urlsMicroFronts') private urlsMicroFronts: string[]) {

  }

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
  }

}
