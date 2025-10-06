import {test} from '@playwright/test'
import { ModalsPage } from '../Page-Object/ModalsPage'

test.beforeEach(async({page}) => {
    await page.goto('/')
})

test('Verify Simple Modal Pop Up', async({page}) => {

    const onModalPage = new ModalsPage(page)
    await onModalPage.onModalPageClickSimpleModal()

})

test('Verify Form Modal Pop Up', async ({page}) => {

    const onModalPage = new ModalsPage(page)
    await onModalPage.onModalPageClickFormModalFillTheFormAndSubmit()
})