# Section 2, Part B: Negative test results

API: POST /transfer. Run on 30 December 2026 in Postman. Balances were checked before and after each request.

| # | Test | Request values | Expected | Actual | Balances (source / destination) | Result |
|---|---|---|---|---|---|---|
| N1 | Amount zero | amount=0 | Rejected with 4xx | 200, "Successfully transferred $0" | 414.50 / 101.00, unchanged | Fail |
| N2 | Negative amount | amount=-50 | Rejected with 4xx; no money moves | 200, "Successfully transferred $-50" | 414.50 to 464.50 / 101.00 to 51.00 (money moved backwards) | Fail |
| N3 | Non-numeric amount | amount=abc | Rejected with 400 and a clear message | 404 with an empty body | 464.50 / 51.00, unchanged | Pass (rejected), but the status and missing message are misleading |
| N4 | Destination does not exist | toAccountId=999999999 | Rejected with 4xx and a clear message | 400, "Could not find account number 14565 and/or 999999999" | 464.50 / 51.00, unchanged | Pass |
| N5 | Amount above balance | amount=1464.5 (balance + 1,000) | Rejected for insufficient funds | 200, transfer successful | 464.50 to -1,000.00 / 51.00 to 1,515.50 | Fail |
| N6 | Missing amount | no amount parameter | Rejected with 400 naming the missing field | 500, HTML error page ("An internal error has occurred") | -1,000.00 / 1,515.50, unchanged | Fail |

Note on N6: the error page showed no stack trace or SQL, but it returned HTML and a session cookie from a JSON API.
