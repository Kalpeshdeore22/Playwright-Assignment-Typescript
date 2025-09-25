import fs from 'fs';
import path from 'path';
import { faker } from '@faker-js/faker';
// import { expect, test } from '@playwright/test';
import { parse } from 'csv-parse/sync';
import { stringify } from 'csv-stringify/sync';
// test.describe.configure({ mode: 'serial' });
import { expect, test, type Page } from '@playwright/test';
import { BasePage } from '../page/BasePage';
import { RegistrationPage } from '../page/RegistrationPage';
import { LoginPage } from '../page/LoginPage';
import { CartPage } from '../page/CartPage';


// Declare globally so all tests can use
let Email: string;
let Password: string;

//TC_REG_001
//lets register
//Runs once before all tests in the file.
//If you generate the user in beforeAll, all tests will share the same user.



test.beforeAll(async ({ browser }) => {  
    
  const context = await browser.newContext();
  const page = await context.newPage();

   //lets create faker data for registration
 
  const Gender = 'F';
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  Email = faker.internet.email().toLowerCase();
  Password = faker.internet.password({ length: 10 });
 
   //Pre-Condition:User is on the Home Page >for that lets open URL/application using basepage page object
  const landingpage = new BasePage(page);
  await landingpage.openUrl(); //this will open your application and verify the login link in
  await landingpage.clickOnRegLink();  //this will click on registration link present on screen

  const regpage = new RegistrationPage(page);
  await regpage.enterData(Gender, firstName, lastName, Email, Password);
  await regpage.clickOnRegsiter(Email);

  await context.storageState({ path: 'auth.json' });
  await context.close();
});

test('TC_LOG_001', async ({ page }) => {

  const loginpage = new LoginPage(page);
  await loginpage.goToLoginPage();   //goto URL and click on log in link and verify log in button on navigated link
  await loginpage.login(Email,Password);  //enter email and password


});

test('TC_SEARCH_001', async ({ page }) => {
  
  const Data = 'laptop';

  const loginpage = new LoginPage(page);
  await loginpage.goToLoginPage();   //goto URL and click on log in link and verify log in button on navigated link
  await loginpage.login(Email,Password);  //enter email and password

  await loginpage.searchData(Data);
  await expect(page.locator("//a[text()='14.1-inch Laptop']")).toBeVisible();




});

test('TC_CART_001', async ({ page }) => {
  
  const Product = '14.1-inch Laptop';

  const loginpage = new LoginPage(page);
  await loginpage.goToLoginPage();   //goto URL and click on log in link and verify log in button on navigated link
  await loginpage.login(Email,Password);  //enter email and password

  await loginpage.clickOnAddToCart(Product);
  await loginpage.goToShoppingCart();

  const cartpage = new CartPage(page);
  await cartpage.verifyAddedProduct(Product);




});

test('TC_LOGOUT_001', async ({ page }) => {
  
  const loginpage = new LoginPage(page);
  await loginpage.goToLoginPage();   //goto URL and click on log in link and verify log in button on navigated link
  await loginpage.login(Email,Password);  //enter email and password

  await loginpage.clickOnLogout();





});