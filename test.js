const puppeteer = require('puppeteer');

(async () => {
    // Launch the browser
    const browser = await puppeteer.launch({
        headless: "new"
    });

    // Create a new page
    const page = await browser.newPage();

    const url = 'https://data-science-club.de/gym-tracker/';
    console.log(`Navigating to ${url}...`);

    try {
        // Navigate to the URL
        await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });

        // Wait for the specific element to be loaded
        // Selector found: #current_capacity span
        const selector = '#current_capacity span';
        console.log(`Waiting for selector: ${selector}...`);

        await page.waitForSelector(selector, { timeout: 10000 });

        // Extract the text content
        const occupancy = await page.$eval(selector, el => el.textContent.trim());

        console.log('--- Gym Data ---');
        console.log(`Current Occupancy: ${occupancy}`);
        console.log('----------------');

    } catch (error) {
        console.error('Error scraping data:', error.message);
    } finally {
        await browser.close();
    }
})();
