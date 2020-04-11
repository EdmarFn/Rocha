import { BensAlienadosModule } from './bens-alienados.module';

describe('BensAlienadosModule', () => {
  let bensAlienadosModule: BensAlienadosModule;

  beforeEach(() => {
    bensAlienadosModule = new BensAlienadosModule();
  });

  it('should create an instance', () => {
    expect(bensAlienadosModule).toBeTruthy();
  });
});
