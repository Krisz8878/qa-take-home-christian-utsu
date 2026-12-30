# Section 8: Findings

Queries were run in SQLite (in memory).

| Check | Result | What is wrong | What I would do next |
|---|---|---|---|
| 1 | Account 1002: stored 52,900, calculated 50,875 (difference +2,025) | The ledger holds a duplicate debit for TRF-0004 that the stored balance does not reflect. | Confirm the duplicate with engineering and reverse or void the extra entry with an audit trail. |
| 1 | Account 1003: stored 101,950, calculated 100,950 (difference +1,000) | The ledger holds a 1,000 debit (TRF-0099) that the stored balance does not reflect. | Trace TRF-0099 in application and bank logs before changing anything. |
| 2 | TRF-0003: 1 debit, 0 credits | The sender was debited but account 1001 was never credited the 15,000. | Confirm with the bank/settlement records, then post the missing credit. |
| 2 and 3 | TRF-0004: 2 debits, 1 credit (account 1002) | The same transfer was recorded as debited twice, one second apart. | Raise as critical and check the retry and idempotency handling. |
| 4 | TRF-0099: 1,000 debit on account 1003 | A debit exists with no matching transfer. | Investigate its source (manual entry, bug or fraud) and reverse it if unsupported. |
| 5 | TRF-0005: FAILED, but 8,050 SUCCESS debit on account 1001 | A failed transfer still debits the sender in the ledger. | Post a reversal and check the failure and refund flow. |
| 6 | Tunde Bello (Tier 1) sent 60,000 on 2026-10-07; limit is 50,000 | The daily limit was not enforced. | Report to engineering and compliance, and retest the limit check. |

## Extra observation

Account 1001 passes check 1 but is still wrong. Its stored balance (71,900) includes the failed 8,050 debit and lacks the 15,000 credit. On the given records it should be 94,950, so it is short by 23,050. A balance check alone is not enough, because the balance and the ledger can be wrong in the same way.
