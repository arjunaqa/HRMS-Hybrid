import {global} from './Global';

export class general extends global{


async openApplication(){
    await this.page.goto(this.url);
    console.log("Application is opened");
    
}
async login(){
await this.page.locator(this.textbox_username).fill(this.username);
    await this.page.locator(this.textbox_password).fill(this.password);
    await this.page.locator(this.button_login).click();
    await this.page.waitForTimeout(3000);
    console.log("Application loggedin successfully");
}

async menuPIM(){
    await this.page.locator(this.menu_PIM).hover();
    await this.page.waitForTimeout(3000);
    console.log("Mouse hovered successfully");
}

async addEmployee(){
    await this.page.locator(this.link_addEmployee).click();
    //await this.page.waitForTimeout(3000);
    console.log("Add Employee screen is displayed");
}

async EmpAdd_button(){
let frame=this.page.frameLocator(this.iframe_homepage);
await frame.locator(this.button_Add).click();
await frame.locator(this.textbox_LastName).fill(this.lastName);
await frame.locator(this.textbox_FirstName).fill(this.firstName);
await frame.locator(this.photo_file).setInputFiles(this.filepath);
await frame.locator(this.button_Save).click();
console.log("Employee added successfully");

}

async waitStatement(){

    await this.page.waitForTimeout(3000);
}

async logout(){
    await this.page.locator(this.button_Logout).click();
    console.log("Application logged out successfully");
    console.log("Code moved to GitHub");
}

}
