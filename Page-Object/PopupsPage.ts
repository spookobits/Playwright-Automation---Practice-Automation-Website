import {expect, Page} from '@playwright/test'

export class PopupPage {

    readonly page: Page

    constructor(page:Page){
        this.page = page
    }

    async onPopupPage(){

        // On Popup page
        await this.page.getByText('Popups').click()
        const onPopUpPage = this.page.locator('h1')
        await expect(onPopUpPage).toHaveText('Popups')

        //Go back to main page
        await this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]').click()
    }

    async PopUpPageAlertPopUp(){

        const backtoHomePage = this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]')
        await this.page.getByText('Popups').click()
        
        // Alert Popup
        this.page.on('dialog',async alertPopUp => {
            expect(alertPopUp.message()).toEqual('Hi there, pal!')
            await alertPopUp.accept('OK')
        })

        //Click Alert PopUp
        await this.page.locator('.entry-content').getByRole('button',{name: "Alert Popup"}).click()

        //Go back to main page
        await backtoHomePage.click()
    }

    async PopUpPageConfirmPopUpStatusOK(){

        const backtoHomePage = this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]')
        await this.page.getByText('Popups').click()

        //Confirm Popup - Click OK
        this.page.on('dialog', async confirmPopupOK => {
            expect(confirmPopupOK.message()).toEqual('OK or Cancel, which will it be?')
            await confirmPopupOK.accept('OK')
        })

        //Click Confirm Pop Up
        await this.page.locator('.entry-content').getByRole('button',{name: "Confirm Popup"}).click()

        //Confirm Message
        await this.page.getByText('OK it is!').isVisible()

        //Go back to main page
        await backtoHomePage.click()
        

    }

    async PopUpPageConfirmPopUpStatusCancel(){

        const backtoHomePage = this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]')
        await this.page.getByText('Popups').click()

        //Confirm Popup - Click Cancel
        this.page.on('dialog', async confirmPopupCancel => {
            expect(confirmPopupCancel.message()).toEqual('OK or Cancel, which will it be?')
            await confirmPopupCancel.accept('Cancel')
        })
        
        //Click Confirm Pop Up
        await this.page.locator('.entry-content').getByRole('button',{name: "Confirm Popup"}).click()

        //Confirm Message
        await this.page.getByText('Cancel it is!').isVisible()

        //Go back to main page
        await backtoHomePage.click()
        
    }

    async PopUpPagePropmptPopupWithMessageOK(){
        
        const backtoHomePage = this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]')
        await this.page.getByText('Popups').click()

        //Prompt Popup
        this.page.on('dialog', async promptPopup => {
            expect(promptPopup.message()).toEqual("Hi there, what's your name?")
            await promptPopup.accept('Testing')
        })

        //Click Confirm Pop Up
        await this.page.locator('.entry-content').getByRole('button',{name: "Prompt Popup"}).click()

        //Confirm Message
        await this.page.getByText('Nice to meet you, Testing!').isVisible()

        //Go back to main page
        await backtoHomePage.click()

    }

    async PopUpPagePropmptPopupWithouMessageCancel(){
        
        const backtoHomePage = this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]')
        await this.page.getByText('Popups').click()

        //Prompt Popup
        this.page.on('dialog', async promptPopup => {
            expect(promptPopup.message()).toEqual("Hi there, what's your name?")
            await promptPopup.accept('Cancel')
        })

        //Click Confirm Pop Up
        await this.page.locator('.entry-content').getByRole('button',{name: "Prompt Popup"}).click()

        //Confirm Message
        await this.page.getByText('Fine, be that way...').isVisible()

        //Go back to main page
        await backtoHomePage.click()
    }

    async PopUpPageTooltipMessage(){

        const backtoHomePage = this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]')
        await this.page.getByText('Popups').click()

        //Click a << click me to see a tooltip >>
        await this.page.getByText('<< click me to see a tooltip').click()

        await this.page.getByText('Cool text').isVisible()
    }
}