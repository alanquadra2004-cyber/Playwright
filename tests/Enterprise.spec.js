import { test } from '@playwright/test';
import ExcelJS from 'exceljs';

test('Enterprise Definition', async ({ page }) => {
  // 1. Read data directly from the Excel file
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile('data\\Enterprise.xlsx');
  const worksheet = workbook.getWorksheet('Sheet1');

  if (!worksheet) {
    throw new Error('Worksheet "Sheet1" not found in data.xlsx');
  }

  const testData = [];
  worksheet.eachRow((row, rowNumber) => {
    // Skip header row (Row 1)
    if (rowNumber > 1) {
      testData.push({
        enterprise: row.getCell(1).text, // Column A
        remarks: row.getCell(2).text     // Column B
      });
    }
  });

  // 2. Navigate to your application URL
  await page.goto('http://192.163.10.12/Core4QA/QuadraLogin.aspx?ReturnUrl=%2fCore4QA%2fMain%2fQuadraMain.aspx%3fModuleID%3d132&ModuleID=132');
  await page.getByRole('textbox', { name: 'User Name' }).fill('administrator');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('a');
  await page.locator('#ddlCompany').selectOption('1');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Log In' }).click();
  const page1 = await page1Promise;
  await page1.getByTitle('Basic Data').click();
  await page1.getByRole('link', { name: 'Company' }).click();
  
  const enterpriseInput = page1.locator('#contentId').contentFrame().locator('#txtEnterPrise')
  const remarksTextarea = page1.locator('#contentId').contentFrame().locator('#txtRemarks')
  const saveButton      = page1.locator('#contentId').contentFrame().getByRole('button', { name: 'Save' });

  // 4. Loop through each Excel row and fill the form
  for (const data of testData) {
    await enterpriseInput.fill(data.enterprise);
    await remarksTextarea.fill(data.remarks);
    
   await saveButton.click();
  
  const msg=await page1.locator('#contentId').contentFrame().locator('#UctrlMsgBox_StatusQuadraMessageSummary_MessageDetails').textContent();
  console.log("Message Content : ",msg);
  await page1.waitForTimeout(3000);  
       }


       
});
