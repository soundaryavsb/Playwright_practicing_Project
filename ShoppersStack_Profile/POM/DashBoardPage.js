class DashBoardPage{
    constructor(page){
        this.HomeLoginButton=page.getByRole('button',{name:'Login'});
    }
}
export default DashBoardPage;