class HelpPage{
    constructor(page){
        this.avatarImageButton=page.getByRole('tab',{name:'AVATAR IMAGES'});
        this.avatarDownloadImage1=page.locator("//img[@alt='avatar 2']/following-sibling::a");
    }
}
export default HelpPage;