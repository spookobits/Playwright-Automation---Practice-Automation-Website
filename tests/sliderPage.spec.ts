import {test} from '@playwright/test'
import { SliderPage } from '../Page-Object/SliderPage'

test.beforeEach(async ({page}) => {
    await page.goto('/')
})

test('Slider Clicking a given area of the Element', async ({page}) => {

    const onSliderPage = new SliderPage (page)
    await onSliderPage.onSliderPageClickGivenAreaOfTheElement()

})