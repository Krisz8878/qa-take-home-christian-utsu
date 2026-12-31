# QA Engineer Take-Home: Christian Utsu

Code and evidence: https://github.com/Krisz8878/qa-take-home-christian-utsu

## Summary in simple terms

I tested a practice online bank. The most serious problems found:

- Someone who is not logged in can see another customer's account.
- Money can be taken out of another customer's account.
- You can send more money than you have, or send a negative amount.
- Sending the same transfer twice, or double-clicking the button, takes the money twice.

## How I used AI

I used Claude (an AI chat assistant). It drafted the documents, wrote the scripts and test code, and ran the database queries. I set up the tools, ran the Postman, security, web and performance tests, collected the screenshots and reviewed this document.

## How to run

- **02 Postman:** import the collection and environment, select the ParaBank environment and run the collection with the Collection Runner.
- **04 Playwright:** in `04-playwright`, run `npm install`, `npx playwright install chromium`, `npm test`, then `npm run report`.
- **05 Security:** import the security collection, open the Postman Console and send the request once. It needs users sftest and sftestb.
- **08 Database:** load the script from the brief into SQLite, then run `08-database-queries.sql`.
- **09 k6:** run `k6 run 09-k6-load-test.js`.

The ParaBank demo resets its data, so the test users may need to be registered again.

## Time spent

Clockify total at the time of the screenshot: 2 h 32 min 1 s (timer still running until submission). The split by section was not tracked separately and is an estimate.

| Section | Minutes (estimated) |
|---|---|
| 1. Business logic | 8 |
| 2. Postman | 40 |
| 3. Appium | 0 |
| 4. Playwright | 10 |
| 5. Security | 22 |
| 6. Bug reports | 4 |
| 7. Test cases | 7 |
| 8. Database | 7 |
| 9. k6 | 20 |
| Packaging, review and PDF | 34 |

## Assumptions

- The daily limit counts the transfer amount only, not the fee.
- All names and data are fake.
- test-api.k6.io redirected to QuickPizza, so the k6 test ran against QuickPizza with the same limits.

## Not finished, and what I would do next

- **Section 3 (Appium)** was not attempted because of the time limit. I would set up an emulator with the UiAutomator2 driver, create a Maven project with BaseTest, BasePage and one page class per screen, use accessibility id locators and explicit waits, keep test data in a TestNG data provider, and write the valid login, wrong password and checkout validation tests in that order.
- **Section 4:** rerun the failing wrong-password test to see whether the internal error is intermittent.
- **Section 5:** test special characters and long input, going offline during a transfer, and very large or many-decimal amounts.
