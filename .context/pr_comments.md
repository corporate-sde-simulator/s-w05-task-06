# PR Review - Shipping rate calculator API client (by Amit Kumar)

## Reviewer: Ravi Iyer
---

**Overall:** Good foundation but critical bugs need fixing before merge.

### `rateCalculator.py`

> **Bug #1:** Weight-based rate lookup uses first matching bracket instead of the correct bracket for actual weight
> This is the higher priority fix. Check the logic carefully and compare against the design doc.

### `zoneMapper.py`

> **Bug #2:** Zone distance calculation uses wrong formula and swaps latitude and longitude
> This is more subtle but will cause issues in production. Make sure to add a test case for this.

---

**Amit Kumar**
> Acknowledged. I have documented the issues for whoever picks this up.
