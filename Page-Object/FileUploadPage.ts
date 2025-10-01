import { expect, Page } from "@playwright/test";

export class FileUploadPage
{

    readonly page: Page

    constructor(page:Page){
        this.page = page
    }

    async onFileUploadPage(){
        await this.page.getByText('File Upload').click()
        const onfileUploadPage = this.page.locator('h1')
        await expect(onfileUploadPage).toHaveText('File Upload')

        //Go back to Main Page
        await this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]').click()
    }
}