import test, { expect } from "@playwright/test"
import path from "node:path";
import DashBoardPage from "../POM/DashBoardPage";
import HomePage from "../POM/HomePage";
import ProfilePage from "../POM/ProfilePage";
import HelpPage from "../POM/HelpPage";
import loginData from "../Data Driven/loginData.json"
import {login} from "../Utility/BaseLogin";

test("shopper stack profile update",async({page})=>{

    let dashBoardPageObj=new DashBoardPage(page);
    await page.goto(loginData.url);
    await dashBoardPageObj.HomeLoginButton.click();

    //Login Page
    let BeforeLoginPage=path.join(__dirname,"../ScreenShot/BeforeLoginPage.png");
    // let BeforeLoginPage="D:/visual Studio Code WorkSpace/vs playwright practice/ShoppersStack_Profile/ScreenShot/BeforeLoginPage.png";
    await page.screenshot({path:BeforeLoginPage});
    login(page);
    //Home Page
    let homePageObj=new HomePage(page);
    let BeforeHelpCenterPath=path.join(__dirname,"../ScreenShot/BeforeHelpCenterLink.png");
    await page.screenshot({path:BeforeHelpCenterPath});
    await homePageObj.helpCenterLink.click(); 
    let AfterHelpCenterPath=path.join(__dirname,"../ScreenShot/AfterHelpCenterLink.png");
    await page.screenshot({path:AfterHelpCenterPath});
    console.log(BeforeHelpCenterPath);
    console.log(AfterHelpCenterPath);
    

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