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
 
 
// Read Excel file
const workbook = XLSX.readFile('data\\Project.xlsx');
 
// Access Business Area sheet
const sheet1 = workbook.Sheets['Group'];
 
// Convert Excel rows into JSON
const Project = XLSX.utils.sheet_to_json(sheet1);
 
  console.log(Project);
 
  await page1.getByRole('link', { name: 'Project' }).click();
 
 
 
 
   // Read each Excel row and enter data
    for (const ProjectGroup of Project) {
 
        // Enter Project Group
          await page1.locator('#contentId').contentFrame().locator('#txtProjectGroup').fill(String(ProjectGroup['Group']));
  
           console.log(`Entered: Project Group name: ${ProjectGroup['Group']} `);

        // Click Add / Save
   
      
       await page1.locator('#contentId').contentFrame().getByRole('button', { name: 'Save' }).click();
   const msg1=await page1.locator('#contentId').contentFrame().locator('#UctrlMsgBox_StatusQuadraMessageSummary_MessageDetails').textContent();
  console.log("Message Content : ",msg1);
        await page1.waitForTimeout(500);
    
    }
 



        const workbook2 = XLSX.readFile('data\\Project.xlsx');
 
      // Access Business Area sheet
      const sheet2 = workbook.Sheets['Type'];
 
      // Convert Excel rows into JSON
      const Project1 = XLSX.utils.sheet_to_json(sheet2);

        console.log(Project1);
 
    

       await page1.getByRole('link', { name: 'Project Type' }).click();



       // Read each Excel row and enter data
    for (const ProjectType of Project1) {
 
        // Enter Project Group
          await page1.locator('#contentId').contentFrame().locator('#txtprojectType').fill(String(ProjectType['Type']));
  
           console.log(`Entered: Project Type name: ${ProjectType['Type']} `);

        // Click Add / Save
    
      
       await page1.locator('#contentId').contentFrame().locator('#Btnsave').click();
       
       const msg2=await page1.locator('#contentId').contentFrame().locator('#UctrlMsgBox_StatusQuadraMessageSummary_MessageDetails').textContent();
       console.log("Message Content : ",msg2);
       await page1.waitForTimeout(500);
       await page1.locator('#contentId').contentFrame().locator('#Btncancel').click();

    }




 
})
 