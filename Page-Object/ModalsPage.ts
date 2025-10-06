import { expect, Page } from "@playwright/test";
import { Sign } from "crypto";

export class ModalsPage{

    readonly page: Page

    constructor(page:Page){
        this.page = page
    }

    async onModalsPage(){
        await this.page.getByText('Modals').click()
        const onModalsPage = this.page.locator('h1')
        await expect(onModalsPage).toHaveText('Modals')

        //Go back to Main Page
        await this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]').click()

    }

    async onModalPageClickSimpleModal(){

        await this.page.getByText('Modals').click()

        //Click to see Simple Modal
        await this.page.getByRole('button',{name: 'Simple Modal'}).click()
        
        this.page.on('dialog', SimpleModal => {
            const simplModalPopUpTitle = this.page.locator('#popmake-1318').locator('.pum-title')
            expect(simplModalPopUpTitle).toHaveText('Simple Modal')
            const simpleModaPopUpContent = this.page.locator('#popmake-1318').locator('.pum-content')
            expect(simpleModaPopUpContent).toHaveText("Hi, I’m a simple modal.")
        })

        //Close the Simple Modal
            const closeSimpleModal = this.page.locator('#popmake-1318').getByRole('button',{name:'Close'})
            await closeSimpleModal.click()

        //Go back to Main Page
        await this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]').click()
    }

    async onModalPageClickFormModal(){

        await this.page.getByText('Modals').click()

        //Click to see Form Modal
        await this.page.getByRole('button',{name: 'Form Modal'}).click()

        this.page.on('dialog', FormModal => {
            const formModalTitle = this.page.locator('#popmake-674').locator('.pum-title')
            expect(formModalTitle).toHaveText('Modal Containing A Form')
        })

        //Close the Form Modal
        const closeFormModal = this.page.locator('#popmake-674').getByRole('button',{name: 'Close'})
        await closeFormModal.click()

        //Go back to Main Page
        await this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]').click()
    }

    async onModalPageClickFormModalFillTheFormAndSubmit(){
        
        await this.page.getByText('Modals').click()

        //Click to see Form Modal
        await this.page.getByRole('button',{name: 'Form Modal'}).click()

        this.page.on('dialog', FormModal => {
            const formModalTitle = this.page.locator('#popmake-674').locator('.pum-title')
            expect(formModalTitle).toHaveText('Modal Containing A Form')
        })

        //Fill the Form
        const formModalName = this.page.locator('#popmake-674').getByRole('textbox',{name: 'Name'})
        await formModalName.fill('Tester Test')

        const formModalEmail = this.page.locator('#popmake-674').getByRole('textbox',{name: 'Email'})
        await formModalEmail.fill('testingtest@test.com')

        const formModalMessage = this.page.locator('#popmake-674').getByRole('textbox',{name: 'Message'})
        await formModalMessage.fill('This is a form modal test.')

        //Click the Submit button
        const formModalSubmitButton = this.page.locator('#popmake-674').getByRole('button',{name: 'Submit'})
        await formModalSubmitButton.click()
        await this.page.waitForTimeout(2000)

        const formModalMessageSentMessage = this.page.locator('#popmake-674').locator('#contact-form-success-header')
        expect(formModalMessageSentMessage).toHaveText('Your message has been sent')

        await this.page.getByText('Name:').isVisible()
        await this.page.getByText('Tester Test').isVisible()
        await this.page.getByText('Email:').isVisible()
        await this.page.getByText('testingtest@test.com').isVisible()
        await this.page.getByText('Message:').isVisible()
        await this.page.getByText('This is a form modal test.').nth(0).isVisible()

        //Click Go back Button
        const GoBackButton = this.page.locator('#popmake-674').getByRole('button',{name: 'Go back'})
        await GoBackButton.click()
        await this.page.waitForTimeout(1000)

        //Message has been cleared
        const formModalNameContextValue = this.page.locator('#popmake-674').locator('div[class="field-value"]').nth(0)
        const formModalEmailContextValue = this.page.locator('#popmake-674').locator('div').locator('.field-value').nth(1)
        const formModalMessageContextValue = this.page.locator('#popmake-674').locator('div').locator('.field-value').nth(2)

        expect(formModalMessageSentMessage).toHaveText('Your message has been sent')
        expect(formModalNameContextValue).toBeHidden()
        expect(formModalEmailContextValue).toBeHidden()
        expect(formModalMessageContextValue).toBeHidden()

        //All fields are emtpy
        expect(formModalName).toBeEmpty()
        expect(formModalEmail).toBeEmpty()
        expect(formModalMessage).toBeEmpty()

        //Close the Form Modal
        const closeFormModal = this.page.locator('#popmake-674').getByRole('button',{name: 'Close'})
        await closeFormModal.click()

        //Go back to Main Page
        await this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]').click()
    }
}