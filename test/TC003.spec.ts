import {test,chromium} from '@playwright/test';

test.describe('Test Suite',()=>{

    test('ManualTestcase',async({})=>{
    
        let url:string="https://ctcorphyd.com/SureshIT/login.php";
        let userName:string="sureshit";
        let password:string="sureshit";
        
        let browser=await chromium.launch();
        let context=await browser.newContext();
        let page=await context.newPage();
        console.log("Browser launched");
        await page.goto(url);
        await page.waitForTimeout(5000);
        console.log("Application opened");
        await page.locator("input[name='txtUserName']").fill(userName);
        await page.locator("input[name='txtPassword']").fill(password);
        console.log("Credentials enterd");
        await page.locator("//input[@value='Login']").click();
        console.log("Home page is displayed");
       await page.waitForTimeout(4000);
       //await page.locator("//input[@value='Add']").click();
       await page.frameLocator("//iframe[@id='rightMenu']").locator("//input[@value='Add']").click();
    console.log("Add employee screen is displayed");
       await page.waitForTimeout(4000);
       let frame=page.frameLocator("//iframe[@id='rightMenu']")
       await frame.locator("//input[@id='txtEmpFirstName']").fill("SURESH");
       await frame.locator("//input[@id='txtEmpLastName']").fill("Academy");
       await frame.locator("//input[@value='Save']").click();
    console.log("New Employee added successfully");
    //await frame.waitForTimeout(4000);
    page.getByRole('link',{name:'Logout'}).click();
    console.log("Application closed successfully");
    })

test('AlertTest',async({page})=>{

    page.on('dialog',async(dialog)=>{
       console.log(dialog.message());
        dialog.accept();
    })
 
await page.goto("https://ctcorphyd.com/SureshIT/login.php");
await page.waitForTimeout(3000);
console.log("Application is opened")
await page.locator("//input[@name='txtUserName']").fill("sureshit");
await page.waitForTimeout(3000);
await page.locator("//input[@value='Login']").click();
console.log("Login button is clicked");
await page.waitForTimeout(10000);
console.log("Alert is triggered");
//await page.waitForTimeout(5000);
console.log("Alert is handled successfully");
await page.locator("//input[@name='txtPassword']").fill("sureshit");
await page.locator("//input[@value='Login']").click();
await page.waitForTimeout(4000);
console.log("Home page is displayed");
await page.getByRole('link',{name:'Logout'}).click();
console.log("Application is closed successfully");


})


})
