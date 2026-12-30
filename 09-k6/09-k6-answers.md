# Section 9: Written answers

**Results:** p95 response time was 272.66 ms (limit 800 ms), the error rate was 0.00% (0 of 1,128 requests) and throughput was about 10.35 requests per second, so both thresholds passed for this small load.

**Load testing a money transfer endpoint:** I would run it only in a test environment with a stubbed bank, ramping through expected, peak and above-peak traffic, including a longer soak run and bursts of retried and concurrent requests from the same wallet. I would measure p95 and p99 latency, throughput, error and timeout rates, the number of Pending transfers and server and database resource use, and afterwards reconcile the ledger to confirm there are no duplicate or missing debits and no negative balances. The test data would be many fake users across all KYC tiers with funded wallets, valid and invalid beneficiaries, and a unique request ID for each intended transfer.
