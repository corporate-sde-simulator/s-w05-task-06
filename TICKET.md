# FINSERV-4204: Refactor shipping rate calculator

**Status:** In Progress · **Priority:** Medium
**Sprint:** Sprint 27 · **Story Points:** 5
**Reporter:** Ravi Krishnan (Logistics Lead) · **Assignee:** You (Intern)
**Due:** End of sprint (Friday)
**Labels:** `backend`, `javascript`, `logistics`, `shipping`
**Task Type:** Code Maintenance

---

## Description

The shipping rate calculator works correctly but has code quality issues from the last review. Refactor without changing behavior.

## Acceptance Criteria

- [ ] Magic numbers for zone multipliers and weight brackets extracted to config
- [ ] Redundant weight-to-volumetric conversion duplicated across methods is extracted
- [ ] Unclear variable names cleaned up
- [ ] All tests still pass
