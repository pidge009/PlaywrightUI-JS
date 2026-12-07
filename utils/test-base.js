import { test } from '@playwright/test'


export const customtest1 = test.extend(
    {
        testDataForOrder: {
            username: "testpidge@outlook.com",
            password: "Pidge@009",
            productName: "ADIDAS ORIGINAL"
        }
    }
)




