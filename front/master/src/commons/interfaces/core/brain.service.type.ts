import { MetadataClass } from 'src/commons/metadata-generator/metadata-class';
import { SpringBootService } from 'src/commons/classes/core/spring.boot.service';

export interface BrainServiceType {
  newInstance: (metadataClass: MetadataClass) => any;
  obterService: (metadataClass: MetadataClass) => SpringBootService<any>;
}
