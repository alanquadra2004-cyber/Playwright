import { test } from '@playwright/test';
import ExcelJS from 'exceljs';

test('Company Definition', async ({ page }) => {




  // 1. Read data directly from the Excel file
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile('data\\Company.xlsx');
  const worksheet = workbook.getWorksheet('Sheet1');

  if (!worksheet) {
    throw new Error('Worksheet "Sheet1" not found in data.xlsx');
  }

  const testData = [];
  worksheet.eachRow((row, rowNumber) => {
    // Skip header row (Row 1)
    if (rowNumber > 1) {
      testData.push({
        companyName:               row.getCell(1).text,  // Column A: Company Name
        companyCode:               row.getCell(2).text,  // Column B: Company Code
        companyShortName:          row.getCell(3).text,  // Column C: Company Short Name
        addressLine1:              row.getCell(4).text,  // Column D: Address Line 1
        addressLine2:              row.getCell(5).text,  // Column E: Address Line 2
        addressLine3:              row.getCell(6).text,  // Column F: Address Line 3
        country:                   row.getCell(7).text,  // Column G: Country
        state:                     row.getCell(8).text,  // Column H: State
        pincode:                   row.getCell(9).text,  // Column I: Pincode
        pan:                       row.getCell(10).text, // Column J: PAN
        deductionType:             row.getCell(11).text, // Column K: Deduction Type
        tin:                       row.getCell(12).text, // Column L: TIN
        registrationNo:            row.getCell(13).text, // Column M: Registration No.
        pfNo:                      row.getCell(14).text, // Column N: PF No.
        phone:                     row.getCell(15).text, // Column O: Phone
        enterprise:                row.getCell(16).text, // Column P: Enterprise
        faYearStartDate:           row.getCell(17).text, // Column Q: FA Year Start Date
        faYearEndDate:             row.getCell(18).text, // Column R: FA Year End Date
        faYearName:                row.getCell(19).text, // Column S: FA Year Name
        voucherEntryPeriodStart:   row.getCell(20).text, // Column T: Voucher Entry Period Start Date
        voucherEntryPeriodEnd:     row.getCell(21).text, // Column U: Voucher Entry Period End Date
        investmentGroup:           row.getCell(22).text, // Column V: Investment Group
        tan:                       row.getCell(23).text, // Column W: TAN
        serviceTaxRegistrationNo:  row.getCell(24).text, // Column X: Service Tax Registration No.
        website:                   row.getCell(25).text, // Column Y: WebSite
        email:                     row.getCell(26).text, // Column Z: Email
        shopsAndEstablishmentNo:   row.getCell(27).text, // Column AA: Shops & Establishment No.
        esiNo:                     row.getCell(28).text, // Column AB: ESI No.
        cinNo:                     row.getCell(29).text  // Column AC: CIN No.
      });
    }
  });

console.log(testData);

  // 2. Navigate to your application URL
  await page.goto('http://192.163.10.12/Core4QA/QuadraLogin.aspx');
  await page.getByRole('textbox', { name: 'User Name' }).fill('administrator');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('a');
  await page.locator('#ddlCompany').selectOption('1');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Log In' }).click();
  const page1 = await page1Promise;
  await page1.getByTitle('Basic Data').click();
  await page1.getByRole('link', { name: 'Company' }).click();
  // await page1.waitForTimeout(3000)
  await page1.locator('#leftBarAnch949').click();
  
  //Input Fields
  const ComName      = page1.locator('#contentId').contentFrame().locator('#txtCompany')
  const ComCode      = page1.locator('#contentId').contentFrame().locator('#txtCompanyCode')
  const ComShortName = page1.locator('#contentId').contentFrame().locator('#txtCompanyShortName')
  const Address1     = page1.locator('#contentId').contentFrame().locator('#txtAddress1')
  const Address2     = page1.locator('#contentId').contentFrame().locator('#txtAddress2')
  const Address3     = page1.locator('#contentId').contentFrame().locator('#txtAddress3')
  const Pin          = page1.locator('#contentId').contentFrame().locator('#txtPincode')
  const Pan          = page1.locator('#contentId').contentFrame().locator('#txtPAN')
  const DedType      = page1.locator('#contentId').contentFrame().locator('#txtDeductionType')
  const Tin          = page1.locator('#contentId').contentFrame().locator('#txttin')
  const RegNum       = page1.locator('#contentId').contentFrame().locator('#txtregistrationno')
  const PfNum        = page1.locator('#contentId').contentFrame().locator('#txtpfNo')
  const Phone        = page1.locator('#contentId').contentFrame().locator('#txtphone')
  const FAStart      = page1.locator('#contentId').contentFrame().locator('#qdpYearStartDate_Text1')
  const FAEnd        = page1.locator('#contentId').contentFrame().locator('#qdpYearEndDate_Text1')
  const YearName     = page1.locator('#contentId').contentFrame().locator('#txtYearName')
  const VouStart     = page1.locator('#contentId').contentFrame().locator('#qdpVoucherEntryPeriodStartDate_Text1')
  const VouEnd       = page1.locator('#contentId').contentFrame().locator('#qdpVoucherEntryPeriodEndDate_Text1')
  const Tan          = page1.locator('#contentId').contentFrame().locator('#txtTAN')
  const ServReg      = page1.locator('#contentId').contentFrame().locator('#txtServiceTaxRegistrationNumber')
  const Web          = page1.locator('#contentId').contentFrame().locator('#txtwebsite')
  const Email        = page1.locator('#contentId').contentFrame().locator('#txtEmail')
  const ShopNo       = page1.locator('#contentId').contentFrame().locator('#txtshopno')
  const Esi          = page1.locator('#contentId').contentFrame().locator('#txtesino')
  const Cin          = page1.locator('#contentId').contentFrame().locator('#txtCIN')
  // Dropdowns
  const Country      = page1.locator('#contentId').contentFrame().locator('#ddlCountryNameMain')
  const State        = page1.locator('#contentId').contentFrame().locator('#ddlState')
  const Enterprise   = page1.locator('#contentId').contentFrame().locator('#ddlEnterprise')
  const InvGroup     = page1.locator('#contentId').contentFrame().locator('#ddlInvestmentGroup')
  //Button
  const saveButton   = page1.locator('#contentId').contentFrame().getByRole('button', { name: 'Save' });

  // 4. Loop through each Excel row and fill the form
  for (const data of testData) {
// Text Input Fields
await ComName.fill(data.companyName);
await ComCode.fill(data.companyCode);
await ComShortName.fill(data.companyShortName);
await Address1.fill(data.addressLine1);
await Address2.fill(data.addressLine2);
await Address3.fill(data.addressLine3);

await Country.selectOption({ label: data.country });
await State.selectOption({ label: data.state });

await Pin.fill(data.pincode);
await Pan.fill(data.pan);
await Pan.press('Tab');
await DedType.fill(data.deductionType);
await Tin.fill(data.tin);
await RegNum.fill(data.registrationNo);
await PfNum.fill(data.pfNo);
await Phone.fill(data.phone);

await Enterprise.selectOption({ label: data.enterprise });

await FAStart.fill(data.faYearStartDate);
await FAEnd.fill(data.faYearEndDate);
await YearName.click();
// await YearName.fill(data.faYearName, { force: true });
// await page1.waitForTimeout(2000);
await VouStart.click();
await VouStart.fill(data.voucherEntryPeriodStart, { force: true });
await VouEnd.click();
await VouEnd.fill(data.voucherEntryPeriodEnd, { force: true });

await InvGroup.selectOption({ label: data.investmentGroup });

await Tan.fill(data.tan);
await ServReg.fill(data.serviceTaxRegistrationNo);
await Web.fill(data.website);
await Email.fill(data.email);
await ShopNo.fill(data.shopsAndEstablishmentNo);
await Esi.fill(data.esiNo);
await Cin.fill(data.cinNo);



// Save
await saveButton.click();
    
  
   const msg=await page1.locator('#contentId').contentFrame().locator('#UctrlMsgBox_StatusQuadraMessageSummary_MessageDetails').textContent();
   console.log("Message Content : ",msg);
   await page1.waitForTimeout(3000);  

  console.log(`Definition Details For Company : ${data.companyName}  Has Been Saved Successfully`);

    }


});
