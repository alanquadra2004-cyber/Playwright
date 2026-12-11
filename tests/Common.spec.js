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
  
/*


//  COUNTRY DEFINITION

// Read Excel file
const workbook1 = XLSX.readFile('data/Common.xlsx');
 
// Access Country sheet
const sheet1 = workbook1.Sheets['Country'];
 
// Convert Excel rows into JSON
const countries = XLSX.utils.sheet_to_json(sheet1);
 
console.log(countries);
 
  await page1.getByRole('link', { name: 'Common' }).click();
 
 
 

   // Read each Excel row and enter data
    for (const country of countries) {
 
        // Enter Country Name
        await page1.locator('#contentId').contentFrame().locator('#txtCountry').fill(String(country['Country Name']));
 
        // Enter Country Code
        await page1.locator('#contentId').contentFrame().locator('#txtCountryCode').fill(String(country['Country Code']));
  
        console.log(`Entered: Country name: ${country['Country Name']} - Country code: ${country['Country Code']}`);

        // Click Add / Save
    page1.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.accept().catch(() => {});
      });
     
       await page1.locator('#contentId').contentFrame().getByRole('button', { name: 'Save' }).click();
 
        await page1.waitForTimeout(500);
 
       
    }
 
   


//  STATE DEFINITION
 
 // Read Excel file
    const workbook2 = XLSX.readFile('data\\Common.xlsx');
    const sheet2 = workbook2.Sheets['State'];
 
 
    // Convert Excel rows into JSON
    const States = XLSX.utils.sheet_to_json(sheet2);
 
  await page1.getByRole('link', { name: 'Common' }).click();
 
 
  await page1.getByRole('link', { name: 'State' }).click();
 
 
   // Read each Excel row and enter data
    for (const state of States) {
 
 // Enter Country Name
 const cname=state['Country Name'].toUpperCase();
          await page1.locator('#contentId').contentFrame().locator('#ddlCountryNameMain').selectOption({label: cname});
        // Enter State Name
        await page1.locator('#contentId').contentFrame().locator('#txtState').fill(String(state['State Name']));
 
        // Enter State Code
          await page1.locator('#contentId').contentFrame().locator('#txtStateCode').fill(String(state['State Code']));
 
        // Click Add / Save
 
       console.log(
            `Entered: Country name: ${state['Country Name']} - State name: ${state['State Name']} - State code: ${state['State Code']}`
        );
   await page1.locator('#contentId').contentFrame().getByRole('button', { name: 'Save' }).click();
   const msg2=await page1.locator('#contentId').contentFrame().locator('#UctrlMsgBox_StatusQuadraMessageSummary_MessageDetails').textContent()
   console.log("Dialog message:",msg2)
//    await page1.waitForTimeout(500);
 
       
    }
 
 
  

//  INVESTMENT GROUP
 


// Read Excel file
const workbook3 = XLSX.readFile('data/Common.xlsx');
 
// Access Investment Group sheet
const sheet3 = workbook3.Sheets['Investment group'];
 
// Convert Excel rows into JSON
const InvestmentGroups = XLSX.utils.sheet_to_json(sheet3);
 
console.log(InvestmentGroups);
 
  await page1.getByRole('link', { name: 'Common' }).click();
 
    await page1.getByRole('link', { name: 'Investment Group' }).click();
 
 
   // Read each Excel row and enter data
    for (const investmentGroup of InvestmentGroups) {
 
        // Enter Investment Group Name
        await page1.locator('#contentId').contentFrame().locator('#txtInvestmentGroup').fill(String(investmentGroup['Investment Group']));
 
        // Enter Investment Group Code
        await page1.locator('#contentId').contentFrame().locator('#txtRemarks').fill(String(investmentGroup['Remarks']));
 

            console.log( `Entered: Investment Group name: ${investmentGroup['Investment Group']} - Remarks: ${investmentGroup['Remarks']}`);

        // Click Add / Save
    page1.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.accept().catch(() => {});
      });
      
       await page1.locator('#contentId').contentFrame().getByRole('button', { name: 'Save' }).click();
 
        await page1.waitForTimeout(500);
 
       
    }
 
*/
    

// BUSINESS VERTICAL

// Read Excel file
const workbook = XLSX.readFile('data\\Common.xlsx');
 
// Access Business Area sheet
const sheet = workbook.Sheets['Business vertical'];
 
// Convert Excel rows into JSON
const BusinessVerticals = XLSX.utils.sheet_to_json(sheet);
 
console.log(BusinessVerticals);
 
  await page1.getByRole('link', { name: 'Common' }).click();
 
 
  await page1.getByRole('link', { name: 'Business Vertical' }).click();
 
 
   // Read each Excel row and enter data
    for (const businessVertical of BusinessVerticals) {
 
        // Enter Business Vertical Name
          await page1.locator('#contentId').contentFrame().locator('#txtBusinessvertical').fill(String(businessVertical['Business Vertical']));
 
        // Enter Business Vertical Code
          await page1.locator('#contentId').contentFrame().locator('#txtRemarks').fill(String(businessVertical['Remarks']));
 
           console.log(`Entered: Business Vertical name: ${businessVertical['Business Vertical']} - Remarks: ${businessVertical['Remarks']}`);

        // Click Add / Save
    page1.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.accept().catch(() => {});
      });
      
       await page1.locator('#contentId').contentFrame().getByRole('button', { name: 'Save' }).click();
 
        await page1.waitForTimeout(500);
 
       
    }




    
})
 
