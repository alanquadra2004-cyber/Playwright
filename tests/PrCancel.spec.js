import { test, expect } from '@playwright/test';
import ExcelJS from 'exceljs';
import fs from 'node:fs';
import AdmZip from 'adm-zip';
import { XMLParser } from 'fast-xml-parser';


test('test', async ({ page }) => {
  await page.goto('http://192.163.10.12/Core4QA/QuadraLogin.aspx');
  await page.getByRole('textbox', { name: 'User Name' }).fill('Administrator');
  await page.getByRole('textbox', { name: 'Password' }).fill('a');
  await page.locator('#ddlCompany').selectOption('Grand Builders');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Log In' }).click();
  const page1 = await page1Promise;
  await page1.getByTitle('Purchase & Inventory').click();
  await page1.locator('#spanHeading62').click();
  await page1.locator('#SubMenu62').getByText('Purchase Request', { exact: true }).click();
  await page1.getByRole('link', { name: 'Purchase Request Cancellation' }).click();
  await page1.locator('#contentId').contentFrame().locator('#ddlProject').selectOption('2');
  await page1.locator('#contentId').contentFrame().locator('#ddlBlock').selectOption('GB001');


 await page1.locator('#contentId').contentFrame().getByRole('link', { name: 'PR/40' }).click();

   const textContent2_3 = (await page1.frameLocator().locator('#gvwPRAutomatic > tbody > tr:nth-child(2) > td:nth-child(3)').textContent()).trim();
   const textContent2_6 = (await page1.frameLocator().locator('#gvwPRAutomatic > tbody > tr:nth-child(2) > td:nth-child(6)').textContent()).trim();
   console.log("textContent2_3 : ",textContent2_3);
   console.log("textContent2_6 : ",textContent2_6);

   const textContent3_2 = (await page1.frameLocator().locator('#gvwPRAutomatic > tbody > tr:nth-child(3) > td:nth-child(2)').textContent()).trim();
   const textContent3_5 = (await page1.frameLocator().locator('#gvwPRAutomatic > tbody > tr:nth-child(3) > td:nth-child(5)').textContent()).trim();
   console.log("textContent3_2 : ",textContent3_2);
   console.log("textContent3_5 : ",textContent3_5);


   const textContent4_3 = (await page1.frameLocator().locator('#gvwPRAutomatic > tbody > tr:nth-child(4) > td:nth-child(3)').textContent()).trim();
   const textContent4_6 = (await page1.frameLocator().locator('#gvwPRAutomatic > tbody > tr:nth-child(4) > td:nth-child(6)').textContent()).trim();
   console.log("textContent4_3 : ",textContent4_3);
   console.log("textContent4_6 : ",textContent4_6);


   const textContent5_2 = (await page1.frameLocator().locator('#gvwPRAutomatic > tbody > tr:nth-child(5) > td:nth-child(2)').textContent()).trim();
   const textContent5_5 = (await page1.frameLocator().locator('#gvwPRAutomatic > tbody > tr:nth-child(5) > td:nth-child(5)').textContent()).trim();
    console.log("textContent5_2 : ",textContent5_2);
    console.log("textContent5_5 : ",textContent5_5);


   const textContent6_3 = (await page1.frameLocator().locator('#gvwPRAutomatic > tbody > tr:nth-child(6) > td:nth-child(3)').textContent()).trim();
   const textContent6_6 = (await page1.frameLocator().locator('#gvwPRAutomatic > tbody > tr:nth-child(6) > td:nth-child(6)').textContent()).trim();
   console.log("textContent6_3 : ",textContent6_3);
   console.log("textContent6_6 : ",textContent6_6);


   const textContent7_3 = (await page1.frameLocator().locator('#gvwPRAutomatic > tbody > tr:nth-child(7) > td:nth-child(2)').textContent()).trim();
   const textContent7_5 = (await page1.frameLocator().locator('#gvwPRAutomatic > tbody > tr:nth-child(7) > td:nth-child(5)').textContent()).trim();
   console.log("textContent7_3 : ",textContent7_3);
    console.log("textContent7_5 : ",textContent7_5);


  const textContent8_3 = (await page1.frameLocator().locator('#gvwPRAutomatic > tbody > tr:nth-child(8) > td:nth-child(3)').textContent()).trim();
  const textContent8_6 = (await page1.frameLocator().locator('#gvwPRAutomatic > tbody > tr:nth-child(8) > td:nth-child(6)').textContent()).trim();
  console.log("textContent8_3 : ",textContent8_3);
  console.log("textContent8_6 : ",textContent8_6);


  const textContent9_3 = (await page1.frameLocator().locator('#gvwPRAutomatic > tbody > tr:nth-child(9) > td:nth-child(2)').textContent()).trim();
  const textContent9_5 = (await page1.frameLocator().locator('#gvwPRAutomatic > tbody > tr:nth-child(9) > td:nth-child(5)').textContent()).trim();
  console.log("textContent9_3 : ",textContent9_3);
  console.log("textContent9_5 : ",textContent9_5);

  await page1.frameLocator().getByRole('checkbox', { name: 'Cancel' }).check();
  await page1.frameLocator().getByRole('checkbox', { name: 'Cancel' }).uncheck();
  await page1.locator('#contentId').contentFrame().locator('#popUpIframe').contentFrame().getByRole('button', { name: 'Finish' }).click();

  await page1.locator('#contentId').contentFrame().locator('#txtReasonForCancellation').click();
  await page1.locator('#contentId').contentFrame().locator('#txtReasonForCancellation').fill('q');
//   page1.once('dialog', dialog => {
//     console.log(`Dialog message: ${dialog.message()}`);
//     dialog.dismiss().catch(() => {});
//   });
//   await page1.locator('#contentId').contentFrame().getByRole('button', { name: 'Save' }).click();


  await page1.getByText('Reports').click();
  await page1.locator('#leftBarAnch156').click();
  await page1.locator('#contentId').contentFrame().locator('#ddlProject').selectOption('2');
  await page1.locator('#contentId').contentFrame().locator('#ddlBlock').selectOption('12');
  const downloadPromise = page1.waitForEvent('download');
  await page1.locator('#contentId').contentFrame().getByRole('button', { name: 'View' }).click();
let reportFrame;

await expect.poll(
  async () => {
    for (const frame of page1.frames()) {
      const button = frame.getByRole('button', {
        name: 'Download Excel',
      });

      if (await button.isVisible().catch(() => false)) {
        reportFrame = frame;
        return true;
      }
    }

    return false;
  },
  { timeout: 10_000 }
).toBe(true);

const downloadButton = reportFrame.getByRole('button', {
  name: 'Download Excel',
});

const [download] = await Promise.all([
  page1.waitForEvent('download'),
  downloadButton.click(),
]);




const filePath =
    'C:\\Users\\alan.b\\Downloads\\PurchaseRequestCancelledSummary.xlsx';

await download.saveAs(filePath);

  await page1.locator('#contentId').contentFrame().getByAltText('Submit').click();
  await page1.locator('#contentId').contentFrame().getByRole('radio', { name: 'Detailed' }).check();
  const download1Promise = page1.waitForEvent('download');
  await page1.locator('#contentId').contentFrame().getByRole('button', { name: 'View' }).click();

await expect.poll(
  async () => {
    for (const frame of page1.frames()) {
      const button = frame.getByRole('button', {
        name: 'Download Excel',
      });

      if (await button.isVisible().catch(() => false)) {
        reportFrame = frame;
        return true;
      }
    }

    return false;
  },
  { timeout: 10_000 }
).toBe(true);

const downloadButton1 = reportFrame.getByRole('button', {
  name: 'Download Excel',
});

const [download1] = await Promise.all([
  page1.waitForEvent('download'),
  downloadButton1.click(),
]);




const filePath1 =
    'C:\\Users\\alan.b\\Downloads\\PurchaseRequestCancelledDetailed.xlsx';

await download1.saveAs(filePath1);










});