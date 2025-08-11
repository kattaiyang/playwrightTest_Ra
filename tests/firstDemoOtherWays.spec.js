import { expect, test } from '@playwright/test'
import { faker } from '@faker-js/faker';

const email = faker.internet.email();
//const phoneNo = faker.phone.number('##########');

test('Register the Rahul shetty application form', async( { page } ) => {

    await page.goto('https://rahulshettyacademy.com/client/#/auth/register');
    await page.getByPlaceholder('First Name').fill('TestUser');
    await page.getByPlaceholder('Last Name').fill('QEngineer');
    //await page.locator('#userEmail').fill('Testuser@gmail.com');
    await page.locator('#userEmail').fill(email);
    console.log(email);
    await page.getByPlaceholder('enter your number').fill('9843240132');
    // await page.getByPlaceholder('enter your number').fill(phoneNo);
    await page.locator('[formcontrolname="occupation"]').selectOption('Engineer');
    await page.locator('[value="Male"]').click();
    await page.locator('[placeholder="Passsword"]').fill('Testuser@2025');
    await page.getByPlaceholder('Confirm Passsword').fill('Testuser@2025');
    await page.locator('//input[@type="checkbox"]').click();
    await page.locator('[value="Register"]').scrollIntoViewIfNeeded();
    await page.locator('[value="Register"]').click();    
//})

//test('Login into the Application', async( { page } ) => {
    await page.getByRole('button', {name: 'Login' }).click();
    await page.getByPlaceholder('email@example.com').fill(email);
    await page.getByPlaceholder('enter your passsword').fill('Testuser@2025');
    await page.locator('[name="login"]').click(); 
    //await page.waitForLoadState('networkidle');
    await page.locator('.card-body b').last().waitFor();
    const productHeader = await page.locator('.card-body b').allTextContents();
    console.log(productHeader);
    const productDetails = await page.locator('.card-body');
    const count = await productDetails.count();
    const productName = 'ZARA COAT 3';
    
    /*for(let i =0; i < count ; ++i){
        console.log(await productDetails.nth(i).locator('b').textContent() === productName)
        if ( await productDetails.nth(i).locator('b').textContent() === productName)
        {
            await productDetails.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }*/
    
    await page.locator('.card-body').filter({ hasText: "ZARA COAT 3"}).getByRole('button',{name:"Add To Cart"}).click();
    await page.getByRole('listitem').getByRole('button',{name:"cart"}).click();
    await page.locator('[routerlink*="cart"]').click();
    await page.locator('div li').first().waitFor();

    //const cartVisible = page.locator('h3:has-text("ZARA COAT 3")');
    //await cartVisible.isVisible();
    //expect(cartVisible).toBeTruthy();
    await expect(page.getByText("ZARA COAT 3")).toBeVisible();
    //await page.locator("text=Checkout").click();
    await page.getByRole('button',{name:'Checkout'}).click();
    await page.getByPlaceholder('Select Country').pressSequentially('ind', { delay:100 });
    //await page.locator("[placeholder*=Country]").pressSequentially('ind', {delay:100});
    //const dropdown = page.locator('.ta-results');
    await page.getByRole('button', { name:"India" }).nth(1).click();
    /*await dropdown.waitFor();
    const dropdownValueCount = await dropdown.locator('button').count();
    console.log(dropdownValueCount);

    for(let i =0; i < dropdownValueCount; ++i ){
        
        const value = await dropdown.locator('button').nth(i).textContent();
        if (value === " India")
            
        {
            await dropdown.locator('button').nth(i).click();
            break;
        }
    }
    */
   // const emailBox = page.locator('.user__name [type="text"]').first().textContent();
    
   
   // await expect(page.locator('.user__name [type="text"]').first()).toHaveText(email);

    
   // await page.locator('text=Place Order ').click();
    //await expect(page.locator('.hero-primary')).toHaveText(" Thankyou for the order. ");
    await page.getByText("PLACE ORDER").click();
    await expect(page.getByText(" Thankyou for the order. ")).toBeVisible();

    const orderId = await page.locator('.em-spacer-1 .ng-star-inserted').textContent();
    await page.getByRole('button',{name:"ORDERS"}).click();
    //await page.locator('button[routerlink*="myorders"]').click();

    await page.locator('tbody tr').waitFor();
    const rows = await page.locator('tbody tr');
   // await page.pause();
    console.log(await rows.count());
    console.log("order id", orderId);
   
    for(let i =0; i < await rows.count(); ++i){
      const rowOrderId = await rows.nth(i).locator('th').textContent();
        console.log("row Order id", await rows.nth(i).locator('th').textContent());;
      //await page.pause();
      if( orderId.includes(rowOrderId) ){
        //await page.pause();
        await rows.nth(i).locator('button').first().click();

        break;
      } 
    }
    const verifyOrderId = await page.locator(".col-text").textContent();
    expect(orderId.includes(verifyOrderId)).toBeTruthy();

})



