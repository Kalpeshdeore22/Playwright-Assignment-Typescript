import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { promises } from 'dns';



export class RegistrationPage extends BasePage {
  readonly firstNameEnter: Locator;
  readonly lastNameEnter: Locator;
  readonly emailEnter: Locator;
  readonly passwordEnter: Locator;
  readonly confirmPasswordEnter: Locator;
  readonly registerButton: Locator;
  
  
  

  constructor(page: Page) {
    super(page);
    this.firstNameEnter = page.locator('#FirstName');   
    this.lastNameEnter = page.locator('#LastName');
    this.emailEnter = page.locator('#Email');
    this.passwordEnter = page.locator('#Password');
    this.confirmPasswordEnter = page.locator('#ConfirmPassword');
    this.registerButton = page.locator("//input[@value='Register']");
   
    
  }

  async enterData(gender: string,firstname: string,lastname: string,email: string,password: string){
    await this.page.locator(`//input[@value='${gender}']`).click() ;
    await this.firstNameEnter.fill(firstname);
    await this.lastNameEnter.fill(lastname);
    await this.emailEnter.fill(email);
    await this.passwordEnter.fill(password);
    await this.confirmPasswordEnter.fill(password);
    
  }

  async clickOnRegsiter(email: string){
    await this.registerButton.click();
    await expect(this.page.locator(`//a[text()='${email}']`)).toBeVisible();
  }

  }
