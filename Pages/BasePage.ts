import{Page} from '@playwright/test'

export class BasePage{
    static page : Page;

    static async openApplication(URL:string){
        await this.page.goto(URL);
        console.log("Application Opened")
    }

    static async waitforsometime(){
        await this.page.waitForTimeout(4000);
    }
}