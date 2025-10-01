import {test,expect} from '@playwright/test'
import { FormsFieldsPage } from '../Page-Object/FormFieldsPage'
import {faker} from '@faker-js/faker'


test.beforeEach(async ({page}) => {
    await page.goto('/')
})

test('Filling Input field using Faker (random), selecting one checkbox, radio button and dropdown', async({page}) => {
    
    const randomName = faker.person.fullName()
    const randomPassword = faker.internet.password()
    const randomEmail = faker.internet.email()
    const randomMessage = faker.word.words()
    
    const onFormFieldsPage = new FormsFieldsPage (page)
    await onFormFieldsPage.fillOutTheFormInFormsFieldsPage(randomName,randomPassword,randomEmail,randomMessage)
    
})

test('Fill Input field with Assertions, selecting all checkboxes, select a radio button and dropdown', async ({page}) => {

    const randomName = faker.person.fullName()
    const randomPassword = faker.internet.password()
    const randomEmail = faker.internet.email()
    const randomMessage = faker.word.words()
   
    const onFormFieldsPage = new FormsFieldsPage(page)
    await onFormFieldsPage.fillOutTheFormInFormsFieldsPageCheckedAllBoxes(randomName,randomPassword,randomEmail,randomMessage)

})

test('Fill the forms and click Submit', async ({page}) => {
    const randomName = faker.person.fullName()
    const randomPassword = faker.internet.password()
    const randomEmail = faker.internet.email()
    const randomMessage = faker.word.words()

    const onFormFieldsPage = new FormsFieldsPage(page)
    await onFormFieldsPage.fillOutTheFormAndClickSubmit(randomName,randomPassword,randomEmail,randomMessage)
})