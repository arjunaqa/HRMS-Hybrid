import {test} from '@playwright/test';
import {general} from '../lib/General';

test('FrameworkTest',async({page})=>{

    let obj=new general(page);
   await obj.openApplication();
    await obj.login();
   await obj.menuPIM();
   await obj.addEmployee();
   await obj.logout();


});