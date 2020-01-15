import { DecoratorOccur } from './decorator-occur';

export interface Field {
  name: string;
  type: string;
  decorators: DecoratorOccur[];
}
