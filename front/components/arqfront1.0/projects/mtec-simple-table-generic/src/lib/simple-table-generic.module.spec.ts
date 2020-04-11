import { SimpleTableGenericModule } from './simple-table-generic.module';

describe('SimpleTableGenericModule', () => {
  let simpleTableGenericModule: SimpleTableGenericModule;

  beforeEach(() => {
    simpleTableGenericModule = new SimpleTableGenericModule();
  });

  it('should create an instance', () => {
    expect(simpleTableGenericModule).toBeTruthy();
  });
});
