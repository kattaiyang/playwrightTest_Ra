import {page, test, request, expect} from '@playwright/test';
const loginPayload = { userEmail: "Ocie.Halvorson17@gmail.com", userPassword: "Testuser@2025" }
const orderData = {orders: [{country: "Cuba", productOrderedId: "67a8dde5c0d3e6622a297cc8"}]}
let token;
let orderId;

test.beforeAll( async( ) =>{
    const apiContext = await request.newContext()
    const loginResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login',
        { data: loginPayload }
    )
    console.log("checking the login response ",loginResponse);
    expect(loginResponse.ok()).toBeTruthy();
    const loginResponsejson = await loginResponse.json();
    token = loginResponsejson.token;
    console.log(token);

    const orderResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/order/create-order',
        { 
        data: orderData , 
        headers: { 
            'Authorization' : token,
            'Content-Type': 'application/json'
         },
        })
    expect(orderResponse.ok()).toBeTruthy();
    const orderResponseJson = await orderResponse.json();
    console.log("Order response value", orderResponseJson)
    orderId = orderResponseJson.orders[0];
})


test('Log into application and ording the prodcut', async( { page } ) => {

    page.addInitScript(value  => {
        window.localStorage.setItem('token', value)
    }, token );

    await page.goto('https://rahulshettyacademy.com/client/');
    await page.getByRole('button',{name:"ORDERS"}).click();
    await page.locator('tbody tr').first().waitFor();
    const rows = await page.locator('tbody tr');
    console.log(await rows.count());
    console.log("order id", orderId);

   
    for(let i =0; i < await rows.count(); ++i){
      const rowOrderId = await rows.nth(i).locator('th').textContent();
        console.log("row Order id", await rows.nth(i).locator('th').textContent());;
      if( orderId.includes(rowOrderId) ){
        await rows.nth(i).locator('button').first().click();
        break;
      } 
    }
    //await page.pause();
    const verifyOrderId = await page.locator(".col-text").textContent();
    expect(orderId.includes(verifyOrderId)).toBeTruthy();

})
