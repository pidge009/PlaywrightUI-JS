import { test } from '@playwright/test'
import { APiUtils } from '../utils/APiUtils'
import { request } from '@playwright/test'
import { BASE_URL, API_BASE_URL, PASSWORD } from './env.js'


const loginPayLoad = { userEmail: 'testpidge@outlook.com', userPassword: PASSWORD }
const orderPayLoad = {
  orders: [{ country: 'India', productOrderedId: '6960eac0c941646b7a8b3e68' }]
}

export const customtest = test.extend({
  authenticatedPage: async ({ browser }, use) => {
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto(BASE_URL)
    await page.locator('#userEmail').fill('testpidge@outlook.com')
    await page.locator('#userPassword').fill(PASSWORD)
    await page.locator("[value='Login']").click()
    await page.waitForLoadState('networkidle')

    await use(page)
    //tear down
    //close dbconnections
    await context.close()

  },

  createOrder: async ({ }, use) => {
    //Login API
    const apiContext = await request.newContext()
    const loginResponse = await apiContext.post(`${API_BASE_URL}/ecom/auth/login`,
      {
        data: loginPayLoad
      })//200,201,
    const loginResponseJson = await loginResponse.json()
    const token = loginResponseJson.token
    console.log(token)

    //Create Order API
    const orderResponse = await apiContext.post(`${API_BASE_URL}/ecom/order/create-order`,
      {
        data: orderPayLoad,
        headers: {
          'Authorization': token,
          'Content-Type': 'application/json'
        },
      })
    const orderResponseJson = await orderResponse.json()
    console.log(orderResponseJson)
    const orderId = orderResponseJson.orders[0]
    await use({ token, orderId })
  },

  testDataForOrder: {
    productName: 'ADIDAS ORIGINAL',
    userEmail: 'testpidge@outlook.com',
    userPassword: PASSWORD

  }
})








