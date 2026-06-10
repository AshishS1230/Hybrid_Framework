import{test} from '@playwright/test';
import { general } from '../lib/General';

test('add Employee' , async({page})=>{

    const gen =new general(page);
    await gen.openApplication();
    await gen.LogintoApp();
    await gen.addnewEmployee();
    
    await gen.LogoutApp();
    

})