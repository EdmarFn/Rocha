import { AccalService } from './../../services/accal.service';
import { Component, OnInit, ViewChild, Input, Output, EventEmitter } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Subject } from 'rxjs';
import { Formulario } from '../../../commons/classes/core/formulario.component';
import { Accal } from 'src/app/specific-commons/entities/Accal';

@Component({
  selector: 'app-formulario-dados-bens-alinados',
  templateUrl: './formulario-dados-bens-alinados.component.html',
  styleUrls: ['./formulario-dados-bens-alinados.component.css']
})
export class FormularioDadosBensAlinadosComponent extends Formulario<any> implements OnInit {
  public camposDesabilitados: boolean = false;
  public accal: Accal = new Accal();
  @ViewChild('novoAccal') novoAccal: NgForm;
  @Input('carregamentoObjetoSubject') carregamentoObjetoSubject: Subject<any>;
  @Output() whenClicarEmFechar: EventEmitter<any>;
  constructor(private accalService: AccalService) {
    super();
    this.whenClicarEmFechar = new EventEmitter<any>();
  }

  ngOnInit() {
    this.carregamentoObjetoSubject && this.carregamentoObjetoSubject.subscribe(accalCarregado => {
        this.accal = accalCarregado;
    });
  }

  protected getNgForm(): NgForm {
    return this.novoAccal;
  }

  resetarFormulario() {
    this.accal = new Accal();
    super.resetarFormulario();
  }

  fechar(evento) {
    this.resetarFormulario();
    this.whenClicarEmFechar.emit(evento);
  }

}
