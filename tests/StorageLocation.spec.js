import { test, expect } from '@playwright/test';
import * as XLSX from 'xlsx';
 
const workbook = XLSX.readFile('data\\Storagelocation.xlsx');
 
// Pass workbook.Sheets['Grand'] directly instead of nesting it
const rows = XLSX.utils.sheet_to_json(workbook.Sheets['Grand'], { defval: '' });
console.log(rows);
 
const rows1 = XLSX.utils.sheet_to_json(workbook.Sheets['Hitech'], { defval: '' });
console.log(rows1);
 
const rows2 = XLSX.utils.sheet_to_json(workbook.Sheets['Juipter'], { defval: '' });
console.log(rows2);
 
const rows3 = XLSX.utils.sheet_to_json(workbook.Sheets['Mars'], { defval: '' });
console.log(rows3);
 
test('test', async ({ page }) => {
  await page.goto('http://192.163.10.12/Core4QA/QuadraLogin.aspx');
  await page.getByRole('textbox', { name: 'User Name' }).fill('administrator');
  await page.getByRole('textbox', { name: 'Password' }).fill('a');
  await page.locator('#ddlCompany').selectOption('Hitech Builders');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Log In' }).click();
  const page1 = await page1Promise;
  await page1.getByText('Purchase & Inventory').click();
  await page1.waitForTimeout(3000)
  await page1.locator('#SpanSettingsIcon > i').click();
  await page1.waitForTimeout(2000)
 
  await page1.getByText('Purchase Masters').click();
  await page1.getByText('General', { exact: true }).click();
  await page1.getByRole('link', { name: 'Storage Location' }).click();
 
  for(let row of rows) {
  await page1.locator('#contentId').contentFrame().locator('#txtStorageName').click();
  await page1.locator('#contentId').contentFrame().locator('#txtStorageName').fill(String(row['Storagelocation']));
if(String(row['Project'])==='1')
    {
  await page1.locator('#contentId').contentFrame().locator('#chklstProjects_1').uncheck();
  await page1.locator('#contentId').contentFrame().locator('#chklstProjects_0').check();
    }
    else{
    await page1.locator('#contentId').contentFrame().locator('#chklstProjects_0').uncheck();
await page1.locator('#contentId').contentFrame().locator('#chklstProjects_1').check();
 
    }
 await page1.locator('#contentId').contentFrame().locator('#chkCentralStore').uncheck();
 
 
  await page1.locator('#contentId').contentFrame().getByRole('button', { name: 'Save' }).click();
  const mg =await page1.locator('#contentId').contentFrame().locator('#UctrlMsgBox_StatusQuadraMessageSummary_MessageDetails').textContent();
console.log('Message Content ',mg)
 
  }
 
    await page1.locator('#COMPopup').dblclick();
  await page1.getByLabel('Company').selectOption('Hitech Builders');
    await page1.waitForTimeout(3000)
  await page1.locator('#SpanSettingsIcon > i').click();
  await page1.waitForTimeout(2000)
  await page1.getByText('Purchase Masters').click();
  await page1.getByText('General', { exact: true }).click();
  await page1.getByRole('link', { name: 'Storage Location' }).click();
 
    for(const row1 of rows1)
        {
 
 
  await page1.locator('#contentId').contentFrame().locator('#txtStorageName').click();
  await page1.locator('#contentId').contentFrame().locator('#txtStorageName').fill(String(row1['Storagelocation']));
 
  if(String(row1['Project'])==='1')
    {
  await page1.locator('#contentId').contentFrame().locator('#chklstProjects_1').uncheck();
  await page1.locator('#contentId').contentFrame().locator('#chklstProjects_0').check();
    }
    else{
    await page1.locator('#contentId').contentFrame().locator('#chklstProjects_0').uncheck();
await page1.locator('#contentId').contentFrame().locator('#chklstProjects_1').check();
 
    }
 await page1.locator('#contentId').contentFrame().locator('#chkCentralStore').uncheck();
  await page1.locator('#contentId').contentFrame().getByRole('button', { name: 'Save' }).click();
  const mg =await page1.locator('#contentId').contentFrame().locator('#UctrlMsgBox_StatusQuadraMessageSummary_MessageDetails').textContent();
console.log('Message Content ',mg)
  }
 
  await page1.locator('#COMPopup').dblclick();
  await page1.getByLabel('Company').selectOption('Juipter Builders');
    await page1.waitForTimeout(3000)
 
    for(const row2 of rows2)
        {
 
 
  await page1.locator('#contentId').contentFrame().locator('#txtStorageName').click();
  await page1.locator('#contentId').contentFrame().locator('#txtStorageName').fill(String(row2['Storagelocation']));
 
  if(String(row2['Project'])==='1')
    {
  await page1.locator('#contentId').contentFrame().locator('#chklstProjects_1').uncheck();
  await page1.locator('#contentId').contentFrame().locator('#chklstProjects_0').check();
    }
    else{
    await page1.locator('#contentId').contentFrame().locator('#chklstProjects_0').uncheck();
await page1.locator('#contentId').contentFrame().locator('#chklstProjects_1').check();
 
    }
 await page1.locator('#contentId').contentFrame().locator('#chkCentralStore').uncheck();
  await page1.locator('#contentId').contentFrame().getByRole('button', { name: 'Save' }).click();
  const mg =await page1.locator('#contentId').contentFrame().locator('#UctrlMsgBox_StatusQuadraMessageSummary_MessageDetails').textContent();
console.log('Message Content ',mg)
  }
 
  await page1.locator('#COMPopup').dblclick();
  await page1.getByLabel('Company').selectOption('Mars Builders');
    await page1.waitForTimeout(3000)
 
    for(const row3 of rows3)
        {
 
 
  await page1.locator('#contentId').contentFrame().locator('#txtStorageName').click();
  await page1.locator('#contentId').contentFrame().locator('#txtStorageName').fill(String(row3['Storagelocation']));
 
  if(String(row3['Project'])==='1')
    {
  await page1.locator('#contentId').contentFrame().locator('#chklstProjects_1').uncheck();
  await page1.locator('#contentId').contentFrame().locator('#chklstProjects_0').check();
    }
    else{
    await page1.locator('#contentId').contentFrame().locator('#chklstProjects_0').uncheck();
await page1.locator('#contentId').contentFrame().locator('#chklstProjects_1').check();
 
    }
 await page1.locator('#contentId').contentFrame().locator('#chkCentralStore').uncheck();
  await page1.locator('#contentId').contentFrame().getByRole('button', { name: 'Save' }).click();
  const mg =await page1.locator('#contentId').contentFrame().locator('#UctrlMsgBox_StatusQuadraMessageSummary_MessageDetails').textContent();
console.log('Message Content ',mg)
  }
});