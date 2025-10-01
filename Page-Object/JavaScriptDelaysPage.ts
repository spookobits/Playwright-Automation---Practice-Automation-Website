import { Page, expect } from "@playwright/test";
import { setTimeout } from "timers";

export class JavaScriptDelaysPage {

    private readonly page: Page
    constructor(page: Page){
        this.page = page
    }

    async onJavaScriptDelaysPage(){

            //Go to JavaScript Delays Page
            await this.page.getByText('JavaScript Delays').click()
            const JavaScriptDelaysPage = this.page.locator('h1')
            await expect(JavaScriptDelaysPage).toHaveText('JavaScript Delays')
        
            //Go back to Main Page
            await this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]').click()
    }

    async stayOnJavaScriptDelayPage(){
        await this.page.getByText('JavaScript Delays').click()
        const JavaScriptDelaysPage = this.page.locator('h1')
        await expect(JavaScriptDelaysPage).toHaveText('JavaScript Delays')
    }
    
    async startCountDownTimer(){

        const rocketImage = this.page.getByRole('img',{name: 'liftoff'})
        rocketImage.isVisible()

        const startCountDownButton = this.page.getByRole('button',{name:'Start'})
        await startCountDownButton.click()
        
        await this.page.waitForTimeout(10000)

        expect(this.page.getByText('Liftoff!',{exact:true}))
        await this.page.waitForTimeout(2000)
        rocketImage.isDisabled()

         //Go back to Main Page
        await this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]').click()

    }

    async clickCountDownTimerTwice(){

        const rocketImage = this.page.getByRole('img',{name: 'liftoff'})
        rocketImage.isVisible()

        const startCountDownButton = this.page.getByRole('button',{name:'Start'})
        await startCountDownButton.click()
        
        await this.page.waitForTimeout(10000)

        expect(this.page.getByText('Liftoff!',{exact:true}))
        await this.page.waitForTimeout(2000)
        rocketImage.isDisabled()

        await startCountDownButton.click()
        await this.page.waitForTimeout(2000)

        rocketImage.isVisible()

        await this.page.waitForTimeout(10000)
        expect(this.page.getByText('Liftoff!',{exact:true}))
        await this.page.waitForTimeout(2000)
        rocketImage.isDisabled()
        
         //Go back to Main Page
        await this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]').click()

        await this.page.close()
    }
    
}