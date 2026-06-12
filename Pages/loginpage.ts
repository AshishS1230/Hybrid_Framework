import { BasePage } from "./BasePage";

export class loginpage extends BasePage{
    //Locators
    private static username_txtbox = "//input[@name='txtUserName']";
    private static password_txtbox = "//input[@name='txtPassword']";
    private static login_btn="//input[@name='Submit']";

    static async logintoapp(username:string,password:string){

        await this.page.locator(this.username_txtbox).fill(username);
        await this.page.locator(this.password_txtbox).fill(password);
        await this.page.locator(this.login_btn).click();
        console.log("Login Completed");

    }

}