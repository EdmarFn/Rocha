import { Component, OnInit, Inject, ViewChild, ElementRef, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-selecao-central',
  templateUrl: './selecao-central.component.html',
  styleUrls: ['./selecao-central.component.sass']
})
export class SelecaoCentralComponent implements OnInit, AfterViewInit {


  @ViewChild('iframeCentralEstoque', {static: true}) iframeCentralEstoque: ElementRef;

  constructor(@Inject('mfUrlCentralEstoque') public mfUrlCentralEstoque: string) { }



  ngOnInit() {

  }

  ngAfterViewInit(): void {
    const objeto = this.iframeCentralEstoque.nativeElement;
    if (objeto) {
      objeto.style.height = objeto.contentWindow.document.body.scrollHeight + 'px';
      objeto.style.width = objeto.contentWindow.document.body.scrollWidth + 'px';
    }
  }

  resizeIframe(obj) {
    obj.style.height = obj.contentWindow.document.body.scrollHeight + 'px';
  }

}
