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
const workbook = XLSX.readFile('data\\acc2.xlsx');
 
// Access Group sheet
const sheet1 = workbook.Sheets['Group'];
 
// Convert Excel rows into JSON
const Acc = XLSX.utils.sheet_to_json(sheet1);

const sheet2 = workbook.Sheets['Individual'];
 
// Convert Excel rows into JSON
const Acc2 = XLSX.utils.sheet_to_json(sheet2);
 
console.log(Acc);
console.log(Acc2);

  await page1.waitForTimeout(1000);
  await page1.locator('#SpanSettingsIcon i').click();
  await page1.waitForTimeout(1000);
  await page1.getByText('General Ledger', { exact: true }).click();
  await page1.getByText('Masters', { exact: true }).click();
  await page1.getByRole('link', { name: 'Chart of Account Creation' }).click();


//       for (const Acct of Acc) {
//   await page1.locator('#contentId').contentFrame().locator('#ddlChartofAccountName').selectOption('2');
//   await page1.locator('#contentId').contentFrame().locator('#ddlChartofAccountGroup').selectOption(String(Acct['Ledger Group Tag']));
//   if (Acct['Sub Ledger Control Flag'] === 'Yes') {
//   await page1.locator('#contentId').contentFrame().locator('#chkSubLegerControlFlag').check();
//   }
//   if (Acct['Non Transactional Ledger Flag'] === 'Yes') {
//   await page1.locator('#contentId').contentFrame().locator('#chkNonTransactionalLedgerFlag').check();
//   }
//   await page1.locator('#contentId').contentFrame().locator('#txtAcName').fill(String(Acct['Account Name']));
//   await page1.locator('#contentId').contentFrame().locator('#txtShortName').fill(String(Acct['Short Name']));
//   await page1.locator('#contentId').contentFrame().locator('#txtLedgerGroupTag').fill(String(Acct['Ledger Group Tag']));
//   await page1.locator('#contentId').contentFrame().locator('#txtAcRangeFrom').fill(String(Acct['Account Code Range From']));
//   await page1.locator('#contentId').contentFrame().locator('input[name="txtAcCodeRangeTo"]').fill(String(Acct['Account Code Range To']));
//   await page1.locator('#contentId').contentFrame().locator('#TxtSACHSNCode').fill(String(Acct['SAC/HSN Code']));
//   await page1.locator('#contentId').contentFrame().getByRole('link', { name: 'Add' }).click();
//   page1.once('dialog', dialog => {
//     console.log(`Dialog message: ${dialog.message()}`);
//     dialog.dismiss().catch(() => {});
//   });
//   await page1.locator('#contentId').contentFrame().getByRole('button', { name: 'Save' }).click();
// }

    for (const Acct2 of Acc2) {
       
  await page1.locator('#contentId').contentFrame().locator('#ddlChartofAccountName').selectOption('2');
  await page1.locator('#contentId').contentFrame().locator('#ddlChartofAccountGroup').selectOption(Acct2['Parent Group']);
  await page1.locator('#contentId').contentFrame().locator('#rbtnIndividual').click();

  await page1.locator('#contentId').contentFrame().locator('#txtAcName').fill(String(Acct2['Account Name']));
  await page1.locator('#contentId').contentFrame().locator('#txtShortName').fill(String(Acct2['Short Name']));
  await page1.locator('#contentId').contentFrame().locator('#txtAcCode').fill(String(Acct2['Account Code']));
 
// await page1.locator('#contentId').contentFrame().locator('#txtLedgerGroupTag').click();

//  await page1.locator('#contentId').contentFrame().locator('#txtLedgerGroupTag').fill(String(Acct2['LedgerGroup']));

  if(Acct2['Composition Dealer Flag'] === 'Yes') {
  await page1.locator('#contentId').contentFrame().locator('#chkCompositionDealer').check();
  }
   if (Acct2['Non Transactional Ledger Flag'] === 'Yes') {
  await page1.locator('#contentId').contentFrame().locator('#chkNonTransactionalLedgerFlag').check();
  }
  if (Acct2['Cost/Profit Centre Required'] === 'Yes') {
  await page1.locator('#contentId').contentFrame().locator('#chkCostProfitCentreRequired').check();
  }
  await page1.locator('#contentId').contentFrame().locator('#txtAddress1').fill(String(Acct2['Address1']));
  await page1.locator('#contentId').contentFrame().locator('#txtAddress2').fill(String(Acct2['Address2']));
  await page1.locator('#contentId').contentFrame().locator('#txtAddress3').fill(String(Acct2['Address3']));
  await page1.locator('#contentId').contentFrame().locator('#txtPincode').fill(String(Acct2['Pincode']));
  await page1.locator('#contentId').contentFrame().locator('#txtPhone1').fill(String(Acct2['Phone1']));
  await page1.locator('#contentId').contentFrame().locator('#txtPhone2').fill(String(Acct2['Phone2']));
  await page1.locator('#contentId').contentFrame().locator('#txtFax').fill(String(Acct2['Fax']));
  await page1.locator('#contentId').contentFrame().locator('input[name="txtMobileNo1"]').fill(String(Acct2['MobileNo1']));
  await page1.locator('#contentId').contentFrame().locator('input[name="txtMobileNo2"]').fill(String(Acct2['MobileNo2']));
  await page1.locator('#contentId').contentFrame().locator('#txtEmailId').fill(String(Acct2['EmailID']));
  await page1.locator('#contentId').contentFrame().locator('#txtCSTNo').fill(String(Acct2['CSTNo']));
  await page1.locator('#contentId').contentFrame().locator('#txtWCTNo').fill(String(Acct2['WCTNo']));
  await page1.locator('#contentId').contentFrame().locator('#txtServiceTax').fill(String(Acct2['ServiceTaxNo']));
  await page1.locator('#contentId').contentFrame().locator('#txtPANNo').fill(String(Acct2['PANNo']));
  await page1.locator('#contentId').contentFrame().locator('#txtVATNo').fill(String(Acct2['VATNo']));
  await page1.locator('#contentId').contentFrame().locator('#txtBankAccountNo').fill(String(Acct2['Bank Account No']));
  await page1.locator('#contentId').contentFrame().locator('#TxtGSTIN').fill(String(Acct2['GSTIN']));
  await page1.locator('#contentId').contentFrame().locator('#txtIFSC').fill(String(Acct2['IFSC Code']));
  await page1.locator('#contentId').contentFrame().locator('#TxtSACHSNCode').fill(String(Acct2['SAC/HSN Code']));
  await page1.locator('#contentId').contentFrame().locator('#ddlCountry').selectOption(String(Acct2['Country']));
  await page1.locator('#contentId').contentFrame().locator('#ddlSate').selectOption(String(Acct2['State']));
  await page1.locator('#contentId').contentFrame().getByRole('link', { name: 'Add' }).click();

  page1.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page1.locator('#contentId').contentFrame().getByRole('button', { name: 'Save' }).click();

  }


});