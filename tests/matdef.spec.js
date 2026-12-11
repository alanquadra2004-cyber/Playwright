
import { test, expect } from '@playwright/test';
import path from 'node:path';
import ExcelJS from 'exceljs';

test('test', async ({ page }) => {
  await page.goto('http://192.163.10.12/QACore4/QuadraLogin.aspx');
  await page.getByRole('textbox', { name: 'User Name' }).fill('albert');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('b');
  await page.locator('#ddlCompany').selectOption('VNest Builders');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Log In' }).click();
  const page1 = await page1Promise;

  await page1.getByTitle('Fixed Assets').click();
  await page1.locator('#SpanSettingsIcon > i').click();
  await page1.getByText('Fixed Asset Masters').click();
  await page1.getByText('Material', { exact: true }).click();
  await page1.getByRole('link', { name: 'Material Definition' }).click();
  





 // ============================================================
    // READ EXCEL
    // ============================================================

    const workbook = new ExcelJS.Workbook();

    const filePath = path.join(process.cwd(),'data','MatDef.xlsx');

    await workbook.xlsx.readFile(filePath);

    const worksheet = workbook.worksheets[0];

    const records = [];


    // Excel:
    //
    // A = matname
    // B = class
    // C =  unit
    // D = category
    // E = group
    // F = Est
    // G = standard
    // H = lead

    for (let rowIndex = 2; rowIndex <= worksheet.rowCount; rowIndex++) {

        const row = worksheet.getRow(rowIndex);

        if (!row.getCell(1).value) {
            continue;
        }

        records.push({

            matname:
                row.getCell(1).value?.toString().trim(),

            class:
                row.getCell(2).value?.toString().trim() || '',

            unit:
                row.getCell(3).value?.toString().trim() || '',

            category:
                row.getCell(4).value?.toString().trim() || '',

            group:
                row.getCell(5).value?.toString().trim() || '',

            estr:
                row.getCell(6).value?.toString().trim() || '',

            standard:
                row.getCell(7).value?.toString().trim() || '',

            leadt:
                row.getCell(8).value?.toString().trim() || ''
        });
    }


    console.log(`Total records: ${records.length}`);


    // ============================================================
    // BUTTONS
    // ============================================================

  const save= page1.locator('#contentId').contentFrame().getByRole('button', { name: 'Save' });

    // ============================================================
    // FIELD LOCATORS
    // ============================================================

  const name=page1.locator('#contentId').contentFrame().locator('#txtMaterial');
  const Estr= page1.locator('#contentId').contentFrame().locator('#txtRate');
  const classdrp= page1.locator('#contentId').contentFrame().locator('#ddlMaterialClass');
  const lead= page1.locator('#contentId').contentFrame().locator('#txtLTDays');
  const std= page1.locator('#contentId').contentFrame().locator('#txtStandardRate');
  const unit1= page1.locator('#contentId').contentFrame().locator('#ddlUnit');
  const unit2= page1.locator('#contentId').contentFrame().locator('#ddlUserUOM');
  const group= page1.locator('#contentId').contentFrame().locator('#ddlGroup');
  const Category= page1.locator('#contentId').contentFrame().locator('#ddlCategory');


    // ============================================================
    // CHECKBOXES
    // ============================================================
  const check=page1.locator('#contentId').contentFrame().locator('#chkCheckAll');


    // ============================================================
    // CREATE EACH PBS NODE
    // ============================================================

    for (let index = 13; index < records.length; index++) {

        const record = records[index];

   


        // Enter details for ROOT and all CHILD nodes
        await name.fill(record.matname);
        await std.fill(record.standard);
        await Estr.fill(record.estr);

        await lead.fill(record.leadt);
        await classdrp.selectOption(record.class);
        await unit1.selectOption(record.unit);
        await unit2.selectOption(record.unit);
        await Category.selectOption(record.category);
        await group.selectOption(record.group);


       await check.check();
       await save.click();
   

    }
          
        await page1.waitForTimeout(500);




})