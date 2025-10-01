import { expect, Page } from "@playwright/test";

export class BrokenImagesPage
{

    readonly page: Page

    constructor(page:Page){
        this.page = page
    }

    async onBrokenImagesPage(){
        await this.page.getByText('Broken Images').click()
        const onBrokenImagesPage = this.page.locator('h1')
        await expect(onBrokenImagesPage).toHaveText('Broken Images')

        //Go back to Main Page
        await this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]').click()
    }
}