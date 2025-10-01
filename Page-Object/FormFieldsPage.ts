import {Page, expect} from '@playwright/test'

export class FormsFieldsPage{

    private readonly page : Page

    constructor(page: Page){
        this.page = page
    }

    async onFormFieldsPage(){
        
        const backToHomePage = this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]')
        const gotoFormFieldPage = this.page.getByText('Form Fields')
        
        //Go to Form Fields Page
        await gotoFormFieldPage.click()
        const onTheFormsFieldsPage = this.page.locator('h1')
        await expect(onTheFormsFieldsPage).toHaveText('Form Fields')
        
        //Go back to Main Page
        await backToHomePage.click()
    }

    async stayOnFormFieldsPage(){

        const gotoFormFieldPage = this.page.getByText('Form Fields')

        //Go to Form Fields Page
        await gotoFormFieldPage.click()
        const onTheFormsFieldsPage = this.page.locator('h1')
        await expect(onTheFormsFieldsPage).toHaveText('Form Fields')
    }

   /**
    * 
    * @param name : Input a Name
    * @param password : Input a password
    * @param email : Input an Email
    * @param message : Input a message
    */
    async fillOutTheFormInFormsFieldsPage(name: string, password: string, email: string, message:string){
        
        const backToHomePage = this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]')
        const gotoFormFieldPage = this.page.getByText('Form Fields')
        const onTheFormsFieldsPage = this.page.locator('h1')

        //Go to Form Fields Page
        await gotoFormFieldPage.click()
        await expect(onTheFormsFieldsPage).toHaveText('Form Fields')

        //Input Name and password
        const inputName = this.page.locator('#feedbackForm').locator('[id="name-input"]')
        const inputPassword = this.page.locator('#feedbackForm').locator('[type="password"]')
        await inputName.fill(name)
        await inputPassword.fill(password)
        

        //Checkbox Favorite drink
        const checkFavDrinkWater = this.page.getByRole('checkbox',{name: 'Water'})
        await checkFavDrinkWater.check()
        expect(checkFavDrinkWater).toBeTruthy()

        //RadioButton Favorite Color
        const FavoriteColorRed = this.page.getByRole('radio',{name: 'Red'})
        await FavoriteColorRed.click()
        expect(FavoriteColorRed).toBeTruthy()

        //Dropdown Do you like automation
        const dropdownDoYouLikeAutomation = this.page.locator('#feedbackForm').locator('[name="automation"]')
        await dropdownDoYouLikeAutomation.selectOption('Yes')

        //Automation Tools assertion
        await this.page.getByText('Selenium').isVisible()
        await this.page.getByText('Playwright').isVisible()
        await this.page.getByText('Cypress').last().isVisible()
        await this.page.getByText('Appium').isVisible()
        await this.page.getByText('Katalon Studio').isVisible()

        //Input Email
        const inputEmail = this.page.locator('#feedbackForm').locator('[name="email"]')
        await inputEmail.fill(email)
        

        //Input Message
        const inputMessage = this.page.locator('#feedbackForm').locator('[name="message"]')
        await inputMessage.fill(message)

        //back to Home Page
        await backToHomePage.click()

        
    }

    async fillOutTheFormInFormsFieldsPageCheckedAllBoxes(name: string, password: string, email: string, message:string){
        
        const backToHomePage = this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]')
        const gotoFormFieldPage = this.page.getByText('Form Fields')
        const onTheFormsFieldsPage = this.page.locator('h1')

        //Go to Form Fields Page
        await gotoFormFieldPage.click()
        await expect(onTheFormsFieldsPage).toHaveText('Form Fields')

        //Input Name and password
        const inputName = this.page.locator('#feedbackForm').locator('[id="name-input"]')
        const inputPassword = this.page.locator('#feedbackForm').locator('[type="password"]')
        await inputName.fill(name)
        await inputPassword.fill(password)
        

        //Check All Checkboxes Favorite
        const checkFavDrinkWater = this.page.getByRole('checkbox',{name: "Water"})
        const checkFavDrinkMilk = this.page.getByRole('checkbox',{name: "Milk"})
        const checkFavDrinkCofee = this.page.getByRole('checkbox',{name: "Coffee"})
        const checkFavDrinkWine = this.page.getByRole('checkbox',{name: "Wine"})
        const checkFavDrinkCtrlAltDelight = this.page.getByRole('checkbox',{name: "Ctrl-Alt-Delight"})
        
        await checkFavDrinkWater.check()
        expect(checkFavDrinkWater).toBeTruthy()
        await checkFavDrinkMilk.check()
        expect(checkFavDrinkMilk).toBeTruthy()
        await checkFavDrinkCofee.check()
        expect(checkFavDrinkCofee).toBeTruthy()
        await checkFavDrinkWine.check()
        expect(checkFavDrinkWine).toBeTruthy()
        await checkFavDrinkCtrlAltDelight.check()
        expect(checkFavDrinkCtrlAltDelight).toBeTruthy()

        
        //RadioButton Favorite Color
        const FavoriteColorRed = this.page.getByRole('radio',{name: 'Red'})
        await FavoriteColorRed.click()
        expect(FavoriteColorRed).toBeTruthy()

        //Dropdown Do you like automation
        const dropdownDoYouLikeAutomation = this.page.locator('#feedbackForm').locator('[name="automation"]')
        await dropdownDoYouLikeAutomation.selectOption('Yes')

        //Automation Tools assertion
        await this.page.getByText('Selenium').isVisible()
        await this.page.getByText('Playwright').isVisible()
        await this.page.getByText('Cypress').last().isVisible()
        await this.page.getByText('Appium').isVisible()
        await this.page.getByText('Katalon Studio').isVisible()

        //Input Email
        const inputEmail = this.page.locator('#feedbackForm').locator('[name="email"]')
        await inputEmail.fill(email)
        

        //Input Message
        const inputMessage = this.page.locator('#feedbackForm').locator('[name="message"]')
        await inputMessage.fill(message)

        //back to Home Page
        await backToHomePage.click()
        
    }

    async fillOutTheFormAndClickSubmit(name: string, password: string, email: string, message:string){
        
        const backToHomePage = this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]')
        const gotoFormFieldPage = this.page.getByText('Form Fields')
        const onTheFormsFieldsPage = this.page.locator('h1')

        //Go to Form Fields Page
        await gotoFormFieldPage.click()
        await expect(onTheFormsFieldsPage).toHaveText('Form Fields')

        //Input Name and password
        const inputName = this.page.locator('#feedbackForm').locator('[id="name-input"]')
        const inputPassword = this.page.locator('#feedbackForm').locator('[type="password"]')
        await inputName.fill(name)
        await inputPassword.fill(password)
        

        //Checkbox Favorite drink
        const checkFavDrinkWater = this.page.getByRole('checkbox',{name: 'Water'})
        await checkFavDrinkWater.check()
        expect(checkFavDrinkWater).toBeTruthy()

        //RadioButton Favorite Color
        const FavoriteColorRed = this.page.getByRole('radio',{name: 'Red'})
        await FavoriteColorRed.click()
        expect(FavoriteColorRed).toBeTruthy()

        //Dropdown Do you like automation
        const dropdownDoYouLikeAutomation = this.page.locator('#feedbackForm').locator('[name="automation"]')
        await dropdownDoYouLikeAutomation.selectOption('Yes')

        //Automation Tools assertion
        await this.page.getByText('Selenium').isVisible()
        await this.page.getByText('Playwright').isVisible()
        await this.page.getByText('Cypress').last().isVisible()
        await this.page.getByText('Appium').isVisible()
        await this.page.getByText('Katalon Studio').isVisible()

        //Input Email
        const inputEmail = this.page.locator('#feedbackForm').locator('[name="email"]')
        await inputEmail.fill(email)
        

        //Input Message
        const inputMessage = this.page.locator('#feedbackForm').locator('[name="message"]')
        await inputMessage.fill(message)

        //Click Submit
        const Submitbutton = this.page.locator('#feedbackForm').getByRole('button',{name:'Submit'})
        await Submitbutton.click()

        //Pop message will appear but cannot inspect and to quit the pop message just press enter
        await this.page.keyboard.press('Enter')

        //Assertion all fields are empty
        expect(inputName).toBeEmpty()
        expect(inputPassword).toBeEmpty()
        expect(checkFavDrinkWater).not.toBeChecked()
        expect(FavoriteColorRed).not.toBeChecked()
        expect(dropdownDoYouLikeAutomation).toHaveValue('')
        expect(inputEmail).toBeEmpty()
        expect(inputMessage).toBeEmpty()

        //back to Home Page
        await backToHomePage.click()
        await this.page.close()
    }
}