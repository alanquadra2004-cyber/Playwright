import { test } from '@playwright/test';
import ExcelJS from 'exceljs';
import path from 'node:path';
 
test('Enterprise Definition', async ({ page }) => {
  // 1. Read data directly from the Excel file
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile('data\\Enterprise test.xlsx');
  const worksheet = workbook.getWorksheet('PartnerDefinition');
 
  if (!worksheet) {
    throw new Error('Worksheet "PartnerDefinition" not found in data.xlsx');
  }
 
  const testData = [];
  worksheet.eachRow((row, rowNumber) => {
    // Skip header row (Row 1)
    if (rowNumber > 1) {
      testData.push({
        Title: row.getCell(1).text, // Column A
        DealerName: row.getCell(2).text,     // Column B
      ShortName: row.getCell(3).text,
      TDSType: row.getCell(4).text,
      NatureOfWork: row.getCell(5).text,
      Country: row.getCell(6).text,
      State: row.getCell(7).text,
      City: row.getCell(8).text,
      Location: row.getCell(9).text,
      Address1: row.getCell(10).text,
      PhoneNo1: row.getCell(11).text,
      ServiceTaxNo: row.getCell(12).text,
      VATNo: row.getCell(13).text,
      PanNo: row.getCell(14).text,
      GSTIN: row.getCell(15).text,
      });
    }
  });
 
  // 2. Navigate to your application URL

  await page.goto('http://192.163.10.12/Core4QA/QuadraLogin.aspx?id=');
  await page.getByRole('textbox', { name: 'User Name' }).fill('administrator');
  await page.getByRole('textbox', { name: 'Password' }).fill('a');
  await page.locator('#ddlCompany').selectOption('1');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Log In' }).click();
  const page1 = await page1Promise;
  await page1.getByText('Inventory', { exact: true }).click();
   await page1.waitForTimeout(5000);
  for (const data of testData) {
 

  await page1.locator('#SpanSettingsIcon i').click();
  await page1.getByText('Purchase Masters').click();
  await page1.getByText('Vendor', { exact: true }).click();
  await page1.getByRole('link', { name: 'Partner Definition' }).click();
  const TitleDropdown = page1.locator('#contentId').contentFrame().locator('#ddlTitle')
  const DealerNameInput = page1.locator('#contentId').contentFrame().locator('#txtDealerName')
const ShortNameInput = page1.locator('#contentId').contentFrame().locator('#txtShortName')
const TDSTypeDropdown = page1.locator('#contentId').contentFrame().locator('#ddlTDSType')
const NatureOfWorkInput = page1.locator('#contentId').contentFrame().locator('#txtNatureOfWork')
const mainFrame = page1.locator('#contentId').contentFrame()
const locationPopup = mainFrame.locator('#dealerIframe').contentFrame()
const CountryDropdown = locationPopup.locator('#ddlCountry')
const StateDropdown = locationPopup.locator('#ddlState')
const CityDropdown = locationPopup.locator('#ddlCity')
const LocationDropdown = locationPopup.locator('#ddlLocation')
const Address1Input = locationPopup.locator('#txtAddress1')
const PhoneNo1Input = locationPopup.locator('#txtPhoneNo1')
const ServiceTaxNoInput = locationPopup.locator('#txtServiceTaxNo')
const VATNoInput = locationPopup.locator('#txtVATNo')
const PanNoInput = locationPopup.locator('#txtPanNo')
const taxPopup = locationPopup.locator('#popUpIframe').contentFrame()
// const GSTINInput = taxPopup.locator('#txtGSTIN')

 
   // 4. Loop through each Excel row and fill the form
 
    await TitleDropdown.selectOption(data.Title);
    await page1.waitForTimeout(100);
    await DealerNameInput.fill(data.DealerName);
    await page1.waitForTimeout(100);
    await ShortNameInput.fill(data.ShortName);
    await TDSTypeDropdown.selectOption(data.TDSType);
    // await page1.locator('#contentId').contentFrame().getByRole('checkbox', { name: 'Vendor', exact: true }).check();
    await page1.locator('#contentId').contentFrame().getByRole('checkbox', { name: 'Contractor', exact: true }).check();
    await page1.waitForTimeout(100);
    await NatureOfWorkInput.click();
    await NatureOfWorkInput.fill(data.NatureOfWork);
    await page1.locator('#contentId').contentFrame().getByRole('button', { name: 'Add Location' }).click();
    await CountryDropdown.waitFor({ state: 'visible' });
    await CountryDropdown.selectOption({ label: data.Country });
    await StateDropdown.selectOption({ label: data.State });
    await CityDropdown.selectOption({ label: data.City });
    await LocationDropdown.selectOption({ label: data.Location });
    await Address1Input.fill(data.Address1);
    await PhoneNo1Input.fill(data.PhoneNo1);
    await ServiceTaxNoInput.fill(data.ServiceTaxNo);
    await VATNoInput.fill(data.VATNo);
    await PanNoInput.fill(data.PanNo);
    await VATNoInput.fill(data.VATNo);
 
    await page1.waitForTimeout(100);
    // await locationPopup.locator('#lbtnUpdateGSTIN').click();
    // await locationPopup.locator('#popUpIframe').waitFor({ state: 'attached' });
    // await GSTINInput.waitFor({ state: 'visible' });
 
    // await GSTINInput.fill(data.GSTIN);
    //     await page1.waitForTimeout(100);
 
  //   await page1.locator('#contentId').contentFrame().locator('#dealerIframe').contentFrame().locator('#popUpIframe').contentFrame().getByRole('button', { name: 'Add' }).click();
  //   await page1.waitForTimeout(100);
  // await page1.locator('#contentId').contentFrame().locator('#dealerIframe').contentFrame().locator('#popUpIframe').contentFrame().getByRole('button', { name: 'Apply' }).click();
  await page1.locator('#contentId').contentFrame().locator('#dealerIframe').contentFrame().getByRole('button', { name: 'Add' }).click();
       await page1.waitForTimeout(1000);
  const frame = page1.locator('#contentId').contentFrame();
 
  await frame.getByRole('button', { name: 'Choose File' }).setInputFiles('data\\MatDef.xlsx');
 

   await page1.waitForTimeout(1000);
  await page1.locator('#contentId').contentFrame().getByRole('button', { name: 'Add', exact: true }).click();
  // await page1.waitForTimeout(3000);
  await page1.locator('#contentId').contentFrame().locator('body').click();

  await page1.waitForTimeout(200);
    await frame.getByRole('button', { name: 'Save' }).click();

  // await page1.waitForTimeout(4000);
  const msg=await page1.locator('#contentId').contentFrame().locator('#UctrlMsgBox_StatusQuadraMessageSummary_MessageDetails').textContent();
  console.log("Message Content : ",msg);
    await page1.reload();
   } 
       

});