// Verification script to simulate the data fetching part of gym_widget.js
// This runs in Node.js, not Scriptable, but verifies the API endpoint works.

const https = require('https');

const API_URL = "https://data-science-club.de/charts/current_capacity.txt";

console.log(`[VERIFY] Fetching data from: ${API_URL}`);

https.get(API_URL, (resp) => {
    let data = '';

    // A chunk of data has been received.
    resp.on('data', (chunk) => {
        data += chunk;
    });

    // The whole response has been received.
    resp.on('end', () => {
        const trimmedData = data.trim();
        console.log(`[VERIFY] Raw Response: "${data}"`);
        console.log(`[VERIFY] Trimmed Occupancy: "${trimmedData}"`);

        // Check if it's a number
        if (!isNaN(trimmedData) && trimmedData.length > 0) {
            console.log("[VERIFY] SUCCESS: Valid number received.");
        } else {
            console.log("[VERIFY] FAIL: Response is not a valid number.");
        }
    });

}).on("error", (err) => {
    console.log("[VERIFY] Error: " + err.message);
});
