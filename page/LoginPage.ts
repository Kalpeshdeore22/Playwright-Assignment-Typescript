import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { promises } from 'dns';
import { RegistrationPage } from './RegistrationPage';

export class LoginPage extends RegistrationPage {    //extend will adopt all the properties of BasePage into LoginPage
  readonly loginlink: Locator;
  readonly emailEnter: Locator;
  readonly passwordEnter: Locator;
  readonly loginButton: Locator;
  readonly logoutLink: Locator;
  readonly loggeduser: Locator;
  readonly searchEnter: Locator;
  readonly searchButton: Locator;
  readonly shoppingCartLink: Locator;
  readonly loginl: Locator;
  
  

  constructor(page: Page) {
    super(page);
    this.loginlink = page.getByText('Log in');
    this.emailEnter = page.locator('#Email');   
    this.passwordEnter = page.locator('#Password');
    this.loginButton = page.locator('//input[@value="Log in"]');
    this.logoutLink = page.getByText('Log out');
    this.loggeduser = page.locator('//a[@href="/customer/info"]');
    this.searchEnter = page.locator("//input[@value='Search store']");
    this.searchButton = page.locator("//input[@value='Search']");
    this.shoppingCartLink = page.locator('//li[@id="topcartlink"]//span[text()="Shopping cart"]');


  }

  async goToLoginPage(){
    await this.page.goto('https://demowebshop.tricentis.com/', { waitUntil: "domcontentloaded" });
    await this.loginlink.click();
    await expect(this.loginButton).toBeVisible();

   
  }

  async login(email: string,password: string){
    await this.emailEnter.fill(email);
    await this.passwordEnter.fill(password);
    await this.loginButton.click();
    await expect(this.logoutLink).toBeVisible();
  }

  async searchData(Data: string){
    await this.searchEnter.fill(Data);
    await this.searchButton.click();

  }

  async clickOnAddToCart(product: string){
    await this.page.locator(`//a[text()='${product}']/ancestor::div[@class="item-box"]//input[@value="Add to cart"]`).click();
  }

  async goToShoppingCart(){
    await this.shoppingCartLink.click();
   
  }

    async clickOnLogout(){
    await this.logoutLink.click();
    await expect(this.loginLink).toBeVisible();
  }
  


  }
