import { expect, Page } from "@playwright/test";

export class TablesPage{

    readonly page: Page

    constructor(page:Page){
        this.page = page
    }

    async onTablesPage(){

        await this.page.getByText('Tables').click()
        const onTablesPage = this.page.locator('h1')
        await expect(onTablesPage).toHaveText('Tables')

        //Go back to Main Page
        await this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]').click()
    }
}