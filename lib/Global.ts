import {Page} from '@playwright/test';

import path from 'path';

export class global{

constructor(public page:Page){

}

/*******************TestData************************** */

public url="https://ctcorphyd.com/SureshIT/login.php";
public username="sureshit";
public password="sureshit";
public filepath=path.resolve(__dirname,'./Test Data/desert.jpg');
public lastName="Suresh";
public firstName="Hyderabad";

/************************Elements/Objects**************************** */

public textbox_username="//input[@name='txtUserName']";
public textbox_password="//input[@name='txtPassword']";
public button_login="//input[@value='Login']";
public iframe_homepage="//iframe[@id='rightMenu']";
public button_Add="//input[@value='Add']";
public textbox_FirstName="//input[@name='txtEmpFirstName']";
public textbox_LastName="//input[@name='txtEmpLastName']";
public photo_file="//input[@id='photofile']";
public button_Save="//input[@value='Save']";

public menu_PIM="//span[text()='PIM']";
public link_addEmployee="//span[text()='Add Employee']";


public button_Logout="//a[text()='Logout']";



}
