import { AppPage } from './app.po';

describe('workspace-project App', () => {
  let page: AppPage;

  beforeEach(() => {
    page = new AppPage();
  });

  it('should display inputs of login and password', () => {
    page.navigateTo();
    expect(page.getInputLogin()).toBeTruthy();
    expect(page.getInputPassword()).toBeTruthy();
  });
});
