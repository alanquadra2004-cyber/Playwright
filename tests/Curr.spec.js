import { test, expect } from '@playwright/test';
import * as XLSX from 'xlsx';
test('test', async ({ page }) => {
  await page.goto('http://192.163.10.12/Core4QA/QuadraLogin.aspx');
  await page.getByRole('textbox', { name: 'User Name' }).click();
  await page.getByRole('textbox', { name: 'User Name' }).fill('administrator');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('a');
  await page.locator('#ddlCompany').selectOption('1');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Log In' }).click();
  const page1 = await page1Promise;
  await page1.getByText('Basic Data').click();
 
 
// Read Excel file
const workbook = XLSX.readFile('data/Common.xlsx');
 
// Access Country sheet
const sheet = workbook.Sheets['Currency'];
 
// Convert Excel rows into JSON
const currencies = XLSX.utils.sheet_to_json(sheet);
 
console.log(currencies);
 
  await page1.getByRole('link', { name: 'Common' }).click();
 
 
 await page1.getByRole('link', { name: 'Currency' }).click();
 
 
 
   // Read each Excel row and enter data
    for (const currency of currencies) {
 
        // Enter Currency Name
  await page1.locator('#contentId').contentFrame().locator('#txtCurrency').fill(String(currency['Currency']));
 
  await page1.locator('#contentId').contentFrame().locator('#txtCurrencySymbol').fill(String(currency['Currency Symbol']));
  await page1.locator('#contentId').contentFrame().locator('#txtRegion').fill(String(currency['Region']));
  await page1.locator('#contentId').contentFrame().locator('#txtDecimalPlaces').fill(String(currency['Decimal Places']));
  await page1.locator('#contentId').contentFrame().locator('#txtDecimalDesc').fill(String(currency['Decimal Description']));
  await page1.locator('#contentId').contentFrame().locator('#txtDescription').fill(String(currency['Remarks']));
     
       
 
        // Click Add / Save
    page1.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.accept().catch(() => {});
      });
       console.log(
            `Entered: Currency: ${currency['Currency']} - Symbol: ${currency['Currency Symbol']}- Region: ${currency['Region']}- Decimal Places: ${currency['Decimal Places']}- Decimal Description: ${currency['Decimal Description']}- Remarks: ${currency['Remarks']}`
        );
       await page1.locator('#contentId').contentFrame().getByRole('button', { name: 'Save' }).click();
 
        await page1.waitForTimeout(500);
 
       
    }
 
 
})