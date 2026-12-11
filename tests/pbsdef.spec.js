import { test, expect } from '@playwright/test';
import * as XLSX from 'xlsx';
import fs from 'node:fs';
import path from 'node:path';
import ExcelJS from 'exceljs';
import AdmZip from 'adm-zip';
import { XMLParser } from 'fast-xml-parser';

test('test', async ({ page }) => {
    
    
await page.goto('http://192.163.10.12/Core4QA/QuadraLogin.aspx');
await page.getByRole('textbox', { name: 'User Name' }).fill('administrator');
await page.getByRole('textbox', { name: 'Password' }).fill('a');
await page.locator('#ddlCompany').selectOption('1');
const page1Promise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Log In' }).click();
  const page1 = await page1Promise;
await page1.getByTitle('Estimation').first().click();
await page1.waitForTimeout(1000);
await page1.locator('#SpanSettingsIcon i').click();
await page1.waitForTimeout(1000);
await page1.getByText('Estimation Masters').click();
await page1.getByRole('link', { name: 'PBS Template Definition' }).click();
const frame = page1.locator('#contentId').contentFrame();


for (let i = 1; i < 12; i++) {
await frame.locator('#ddlPBSTemplateType').selectOption(i.toString());







 // ============================================================
    // READ EXCEL
    // ============================================================

    const workbook = new ExcelJS.Workbook();

    const filePath = path.join(process.cwd(),'data','pbs_template.xlsx');

    await workbook.xlsx.readFile(filePath);

    const worksheet = workbook.worksheets[0];

    const records = [];


    // Excel:
    //
    // A = S.No
    // B = Parent
    // C = PBS Description
    // D = Short Name
    // E = PBS Code
    // F = Display Order
    // G = PBS Type
    // H = PBSE Code

    for (let rowIndex = 2; rowIndex <= worksheet.rowCount; rowIndex++) {

        const row = worksheet.getRow(rowIndex);

        if (!row.getCell(1).value) {
            continue;
        }

        records.push({

            serialNo:
                row.getCell(1).value?.toString().trim(),

            parentnode:
                row.getCell(2).value?.toString().trim() || '',

            pbsDescription:
                row.getCell(3).value?.toString().trim() || '',

            pbsShortName:
                row.getCell(4).value?.toString().trim() || '',

            pbsCode:
                row.getCell(5).value?.toString().trim() || '',

            displayOrder:
                row.getCell(6).value?.toString().trim() || '',

            pbsType:
                row.getCell(7).value?.toString().trim() || '',

            pbseCode:
                row.getCell(8).value?.toString().trim() || ''
        });
    }


    console.log(`Total records: ${records.length}`);


    // ============================================================
    // BUTTONS
    // ============================================================

    const rootNodeButton = page1.locator('#contentId').contentFrame().getByRole('button', { name: 'Add new node at root level' });



    // ============================================================
    // FIELD LOCATORS
    // ============================================================

    const descriptionField = frame.locator(
        '[id^="QuadraSynchronizedTreeGrid1_ctl05_ctl"][id$="_txtPBSDescription"]'
    ).last();

    const shortNameField = frame.locator(
        '[id^="QuadraSynchronizedTreeGrid1_ctl05_ctl"][id$="_txtShortName"]'
    ).last();

    const pbsCodeField = frame.locator(
        '[id^="QuadraSynchronizedTreeGrid1_ctl05_ctl"][id$="_txtUserCode"]'
    ).last();

    const displayOrderField = frame.locator(
        '[id^="QuadraSynchronizedTreeGrid1_ctl05_ctl"][id$="_txtDisplayOrder"]'
    ).last();

    const pbseCodeField = frame.locator(
        '[id^="QuadraSynchronizedTreeGrid1_ctl05_ctl"][id$="_txtCodeCombinationCode"]'
    ).last();


    // ============================================================
    // CHECKBOXES
    // ============================================================

    const activeCheckbox = frame.getByRole(
        'checkbox',
        { name: 'Active' }
    );

    const workGroupCheckbox = frame.locator('[id^="QuadraSynchronizedTreeGrid1_ctl05_"][id$="_chkWorkGroup"]');

    const itemGroupCheckbox = frame.locator('[id^="QuadraSynchronizedTreeGrid1_ctl05_"][id$="_chkElementGroup"]');

    const milestoneCheckbox = frame.locator('[id^="QuadraSynchronizedTreeGrid1_ctl05_"][id$="_chkMileStone"]');

    const networkCheckbox =  frame.locator('[id^="QuadraSynchronizedTreeGrid1_ctl05_"][id$="_chkNetwork"]');
    
   // Matches any ID starting with QuadraSynchronizedTreeGrid1_ctl05_ and ending with _chkElement
    const elementCheckbox = frame.locator('[id^="QuadraSynchronizedTreeGrid1_ctl05_"][id$="_chkElement"]');

    // ============================================================
    // CREATE EACH PBS NODE
    // ============================================================

    for (let index = 0; index < records.length; index++) {

        const record = records[index];

        console.log(
            `Creating node ${record.serialNo}: ${record.pbsDescription}`
        );

        // First Excel row is always the ROOT
        if (record.parentnode === 'null' || record.parentnode === '') {

            await rootNodeButton.click();

        } else {
    const parentNode = frame
  .locator('[id^="QuadraSynchronizedTreeGrid1_ctl"]')
  .getByRole('link')
  .filter({ hasText: record.parentnode })
  .first();

    await parentNode.click();

        
        await page1.locator('#contentId').contentFrame().getByRole('button', { name: /Add new child node to/ }).click();
           
    
        }

        // Enter details for ROOT and all CHILD nodes
        await descriptionField.fill(record.pbsDescription);
        await shortNameField.fill(record.pbsShortName);
        await pbsCodeField.fill(record.pbsCode);
        await displayOrderField.fill(record.displayOrder);

        // Active
        // if (!(await activeCheckbox.isChecked())) {
        //     await activeCheckbox.check();
        // }

        const type = record.pbsType;

      

        // Reset PBS type checkboxes
        // for (const checkbox of [
        //     itemGroupCheckbox,
        //     milestoneCheckbox,
        //     networkCheckbox,
        //     elementCheckbox
        // ]) {
        //     if (await checkbox.isChecked()) {
        //         await checkbox.uncheck();
        //     }
        // }

        // PBS Type
        if (type.includes('Work Group')) {
        //     if (!(await workGroupCheckbox.isChecked())) {
        //     await workGroupCheckbox.check();
        // }
        } 
         else if (type.includes('Item Group'))
             {
              await itemGroupCheckbox.check();
             }
             else if (type.includes('Milestone'))
                 {
                  await milestoneCheckbox.check();
                  }
                   else if (type.includes('Network')) 
                    {
                      await networkCheckbox.check();      
                    }
                     else if (type.includes('Element'))
                         {
                            await milestoneCheckbox.check();
                            // await page1.waitForTimeout(500);
                            await networkCheckbox.check();
                            // await page1.waitForTimeout(500);
                            await elementCheckbox.check();
                            // await page1.waitForTimeout(500);
                            await pbseCodeField.fill(record.pbseCode);
                          }
                           else {
                            console.log(`Unknown PBS Type: ${type}`);
                          }
       

        // Apply current node
       
      await page1.locator('#contentId').contentFrame().getByRole('button', { name: 'Apply' }).click();
          
        await page1.waitForTimeout(500);

        console.log(`Applied: ${record.pbsDescription}`);
        await page1.locator('#contentId').contentFrame().getByRole('button', { name: 'Apply' }).click();

    }



        await page1.locator('#contentId').contentFrame().getByRole('button', { name: 'Apply' }).click();
        await page1.waitForTimeout(500);

       await page1.locator('#contentId').contentFrame().getByRole('button', { name: 'Save' }).click();
  
   const msg=await page1.locator('#contentId').contentFrame().locator('#UctrlMsgBox_StatusQuadraMessageSummary_MessageDetails').textContent();
   console.log("Message Content : ",msg);
   await page1.waitForTimeout(3000);  

  console.log(`\nPBS Template Definition Details Has Been Saved Successfully !!!`);



}


})
