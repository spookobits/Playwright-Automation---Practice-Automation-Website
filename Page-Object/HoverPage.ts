import { expect, Page } from "@playwright/test";

export class HoverPage
{

    readonly page: Page

    constructor(page:Page){
        this.page = page
    }

    async onHoverPage(){
        await this.page.getByText('Hover').click()
        const onhoverPage = this.page.locator('h1')
        await expect(onhoverPage).toHaveText('Hover')

        //Go back to Main Page
        await this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]').click()
    }
}