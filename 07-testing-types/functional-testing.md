# Functional Testing

## Tujuan

Functional Testing dilakukan untuk memastikan fitur utama FAMS menghasilkan output sesuai fungsi dan business rules yang telah ditentukan.

## Cakupan

Pengujian mencakup:

- Authentication
- Chart of Accounts
- Accounting Period
- General Journal
- Journal Posting
- General Ledger
- Trial Balance
- Profit and Loss
- Balance Sheet
- Audit Logs

## Test Case Terkait

| Test Case | Pengujian | Hasil |
|---|---|---|
| TC-001 | Login dengan credential valid | Pass |
| TC-003 | Membuat Chart of Account | Pass |
| TC-005 | Transaksi pada periode terbuka | Pass |
| TC-007 | Membuat Journal Entry | Pass |
| TC-010 | Journal Posting | Pass |
| TC-011 | General Ledger | Pass |
| TC-012 | Trial Balance | Pass |
| TC-013 | Profit and Loss | Pass |
| TC-014 | Balance Sheet | Pass |
| TC-017 | Audit Logs | Fail |
| TC-018 | Struktur Chart of Accounts | Fail |

Berdasarkan pengujian, sebagian besar fungsi utama berjalan sesuai Expected Result. Defect yang ditemukan didokumentasikan pada [../06-bug-management/bug-report.md](../06-bug-management/bug-report.md).