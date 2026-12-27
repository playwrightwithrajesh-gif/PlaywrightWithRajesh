const{test,expect}=require('@playwright/test');
const { log } = require('node:console');
test('Google Test',async function({page}) {
   await page.goto('https://www.google.com');
    const url=await page.url();
    console.log(url);
    expect(page).toHaveTitle('Yahoo')
    
    
})