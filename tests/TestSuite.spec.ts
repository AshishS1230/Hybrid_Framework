import{test} from '@playwright/test'
import { general } from '../lib/General'

test.describe('test suite for smoke test' , async()=>{

    test('TC1_Login_Logout' , async({page})=>{
    //--Test steps
    const gen =new general(page);
    await gen.openApplication();
    await gen.LogintoApp();
    await gen.wait();
    await gen.LogoutApp();
})
test('add Employee' , async({page})=>{

    const gen =new general(page);
    await gen.openApplication();
    await gen.LogintoApp();
    await gen.addnewEmployee();
    
    await gen.LogoutApp(); 

})
test('Employee_search', async({page})=>{

    const gen1 = new general(page);

    await gen1.openApplication();
    await gen1.LogintoApp();
    await gen1.searchEmployee();
    await gen1.wait();
    await gen1.LogoutApp();
})

})