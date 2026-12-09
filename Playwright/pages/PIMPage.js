import {expect} from "@playwright/test";

export class PIMPage {

    constructor (page){
        this.page = page;

this.pageHeader = page.locator("oxd-text oxd-text--h6 oxd-topbar-header-breadcrumb-module")
    }

async verifyHeader(){

    await expect(this.pageHeader).toHaveText("PIM");

    }
}