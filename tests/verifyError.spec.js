const {test,expect}=require("@playwright/test");
test("Login Test",async({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    await page.getByPlaceholder("Username").type("Admin",{delay:100});
    await page.getByPlaceholder("Password").type("admin124",{delay:100});
    await page.locator("button[type='submit']").click();
    
    const errorMsg=await page.locator("//p[@class='oxd-text oxd-text--p oxd-alert-content-text']").textContent();
    expect(errorMsg.includes("error")).toBeTruthy();
    console.log(errorMsg);
    expect(errorMsg==="Invalid credentials");

    


})