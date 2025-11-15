const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      on('before:browser:launch', (browser = {}, launchOptions) => {
        // For Chromium-based browsers (Chrome, Edge)
        if (browser.family === 'chromium' && browser.name !== 'electron') {
          launchOptions.args.push("--incognito"); // For Chrome
          // For Edge, use '--inprivate' instead: launchOptions.args.push("--inprivate");
        } 
        // For Firefox
        else if (browser.family === 'firefox') {
          // Firefox doesn't use a command-line flag for private mode in the same way.
          // You might need to adjust preferences or use specific profiles if needed.
          // For a simple private window, it might be handled differently by Cypress or require more complex setup.
          // launchOptions.args.push("--private-window"); // This might not work directly with Cypress's launch process
        }

        return launchOptions;
      });
    },
  },
});