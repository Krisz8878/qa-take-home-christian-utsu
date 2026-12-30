# Section 4: Playwright web tests (ParaBank)

Requires Node.js 18 or later.

    npm install
    npx playwright install chromium
    npm test
    npm run report

Each test registers its own user, so tests run independently and in any order.
Some ParaBank fields have no accessible label, so they are located by name or id.

## Result of the last run (31 December 2026)

3 passed, 1 failed. In the wrong-password test the login was refused, but ParaBank showed
"An internal error has occurred and has been logged." instead of the expected message
"The username and password could not be verified." The test is left failing on purpose.
Seen in one run; next step would be to rerun it to check whether it is intermittent.
