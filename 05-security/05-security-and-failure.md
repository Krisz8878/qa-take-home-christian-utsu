# Section 5: Security, error handling and failure scenarios

Tested on ParaBank on 30 December 2026 with two fake users. A = sftest (account 17118), B = sftestb (customer 12989, account 15009). Test 4 was run earlier the same day, before the demo data reset.

| Test | Steps | Expected | Actual | Risk |
|---|---|---|---|---|
| 1. Read another user's data | Request B's accounts and transactions by ID, from Postman and from a private browser window with no login | 401 or 403 | 200. B's account and balance returned (also with no login). The transactions request returned 200 with an empty list | High |
| 2. Move another user's money | POST /transfer from B's account to A's, without B's authorisation | 401 or 403; no money moves | 200. $1 moved: A 50 to 51, B 100 to 99 | High |
| 3. Same request twice | Send two identical $2 transfers from A at the same moment | One debit (duplicate rejected or ignored) | Both succeeded. A 51 to 47, debited twice. The API has no request ID to identify a retry | High |
| 4. Unusual amounts | Transfer 0, -50, abc, and more than the balance | All rejected with a clear message | 0, -50 and above balance accepted with 200. Balance went negative. abc returned 404 with an empty body | High |
| 6. Forced errors | Omit the amount; use a non-existent account ID | 400 with a safe, clear message | Missing amount: 500 HTML error page. Unknown account: 400 with a clear message. No stack trace or SQL seen | Low |
| 8. Double-click Transfer | On the website, enter $3 from 17118 and double-click Transfer | One debit of $3 | Page confirmed one $3.00 transfer, but 17118 fell from 47 to 41 and 17229 rose from 50 to 56: $6 moved | High |

Not tested: special characters and long text (test 5), going offline during a transfer (test 7), very large amounts and many decimal places.

## Checks I would run on any API that moves money

- **Authentication and ownership:** every request needs a valid token, and the server confirms the caller owns the source account.
- **Idempotency:** retries, double-clicks and simultaneous requests with the same request ID debit only once.
- **Server-side validation:** reject zero, negative, non-numeric, over-precise and over-limit amounts, and never allow an overdraft, including under concurrency.
- **Failure handling:** on timeouts or lost connections, the transfer ends in one known state, with refunds applied exactly once and reconciled against the ledger.
- **Safe errors and audit:** clear messages with no internal details, rate limiting, and a traceable log of every money movement.
