export class DashboardPage{

    constructor(page){
this.page = page;
this.header = page.locator("h6");
this.adminMenu = page.goto("//span[text()='Admin']")
this.pimMenu = page.locator("//span[text()='PIM']")
    }
async gotoAdmin(){
    await this.adminMenu.click();
}
 async gotoPIM(){
    await this.pimMenu.click();
 }


    }
