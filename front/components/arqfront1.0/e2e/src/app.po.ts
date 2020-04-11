import { browser, by, element } from 'protractor';

export class AppPage {
  navigateTo() {
    return browser.get('/');
  }

  getInputLogin() {
    return element(by.css('input[name="Login"]'));
  }

  getInputPassword() {
    return element(by.css('input[name="Password"]'));
  }
}
