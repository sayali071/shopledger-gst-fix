# ShopLedger: invoice and GST fix

A fix made with Codex for the ShopLedger app from the GeeksforGeeks Build with Codex workshop. The starter app is the workshop's; the fix is my work with Codex.

## Problem
Invoices did not match checkout for GST and coupon discounts.

## Fix
`lib/invoice.js` now uses the same calculation as checkout (`lib/pricing.js`).

## Result
Invoice total and GST match the recorded values for all 8 sample orders. 5 automated tests pass.

## Run it
    npm install
    npm test
    npm start

Then open http://localhost:3000
