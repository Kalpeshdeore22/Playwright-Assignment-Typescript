import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { promises } from 'dns';
import { RegistrationPage } from './RegistrationPage';

export class CartPage extends RegistrationPage {    //extend will adopt all the properties of BasePage into LoginPage

  

  constructor(page: Page) {
    super(page);
    
  }

  async verifyAddedProduct(product: string){
    const condition = this.page.locator('//*[text()="Cart"]');

    if (await condition.isVisible()) {
        await condition.click();
    }
        await expect(this.page.locator(`//tr[@class="cart-item-row"]//a[text()="${product}"]`)).toBeVisible();
  }





  }
