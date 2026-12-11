# Test Plan: Home Alone Meal

**Target:** https://www.mcdonalds.com/
**Date:** 2026-12-10

## Overview
A visitor on the McDonald's US home page opens the "Our Menu" dropdown, selects "The Home Alone Meal", and should see the meal's item "The Home Alone Meal – Sausage McMuffin® with Egg" listed as available. This plan was written after the implementation in `test/specs/homeAloneMeal.e2e.ts`, so it documents existing behaviour rather than driving it.

## Preconditions
- The McDonald's US site (https://www.mcdonalds.com/) is reachable from the test machine.
- No login or account is needed.
- The browser starts with no saved cookie or consent state.
- The window is wide enough for the desktop header (the default Chrome window in `wdio.conf.ts`).

## Scenarios

### Scenario 1.1 — Home Alone Meal item is available from the Our Menu dropdown
- **Priority:** P0
- **Tags:** @smoke
- **Preconditions:** Home page is open and no menu is expanded.
- **Steps:**
  1. Open the home page — expected: the header shows an "Our Menu" button.
  2. Click "Our Menu" — expected: the dropdown expands and lists "The Home Alone Meal".
  3. Click "The Home Alone Meal" — expected: the browser goes to the Home Alone Meal page (`/us/en-us/full-menu/home-alone-meal.html`).
  4. Look for the item — expected: "The Home Alone Meal – Sausage McMuffin® with Egg" is displayed.
- **Assertions:**
  - The item "The Home Alone Meal – Sausage McMuffin® with Egg" is displayed (`toBeDisplayed`). This is the only assertion in the current spec.
- **Edge cases considered:**
  - "The Home Alone Meal" appears several times on the page (header dropdown, body, footer). The page object uses the first *visible* match, so hidden duplicates are ignored.
  - The item name includes an en dash (–) and a registered mark (®). The locator must match them exactly.
  - The dropdown is closed until "Our Menu" is clicked. Clicking the link without opening the dropdown is not a valid path.

## Not covered (and why)
- **URL after navigation (step 3):** described above but not asserted in the spec. Adding a URL check would close this gap.
- **Other menu items and meals:** only the Home Alone Meal is in scope.
- **Prices, nutrition, and availability by location:** these vary by region and change often, so they are not checked.
- **Mobile and tablet layouts:** the header may differ on small screens. Only the default desktop window is covered.
- **Cookie or consent banners:** the spec does not dismiss any banner. The test passed without one, but a banner that covers the header could break it.
- **Negative paths:** the site has no input that can fail in this flow.
