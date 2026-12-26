class ProfilePage{
    constructor(page){
        this.uploadPhoto=page.getByRole('img',{name:'Upload photo'});
        this.chooseFile=page.locator("//input[@type='file']");
        this.uploadButton=page.getByRole('button',{name:'upload'});
    }
}
export default ProfilePage;