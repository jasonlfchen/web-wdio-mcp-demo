import { $$ } from '@wdio/globals'
import Page from './page.js';

/**
 * McDonald's home page
 */
export class HomePage extends Page {
    /**
     * define selectors using getter methods
     */
    private get btnOurMenu () {
        return $$('button=Our Menu');
    }

    /**
     * open the "Our Menu" dropdown in the header
     */
    public async clickOurMenu () {
        await (await this.firstDisplayed('"Our Menu" button', this.btnOurMenu)).click();
    }

    /**
     * overwrite specific options to adapt it to page object
     */
    public open () {
        return super.open('/');
    }
}
