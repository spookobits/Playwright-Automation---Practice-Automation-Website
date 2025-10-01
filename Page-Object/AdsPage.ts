import { expect, Page } from "@playwright/test";

export class AdsPage
{

    readonly page: Page

    constructor(page:Page){
        this.page = page
    }

    async onAdsPage(){
        await this.page.getByText('Ads').click()
        const onadsPage = this.page.locator('h1')
        await expect(onadsPage).toHaveText('Ads')

        //Go back to Main Page
        await this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]').click()
    }
}