import { expect, Page } from "@playwright/test";

export class IFramesPage
{

    readonly page: Page

    constructor(page:Page){
        this.page = page
    }

    async onIframesPage(){
        await this.page.getByText('Iframes').click()
        const onIframesPage = this.page.locator('h1')
        await expect(onIframesPage).toHaveText('Iframes')

        //Go back to Main Page
        await this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]').click()
    }
}