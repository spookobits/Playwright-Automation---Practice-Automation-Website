import { expect, Page } from "@playwright/test";

export class GesturesPage
{

    readonly page: Page

    constructor(page:Page){
        this.page = page
    }

    async onGesturesPage(){
        await this.page.getByText('Gestures').click()
        const ongesturesPage = this.page.locator('h1')
        await expect(ongesturesPage).toHaveText('Gestures')

        //Go back to Main Page
        await this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]').click()
    }
}