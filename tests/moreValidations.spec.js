import {test, expect} from '@playwright/test';

test('pop up validations', async({ page })=>{

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    //await page.goto('www.google.com');
    //await page.goBack();
    expect (await page.locator('#displayed-text')).toBeVisible();
    await page.locator('#hide-textbox').click();
    expect(await page.locator("#displayed-text")).toBeHidden();

    // handling Alerts.
  /*  page.on('dialog', async mydialog =>{
        //await expect(await mydialog.type()).toContain('alert');
        //await expect(await mydialog.message()).toContain('Hello , share this practice page and share your knowledge')
        mydialog.accept();
    })
    await page.locator('#alertbtn').click(); */

    page.on('dialog', async mydialogHandle => await mydialogHandle.accept());
    await page.locator('#confirmbtn').click();

    // Hover mouse
    await page.locator('#mousehover').hover();
    //await page.keyboard.press('ArrowDown');
    await page.getByRole('link', { name: 'Reload' }).click();
    const frameLocator = await page.frameLocator('#courses-iframe');
    await frameLocator.locator(" li a[href='lifetime-access']:visible").click();
    const subscriptionMsg = await frameLocator.locator('.text h2').textContent();
    console.log(subscriptionMsg);
    const subscriptionCount = subscriptionMsg.split(" ")[1];
    console.log(await subscriptionCount);
    await expect(subscriptionCount).toContain('13,522');




    

})