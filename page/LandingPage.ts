import { expect, type Locator, type Page } from '@playwright/test';
import { Url } from 'url';

export class LandingPage {
  readonly page: Page;
  readonly login_btn: Locator;
  readonly url_link: Url;

  constructor(page: Page) {
    this.page = page;
    this.login_btn = page.getByText('Log in');
  }

  async LoginButton() {
    await this.login_btn.click();
  }

}