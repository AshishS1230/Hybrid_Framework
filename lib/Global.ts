//All test data  and Objects and elements
import{Page} from '@playwright/test';

export class global{
    constructor(public page:Page){
        this.page=page;
    }
    //Test data:-
    public URL:string= "https://ctcorphyd.com/SureshIT/login.php";
    public Login_Name : string = "sureshit";
    public Password : string   = "sureshit";
    public Last_name : string  = "Kuchake";
    public First_name: string  = "Ashish";

    //objects and elements

    public txtbox_loginname = "//input[@name='txtUserName']";
    public txtbox_password = "//input[@name='txtPassword']";
    public Login_button = "//input[@name='Submit']";
    public Logout_button = "//a[text()='Logout']";
    public frame_empinfo = "//iframe[@id='rightMenu']";
    public Add_employeeButton = "//input[@value='Add']";
    public last_namelocator = "//input[@id='txtEmpLastName']";
    public first_nameLocator = "//input[@id='txtEmpFirstName']";
    public save_btn = "//input[@id='btnEdit']";
    public search_forTxt ="//input[@id='loc_name']";
    public search_emplBtn = "//input[@value='Search']";
    public search_filter_drpdwn ="//select[@name='loc_code']";
    public Select_chkbox = "//input[@name='chkLocID[]']";
    public delete_btn = "//input[@value='Delete']";
    public Edit_emplBtn = "//input[@id='btnEditPers']";
    public Middlename_txtbox = "//input[@id='txtEmpMiddleName']";
    public Edit_saveBtn = "//input[@id='btnEditPers']";

}