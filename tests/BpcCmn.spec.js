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
  await page1.locator('#LiHasSubMenu245 > span').click();
  await page1.locator('#ULSubMenu245 > li:nth-child(1) > a').click();

    await page1.locator('#contentId').contentFrame().locator('#chkBackDatedEntry').check();

    await page1.locator('#contentId').contentFrame().locator('#chkInvoiceNoDuplicateCheck').check();
      page1.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.accept().catch(() => {});
      });
      
    await page1.locator('#contentId').contentFrame().locator('#lbtnSCOk').click();

 

});