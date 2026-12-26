class HomePage{
    constructor(page){
        this.helpCenterLink=page.getByRole('link',{name:'Help Center'});
        this.accountSettingButton=page.locator("//button[@aria-label='Account settings']");
        this.myProfileText=page.locator("//li[text()='My Profile']");
    }
}
export default HomePage;