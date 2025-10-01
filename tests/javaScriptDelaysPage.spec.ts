import { test } from "@playwright/test";
import { JavaScriptDelaysPage } from "../Page-Object/JavaScriptDelaysPage";


test.beforeEach(async({page}) => {
    await page.goto('/')
    
})

test('Awaits for the text Liftoff to Appear', async ({page}) => {

    const onJavaScriptDelaysPage = new JavaScriptDelaysPage (page)
    await onJavaScriptDelaysPage.stayOnJavaScriptDelayPage()
    await onJavaScriptDelaysPage.startCountDownTimer()
    
})

test('Click the Start button twice', async ({page}) => {

    const onJavaScriptDelaysPage = new JavaScriptDelaysPage (page)
    await onJavaScriptDelaysPage.stayOnJavaScriptDelayPage()
    await onJavaScriptDelaysPage.clickCountDownTimerTwice()
    
})