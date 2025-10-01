import { expect, Page } from "@playwright/test";

export class AccordionsPage
{

    readonly page: Page

    constructor(page:Page){
        this.page = page
    }

    async onAccordionsPage(){
        await this.page.getByText('Accordions').click()
        const onAccordionsPage = this.page.locator('h1')
        await expect(onAccordionsPage).toHaveText('Accordions')

        //Go back to Main Page
        await this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]').click()
    }
}