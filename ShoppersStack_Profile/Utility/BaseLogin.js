import LoginPage from "../POM/LoginPage";
import loginData from "../Data Driven/loginData.json"
export async function login(page){
    let loginPageObj=new LoginPage(page);
    await loginPageObj.emailTextBox.fill(loginData.userName);
    await loginPageObj.passwordTextBox.fill(loginData.password);
    await loginPageObj.loginPageLoginButton.click();
}
