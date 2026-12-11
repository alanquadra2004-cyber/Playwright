import { test, expect } from '@playwright/test';
import * as XLSX from 'xlsx';
test('test', async ({ page }) => {
  await page.goto('http://192.163.10.12/Core4QA/QuadraLogin.aspx?ReturnUrl=%2fQACore4%2fMain%2fQuadraMain.aspx%3fModuleID%3d132&ModuleID=132');
  await page.getByRole('textbox', { name: 'User Name' }).fill('administrator');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('a');
  await page.locator('#ddlCompany').selectOption('Grand Builders');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Log In' }).click();
  const page1 = await page1Promise;
  await page1.getByTitle('Financial Accounts').click();
// Read Excel file
// const workbook = XLSX.readFile('data\\acc.xlsx');
//  const sheet1 = workbook.Sheets['Group'];
  
//  // Convert Excel rows into JSON
//  const Acc = XLSX.utils.sheet_to_json(sheet1);
// // Access Individual sheet
// const sheet2 = workbook.Sheets['Individual'];
 
// // Convert Excel rows into JSON
// const Acc2 = XLSX.utils.sheet_to_json(sheet2);
 
// console.log(Acc2);

  await page1.waitForTimeout(1000);
  await page1.locator('#SpanSettingsIcon i').click();
  await page1.waitForTimeout(1000);
  await page1.getByText('General Ledger', { exact: true }).click();
  await page1.getByText('Masters', { exact: true }).click();
  await page1.getByRole('link', { name: 'Chart of Account Copying to' }).click();
  await page1.locator('#contentId').contentFrame().locator('#ddlChartofAccountName').selectOption('1');
  await page1.locator('#contentId').contentFrame().locator('#ddlAccountGroup').selectOption('1');
  await page1.locator('#contentId').contentFrame().getByRole('button', { name: 'Show' }).click();
  await page1.locator('#contentId').contentFrame().locator('#gvwChartOfAccount_ctl01_chkSelectAll').check();
  await page1.locator('#contentId').contentFrame().getByRole('button', { name: 'Save' }).click();
     

});