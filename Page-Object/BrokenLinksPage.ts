import { expect, Page } from "@playwright/test";

export class BrokenLinksPage
{

    readonly page: Page

    constructor(page:Page){
        this.page = page
    }

    async onBrokenLinksPage(){
        await this.page.getByText('Broken Links').click()
        const onBrokenLinksPage = this.page.locator('h1')
        await expect(onBrokenLinksPage).toHaveText('Broken Links')

        //Go back to Main Page
        await this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]').click()
    }
}