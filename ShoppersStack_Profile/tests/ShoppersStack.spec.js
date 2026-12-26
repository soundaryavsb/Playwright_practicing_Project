import test, { expect } from "@playwright/test"
import { log } from "node:console";
import path from "node:path";
import DashBoardPage from "../POM/DashBoardPage";
import LoginPage from "../POM/LoginPage";
import HomePage from "../POM/HomePage";
import ProfilePage from "../POM/ProfilePage";
import HelpPage from "../POM/HelpPage";
import loginData from "../Data Driven/loginData.json"

test("shopper stack profile update",async({page})=>{

    let dashBoardPageObj=new DashBoardPage(page);
    await page.goto(loginData.url);
    await dashBoardPageObj.HomeLoginButton.click();

    //Login Page
    let loginPageObj=new LoginPage(page);
    await loginPageObj.emailTextBox.fill(loginData.userName);
    await loginPageObj.passwordTextBox.fill(loginData.password);
    await loginPageObj.loginPageLoginButton.click();
    
    //Home Page
    let homePageObj=new HomePage(page);
    await homePageObj.helpCenterLink.click(); 

    //Help Page
    let helpPageObj=new HelpPage(page);
    await helpPageObj.avatarImageButton.click();
    
    // await avatarDownloadImage2.click();
    //Download
    let [downloadAll]=await Promise.all([
        page.waitForEvent('download'),
        helpPageObj.avatarDownloadImage1.click()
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
    await homePageObj.accountSettingButton.click();
    await homePageObj.myProfileText.click();
    
    //My Profile Page
    let profilePageObj=new ProfilePage(page);
    await profilePageObj.uploadPhoto.click();
    await profilePageObj.chooseFile.setInputFiles(ImagePath);
    await profilePageObj.uploadButton.click();

    await page.waitForTimeout(3000);
})