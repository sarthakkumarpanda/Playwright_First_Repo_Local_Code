
import { defineConfig, devices } from '@playwright/test';

const config = ({
  testDir: './tests',
  timeout : 40000,
  expect : {
    timeout : 40000,
  },

  reporter: 'html',
 
  use: {
 
    browserName: 'chromium',
    headless : false
  },

   
});

module.exports = config

