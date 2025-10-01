import { expect, Page } from "@playwright/test";

export class SpinnersPage
{

    readonly page: Page

    constructor(page:Page){
        this.page = page
    }

    async onSpinnersPage(){
        await this.page.getByText('Spinners').click()
        const onspinnersPage = this.page.locator('h1')
        await expect(onspinnersPage).toHaveText('Spinners')

        //Go back to Main Page
        await this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]').click()
    }
}