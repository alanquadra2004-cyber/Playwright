import { test, expect } from '@playwright/test';

 
test('test', async ({ page }) => {
  await page.goto('http://192.163.10.12/Core4QA/QuadraLogin.aspx');
  await page.getByRole('textbox', { name: 'User Name' }).fill('administrator');
  await page.locator('#ddlCompany').selectOption('1');
  await page.getByRole('textbox', { name: 'Password' }).fill('a');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Log In' }).click();
  const page1 = await page1Promise;
  await page1.getByTitle('Basic Data').click();
  await page1.getByText('Business Policy Configuration').click();
  await page1.getByRole('listitem', { name: 'Business Policy Configuration' }).getByText('Common', { exact: true }).click();
  await page1.getByRole('link', { name: 'Integration Date Settings' }).click();



  await page1.locator('#contentId').contentFrame().locator('#gvwModule_ctl03_qdpIntegrationDate_Text1').fill('01/Dec/2026');
  await page1.locator('#contentId').contentFrame().locator('#gvwModule_ctl04_qdpIntegrationDate_Text1').fill('01/Dec/2026');
  await page1.locator('#contentId').contentFrame().locator('#gvwModule_ctl05_qdpIntegrationDate_Text1').fill('01/Dec/2026');
  await page1.locator('#contentId').contentFrame().locator('#gvwModule_ctl13_qdpIntegrationDate_Text1').fill('01/Dec/2026');
  await page1.locator('#contentId').contentFrame().locator('#gvwModule_ctl16_qdpIntegrationDate_Text1').fill('01/Dec/2026');

      page1.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.accept().catch(() => {});
      });
         await page1.locator('#contentId').contentFrame().getByRole('button', { name: 'Save' }).click();


 

});