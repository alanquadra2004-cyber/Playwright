import { test, expect } from '@playwright/test';
import * as XLSX from 'xlsx';
 
// Read Excel file
const workbook1 = XLSX.readFile('data/Companys.xlsx');
const worksheet1 = workbook1.Sheets['CPY'];
const worksheet2 = workbook1.Sheets['VNest'];
const worksheet3 = workbook1.Sheets['Grand'];
const worksheet4 = workbook1.Sheets['Hitech'];
const worksheet5 = workbook1.Sheets['Juipter'];
const worksheet6 = workbook1.Sheets['Mars'];
 
 
// convert excel to json
const CPY = XLSX.utils.sheet_to_json(worksheet1);
const VNest = XLSX.utils.sheet_to_json(worksheet2);
const Grand = XLSX.utils.sheet_to_json(worksheet3);
const Hitech = XLSX.utils.sheet_to_json(worksheet4);
const Juipter = XLSX.utils.sheet_to_json(worksheet5);
const Mars = XLSX.utils.sheet_to_json(worksheet6);
 
 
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
  await page1.getByText('Basic', { exact: true }).click();
  await page1.getByText('Business Policy Configuration').click();
  await page1.getByRole('listitem', { name: 'Business Policy Configuration' }).getByText('Common', { exact: true }).click();
  await page1.getByRole('link', { name: 'Project Estimate Settings' }).click();
 
 
    for (const row2 of VNest) {
 
     await page1.locator('#contentId').contentFrame().locator('#ddlProject').selectOption(String(row2.Project));
     await page1.locator('#contentId').contentFrame().locator('#ddlBlock').selectOption(String(row2.BlockName));
  if(String(row2.Check)==='Y')
    {
  await page1.locator('#contentId').contentFrame().getByRole('radio', { name: 'Check with Estimated Quantity' }).check();
     await page1.waitForTimeout(2000);
    }
  else
  {
  await page1.locator('#contentId').contentFrame().getByRole('radio', { name: 'No Checking Required' }).check();
  await page1.waitForTimeout(2000);
  }
 
await page1.locator('#contentId').contentFrame().getByRole('link', { name: 'Ok' }).click();
 
}
   await page1.locator('#COMPopup').dblclick();
   await page1.getByLabel('Company').selectOption('Grand Builders');
   await page1.waitForTimeout(2000);
 
 
   for (const row2 of Grand) {
    if(String(row2.Check)==='Y')
    {
     await page1.locator('#contentId').contentFrame().locator('#ddlProject').selectOption(String(row2.Project));
     await page1.locator('#contentId').contentFrame().locator('#ddlBlock').selectOption(String(row2.BlockName));
  await page1.locator('#contentId').contentFrame().getByRole('radio', { name: 'Check with Estimated Quantity' }).check();
     await page1.waitForTimeout(2000);
await page1.locator('#contentId').contentFrame().getByRole('link', { name: 'Ok' }).click();    }
  else
  {
  await page1.locator('#contentId').contentFrame().locator('#ddlProject').selectOption(String(row2.Project));
  await page1.locator('#contentId').contentFrame().locator('#ddlBlock').selectOption(String(row2.BlockName));
   await page1.locator('#contentId').contentFrame().getByRole('radio', { name: 'No Checking Required' }).check();
  await page1.waitForTimeout(2000);
  await page1.locator('#contentId').contentFrame().getByRole('link', { name: 'Ok' }).click();
  }
}
 
   await page1.locator('#COMPopup').dblclick();
   await page1.getByLabel('Company').selectOption('Hitech Builders');
   await page1.waitForTimeout(2000);
 
 
 
for (const row2 of Hitech) {
    if(String(row2.Check)==='Y')
    {
     await page1.locator('#contentId').contentFrame().locator('#ddlProject').selectOption(String(row2.Project));
     await page1.locator('#contentId').contentFrame().locator('#ddlBlock').selectOption(String(row2.BlockName));
  await page1.locator('#contentId').contentFrame().getByRole('radio', { name: 'Check with Estimated Quantity' }).check();
     await page1.waitForTimeout(2000);
await page1.locator('#contentId').contentFrame().getByRole('link', { name: 'Ok' }).click();    }
  else
  {
  await page1.locator('#contentId').contentFrame().locator('#ddlProject').selectOption(String(row2.Project));
  await page1.locator('#contentId').contentFrame().locator('#ddlBlock').selectOption(String(row2.BlockName));
   await page1.locator('#contentId').contentFrame().getByRole('radio', { name: 'No Checking Required' }).check();
  await page1.waitForTimeout(2000);
  await page1.locator('#contentId').contentFrame().getByRole('link', { name: 'Ok' }).click();
  }
}
 
 
 
   await page1.locator('#COMPopup').dblclick();
   await page1.getByLabel('Company').selectOption('Juipter Builders');
   await page1.waitForTimeout(2000);
 
 
 
for (const row2 of Juipter) {
    if(String(row2.Check)==='Y')
    {
     await page1.locator('#contentId').contentFrame().locator('#ddlProject').selectOption(String(row2.Project));
     await page1.locator('#contentId').contentFrame().locator('#ddlBlock').selectOption(String(row2.BlockName));
  await page1.locator('#contentId').contentFrame().getByRole('radio', { name: 'Check with Estimated Quantity' }).check();
     await page1.waitForTimeout(2000);
await page1.locator('#contentId').contentFrame().getByRole('link', { name: 'Ok' }).click();    }
  else
  {
  await page1.locator('#contentId').contentFrame().locator('#ddlProject').selectOption(String(row2.Project));
  await page1.locator('#contentId').contentFrame().locator('#ddlBlock').selectOption(String(row2.BlockName));
   await page1.locator('#contentId').contentFrame().getByRole('radio', { name: 'No Checking Required' }).check();
  await page1.waitForTimeout(2000);
  await page1.locator('#contentId').contentFrame().getByRole('link', { name: 'Ok' }).click();
  }
}
 
 
   await page1.locator('#COMPopup').dblclick();
   await page1.getByLabel('Company').selectOption('Mars Builders');
   await page1.waitForTimeout(2000);
 
 
 
for (const row2 of Mars) {
    if(String(row2.Check)==='Y')
    {
     await page1.locator('#contentId').contentFrame().locator('#ddlProject').selectOption(String(row2.Project));
     await page1.locator('#contentId').contentFrame().locator('#ddlBlock').selectOption(String(row2.BlockName));
  await page1.locator('#contentId').contentFrame().getByRole('radio', { name: 'Check with Estimated Quantity' }).check();
     await page1.waitForTimeout(2000);
await page1.locator('#contentId').contentFrame().getByRole('link', { name: 'Ok' }).click();    }
  else
  {
  await page1.locator('#contentId').contentFrame().locator('#ddlProject').selectOption(String(row2.Project));
  await page1.locator('#contentId').contentFrame().locator('#ddlBlock').selectOption(String(row2.BlockName));
   await page1.locator('#contentId').contentFrame().getByRole('radio', { name: 'No Checking Required' }).check();
  await page1.waitForTimeout(2000);
  await page1.locator('#contentId').contentFrame().getByRole('link', { name: 'Ok' }).click();
  }
}
 
 
 
});