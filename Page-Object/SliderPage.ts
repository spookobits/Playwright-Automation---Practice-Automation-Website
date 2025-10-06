import { expect, Page } from "@playwright/test";

export class SliderPage{

    readonly page: Page

    constructor(page:Page){
        this.page = page
    }

    async onSliderPage(){
        
        //On Slider Page
        await this.page.getByText('Sliders').click()
        const onSliderPage = this.page.locator('h1')
        await expect(onSliderPage).toHaveText('Slider')

        //Go back to Main Page
        await this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]').click()
    }

    async onSliderPageClickGivenAreaOfTheElement(){
        
        const backtoHomePage = this.page.locator('#header-affix-wrap').locator('a[href="https://practice-automation.com/"]')
        await this.page.getByText('Sliders').click()

        // //Simple fill the value 
        const fillSlider = this.page.locator('#slideMe')
        const currentValue = this.page.locator('.entry-content').locator('span[id="value"]')

        await this.page.getByText('Current value:').isVisible()
        await fillSlider.fill("10")
        expect(currentValue).toHaveText('10')

        await fillSlider.fill('55')
        expect(currentValue).toHaveText('55')

        await fillSlider.fill("96")
        expect(currentValue).toHaveText('96')

        //Mouse movement
        const mouseMovementSlider = this.page.locator('.entry-content').locator('.slider')
        const mouseSlider = await mouseMovementSlider.boundingBox()

        await this.page.mouse.move(mouseSlider.x + mouseSlider.width / 2, mouseSlider.y + mouseSlider.height / 2)
        await this.page.mouse.down()
        await this.page.mouse.move(mouseSlider.x + 55, mouseSlider.y)
        await this.page.mouse.up()
        expect(currentValue).toHaveText('4')

        await this.page.mouse.move(mouseSlider.x + mouseSlider.width / 2, mouseSlider.y + mouseSlider.height / 2)
        await this.page.mouse.down()
        await this.page.mouse.move(mouseSlider.x + 190, mouseSlider.y)
        await this.page.mouse.up()
        expect(currentValue).toHaveText('15')
    
    }
}