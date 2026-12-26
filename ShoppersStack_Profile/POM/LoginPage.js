class LoginPage{
    constructor(page){
        this.emailTextBox=page.getByRole('textbox',{name:'Email'});
        this.passwordTextBox=page.getByRole('textbox',{name:'Password'});
        this.loginPageLoginButton=page.getByRole('button',{name:'Login'});
    }
}
export default LoginPage;