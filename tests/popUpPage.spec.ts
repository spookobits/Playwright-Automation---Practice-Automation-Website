import {test} from '@playwright/test'
import { PopupPage } from '../Page-Object/PopupsPage'

test.beforeEach(async ({page}) => {
    await page.goto('/')
})

test('Handling different kinds of Popups - Alert PopUp', async ({page}) => {

    const onPopUpPage = new PopupPage (page)
    await onPopUpPage.PopUpPageAlertPopUp()
    
})

test('Handling different kinds of Popups - Confirm PopUp OK', async ({page}) => {

    const onPopUpPage = new PopupPage (page)
    await onPopUpPage.PopUpPageConfirmPopUpStatusOK()
})

test('Handling different kinds of Popups - Confirm PopUp Cancel', async ({page}) => {

    const onPopUpPage = new PopupPage (page)
    await onPopUpPage.PopUpPageConfirmPopUpStatusCancel()
})

test('Handling different kinds of Popups - Prompt Popup with Message', async ({page}) => {

    const onPopUpPage = new PopupPage (page)
    await onPopUpPage.PopUpPagePropmptPopupWithMessageOK()
})

test('Handling different kinds of Popups - cancel Prompt Popup', async ({page}) => {

    const onPopUpPage = new PopupPage (page)
    await onPopUpPage.PopUpPageConfirmPopUpStatusCancel()
})

test('Handling different kinds of Popups - Tooltip', async ({page}) => {

    const onPopUpPage = new PopupPage (page)
    await onPopUpPage.PopUpPageTooltipMessage()
})