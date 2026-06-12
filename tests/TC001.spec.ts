import { BasePage } from "../Pages/BasePage";
import { loginpage } from "../Pages/Loginpage";
import { logoutpage } from "../Pages/logoutpage";
import { verification } from "../Pages/verifyPage";
import{test} from '@playwright/test';
import { Expect } from "@playwright/test";

test('login functionality test', async({page})=>{

    //assigning page reference to BasePage
    BasePage.page=page;
    await BasePage.openApplication("https://ctcorphyd.com/SureshIT/login.php");
    await loginpage.logintoapp("sureshit","sureshit");
    await BasePage.waitforsometime();
    await verification.Verify("SureshIT");
    await logoutpage.logout();

})