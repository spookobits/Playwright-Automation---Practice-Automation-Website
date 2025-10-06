import {test} from '@playwright/test'
import { CalendarPage } from '../Page-Object/CalendarPage'

test.beforeEach(async({page}) => {
    await page.goto('/')
})

test('Selecting a Date in Calendars Page', async ({page}) => {

    const onCalendarPage = new CalendarPage (page)
    await onCalendarPage.selectingADateMonthAndYear()
    await onCalendarPage.selectingFutureDateMonthAndYearUsingMonthYearPicker()
    await onCalendarPage.selectingPreviousDateMonthAndYearUsingMonthYearPicker()
    await onCalendarPage.selectingFutureDateAndMonthUsingNextButton()
})