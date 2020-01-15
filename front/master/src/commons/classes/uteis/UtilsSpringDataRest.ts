import { RepositoryMetadata } from './../../metadata-generator/repository-metadata';
import { ObjetoSpringDataRest } from './../../interfaces/utils/ObjetoSpringDataRest';
import { MetadataUtils } from 'src/commons/metadata-generator/metadata-utils';
import { PropertyWithTypeClassChangeable } from 'src/commons/interfaces/PropertyWithTypeClassChangeable';
import { Field } from 'src/commons/metadata-generator/field';
export class UtilsSpringDataRest {

  static getPropertiesOfObjectWithTypeClass<T extends ObjetoSpringDataRest>(repositoryMetadata: RepositoryMetadata,
    objeto: T, functionToCreateNewInstance: () => T): PropertyWithTypeClassChangeable[] {
    const propriedadesWithClass = new Array<PropertyWithTypeClassChangeable>();
    const instanciaObjeto = functionToCreateNewInstance();
    const metadataUtils = MetadataUtils.get(repositoryMetadata);
    const fieldsWithClassMapped = metadataUtils.getFieldsWithClassMapped(metadataUtils.getClass(instanciaObjeto.constructor.name));
    fieldsWithClassMapped.forEach((fieldWithClassMapped: Field) => {
      if (objeto[fieldWithClassMapped.name]) {
        const valorDoField = (objeto[fieldWithClassMapped.name] as ObjetoSpringDataRest);
        // if (!(objeto[fieldWithClassMapped.name] as ObjetoSpringDataRest)._links
        // || !(objeto[fieldWithClassMapped.name] as ObjetoSpringDataRest)._links.self
        // || !(objeto[fieldWithClassMapped.name] as ObjetoSpringDataRest)._links.self.href) {
        //   console.error(['[ERROR - APP] Objeto definido na propriedade "'
        //   + fieldWithClassMapped.name + '" da Classe "'
        //   + objeto && objeto.constructor && objeto.constructor.name ? objeto.constructor.name : instanciaObjeto.constructor.name
        //   + '" não é um ObjetoSpringDataRest']);
        // } else {
        let novoValor: string | any = valorDoField
          && valorDoField._links
          && valorDoField._links.self
          ? valorDoField._links.self.href
          : null;
        if (!novoValor) {
            novoValor = objeto[fieldWithClassMapped.name];
          }
        propriedadesWithClass.push({name: fieldWithClassMapped.name,
            novoValor,
            enderecoHateoas: (objeto as ObjetoSpringDataRest)._links ? (objeto as ObjetoSpringDataRest)._links[fieldWithClassMapped.name].href : null});
        // }
      }
    });

    return propriedadesWithClass;
  }
}
