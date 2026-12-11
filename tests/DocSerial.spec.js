import { test, expect } from '@playwright/test';
import * as XLSX from 'xlsx';

 
test('test', async ({ page }) => {
  await page.goto('http://192.163.10.12/Core4QA/QuadraLogin.aspx');
  await page.getByRole('textbox', { name: 'User Name' }).fill('administrator');
  await page.locator('#ddlCompany').selectOption('Mars Builders');
  await page.getByRole('textbox', { name: 'Password' }).fill('a');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Log In' }).click();
  const page1 = await page1Promise;
  await page1.getByTitle('Basic Data').click();
  await page1.getByText('Business Policy Configuration').click();
  await page1.getByRole('listitem', { name: 'Business Policy Configuration' }).getByText('Common', { exact: true }).click();
  await page1.getByRole('link', { name: 'Document Serial No Setting' }).click();


const workbook = XLSX.readFile('data\\DocSLNo.xlsx');

// Access Modules sheet
const sheet1 = workbook.Sheets['Modules'];
const Moduless = XLSX.utils.sheet_to_json(sheet1);

// Access Estimation sheet
const sheet2 = workbook.Sheets['Estimation'];
const Estimation = XLSX.utils.sheet_to_json(sheet2);

// Access Financial Accounts sheet
const sheet3 = workbook.Sheets['Financial Accounts'];
const FinancialAccounts = XLSX.utils.sheet_to_json(sheet3);

// Access Fixed Assets Management sheet
const sheet4 = workbook.Sheets['Fixed Assets Management'];
const FixedAssetsManagement = XLSX.utils.sheet_to_json(sheet4);

// Access Labour Management sheet
const sheet5 = workbook.Sheets['Labour Management'];
const LabourManagement = XLSX.utils.sheet_to_json(sheet5);

// Access Office Administration sheet
const sheet6 = workbook.Sheets['Office Administration'];
const OfficeAdministration = XLSX.utils.sheet_to_json(sheet6);

// Access Purchase Management sheet
const sheet7 = workbook.Sheets['Purchase Management'];
const PurchaseManagement = XLSX.utils.sheet_to_json(sheet7);

// Access Salary & Payroll sheet
const sheet8 = workbook.Sheets['Salary & Payroll'] || workbook.Sheets['Salary and Payroll'];
const SalaryAndPayroll = XLSX.utils.sheet_to_json(sheet8);

// Access Sub Contract Management sheet
const sheet9 = workbook.Sheets['Sub Contract Management'];
const SubContractManagement = XLSX.utils.sheet_to_json(sheet9);

// Access Work Flow sheet
const sheet10 = workbook.Sheets['Work Flow'];
const WorkFlow = XLSX.utils.sheet_to_json(sheet10);

const frame = page1.locator('#contentId').contentFrame();

// 1. Estimation Loop
for (const row of Estimation) {
  await frame.locator('#ddlModule').selectOption({ label: Moduless[0]['Module'] });

  await frame.locator('#ddlDocumentType').selectOption({ label: row['DocType'] });
  await frame.getByRole('radio', { name: 'Automatic' }).check();
  await frame.locator('#txtDocumentPrefix').click();
  await frame.locator('#txtDocumentPrefix').fill(String(row['Prefix']).trim());
  await frame.locator('#txtSeparator').click();
  await frame.locator('#txtSeparator').fill('/');
  await frame.getByRole('button', { name: 'Save' }).click();
  const msg = await frame.locator('#UctrlMsgBox_StatusQuadraMessageSummary_MessageDetails').textContent();
  console.log("Estimation Message Content : ", msg);
}

// 2. Financial Accounts Loop
for (const row of FinancialAccounts) {
  await frame.locator('#ddlModule').selectOption({ label: Moduless[1]['Module'] });
  await frame.locator('#ddlDocumentType').selectOption({ label: row['DocType'] });
  await frame.getByRole('radio', { name: 'Automatic' }).check();
  await frame.locator('#txtDocumentPrefix').click();
  await frame.locator('#txtDocumentPrefix').fill(String(row['Prefix']).trim());
  await frame.locator('#txtSeparator').click();
  await frame.locator('#txtSeparator').fill('/');
  await frame.getByRole('button', { name: 'Save' }).click();
  const msg = await frame.locator('#UctrlMsgBox_StatusQuadraMessageSummary_MessageDetails').textContent();
  console.log("Financial Accounts Message Content : ", msg);
}

// 3. Fixed Assets Management Loop
for (const row of FixedAssetsManagement) {
  await frame.locator('#ddlModule').selectOption({ label: Moduless[2]['Module'] });
  await frame.locator('#ddlDocumentType').selectOption({ label: row['DocType'] });
  await frame.getByRole('radio', { name: 'Automatic' }).check();
  await frame.locator('#txtDocumentPrefix').click();
  await frame.locator('#txtDocumentPrefix').fill(String(row['Prefix']).trim());
  await frame.locator('#txtSeparator').click();
  await frame.locator('#txtSeparator').fill('/');
  await frame.getByRole('button', { name: 'Save' }).click();
  const msg = await frame.locator('#UctrlMsgBox_StatusQuadraMessageSummary_MessageDetails').textContent();
  console.log("Fixed Assets Management Message Content : ", msg);
}

// 4. Labour Management Loop
for (const row of LabourManagement) {
  await frame.locator('#ddlModule').selectOption({ label: Moduless[3]['Module'] });
  await frame.locator('#ddlDocumentType').selectOption({ label: row['DocType'] });
  await frame.getByRole('radio', { name: 'Automatic' }).check();
  await frame.locator('#txtDocumentPrefix').click();
  await frame.locator('#txtDocumentPrefix').fill(String(row['Prefix']).trim());
  await frame.locator('#txtSeparator').click();
  await frame.locator('#txtSeparator').fill('/');
  await frame.getByRole('button', { name: 'Save' }).click();
  const msg = await frame.locator('#UctrlMsgBox_StatusQuadraMessageSummary_MessageDetails').textContent();
  console.log("Labour Management Message Content : ", msg);
}

// 5. Office Administration Loop
for (const row of OfficeAdministration) {
 await frame.locator('#ddlModule').selectOption({ label: Moduless[4]['Module'] });
 await frame.locator('#ddlDocumentType').selectOption({ label: row['DocType'] });
  await frame.getByRole('radio', { name: 'Automatic' }).check();
  await frame.locator('#txtDocumentPrefix').click();
  await frame.locator('#txtDocumentPrefix').fill(String(row['Prefix']).trim());
  await frame.locator('#txtSeparator').click();
  await frame.locator('#txtSeparator').fill('/');
  await frame.getByRole('button', { name: 'Save' }).click();
  const msg = await frame.locator('#UctrlMsgBox_StatusQuadraMessageSummary_MessageDetails').textContent();
  console.log("Office Administration Message Content : ", msg);
}

// 6. Purchase Management Loop
for (const row of PurchaseManagement) {
  await frame.locator('#ddlModule').selectOption({ label: Moduless[5]['Module'] });
  await frame.locator('#ddlDocumentType').waitFor({ state: 'visible' });
  await frame.locator('#ddlDocumentType').selectOption({ label: row['DocType'] });
  await frame.getByRole('radio', { name: 'Automatic' }).check();
  await frame.locator('#txtDocumentPrefix').click();
  await frame.locator('#txtDocumentPrefix').fill(String(row['Prefix']).trim());
  await frame.locator('#txtSeparator').click();
  await frame.locator('#txtSeparator').fill('/');
  await frame.getByRole('button', { name: 'Save' }).click();
  const msg = await frame.locator('#UctrlMsgBox_StatusQuadraMessageSummary_MessageDetails').textContent();
  console.log("Purchase Management Message Content : ", msg);
}

// 7. Salary & Payroll Loop
for (const row of SalaryAndPayroll) {
  await frame.locator('#ddlModule').selectOption({ label: Moduless[6]['Module'] });
  await frame.locator('#ddlDocumentType').selectOption({ label: row['DocType'] });
  await frame.getByRole('radio', { name: 'Automatic' }).check();
  await frame.locator('#txtDocumentPrefix').click();
  await frame.locator('#txtDocumentPrefix').fill(String(row['Prefix']).trim());
  await frame.locator('#txtSeparator').click();
  await frame.locator('#txtSeparator').fill('/');
  await frame.getByRole('button', { name: 'Save' }).click();
  const msg = await frame.locator('#UctrlMsgBox_StatusQuadraMessageSummary_MessageDetails').textContent();
  console.log("Salary & Payroll Message Content : ", msg);
}

// 8. Sub Contract Management Loop
for (const row of SubContractManagement) {
  await frame.locator('#ddlModule').selectOption({ label: Moduless[7]['Module'] });
  await frame.locator('#ddlDocumentType').selectOption({ label: row['DocType'] });
  await frame.getByRole('radio', { name: 'Automatic' }).check();
  await frame.locator('#txtDocumentPrefix').click();
  await frame.locator('#txtDocumentPrefix').fill(String(row['Prefix']).trim());
  await frame.locator('#txtSeparator').click();
  await frame.locator('#txtSeparator').fill('/');
  await frame.getByRole('button', { name: 'Save' }).click();
  const msg = await frame.locator('#UctrlMsgBox_StatusQuadraMessageSummary_MessageDetails').textContent();
  console.log("Sub Contract Management Message Content : ", msg);
}

// 9. Work Flow Loop
for (const row of WorkFlow) {
  await frame.locator('#ddlModule').selectOption({ label: Moduless[8]['Module'] });
  await frame.locator('#ddlDocumentType').selectOption({ label: row['DocType'] });
  await frame.getByRole('radio', { name: 'Automatic' }).check();
  await frame.locator('#txtDocumentPrefix').click();
  await frame.locator('#txtDocumentPrefix').fill(String(row['Prefix']).trim());
  await frame.locator('#txtSeparator').click();
  await frame.locator('#txtSeparator').fill('/');
  await frame.getByRole('button', { name: 'Save' }).click();
  const msg = await frame.locator('#UctrlMsgBox_StatusQuadraMessageSummary_MessageDetails').textContent();
  console.log("Work Flow Message Content : ", msg);
}


});