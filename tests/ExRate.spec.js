import { test, expect } from '@playwright/test';
import * as XLSX from 'xlsx';


const workbook = XLSX.readFile('data\\ExchangeRate.xlsx');
 
// Access Business Area sheet
const sheet = workbook.Sheets['Sheet1'];
 
// Convert Excel rows into JSON
const ExgRate = XLSX.utils.sheet_to_json(sheet);
 
test('test', async ({ page }) => {
  await page.goto('http://192.163.10.12/Core4QA/QuadraLogin.aspx');
  await page.getByRole('textbox', { name: 'User Name' }).fill('administrator');
  await page.locator('#ddlCompany').selectOption('1');
  await page.getByRole('textbox', { name: 'Password' }).fill('a');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Log In' }).click();
  const page1 = await page1Promise;
  await page1.getByTitle('Basic Data').click();
  await page1.getByText('Business Policy Configuration').click();
  await page1.getByText('Currency', { exact: true }).click();
  await page1.getByRole('link', { name: 'Exchange rate setting' }).click();




 for (const Exc of ExgRate) {
   await page1.locator('#contentId').contentFrame().locator('#ddlForeignCurrency').selectOption({ label: Exc['Currency'] });

  await page1.locator('#contentId').contentFrame().locator('#txtRate').fill(String(Exc['Exchange Rate']));
 

     
 
       console.log(
            `Entered: Currency: ${Exc['Currency']} - Exchange Rate : ${Exc['ExchangeRate']}`
        );
       await page1.locator('#contentId').contentFrame().getByRole('button', { name: 'Save' }).click();
 
       await page1.waitForTimeout(500);
 
       
    }


});