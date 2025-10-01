import { expect, Page } from "@playwright/test";

export class FileDownloadPage
{

    readonly page: Page

    constructor(page:Page){
        this.page = page
    }

    async onFileDownloadPage(){
        await this.page.getByText('File Download').click()
        const onfileDownloadPage = this.page.locator('h1')
        await expect(onfileDownloadPage).toHaveText('File Download')

        //Go back to Main Page
        await this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]').click()
    }
}