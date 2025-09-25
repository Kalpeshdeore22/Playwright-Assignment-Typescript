import { expect, type Locator, type Page } from '@playwright/test';
import { Url } from 'url';

export class BasePage {
  readonly page: Page;    //readonly is optioal>it will only defines that it is not editable
  readonly registrationlink: Locator;
  readonly loginLink: Locator;
  readonly regpage: Locator;
  

  constructor(page: Page) {
    this.page = page;
    this.registrationlink = page.getByText('Register');
    this.regpage = page.locator("//h1[text()='Register']");
    this.loginLink = page.getByText('Log in')
  }

  async openUrl(){
    await this.page.goto('https://demowebshop.tricentis.com/', { waitUntil: "domcontentloaded" });
    await this.page.waitForTimeout(5000);
    await expect(this.page).toHaveTitle('Demo Web Shop');
  }

  async waitForUrl(partialUrl: string){
    await expect(this.page).toHaveURL(new RegExp(partialUrl))  //regex we use to verify the part of expected data like if url=abcd then regex can pass if we give valye ab or cd or bc


  }

  async clickOnRegLink(){
    await this.registrationlink.click();
    await expect(this.regpage).toBeVisible();
  }

   async clickOnLoginLink(){
    await this.loginLink.click();

  }
}