import 'dotenv/config' // Load .env before POManager/env.js so BASE_URL, PASSWORD etc. are set when those modules read process.env.
import { After, AfterStep, Before, Status } from "@cucumber/cucumber";
import { POManager } from '../../pageobjects/POManager.js'
import { chromium } from '@playwright/test'

Before(async function () {
    const browser = await chromium.launch({ headless: false })
    const context = await browser.newContext()
    this.page = await context.newPage()
    this.poManager = new POManager(this.page)
})

After(async function(){
    console.log("I am the last one to excecute and closing the browser")
})

AfterStep(async function({result}){
    if(result.status===Status.FAILED){
        await this.page.screenshot({path:'cucumberFailed.png'})
    }
})