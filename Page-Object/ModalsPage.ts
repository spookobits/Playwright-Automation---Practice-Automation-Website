import { expect, Page } from "@playwright/test";

export class ModalsPage{

    readonly page: Page

    constructor(page:Page){
        this.page = page
    }

    async onModalsPage(){
        await this.page.getByText('Modals').click()
        const onModalsPage = this.page.locator('h1')
        await expect(onModalsPage).toHaveText('Modals')

        //Go back to Main Page
        await this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]').click()

    }
}