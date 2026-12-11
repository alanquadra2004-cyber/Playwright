import { test } from '@playwright/test';
import * as XLSX from 'xlsx';
test('Company Definition', async ({ page }) => {


  // 2. Navigate to your application URL
  await page.goto('http://192.163.10.12/Core4QA/QuadraLogin.aspx');
  await page.getByRole('textbox', { name: 'User Name' }).fill('administrator');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('a');
  await page.locator('#ddlCompany').selectOption('2');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Log In' }).click();
  const page1 = await page1Promise;
  await page1.getByTitle('Basic Data').click();
  await page1.getByRole('link', { name: 'Company' }).click();
  // await page1.waitForTimeout(3000)
  await page1.locator('#leftBarAnch2019').click();
  
  //Input Fields

  const BranchShortName = page1.locator('#contentId').contentFrame().locator('#txtShortName')

  const Address1    = page1.locator('#contentId').contentFrame().locator('#txtAddress1')
  const Address2    = page1.locator('#contentId').contentFrame().locator('#txtAddress2')
  const Address3   = page1.locator('#contentId').contentFrame().locator('#txtAddress3')

  const Pin          = page1.locator('#contentId').contentFrame().locator('#txtPincode')
  const Phn1          = page1.locator('#contentId').contentFrame().locator('#txtPhone1')
  const Phn2       = page1.locator('#contentId').contentFrame().locator('#txtPhone2')

  const Email        = page1.locator('#contentId').contentFrame().locator('#txtEmailID')
  const ServTax      = page1.locator('#contentId').contentFrame().locator('#txtServiceTax')

  const Remarks          = page1.locator('#contentId').contentFrame().locator('#txtRemarks')
  const Tin        = page1.locator('#contentId').contentFrame().locator('#txtTin')

  const Fax        = page1.locator('#contentId').contentFrame().locator('#txtFax')
  

  // Dropdowns
  const Company      = page1.locator('#contentId').contentFrame().locator('#ddlCompany')
  const Branch      = page1.locator('#contentId').contentFrame().locator('#txtBranch')
  const Country     = page1.locator('#contentId').contentFrame().locator('#ddlCountry')
  const State     = page1.locator('#contentId').contentFrame().locator('#ddlState')
  //Button
  const saveButton   = page1.locator('#contentId').contentFrame().getByRole('button', { name: 'Save' });

 // 1. Read Branch.xlsx
const workbook = XLSX.readFile('data\\Branch.xlsx');
const sheetName = workbook.SheetNames[0]; // 'Sheet1'
const rows = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName], { defval: '' });


// Helper to normalize line breaks/extra spaces from wrapped Excel cells
const clean = (val) => String(val ?? '').replace(/\s+/g, ' ').trim();

// 3. Map each row to the form fields
for (const row of rows) {
  const companyVal = clean(row['Company']);
  const branchVal = clean(row['Branch']);
  const shortNameVal = clean(row['Short Name']);
  const countryVal = clean(row['Country']);
  const stateVal = clean(row['State']);
  const tinVal = clean(row['TIN']);
  const addr1Val = clean(row['Address1']);
  const addr2Val = clean(row['Address2']);
  const addr3Val = clean(row['Address3']);
  const pinVal = clean(row['Pincode']);
  const phone1Val = clean(row['Phone1']);
  const phone2Val = clean(row['Phone2']);
  const faxVal = clean(row['Fax']);
  const emailVal = clean(row['EmailId']);
  const servTaxVal = clean(row['Service tax registration no']);
  const remarksVal = clean(row['Remarks']);

  // Select dropdowns (by visible label; use { value: ... } if matching option value)
  await Company.selectOption({ label: companyVal });
  await Country.selectOption({ label: countryVal });
  await State.selectOption({ label: stateVal });

  // Fill text fields
  await Branch.fill(branchVal);
  await BranchShortName.fill(shortNameVal);
  await Tin.fill(tinVal);
  await Address1.fill(addr1Val);
  await Address2.fill(addr2Val);
  await Address3.fill(addr3Val);
  await Pin.fill(pinVal);
  await Phn1.fill(phone1Val);
  await Phn2.fill(phone2Val);
  await Fax.fill(faxVal);
  await Email.fill(emailVal);
  await ServTax.fill(servTaxVal);
  await Remarks.fill(remarksVal);

  console.log(`Entered Details For Branch : ${branchVal} `);

  await saveButton.click();


   const msg=await page1.locator('#contentId').contentFrame().locator('#UctrlMsgBox_StatusQuadraMessageSummary_MessageDetails').textContent();
   console.log("Message Content : ",msg);
   await page1.waitForTimeout(3000);  


    }


});
