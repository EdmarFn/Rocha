import { UtilsInput } from "./UtilsInput";
import { ItemDropDown } from 'src/commons/interfaces/utils/ItemDropDown';

export class UtilsComponentsPrime {
  public static adicionarMascaraCamposData() {
    const nomeClassMascaraData = "mascaraDataPtBr";
    const elementsPCalendar = document.getElementsByTagName("p-calendar");
    for (let index = 0; index < elementsPCalendar.length; index++) {
      const element = elementsPCalendar[index];
      const valorAtributoDateFormat = element.getAttribute("dateFormat");
      if (valorAtributoDateFormat === "dd/mm/yy") {
        const inputs = element.getElementsByTagName("input");
        if (inputs && inputs.length > 0) {
          const input = inputs[0];
          const onKeyUpAntigo = input.onkeyup;
          if (
            onKeyUpAntigo &&
            UtilsInput.seInputJaTemClass(input, nomeClassMascaraData)
          ) {
            continue;
          }
          const _this = this;
          input.onkeyup = function(evento) {
            UtilsInput.mascaraDataNoInput(evento.target);
            onKeyUpAntigo && onKeyUpAntigo.apply(this, arguments);
          };
          UtilsInput.adicionarClassNoInput(input, nomeClassMascaraData);
        }
      }
    }
  }

  public static adicionarAsteriscosVermelhosNosCamposRequeridos() {
    const elementos = document.querySelectorAll('[required]');
    for (let index = 0; index < elementos.length; index++) {
      const elemento = elementos[index];
      var elementosLabel = elemento.parentElement.getElementsByTagName('label');
      if(elementosLabel.length > 0 && elementosLabel[0].className.indexOf("labelRequired") === -1) {
        elementosLabel[0].className += " labelRequired ";
      }
    }
  }

  public static seMensagemJaEstaSendoExibida(key: string, tipoMensagem: 'success' | 'info' | 'warn' | 'error', textoMensagem: string): boolean {
    const pToast = document.querySelector('p-toast[position=bottom-left]')
    const divSummary = pToast ? pToast.querySelector('p-toastitem > div.ui-toast-message-'+tipoMensagem+' > div.ui-toast-message-content > div.ui-toast-message-text-content > div.ui-toast-summary'): null;
        return (divSummary && textoMensagem &&  (<any>divSummary).innerText === textoMensagem) || (divSummary && !textoMensagem)
  }

  public static toItemDropDown<T>(item: T, getObject: (item: T) => any, getLabel: (item: T) => string): ItemDropDown {
    return {value: getObject(item), label: getLabel(item)};
  }

  public static toListItemDropDown<T>(listaItems: Array<T>, getObject: (T) => any, getLabel: (T) => string): Array<ItemDropDown> {
    const items = new Array<ItemDropDown>();
    listaItems.forEach(item => {
      items.push(this.toItemDropDown(item, getObject, getLabel));
    });
    return items;
  }
}
