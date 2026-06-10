//All reusable methods
import { global } from "./Global";

export class general extends global{

    //Open application
    public async openApplication(){

        await this.page.goto(this.URL);

    }

    //Login in to application

    public async LogintoApp(){

        await this.page.locator(this.txtbox_loginname).fill(this.Login_Name);
        await this.page.locator(this.txtbox_password).fill(this.Password);
        await this.page.locator(this.Login_button).click();
    }

    public async LogoutApp(){

        await this.page.locator(this.Logout_button).click();
    }

    public async wait(){
        await this.page.waitForTimeout(3000);
    }

    public async addnewEmployee(){

        const frame = this.page.frameLocator(this.frame_empinfo);
        await frame.locator(this.Add_employeeButton).click();
        await frame.locator(this.last_namelocator).fill(this.Last_name);
        await frame.locator(this.first_nameLocator).fill(this.First_name);
        await frame.locator(this.save_btn).click();
    }

    public async searchEmployee(){

        const frame = this.page.frameLocator("//iframe[@id='rightMenu']");
        await frame.locator(this.search_filter_drpdwn).selectOption({value:"1"});
        await frame.locator(this.search_forTxt).fill(this.First_name);
        await frame.locator(this.search_emplBtn).click();
        
    }
}