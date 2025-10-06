import { expect, Page } from "@playwright/test";

export class CalendarPage {

    readonly page: Page

    constructor(page:Page){
        this.page = page
    }

    async onCalendarsPage(){
        await this.page.getByText('Calendars').click()
        const onCalendarPage = this.page.locator('h1')
        await expect(onCalendarPage).toHaveText('Calendars')

        //Back to Main Page
        await this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]').click()
    }

    async selectingADateMonthAndYear(){
        
        await this.page.getByText('Calendars').click()
        const selectADate = this.page.getByRole('textbox',{name: 'You are currently inside the date picker, use the arrow keys to navigate between the dates. Use tab key to jump to more controls.'})
        await selectADate.click()
        
        
        await this.page.locator('.dp-below').locator('[data-date="1759446000000"]').click()
        //await this.page.getByRole('button',{name:'Fri Sep 19 2025Use the space key to select the date.'}).click()
        
        await this.page.getByRole('button',{name:'Submit'}).click()
        await this.page.waitForTimeout(2000)

        
        await this.page.getByRole('heading',{name: 'Your message has been sent'}).isVisible()
        
        await this.page.getByText('Select or enter a date:').isVisible()
        await this.page.getByText('2025-09-19').isVisible()

        // Back to Calendars Page
        await this.page.locator('.contact-form-submission').getByRole('button',{name:'Go back'}).click()

        //Back to Main Page
        await this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]').click()
    }

    async selectingFutureDateMonthAndYearUsingMonthYearPicker(){

        await this.page.getByText('Calendars').click()
        const selectADate = this.page.getByRole('textbox',{name: 'You are currently inside the date picker, use the arrow keys to navigate between the dates. Use tab key to jump to more controls.'})
        await selectADate.click()

        const MonthPicker = this.page.locator('.dp-below').locator('.dp-cal-month')
        await MonthPicker.click()
        await this.page.getByRole('button',{name: 'January'}).click()

        const YearPicker = this.page.locator('.dp-below').locator('.dp-cal-year')
        await YearPicker.click()
        await this.page.getByRole('button',{name:'2027'}).click()

        await this.page.getByRole('button',{name: 'Wed Jan 27 2027Use the space key to select the date.'}).click()

        await this.page.getByRole('button',{name:'Submit'}).click()
        await this.page.waitForTimeout(2000)

        
        await this.page.getByRole('heading',{name: 'Your message has been sent'}).isVisible()
        
        await this.page.getByText('Select or enter a date:').isVisible()
        await this.page.getByText('2027-01-27').isVisible()

        // Back to Calendars Page
        await this.page.locator('.contact-form-submission').getByRole('button',{name:'Go back'}).click()

        //Back to Main Page
        await this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]').click()

    }

    async selectingPreviousDateMonthAndYearUsingMonthYearPicker(){

        await this.page.getByText('Calendars').click()
        const selectADate = this.page.getByRole('textbox',{name: 'You are currently inside the date picker, use the arrow keys to navigate between the dates. Use tab key to jump to more controls.'})
        await selectADate.click()

        const MonthPicker = this.page.locator('.dp-below').locator('.dp-cal-month')
        await MonthPicker.click()
        await this.page.getByRole('button',{name: 'May'}).click()

        const YearPicker = this.page.locator('.dp-below').locator('.dp-cal-year')
        await YearPicker.click()
        await this.page.getByRole('button',{name:'2019'}).click()

        await this.page.getByRole('button',{name: 'Sun May 19 2019Use the space key to select the date.'}).click()

        await this.page.getByRole('button',{name:'Submit'}).click()
        await this.page.waitForTimeout(2000)

        
        await this.page.getByRole('heading',{name: 'Your message has been sent'}).isVisible()
        
        await this.page.getByText('Select or enter a date:').isVisible()
        await this.page.getByText('2019-05-19').isVisible()

        // Back to Calendars Page
        await this.page.locator('.contact-form-submission').getByRole('button',{name:'Go back'}).click()

        //Back to Main Page
        await this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]').click()
    }

    async selectingFutureDateAndMonthUsingNextButton(){

        await this.page.getByText('Calendars').click()
        const selectADate = this.page.getByRole('textbox',{name: 'You are currently inside the date picker, use the arrow keys to navigate between the dates. Use tab key to jump to more controls.'})
        await selectADate.click()

        const MonthPicker = this.page.locator('.dp-below').locator('.dp-cal-month')
        await MonthPicker.click()
        await this.page.getByRole('button',{name: 'April'}).click()

        const YearPicker = this.page.locator('.dp-below').locator('.dp-cal-year')
        await YearPicker.click()
        await this.page.getByRole('button',{name:'2027'}).click() 

        const NextArrowButton = this.page.locator('.dp-below').locator('.dp-next')
        await NextArrowButton.click()
        
        await this.page.getByRole('button',{name: 'Wed May 19 2027Use the space key to select the date.'}).click()

        await this.page.getByRole('button',{name:'Submit'}).click()
        await this.page.waitForTimeout(2000)

        await this.page.getByRole('heading',{name: 'Your message has been sent'}).isVisible()
        
        await this.page.getByText('Select or enter a date:').isVisible()
        await this.page.getByText('2027-05-19').isVisible()

        // Back to Calendars Page
        await this.page.locator('.contact-form-submission').getByRole('button',{name:'Go back'}).click()

        //Back to Main Page
        await this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]').click()

    }
}