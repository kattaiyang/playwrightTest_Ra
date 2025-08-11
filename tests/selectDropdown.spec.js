import { ar } from '@faker-js/faker';
import { expect, test } from '@playwright/test'

test('handling the dropdown', async( { page } ) =>
{
    const documentLink = page.locator('a[href*="documents-request"]');
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await page.locator('[id="username"]').fill('rahulshettyacademy');
    await page.locator('[id="password"]').fill('learning');
    await page.locator(".radiotextsty").last().click();
    //await page.pause();
    await page.locator('#okayBtn').click();
    //await page.locator('[data-style="btn-info"]').selectOption( { value: 'stud' } );
    await page.locator('[data-style="btn-info"]').selectOption( { vale: 'consult'} );
    
    console.log(await page.locator(".radiotextsty").last().isChecked());
    await expect( page.locator('.radiotextsty').last()).toBeChecked();
    await page.locator('#terms').click();
    //await page.locator('#terms').check();
    await expect(page.locator('#terms').isChecked()).toBeTruthy();
    //await page.locator('#terms').uncheck();
   //await page.pause();
    await page.locator('#signInBtn').click();
   // await expect(documentLink).toHaveAttribute('class','blinkingText');
})

test('child window Handling', async({ browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const documentLink = page.locator('a[href*="documents-request"]');
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const [newPage] = await Promise.all([

        context.waitForEvent('page'),
        documentLink.click()
    ])
    
    const text = await newPage.locator('.red').textContent();
    console.log(text);
    const arrayText = text.split("@");
    const domain = arrayText[1].split(' ')[0];
    console.log(domain);
    await newPage.close();
    await page.locator('[id="username"]').fill(domain);
    await page.locator('[id="password"]').fill('learning');
    //await page.pause()
});