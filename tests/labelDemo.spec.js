import { test } from '@playwright/test';
import { faker } from '@faker-js/faker';


test('label using handling the applications', async ( { page } ) => {
    const email = faker.internet.email(); 
    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    //await page.locator('').fill(name);

    await page.getByPlaceholder('Password').fill("Testuser@2025")
    await page.locator('[name="email"]').fill(email);
    await page.getByLabel('Check me out if you Love IceCreams!').check();
    await page.getByLabel('Gender').selectOption('Female');
    await page.getByLabel('Employed').check();
    await page.getByRole('button',{name:"Submit"}).click();
    await page.getByText('Success! The Form has been submitted successfully!.').isVisible();
    await page.getByRole('link', { name:'Shop' }).click();
    await page.locator('app-card').filter( { hasText: 'Nokia Edge' } ).getByRole('button').click();

})
