import { $$ } from '@wdio/globals'
import Page from './page.js';

/**
 * McDonald's full menu page
 */
export class MenuPage extends Page {
    /**
     * define selectors using getter methods
     */
    private get linkHomeAloneMeal () {
        return $$('a=The Home Alone Meal');
    }

    private get itemHomeAloneMealSausageMcMuffinWithEgg () {
        return $$('*=The Home Alone Meal – Sausage McMuffin® with Egg');
    }

    /**
     * click "The Home Alone Meal" link in the menu
     */
    public async clickHomeAloneMeal () {
        await (await this.firstDisplayed('"The Home Alone Meal" link', this.linkHomeAloneMeal)).click();
    }

    /**
     * the item that must be available once the Home Alone Meal is selected
     */
    public homeAloneMealSausageMcMuffinWithEgg () {
        return this.firstDisplayed(
            '"The Home Alone Meal – Sausage McMuffin® with Egg" item',
            this.itemHomeAloneMealSausageMcMuffinWithEgg
        );
    }
}
