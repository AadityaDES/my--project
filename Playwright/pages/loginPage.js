export class LoginPage{
    //Constructor

    //Page parameter receives the playwright page fixture from test file
    constructor(page ){
        //Stores page object

        this.page = page ;
        //this page stores the recieved page object
        //we can use this.page through the class
        //it allow us to interact with the browser page

        this.usernameInput = page.locator('//input[@name="username"]')
        this.usernameInput = page.locator('//input[@name="password"]');
        this.loginButton = page.locator('//button[@type="submit"]');
    }
    //Create a Navigation method

    async enterAppUrl(){
    await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    }

    //Create a login method

    async login (username,password){
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}