import { API_BASE_URL } from './env.js'

class APiUtils {
    constructor(apiContext, loginPayLoad) {
        this.apiContext = apiContext
        this.loginPayLoad = loginPayLoad
    }

    async getToken() {
        const loginResponse = await this.apiContext.post(`${API_BASE_URL}/ecom/auth/login`, {
            data: this.loginPayLoad
        }); // 200, 201
        const loginResponseJson = await loginResponse.json()
        const token = loginResponseJson.token
        console.log(token)
        return token
    }

    async createOrder(orderPayLoad) {
        let response = {}
        response.token = await this.getToken()
        const orderResponse = await this.apiContext.post(`${API_BASE_URL}/ecom/order/create-order`, {
            data: orderPayLoad,
            headers: {
                'Authorization': response.token,
                'Content-Type': 'application/json'
            }
        })

        const orderResponseJson = await orderResponse.json()
        console.log(orderResponseJson)
        const orderId = orderResponseJson.orders[0]
        response.orderId = orderId

        return response
    }
}

export default { APiUtils }




