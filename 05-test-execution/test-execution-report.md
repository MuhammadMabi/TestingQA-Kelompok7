# Test Execution Report

## 1. Tujuan

Dokumen ini mencatat hasil pelaksanaan Test Case pada **Financial Accounting Management System (FAMS)** berdasarkan Test Design yang telah disusun.

Pengujian utama dilakukan secara manual menggunakan pendekatan **Black Box Testing** pada **local development environment (localhost)** dengan data khusus pengujian.

Selain mencatat Expected Result, Actual Result, Status, dan Evidence, dokumen ini menjelaskan teknik pengujian yang digunakan serta keterkaitannya dengan Test Case yang dieksekusi.

## 2. Test Environment

| Komponen | Keterangan |
|---|---|
| Application | Financial Accounting Management System |
| Environment | Local Development |
| Platform | Web |
| Backend | Laravel |
| Database | MySQL |
| Browser | Google Chrome dan Microsoft Edge |
| Execution Method | Manual Testing |
| Testing Approach | Black Box Testing |
| Test Data | [Test Data](../04-test-design/test-data.csv) |
| Test Cases | [Test Cases](../04-test-design/test-cases.md) |
| Test Scenarios | [Test Scenarios](../04-test-design/test-scenarios.md) |
| Traceability Matrix | [Requirements Traceability Matrix](../04-test-design/requirements-traceability-matrix.csv) |

## 3. Metode dan Teknik Pengujian

Test Execution pada FAMS dilakukan menggunakan **Manual Black Box Testing**, yaitu pengujian melalui antarmuka aplikasi dengan memberikan input, menjalankan tindakan pengguna, dan memverifikasi output berdasarkan Expected Result.

Manual Testing merupakan cara pelaksanaan pengujian, sedangkan Black Box Testing merupakan pendekatan yang digunakan untuk mengevaluasi perilaku aplikasi tanpa memeriksa implementasi source code.

### 3.1 Equivalence Partitioning

Equivalence Partitioning digunakan untuk membagi input atau kondisi pengujian ke dalam kelompok yang diperkirakan menghasilkan perilaku sistem yang sama.

Pada FAMS, teknik ini diterapkan melalui pasangan kondisi valid dan invalid.

| Test Case | Kondisi Valid | Kondisi Invalid | Expected Result |
|---|---|---|---|
| TC-001, TC-002 | Credential benar | Password salah | Login diterima atau ditolak sesuai credential. |
| TC-003, TC-004 | Account code baru | Account code duplikat | Account valid disimpan dan duplikat ditolak. |
| TC-005, TC-006 | Accounting Period Open | Accounting Period Closed | Jurnal hanya dapat dibuat pada periode terbuka. |
| TC-008, TC-009 | Total debit = total kredit | Total debit ≠ total kredit | Jurnal tidak seimbang tidak dapat diposting. |

Hasil pengujian menunjukkan bahwa aplikasi berhasil menangani kelompok kondisi tersebut sesuai Expected Result.

### 3.2 State Transition Testing

State Transition Testing digunakan untuk memverifikasi perubahan status aplikasi setelah suatu tindakan dilakukan.

Pada FAMS, teknik ini diterapkan pada proses Journal Posting.

| Test Case | Initial State | Action | Expected State |
|---|---|---|---|
| TC-010 | Draft | Journal Posting | Posted |

Pengujian dilakukan dengan memilih Journal Entry valid dan seimbang, menjalankan proses posting, kemudian memverifikasi perubahan status dari Draft menjadi Posted.

Hasil TC-010 menunjukkan bahwa perubahan status berhasil dilakukan sesuai Expected Result.

### 3.3 Use Case Testing

Use Case Testing digunakan untuk memverifikasi rangkaian aktivitas pengguna berdasarkan alur proses bisnis aplikasi.

Pada FAMS, pengujian dilakukan terhadap proses pencatatan jurnal hingga penyajian laporan keuangan.

| Test Case | Aktivitas | Expected Result |
|---|---|---|
| TC-007 | Membuat Journal Entry | Jurnal berhasil disimpan sebagai Draft. |
| TC-010 | Melakukan Journal Posting | Status jurnal berubah menjadi Posted. |
| TC-011 | Memeriksa General Ledger | Posted journal muncul pada account terkait. |
| TC-012 | Memeriksa Trial Balance | Total debit dan kredit seimbang. |
| TC-013 | Memeriksa Profit and Loss | Pendapatan, beban, dan laba/rugi ditampilkan sesuai transaksi. |
| TC-014 | Memeriksa Balance Sheet | Aset, liabilitas, dan ekuitas ditampilkan secara balance. |

Pengujian tersebut memverifikasi beberapa tahapan proses akuntansi yang saling berkaitan.

Hasil seluruh Test Case terkait menunjukkan status Pass pada eksekusi awal.

### 3.4 Boundary Value Analysis

Boundary Value Analysis digunakan untuk memverifikasi perilaku sistem pada nilai batas yang ditentukan oleh business rules.

Pada FAMS, teknik ini diterapkan terhadap aturan minimum dua baris transaksi pada Journal Entry.

| Test ID | Journal Lines | Expected Result | Actual Result | Status | Evidence |
|---|---:|---|---|---|---|
| BVA-001 | 1 | Journal Entry ditolak. | Sistem menolak Journal Entry dengan satu baris transaksi. | Pass | [BVA-001](./screenshots/BVA-001-one-journal-line.png) |
| BVA-002 | 2 | Journal Entry diterima jika data valid. | Journal Entry dengan dua baris transaksi berhasil disimpan. | Pass | [BVA-002](./screenshots/BVA-002-two-journal-lines.png) |
| BVA-003 | 3 | Journal Entry diterima jika data valid. | Journal Entry dengan tiga baris transaksi berhasil disimpan. | Pass | [BVA-003](./screenshots/BVA-003-three-journal-lines.png) |

Seluruh **3 Boundary Value Test** menghasilkan status **Pass**.

### 3.5 Decision Table Testing

Decision Table Testing digunakan untuk memverifikasi keputusan sistem berdasarkan kombinasi permission, status jurnal, dan keseimbangan debit/kredit.

| Test ID | Permission Post | Journal Status | Balanced | Expected Result | Actual Result | Status | Evidence |
|---|---|---|---|---|---|---|---|
| DT-001 | Ya | Draft | Ya | Posting berhasil. | Journal Entry berhasil diposting. | Pass | [DT-001](./screenshots/DT-001-balanced-draft-post.png) |
| DT-002 | Ya | Draft | Tidak | Posting ditolak. | Sistem menolak posting jurnal tidak seimbang. | Pass | [DT-002](./screenshots/DT-002-unbalanced-draft-rejected.png) |
| DT-003 | Tidak | Draft | Ya | Posting ditolak. | Pengguna tanpa permission tidak dapat melakukan posting. | Pass | [DT-003](./screenshots/DT-003-unauthorized-post-rejected.png) |
| DT-004 | Ya | Posted | Ya | Posting ulang ditolak. | Sistem menolak posting ulang jurnal berstatus Posted. | Pass | [DT-004](./screenshots/DT-004-posted-journal-repost-rejected.png) |

Seluruh **4 Decision Table Test** menghasilkan status **Pass**.

## 4. Test Execution

| Test Case ID | Pengujian | Expected Result | Actual Result | Status | Evidence | Defect ID |
|---|---|---|---|---|---|---|
| TC-001 | Login dengan credential valid | Pengguna berhasil login dan diarahkan ke Dashboard. | Login berhasil dan pengguna diarahkan ke Dashboard. | Pass | [Evidence](./screenshots/TC-001-login-valid.png) | - |
| TC-002 | Login dengan password salah | Login ditolak dan pesan kesalahan ditampilkan. | Login ditolak dan pesan credential tidak valid ditampilkan. | Pass | [Evidence](./screenshots/TC-002-login-invalid.png) | - |
| TC-003 | Membuat Chart of Account dengan data valid | Account berhasil disimpan. | Account berhasil dibuat dan ditampilkan pada Chart of Accounts. | Pass | [Evidence](./screenshots/TC-003-create-account.png) | - |
| TC-004 | Membuat account dengan kode duplikat | Sistem menolak kode account yang sudah terdaftar. | Sistem menolak penyimpanan dan menampilkan validasi bahwa kode account sudah digunakan. | Pass | [Evidence](./screenshots/TC-004-duplicate-account.png) | - |
| TC-005 | Membuat jurnal pada Accounting Period terbuka | Journal Entry dapat disimpan. | Journal Entry berhasil disimpan pada Accounting Period berstatus Open. | Pass | [Evidence](./screenshots/TC-005-open-period.png) | - |
| TC-006 | Membuat jurnal pada Accounting Period tertutup | Sistem menolak pembuatan jurnal. | Journal Entry tidak dapat dibuat pada Accounting Period berstatus Closed. | Pass | [Evidence](./screenshots/TC-006-closed-period.png) | - |
| TC-007 | Membuat Journal Entry valid | Journal Entry berhasil disimpan sebagai Draft. | Journal Entry dengan minimal dua baris transaksi berhasil disimpan sebagai Draft. | Pass | [Evidence](./screenshots/TC-007-create-journal.png) | - |
| TC-008 | Membuat jurnal seimbang | Jurnal dinyatakan balanced. | Total debit dan kredit memiliki nilai yang sama sehingga jurnal dinyatakan balanced. | Pass | [Evidence](./screenshots/TC-008-balanced-journal.png) | - |
| TC-009 | Membuat jurnal tidak seimbang | Jurnal tidak dapat diposting. | Sistem menolak posting karena total debit dan kredit tidak seimbang. | Pass | [Evidence](./screenshots/TC-009-unbalanced-journal.png) | - |
| TC-010 | Memposting jurnal valid | Status jurnal berubah menjadi Posted. | Jurnal berhasil diposting dan status berubah dari Draft menjadi Posted. | Pass | [Evidence](./screenshots/TC-010-journal-posting.png) | - |
| TC-011 | Memeriksa posted journal pada General Ledger | Transaksi ditampilkan pada account terkait. | Transaksi dari posted journal muncul pada General Ledger sesuai account yang digunakan. | Pass | [Evidence](./screenshots/TC-011-general-ledger.png) | - |
| TC-012 | Memeriksa Trial Balance | Total debit sama dengan total kredit. | Trial Balance menampilkan total debit dan total kredit dengan nilai yang sama. | Pass | [Evidence](./screenshots/TC-012-trial-balance.png) | - |
| TC-013 | Memeriksa Profit and Loss | Pendapatan, beban, dan laba atau rugi ditampilkan dengan benar. | Profit and Loss menampilkan pendapatan, beban, dan hasil laba atau rugi sesuai posted journal. | Pass | [Evidence](./screenshots/TC-013-profit-loss.png) | - |
| TC-014 | Memeriksa Balance Sheet | Aset, liabilitas, dan ekuitas ditampilkan dengan benar. | Balance Sheet menampilkan nilai berdasarkan posted journal dan berada dalam kondisi balance. | Pass | [Evidence](./screenshots/TC-014-balance-sheet.png) | - |
| TC-015 | Mengakses fitur dengan permission yang sesuai | Fitur dapat diakses oleh pengguna yang berwenang. | Pengguna dengan permission yang sesuai berhasil mengakses dan menjalankan fitur. | Pass | [Evidence](./screenshots/TC-015-authorized-access.png) | - |
| TC-016 | Auditor melihat General Journal berstatus Draft | Auditor dapat melihat Journal Entry Draft sesuai hak akses yang ditentukan. | Auditor tidak dapat membuka atau melihat Journal Entry berstatus Draft. | **Fail** | [Evidence](./screenshots/TC-016-auditor-draft.png) | BUG-001 |
| TC-017 | Memeriksa Audit Logs setelah posting jurnal | Aktivitas posting tercatat dengan action POST. | Aktivitas posting tercatat sebagai UPDATE dan tidak terdapat action POST. | **Fail** | [Evidence](./screenshots/TC-017-audit-post.png) | BUG-003 |
| TC-018 | Memilih sub-parent sebagai parent pada Chart of Accounts | Account pada level sub-parent dapat dipilih sebagai parent. | Account pada level sub-parent tidak tersedia atau tidak dapat dipilih sebagai parent. | **Fail** | [Evidence](./screenshots/TC-018-coa-sub-parent.png) | BUG-002 |

## 5. Status Pengujian

| Status | Jumlah |
|---|---:|
| Pass | 15 |
| Fail | 3 |
| Blocked | 0 |
| Not Executed | 0 |
| **Total** | **18** |

Dari **18 Test Case utama** yang dieksekusi, sebanyak **15 Test Case dinyatakan Pass** dan **3 Test Case dinyatakan Fail**.

Tingkat keberhasilan pengujian awal:

**Pass Rate = 15 / 18 × 100% = 83,33%**

Status tersebut merupakan hasil Test Execution awal sebelum defect diperbaiki dan dilakukan retesting.

Pengujian tambahan menggunakan teknik **Boundary Value Analysis** dan **Decision Table Testing** telah dilaksanakan dengan total **7 skenario dan seluruhnya menghasilkan status Pass**.

Hasil pengujian tambahan tersebut dicatat secara terpisah dan tidak mengubah hasil historis 18 Test Case utama.

## 6. Evidence

Evidence hasil pengujian disimpan pada folder [screenshots](./screenshots/).

Setiap evidence menggunakan Test Case ID sebagai referensi dengan format:

`TC-[ID]-[deskripsi].png`

Evidence utama untuk Test Case yang menghasilkan defect:

- [TC-016 - Auditor Draft](./screenshots/TC-016-auditor-draft.png)
- [TC-018 - CoA Sub-Parent](./screenshots/TC-018-coa-sub-parent.png)
- [TC-017 - Audit Log Posting](./screenshots/TC-017-audit-post.png)

Evidence seluruh Test Case dapat diakses melalui kolom Evidence pada tabel Test Execution.

## 7. Defect

Test Case dengan status Fail dicatat pada tahap Bug Management.

| Defect ID | Test Case ID | Deskripsi Singkat | Evidence |
|---|---|---|---|
| BUG-001 | TC-016 | Auditor tidak dapat melihat General Journal berstatus Draft. | [Evidence](./screenshots/TC-016-auditor-draft.png) |
| BUG-002 | TC-018 | Chart of Accounts tidak dapat memilih account pada level sub-parent sebagai parent. | [Evidence](./screenshots/TC-018-coa-sub-parent.png) |
| BUG-003 | TC-017 | Aktivitas Journal Posting pada Audit Logs tercatat sebagai UPDATE, bukan POST. | [Evidence](./screenshots/TC-017-audit-post.png) |

Detail root cause, perbaikan, evidence before/after, dan hasil retesting tersedia pada [Bug Report](../06-bug-management/bug-report.md).

## 8. Keterkaitan dengan Testing Types

Test Execution utama menggunakan pendekatan Black Box Testing, tetapi Test Case yang dieksekusi juga berkaitan dengan beberapa jenis pengujian lainnya.

| Testing Type | Test Case Terkait | Dokumentasi |
|---|---|---|
| Black Box Testing | TC-001 sampai TC-018 | [Black Box Testing](../07-testing-types/black-box-testing.md) |
| Functional Testing | TC-001, TC-003, TC-005, TC-007, TC-010 sampai TC-014, TC-017, TC-018 | [Functional Testing](../07-testing-types/functional-testing.md) |
| Integration Testing | TC-007, TC-010 sampai TC-014 | [Integration Testing](../07-testing-types/integration-testing.md) |
| Negative Testing | TC-002, TC-004, TC-006, TC-009 | [Negative Testing](../07-testing-types/negative-testing.md) |
| RBAC Testing | TC-015, TC-016 | [RBAC Testing](../07-testing-types/rbac-testing.md) |
| Regression Testing | TC-016, TC-017, TC-018 setelah perbaikan | [Regression Testing](../07-testing-types/regression-testing.md) |
| Boundary Value Analysis & Decision Table Testing | BVA-001 sampai BVA-003; DT-001 sampai DT-004 | [Black Box Testing](../07-testing-types/black-box-testing.md) |

Dokumentasi White Box, Grey Box, Unit, HTTP Endpoint, Security, Performance, dan Automation Testing tersedia secara terpisah karena menggunakan metode atau aktivitas pengujian tambahan.

Ringkasan hasil pengujian tambahan tersedia pada [Additional Test Execution](./additional-test-execution.md).

## 9. Kesimpulan

Berdasarkan pelaksanaan **18 Manual Test Case** menggunakan pendekatan Black Box Testing, sebanyak **15 Test Case berhasil (Pass)** dan **3 Test Case gagal (Fail)**, dengan tingkat keberhasilan awal sebesar **83,33%**.

Teknik Black Box Testing yang diterapkan pada FAMS meliputi:

1. **Equivalence Partitioning** untuk menguji kelompok kondisi valid dan invalid.
2. **State Transition Testing** untuk memverifikasi perubahan status Journal Entry.
3. **Use Case Testing** untuk memverifikasi alur proses bisnis akuntansi.
4. **Boundary Value Analysis** untuk menguji batas minimum jumlah Journal Entry Lines.
5. **Decision Table Testing** untuk memverifikasi kombinasi permission, status jurnal, dan keseimbangan debit/kredit.

Sebanyak **7 skenario tambahan** pada Boundary Value Analysis dan Decision Table Testing telah dijalankan dan seluruhnya menghasilkan status **Pass**.

Sebagian besar fungsi utama FAMS telah berjalan sesuai Expected Result. Namun, ditemukan tiga defect pada:

1. Akses Auditor terhadap General Journal berstatus Draft.
2. Pemilihan account pada level sub-parent sebagai parent pada Chart of Accounts.
3. Pencatatan action Journal Posting pada Audit Logs.

Defect yang ditemukan dilanjutkan ke tahap [Bug Management](../06-bug-management/bug-report.md) untuk proses perbaikan, retesting, dan regression testing.

Hasil akhir seluruh kegiatan pengujian didokumentasikan pada [Test Summary Report](../10-test-summary/test-summary-report.md).