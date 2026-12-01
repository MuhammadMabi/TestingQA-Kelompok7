
# Test Scenarios

## Tujuan

Test Scenario digunakan untuk menentukan fungsi dan proses utama **Financial Accounting Management System (FAMS)** yang akan diuji.

| Scenario ID | Feature ID | Fitur | Test Scenario |
|---|---|---|---|
| TS-01 | F-01 | Authentication | Memastikan proses login menggunakan credential valid dan invalid berjalan dengan benar. |
| TS-02 | F-03 | Chart of Accounts | Memastikan account dapat dibuat, divalidasi, dan disusun berdasarkan struktur parent dan sub-parent. |
| TS-03 | F-05 | Accounting Period | Memastikan transaksi hanya dapat dibuat pada periode akuntansi yang terbuka. |
| TS-04 | F-06 | General Journal | Memastikan Journal Entry dapat dibuat menggunakan data transaksi yang valid. |
| TS-05 | F-08 | Journal Balance Validation | Memastikan total debit dan kredit pada jurnal harus seimbang sebelum diposting. |
| TS-06 | F-09 | Journal Posting | Memastikan jurnal yang valid dan seimbang dapat diposting. |
| TS-07 | F-10 | General Ledger | Memastikan jurnal yang telah diposting ditampilkan pada General Ledger. |
| TS-08 | F-11 | Trial Balance | Memastikan saldo debit dan kredit pada Trial Balance seimbang. |
| TS-09 | F-12 | Profit and Loss | Memastikan laporan laba rugi dihitung berdasarkan posted journal. |
| TS-10 | F-13 | Balance Sheet | Memastikan aset, liabilitas, dan ekuitas ditampilkan berdasarkan posted journal. |
| TS-11 | F-16 | Role-Based Access Control | Memastikan akses fitur dan data dibatasi berdasarkan role dan permission pengguna. |
| TS-12 | F-17 | Audit Logs | Memastikan aktivitas penting pengguna tercatat dengan action yang sesuai pada Audit Logs. |
