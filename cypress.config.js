const { defineConfig } = require("cypress");
const allureWriter = require('@shelex/cypress-allure-plugin/writer');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://qa-omni-settlement.hydrogenpay.com/',
    setupNodeEvents(on, config) {
      // implement node event listeners here
      allureWriter(on, config);
      return config;
    },
    env: {
      allure: true, // Enable Allure
      allureResultsPath: "allure-results", // Directory for results
    },
    watchForFileChanges: false,
    screenshotOnRunFailure: false,
    video: false
  },
});
