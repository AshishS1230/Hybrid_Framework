import{test} from '@playwright/test'
import { general } from '../lib/General'

test('Employee_search', async({page})=>{

    const gen1 = new general(page);

    await gen1.openApplication();
    await gen1.LogintoApp();
    await gen1.searchEmployee();
    await gen1.wait();
    await gen1.LogoutApp();
})