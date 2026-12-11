import { expect } from '@wdio/globals'
import { HomePage } from '../pageobjects/home.page.js'
import { MenuPage } from '../pageobjects/menu.page.js'

describe('McDonald\'s Home Alone Meal', () => {
    it('should show the Home Alone Meal item on the menu', async () => {
        const homePage = new HomePage()
        const menuPage = new MenuPage()

        await homePage.open()

        await homePage.clickOurMenu()
        await menuPage.clickHomeAloneMeal()

        await expect(await menuPage.homeAloneMealSausageMcMuffinWithEgg()).toBeDisplayed()
    })
})
