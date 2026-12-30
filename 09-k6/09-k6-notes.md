# Section 9: Notes and observations

## Change of test target
The brief names https://test-api.k6.io. On 30 December 2026 that address redirected in the browser to https://quickpizza.grafana.com, Grafana's QuickPizza demo app. The script therefore targets QuickPizza, with the same limits (maximum 10 virtual users, under 3 minutes). I am happy to rerun it against another target if preferred.

## Connection problems seen
- k6 run against test-api.k6.io: TCP connection timed out at registration.
- k6 run against quickpizza.grafana.com: TCP connection timed out at registration.

Neither run reached the server, so neither is a performance result. After switching to a 4G connection, the QuickPizza run completed with all 1,128 checks passing.
