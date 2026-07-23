import {test} from '@playwright/test';

import {general} from '../lib/General';

test("AddNewEmployeeTest",async({page})=>{

    let obj1=new general(page);
   await obj1.openApplication();
   await obj1.waitStatement();
    await obj1.login();
    await obj1.waitStatement();
    await obj1.EmpAdd_button();
    await obj1.waitStatement();
    await obj1.logout();
})
