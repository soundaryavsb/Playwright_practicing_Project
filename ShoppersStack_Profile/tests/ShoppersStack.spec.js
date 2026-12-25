import test, { expect } from "@playwright/test"

test("shopper stack profile update",async({page})=>{
    await page.goto("https://shoppersstack.com/");
    let HomeLoginButton=page.getByRole('button',{name:'Login'});
    await HomeLoginButton.click();

    //Login Page
    let emailTextBox=page.getByRole('textbox',{name:'Email'});
    await emailTextBox.fill("soya37jansi@gmail.com");
    let passwordTextBox=page.getByRole('textbox',{name:'Password'});
    await passwordTextBox.fill("Admin@123");
    let loginPageLoginButton=page.getByRole('button',{name:'Login'});
    await loginPageLoginButton.click();
    
    //Home Page
    let accountSettingButton=page.locator("//button[@aria-label='Account settings']");
    await accountSettingButton.click();
    let myProfileText=page.locator("//li[text()='My Profile']");
    await myProfileText.click();
    let helpCenterLink=page.getByRole('link',{name:'Help Center'});
    await helpCenterLink.click(); 

    //Help Page
    let avatarImageButton=page.getByRole('tab',{name:'AVATAR IMAGES'});
    await avatarImageButton.click();
    let avatarDownloadImage2=page.locator("//img[@alt='avatar 2']/following-sibling::a");
    
    //My Profile Page

    await page.waitForTimeout(3000);
})