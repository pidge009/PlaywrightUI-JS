import { test } from '@playwright/test'
import { PASSWORD } from './env.js'


export const customtest1 = test.extend(
    {
        testDataForOrder: {
            username: "testpidge@outlook.com",
            password: PASSWORD,
            productName: "ADIDAS ORIGINAL"
        }
    }
)




