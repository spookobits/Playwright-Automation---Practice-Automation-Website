import { expect, Page } from "@playwright/test";

export class ClickEventsPage
{

    readonly page: Page

    constructor(page:Page){
        this.page = page
    }

    async onClickEventsPage(){
        await this.page.getByText('Click Events').click()
        const onclickEventsPage = this.page.locator('h1')
        await expect(onclickEventsPage).toHaveText('Click Events')

        //Go back to Main Page
        await this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]').click()
    }
}