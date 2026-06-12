import { BasePage } from "./BasePage";

export class logoutpage extends BasePage{

    //Locators
    private static logout_btn="//a[text()='Logout']";

    //method

    static async logout(){

        await this.page.locator(this.logout_btn).click();
        console.log("logout completed");
    }


}