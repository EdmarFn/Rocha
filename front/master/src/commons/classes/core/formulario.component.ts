import { NgForm } from '@angular/forms';
import { Identificavel } from './../../interfaces/utils/Identificavel';
export abstract class Formulario<T extends Identificavel<any>> {
  public formularioJaSubmetido: boolean = false;
  isFormularioValido(formulario: NgForm = this.getNgForm()) {
    return formulario.valid;
  }

  protected abstract getNgForm(): NgForm;

  public resetarFormulario() {
    this.getNgForm().reset();
    this.formularioJaSubmetido = false;
  }

  destacarCamposComErro() {
    this.setarDirtyNoArrayDeControls(this.getNgForm().form.controls);
  }

  private setarDirtyNoArrayDeControls(controls) {
    Object.keys(controls).forEach(nomePropriedade => {
      let control = controls[nomePropriedade];
      if(control.constructor.name === 'FormGroup') {
        this.setarDirtyNoArrayDeControls(control.controls);
      } else {
        control.markAsDirty();
      }
    })
  }
}
