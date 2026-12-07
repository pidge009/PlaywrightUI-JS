import { Given, When, Then } from '@cucumber/cucumber'
import { expect } from '@playwright/test'


Given('we are logged to Ecommerce Apllication with {string} and {string}', async function (username, password) {
    const loginPage = this.poManager.getLoginPage()
    await loginPage.goTo()
    await loginPage.validLogin(username, password)
})

When('Add {string} to cart', async function (productName) {
    const dashboardPage = this.poManager.getDashboardPage()
    await dashboardPage.searchProductAddCart(productName)
    await dashboardPage.navigateToCart()
})

Then('Verify {string} is present in the cart', async function (productName) {
    const cartPage = this.poManager.getCartPage()
    await cartPage.VerifyProductIsDisplayed(productName)
    await cartPage.Checkout()
})

When('we enter all valid details and place the order', async function () {
    const ordersReviewPage = this.poManager.getOrdersReviewPage()
    await ordersReviewPage.searchCountryAndSelect("ind", "India")
    this.orderId = await ordersReviewPage.SubmitAndGetOrderId()
    console.log(this.orderId)
})

Then('Verify the order is present in the orderHistory', async function () {
    const dashboardPage = this.poManager.getDashboardPage()
    await dashboardPage.navigateToOrders()
    const ordersHistoryPage = this.poManager.getOrdersHistoryPage()
    await ordersHistoryPage.searchOrderAndSelect(this.orderId)
    expect(this.orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy()
})
