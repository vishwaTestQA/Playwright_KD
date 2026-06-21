import test, { expect } from "@playwright/test";

export class CommonKeywords {
    constructor(page) {
        this.page = page
    }

    async navigate(url) {
        await this.page.goto(url);
    }

    async enterText(locator,value) {
        await this.page.locator(locator).fill(value);
    }

    async click(locator) {
        await this.page.locator(locator).click();
    }

    async verifyText(locator, expected) {
      await expect(this.page.locator(locator)).toContainText(expected)
    }

    async addProductToCart(locator, data){
        const [d1, d2] = data.split(',')
        console.log("all locs", await this.page.locator(locator).filter((ele) => ele.textContent === d1));
        console.log(d1, d2)
        await this.page.locator(locator)
        .filter({hasText: d1})
        .getByRole("button", {
            name: d2
        }).click();
    }

    async verifyProductsInCart(locator, data){
        const expectedProducts = data.split(',').map(itm => itm.trim())
        const actualProducts = await this.page.locator(locator).allTextContents()
        console.log(actualProducts)
        expect(actualProducts).toEqual(expect.arrayContaining(expectedProducts));
    }

    async screenshot(name, tcId, stepNo) {
    const fileName = `${tcId}_${stepNo}_${name}_${Date.now()}.png`;
    const path = `reports/screenshots/${fileName}`;
    await this.page.screenshot({path, fullPage: true});
    await test.info().attach(
        name,
        {
            path,
            contentType: "image/png"
        }
    );
}
}
   

 // .getByText(d2).click();
    //    .find((ele) => ele.textContent === d1)