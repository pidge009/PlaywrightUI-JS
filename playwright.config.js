// @ts-check
import { devices } from '@playwright/test'

const config = {
  testDir: './tests',
  testMatch:'**/*.spec.js',
  retries: 1,
  workers: 3,
  timeout: 30 * 1000,
  expect: {
    timeout: 5000
  },

  reporter: 'html',
  projects: [
    {
      name: 'safari',
      use: {
        actionTimeout: 5000,
        navigationTimeout: 6000,
        browserName: 'webkit',
        headless: true,
        screenshot: 'off',
        trace: 'on',//off,on 
        ...devices['iPhone 11'],
      }

    },
    {
      name: 'chrome',
      use: {

        browserName: 'chromium',
        headless: false,
        screenshot: 'on',
        video: 'retain-on-failure',
        ignoreHttpsErrors: true,
        permissions: ['geolocation'],

        trace: 'on',//off,on
        // ...devices['']
        //   viewport : {width:720,height:720}
      }

    }
  ]

}

export default config;
