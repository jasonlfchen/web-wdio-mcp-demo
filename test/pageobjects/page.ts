import { $$, browser } from '@wdio/globals'

/**
* main page object containing all methods, selectors and functionality
* that is shared across all page objects
*/
export default class Page {
    /**
    * Opens a sub page of the page
    * @param path path of the sub page (e.g. /path/to/page.html)
    */
    public open (path: string) {
        return browser.url(path)
    }

    /**
    * Returns the first element of a locator that is visible on screen.
    * Used where the same link appears more than once (e.g. nav and footer).
    * @param name human-readable name used in the timeout message
    * @param locator readonly locator declared in the page object constructor
    */
    protected async firstDisplayed (name: string, locator: ReturnType<typeof $$>) {
        let found: WebdriverIO.Element | undefined
        await browser.waitUntil(async () => {
            for (const el of await locator) {
                if (await el.isDisplayed()) {
                    found = el
                    return true
                }
            }
            return false
        }, { timeoutMsg: `No visible element found for ${name}` })
        return found!
    }
}
