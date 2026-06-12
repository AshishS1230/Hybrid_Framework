import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class verification extends BasePage{
    //Methods
    static async Verify(EXP_title:string){
        await expect(this.page).toHaveTitle(EXP_title);
        console.log("Page title verification completed");

    }
}