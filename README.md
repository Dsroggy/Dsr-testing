# DSR OGGY — CSC & Cyber Cafe Digital Studio (v121)

## Faults Found & Fixed in v121
- **Undeclared `PLAN_SYSTEM_KEY` ReferenceError (`index.html`)**: `setExcelWorkRows()` and `saveDataEntrySalaryRecordToAdmin()` referenced `PLAN_SYSTEM_KEY` instead of the declared `PLAN_STORAGE_KEY`, throwing a `ReferenceError` when clicking **Add Row**, **Sync to Admin**, or **Save & Sync to Admin**. Replaced all references with `PLAN_STORAGE_KEY` and added safe fallback handling so row additions, monthly/per-person totals, and Admin sync work cleanly.
