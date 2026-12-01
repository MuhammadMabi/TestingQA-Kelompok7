# Test Execution Report

## 1. Tujuan

Dokumen ini mencatat hasil pelaksanaan Test Case pada **Financial Accounting Management System (FAMS)** berdasarkan Test Design yang telah disusun.

Pengujian dilakukan pada **local development environment (localhost)** menggunakan data khusus pengujian.

## 2. Test Environment

| Komponen | Keterangan |
|---|---|
| Application | Financial Accounting Management System |
| Environment | Local Development |
| Platform | Web |
| Backend | Laravel |
| Database | MySQL |
| Browser | Google Chrome dan Microsoft Edge |
| Test Data | [../04-test-design/test-data.csv](../04-test-design/test-data.csv) |
| Test Cases | [../04-test-design/test-cases.md](../04-test-design/test-cases.md) |
| Test Scenarios | [../04-test-design/test-scenarios.md](../04-test-design/test-scenarios.md) |
| Traceability Matrix | [../04-test-design/requirements-traceability-matrix.csv](../04-test-design/requirements-traceability-matrix.csv) |

## 3. Test Execution

| Test Case ID | Pengujian | Expected Result | Actual Result | Status | Evidence | Defect ID |
|---|---|---|---|---|---|---|
| TC-001 | Login dengan credential valid | Pengguna berhasil login dan diarahkan ke Dashboard. | Login berhasil dan pengguna diarahkan ke Dashboard. | Pass | [./screenshots/TC-001-login-valid.png](./screenshots/TC-001-login-valid.png) | - |
| TC-002 | Login dengan password salah | Login ditolak dan pesan kesalahan ditampilkan. | Login ditolak dan pesan credential tidak valid ditampilkan. | Pass | [./screenshots/TC-002-login-invalid.png](./screenshots/TC-002-login-invalid.png) | - |
| TC-003 | Membuat Chart of Account dengan data valid | Account berhasil disimpan. | Account berhasil dibuat dan ditampilkan pada Chart of Accounts. | Pass | [./screenshots/TC-003-create-account.png](./screenshots/TC-003-create-account.png) | - |
| TC-004 | Membuat account dengan kode duplikat | Sistem menolak kode account yang sudah terdaftar. | Sistem menolak penyimpanan dan menampilkan validasi bahwa kode account sudah digunakan. | Pass | [./screenshots/TC-004-duplicate-account.png](./screenshots/TC-004-duplicate-account.png) | - |
| TC-005 | Membuat jurnal pada Accounting Period terbuka | Journal Entry dapat disimpan. | Journal Entry berhasil disimpan pada Accounting Period berstatus Open. | Pass | [./screenshots/TC-005-open-period.png](./screenshots/TC-005-open-period.png) | - |
| TC-006 | Membuat jurnal pada Accounting Period tertutup | Sistem menolak pembuatan jurnal. | Journal Entry tidak dapat dibuat pada Accounting Period berstatus Closed. | Pass | [./screenshots/TC-006-closed-period.png](./screenshots/TC-006-closed-period.png) | - |
| TC-007 | Membuat Journal Entry valid | Journal Entry berhasil disimpan sebagai Draft. | Journal Entry dengan minimal dua baris transaksi berhasil disimpan sebagai Draft. | Pass | [./screenshots/TC-007-create-journal.png](./screenshots/TC-007-create-journal.png) | - |
| TC-008 | Membuat jurnal seimbang | Jurnal dinyatakan balanced. | Total debit dan kredit memiliki nilai yang sama sehingga jurnal dinyatakan balanced. | Pass | [./screenshots/TC-008-balanced-journal.png](./screenshots/TC-008-balanced-journal.png) | - |
| TC-009 | Membuat jurnal tidak seimbang | Jurnal tidak dapat diposting. | Sistem menolak posting karena total debit dan kredit tidak seimbang. | Pass | [./screenshots/TC-009-unbalanced-journal.png](./screenshots/TC-009-unbalanced-journal.png) | - |
| TC-010 | Memposting jurnal valid | Status jurnal berubah menjadi Posted. | Jurnal berhasil diposting dan status berubah dari Draft menjadi Posted. | Pass | [./screenshots/TC-010-journal-posting.png](./screenshots/TC-010-journal-posting.png) | - |
| TC-011 | Memeriksa posted journal pada General Ledger | Transaksi ditampilkan pada account terkait. | Transaksi dari posted journal muncul pada General Ledger sesuai account yang digunakan. | Pass | [./screenshots/TC-011-general-ledger.png](./screenshots/TC-011-general-ledger.png) | - |
| TC-012 | Memeriksa Trial Balance | Total debit sama dengan total kredit. | Trial Balance menampilkan total debit dan total kredit dengan nilai yang sama. | Pass | [./screenshots/TC-012-trial-balance.png](./screenshots/TC-012-trial-balance.png) | - |
| TC-013 | Memeriksa Profit and Loss | Pendapatan, beban, dan laba atau rugi ditampilkan dengan benar. | Profit and Loss menampilkan pendapatan, beban, dan hasil laba atau rugi sesuai posted journal. | Pass | [./screenshots/TC-013-profit-loss.png](./screenshots/TC-013-profit-loss.png) | - |
| TC-014 | Memeriksa Balance Sheet | Aset, liabilitas, dan ekuitas ditampilkan dengan benar. | Balance Sheet menampilkan nilai berdasarkan posted journal dan berada dalam kondisi balance. | Pass | [./screenshots/TC-014-balance-sheet.png](./screenshots/TC-014-balance-sheet.png) | - |
| TC-015 | Mengakses fitur dengan permission yang sesuai | Fitur dapat diakses oleh pengguna yang berwenang. | Pengguna dengan permission yang sesuai berhasil mengakses dan menjalankan fitur. | Pass | [./screenshots/TC-015-authorized-access.png](./screenshots/TC-015-authorized-access.png) | - |
| TC-016 | Auditor melihat General Journal berstatus Draft | Auditor dapat melihat Journal Entry Draft sesuai hak akses yang ditentukan. | Auditor tidak dapat membuka atau melihat Journal Entry berstatus Draft. | **Fail** | [./screenshots/TC-016-auditor-draft.png](./screenshots/TC-016-auditor-draft.png) | BUG-001 |
| TC-017 | Memeriksa Audit Logs setelah posting jurnal | Aktivitas posting tercatat dengan action POST. | Aktivitas posting tercatat sebagai UPDATE dan tidak terdapat action POST. | **Fail** | [./screenshots/TC-017-audit-post.png](./screenshots/TC-017-audit-post.png) | BUG-003 |
| TC-018 | Memilih sub-parent sebagai parent pada Chart of Accounts | Account pada level sub-parent dapat dipilih sebagai parent. | Account pada level sub-parent tidak tersedia atau tidak dapat dipilih sebagai parent. | **Fail** | [./screenshots/TC-018-coa-sub-parent.png](./screenshots/TC-018-coa-sub-parent.png) | BUG-002 |

## 4. Status Pengujian

| Status | Jumlah |
|---|---:|
| Pass | 15 |
| Fail | 3 |
| Blocked | 0 |
| Not Executed | 0 |
| **Total** | **18** |

Dari **18 Test Case** yang dieksekusi, sebanyak **15 Test Case dinyatakan Pass** dan **3 Test Case dinyatakan Fail**.

Tingkat keberhasilan pengujian:

**Pass Rate = 15 / 18 × 100% = 83,33%**

## 5. Evidence

Evidence hasil pengujian disimpan pada folder [./screenshots/](./screenshots/).

Setiap evidence menggunakan Test Case ID sebagai referensi dengan format:

`TC-[ID]-[deskripsi].png`

Evidence utama untuk Test Case yang menghasilkan defect:

- [./screenshots/TC-016-auditor-draft.png](./screenshots/TC-016-auditor-draft.png)
- [./screenshots/TC-018-coa-sub-parent.png](./screenshots/TC-018-coa-sub-parent.png)
- [./screenshots/TC-017-audit-post.png](./screenshots/TC-017-audit-post.png)

Evidence untuk seluruh Test Case dapat diakses melalui link pada kolom **Evidence** di tabel Test Execution.

## 6. Defect

Test Case dengan status **Fail** dicatat pada tahap Bug Management.

| Defect ID | Test Case ID | Deskripsi Singkat | Evidence |
|---|---|---|---|
| BUG-001 | TC-016 | Auditor tidak dapat melihat General Journal berstatus Draft. | [./screenshots/TC-016-auditor-draft.png](./screenshots/TC-016-auditor-draft.png) |
| BUG-002 | TC-018 | Chart of Accounts tidak dapat memilih account pada level sub-parent sebagai parent. | [./screenshots/TC-018-coa-sub-parent.png](./screenshots/TC-018-coa-sub-parent.png) |
| BUG-003 | TC-017 | Aktivitas Journal Posting pada Audit Logs tercatat sebagai UPDATE, bukan POST. | [./screenshots/TC-017-audit-post.png](./screenshots/TC-017-audit-post.png) |

Detail defect, status perbaikan, dan hasil retesting didokumentasikan pada folder [../06-bug-management/](../06-bug-management/).

## 7. Kesimpulan

Berdasarkan pelaksanaan **18 Test Case**, sebanyak **15 Test Case berhasil (Pass)** dan **3 Test Case gagal (Fail)**, dengan tingkat keberhasilan pengujian sebesar **83,33%**.

Secara umum, fungsi utama FAMS seperti Authentication, Accounting Period, General Journal, Journal Posting, General Ledger, Trial Balance, Profit and Loss, Balance Sheet, serta kontrol akses pengguna telah berjalan sesuai Expected Result.

Tiga defect ditemukan pada:

1. Akses Auditor terhadap General Journal berstatus Draft.
2. Pemilihan account pada level sub-parent sebagai parent pada Chart of Accounts.
3. Pencatatan action Journal Posting pada Audit Logs.

Defect yang ditemukan dilanjutkan ke tahap [../06-bug-management/](../06-bug-management/) untuk proses perbaikan, retesting, dan regression testing.