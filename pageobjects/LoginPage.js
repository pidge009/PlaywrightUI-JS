import { BASE_URL, PASSWORD } from '../utils/env.js'

class LoginPage {

    constructor(page) {
        this.page = page
        this.signInbutton = page.locator("[value='Login']")
        this.userName = page.locator("#userEmail")
        this.password = page.locator("#userPassword")

    }

    async goTo() {
        await this.page.goto(BASE_URL)
    }

    async validLogin(username, password = PASSWORD) {
        await this.userName.type(username)
        await this.password.type(password)
        await this.signInbutton.click()
        await this.page.waitForLoadState('networkidle')

    }

}
export { LoginPage }