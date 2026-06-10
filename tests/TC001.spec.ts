import{test} from '@playwright/test';
import { general } from '../lib/General';

test('TC1_Login_Logout' , async({page})=>{
    //--Test steps
    const gen =new general(page);
    await gen.openApplication();
    await gen.LogintoApp();
    await gen.wait();
    await gen.LogoutApp();
})