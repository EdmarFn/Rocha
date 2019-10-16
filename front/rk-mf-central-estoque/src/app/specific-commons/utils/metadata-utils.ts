import { MetadataClass } from 'src/app/specific-commons/utils/metadata-class';
import { Metadata } from './../../metadata';
import { Field } from './field';
export class MetadataUtils {


  static getFieldsAsArray(metadataClass: MetadataClass): Field[] {
    return this.getPropertiesAsArray(metadataClass.fields);
    const arrayFields: Field[] = new Array<Field>();
    Object.keys(metadataClass.fields).forEach(key => {
      arrayFields.push(metadataClass.fields[key]);
    });
    return arrayFields;
  }

  static getPropertiesAsArray(object: any): any[] {
    const arrayFields: Field[] = new Array<Field>();
    Object.keys(object).forEach(key => {
      arrayFields.push(object[key]);
    });
    return arrayFields;
  }



  static seTypeOfFieldIsSameSomeOtherClassInMetadata(field: Field) {
    if (this.getClassInMetadataThatRepresentsTypeOfField(field)) {
      return true;
    } else {
      return false;
    }
  }

  static getClassInMetadataThatRepresentsTypeOfField(field: Field): MetadataClass {
    const arrayFields: Field[] = new Array<Field>();
    const classes = Metadata.Classes;
    let classeRetorno = null
    Object.keys(classes).forEach(key => {
      if ((classes[key] as MetadataClass).nome === field.type) {
        classeRetorno = classes[key] as MetadataClass;
        return;
      }
    });
    return classeRetorno;
  }

}
