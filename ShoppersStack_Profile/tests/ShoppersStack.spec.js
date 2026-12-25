import test, { expect } from "@playwright/test"
import { log } from "node:console";
import path from "node:path";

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
    let helpCenterLink=page.getByRole('link',{name:'Help Center'});
    await helpCenterLink.click(); 

    //Help Page
    let avatarImageButton=page.getByRole('tab',{name:'AVATAR IMAGES'});
    await avatarImageButton.click();
    let avatarDownloadImage1=page.locator("//img[@alt='avatar 2']/following-sibling::a");
    // await avatarDownloadImage2.click();
    //Download
    let [downloadAll]=await Promise.all([
        page.waitForEvent('download'),
        avatarDownloadImage1.click()
    ]);
    //Save
    const ImageName=downloadAll.suggestedFilename();
    let ImagePath=path.join(__dirname,`../Downloads/${ImageName}`);
    downloadAll.saveAs(ImagePath);
    console.log("ImageName: "+ImageName);
    console.log("__dirName: "+__dirname);
    console.log(`"Path: "../Downloads/${ImageName}`);
    console.log("downloadPath: "+ImagePath);
    
    //Home Page
    let accountSettingButton=page.locator("//button[@aria-label='Account settings']");
    await accountSettingButton.click();
    let myProfileText=page.locator("//li[text()='My Profile']");
    await myProfileText.click();
    
    //My Profile Page
    let uploadPhoto=page.getByRole('img',{name:'Upload photo'});
    await uploadPhoto.click();
    let chooseFile=page.locator("//input[@type='file']");
    await chooseFile.setInputFiles(ImagePath);
    let uploadButton=page.getByRole('button',{name:'upload'});
    await uploadButton.click();
    

    await page.waitForTimeout(3000);
})