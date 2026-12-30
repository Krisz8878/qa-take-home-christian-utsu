-- Section 8: checks on the wallet ledger (tested in SQLite).
-- Run after loading the script from the brief.

-- 1. Stored balance differs from balance calculated from SUCCESS transactions
SELECT a.account_id, a.balance AS stored_balance,
       COALESCE(SUM(CASE WHEN t.txn_type = 'CREDIT' THEN t.amount ELSE -t.amount END), 0) AS calculated_balance,
       a.balance - COALESCE(SUM(CASE WHEN t.txn_type = 'CREDIT' THEN t.amount ELSE -t.amount END), 0) AS difference
FROM accounts a
LEFT JOIN transactions t ON t.account_id = a.account_id AND t.status = 'SUCCESS'
GROUP BY a.account_id, a.balance
HAVING ABS(a.balance - COALESCE(SUM(CASE WHEN t.txn_type = 'CREDIT' THEN t.amount ELSE -t.amount END), 0)) > 0.001;

-- 2. SUCCESS transfers without exactly one DEBIT and exactly one CREDIT
SELECT tr.reference,
       SUM(CASE WHEN t.txn_type = 'DEBIT'  THEN 1 ELSE 0 END) AS debits,
       SUM(CASE WHEN t.txn_type = 'CREDIT' THEN 1 ELSE 0 END) AS credits
FROM transfers tr
LEFT JOIN transactions t ON t.reference = tr.reference AND t.status = 'SUCCESS'
WHERE tr.status = 'SUCCESS'
GROUP BY tr.reference
HAVING SUM(CASE WHEN t.txn_type = 'DEBIT' THEN 1 ELSE 0 END) <> 1
    OR SUM(CASE WHEN t.txn_type = 'CREDIT' THEN 1 ELSE 0 END) <> 1;

-- 3. References debited more than once on the same account
SELECT reference, account_id, COUNT(*) AS debit_count, SUM(amount) AS total_debited
FROM transactions
WHERE txn_type = 'DEBIT' AND status = 'SUCCESS'
GROUP BY reference, account_id
HAVING COUNT(*) > 1;

-- 4. Transactions whose reference is not in transfers (FND- ignored)
SELECT t.*
FROM transactions t
LEFT JOIN transfers tr ON tr.reference = t.reference
WHERE tr.reference IS NULL AND t.reference NOT LIKE 'FND-%';

-- 5. FAILED transfers that still have a SUCCESS debit
SELECT tr.reference, t.account_id, t.amount
FROM transfers tr
JOIN transactions t ON t.reference = tr.reference
WHERE tr.status = 'FAILED' AND t.txn_type = 'DEBIT' AND t.status = 'SUCCESS';

-- 6. Customers who sent more than their daily limit in one day (amount only)
SELECT c.customer_id, c.full_name, c.kyc_tier, DATE(tr.created_at) AS day,
       SUM(tr.amount) AS total_sent,
       CASE c.kyc_tier WHEN 1 THEN 50000 WHEN 2 THEN 200000 WHEN 3 THEN 5000000 END AS daily_limit
FROM transfers tr
JOIN accounts a  ON a.account_id = tr.from_account_id
JOIN customers c ON c.customer_id = a.customer_id
WHERE tr.status = 'SUCCESS'
GROUP BY c.customer_id, c.full_name, c.kyc_tier, DATE(tr.created_at)
HAVING SUM(tr.amount) > CASE c.kyc_tier WHEN 1 THEN 50000 WHEN 2 THEN 200000 WHEN 3 THEN 5000000 END;
