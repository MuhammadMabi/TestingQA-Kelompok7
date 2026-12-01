
# Test Cases

## Tujuan

Test Case digunakan untuk memverifikasi fungsi dan business rules utama FAMS berdasarkan Test Scenario dan Test Data yang telah ditentukan.

| Test Case ID | Scenario ID | Test Data ID | Test Case | Expected Result |
|---|---|---|---|---|
| TC-001 | TS-01 | TD-01 | Login menggunakan credential yang valid. | Pengguna berhasil login dan diarahkan ke Dashboard. |
| TC-002 | TS-01 | TD-02 | Login menggunakan password yang salah. | Login ditolak dan pesan kesalahan ditampilkan. |
| TC-003 | TS-02 | TD-03 | Membuat Chart of Account dengan data valid. | Account berhasil disimpan. |
| TC-004 | TS-02 | TD-04 | Membuat account menggunakan kode yang sudah terdaftar. | Sistem menolak kode account duplikat. |
| TC-005 | TS-03 | TD-05 | Membuat jurnal pada Accounting Period terbuka. | Journal Entry dapat disimpan. |
| TC-006 | TS-03 | TD-06 | Membuat jurnal pada Accounting Period tertutup. | Sistem menolak pembuatan jurnal. |
| TC-007 | TS-04 | TD-07 | Membuat Journal Entry dengan minimal dua baris transaksi. | Journal Entry berhasil disimpan sebagai Draft. |
| TC-008 | TS-05 | TD-07 | Membuat jurnal dengan total debit dan kredit seimbang. | Jurnal dinyatakan balanced. |
| TC-009 | TS-05 | TD-08 | Membuat jurnal dengan total debit dan kredit tidak seimbang. | Jurnal tidak dapat diposting. |
| TC-010 | TS-06 | TD-07 | Memposting jurnal yang valid dan seimbang. | Status jurnal berubah dari Draft menjadi Posted. |
| TC-011 | TS-07 | TD-09 | Membuka General Ledger setelah jurnal diposting. | Transaksi ditampilkan pada account terkait. |
| TC-012 | TS-08 | TD-09 | Membuka Trial Balance setelah jurnal diposting. | Total debit sama dengan total kredit. |
| TC-013 | TS-09 | TD-09 | Membuka Profit and Loss pada periode yang memiliki posted journal. | Pendapatan, beban, dan laba atau rugi ditampilkan dengan benar. |
| TC-014 | TS-10 | TD-09 | Membuka Balance Sheet pada periode yang memiliki posted journal. | Aset, liabilitas, dan ekuitas ditampilkan dengan benar. |
| TC-015 | TS-11 | TD-10 | Mengakses fitur menggunakan pengguna yang memiliki permission. | Pengguna dapat mengakses fitur yang diizinkan. |
| TC-016 | TS-11 | TD-12 | Auditor melihat General Journal berstatus Draft. | Auditor dapat melihat Journal Entry Draft sesuai hak akses yang ditentukan. |
| TC-017 | TS-12 | TD-14 | Memeriksa Audit Logs setelah Journal Entry diposting. | Aktivitas posting tercatat dengan action POST. |
| TC-018 | TS-02 | TD-13 | Memilih account pada level sub-parent sebagai parent pada Chart of Accounts. | Account pada level sub-parent dapat dipilih sebagai parent. |

## Kriteria Hasil

- **Pass** - Actual Result sesuai dengan Expected Result.
- **Fail** - Actual Result tidak sesuai dengan Expected Result.
- **Blocked** - Test Case tidak dapat dijalankan.
- **Not Executed** - Test Case belum dijalankan.

Actual Result, Status, Evidence, dan Defect ID dicatat pada [../05-test-execution/test-execution-report.md](../05-test-execution/test-execution-report.md).
