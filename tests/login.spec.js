const {test,expect}=require("@playwright/test");

test("Login Test",async({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    await page.getByPlaceholder("Username").type("Admin",{delay:100});
    await page.getByPlaceholder("Password").type("admin123",{delay:100});
    await page.locator("button[type='submit']").click();

    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")
    await page.locator("//img[@class='oxd-userdropdown-img']").click();

    await page.locator("//a[normalize-space()='Logout']").click();
    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    expect(100).toBe(100);



})