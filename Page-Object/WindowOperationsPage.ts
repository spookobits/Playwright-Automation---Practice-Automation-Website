import { expect, Page } from "@playwright/test";

export class WindowOperationsPage{

    readonly page: Page

    constructor(page:Page){
        this.page = page
    }

    async onWindowOperationsPage(){
        await this.page.getByText('Window Operations').click()
        const onwindowOperationPage = this.page.locator('h1')
        await expect(onwindowOperationPage).toHaveText('Window Operations')

        //Go back to Main Page
        await this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]').click()
    }
}