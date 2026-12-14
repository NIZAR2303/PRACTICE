import {test,expect} from '@playwright/test'

test('drop down tesr',async({page})=>{

await page.goto("https://www.playwrightautomation.com/practice.html?utm_source=chatgpt.com#section-dropdowns")
const contry= page.getByTestId('dropdown-country')

await contry.selectOption("canada");

await expect(contry).toHaveValue("canada")

})

test("Searchable custom drop down",async({page})=>{

await page.goto("https://www.playwrightautomation.com/practice.html?utm_source=chatgpt.com#section-dropdowns")

const language=page.getByTestId('searchable-dropdown-input')

await language.fill("playwright Java")
await expect(language).toHaveValue("playwright Java")

})