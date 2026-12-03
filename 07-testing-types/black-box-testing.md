# Black-Box Testing

## 1. Pengertian

**Black-Box Testing** adalah metode pengujian perangkat lunak yang memeriksa fungsi aplikasi berdasarkan input dan output tanpa melihat atau bergantung pada struktur kode internal program. Penguji memberikan input atau melakukan tindakan melalui antarmuka aplikasi, kemudian membandingkan hasil aktual dengan hasil yang diharapkan (*Expected Result*).

Pada pengujian ini, perhatian utama berada pada perilaku aplikasi dari sudut pandang pengguna, termasuk validasi data, aturan bisnis, respons sistem, dan hasil proses.

## 2. Tujuan Black-Box Testing pada FAMS

Black-Box Testing pada **Financial Accounting Management System (FAMS)** bertujuan untuk memastikan bahwa fitur aplikasi bekerja sesuai kebutuhan dan business rules yang telah ditentukan. Pengujian difokuskan pada:

- Memastikan pengguna dapat login menggunakan credential yang valid dan ditolak ketika menggunakan credential yang salah.
- Memastikan Chart of Accounts menerima data yang valid dan menolak kode account duplikat.
- Memastikan transaksi hanya dapat dibuat pada Accounting Period yang terbuka.
- Memastikan Journal Entry dapat dibuat dan total debit serta kredit divalidasi.
- Memastikan jurnal yang valid dapat diposting dan jurnal yang tidak seimbang tidak dapat diposting.
- Memastikan hasil transaksi yang telah diposting ditampilkan pada laporan terkait.
- Memastikan akses fitur mengikuti role dan permission pengguna.
- Memastikan aktivitas penting dicatat pada Audit Logs dengan action yang sesuai.

## 3. Ruang Lingkup Pengujian

Pengujian dilakukan pada aplikasi FAMS berbasis web yang menggunakan Laravel dan MySQL. Pengujian manual dicatat pada **local development environment** menggunakan Google Chrome dan Microsoft Edge serta data khusus pengujian.

| Area yang diuji | Perilaku yang diverifikasi | Referensi Test Case |
|---|---|---|
| Authentication | Login valid berhasil dan password salah ditolak. | TC-001, TC-002 |
| Chart of Accounts | Account valid dapat dibuat, kode duplikat ditolak, dan sub-parent dapat dipilih sebagai parent. | TC-003, TC-004, TC-018 |
| Accounting Period | Jurnal dapat dibuat pada periode Open dan ditolak pada periode Closed. | TC-005, TC-006 |
| General Journal | Journal Entry dapat disimpan sebagai Draft. | TC-007 |
| Journal Balance Validation | Jurnal seimbang dikenali sebagai balanced dan jurnal tidak seimbang tidak dapat diposting. | TC-008, TC-009 |
| Journal Posting | Jurnal valid berubah dari Draft menjadi Posted. | TC-010 |
| Financial Reports | Posted journal tercermin pada General Ledger, Trial Balance, Profit and Loss, dan Balance Sheet. | TC-011–TC-014 |
| Role-Based Access Control | Pengguna dengan permission dapat mengakses fitur dan hak Auditor pada Draft Journal diperiksa. | TC-015, TC-016 |
| Audit Logs | Aktivitas posting tercatat menggunakan action POST. | TC-017 |

## 4. Teknik Pengujian

Test Plan kelompok menetapkan penggunaan teknik berikut pada fitur yang memiliki kelompok data dan batas nilai yang sesuai:

### 4.1 Equivalence Partitioning

**Equivalence Partitioning** membagi data input ke dalam kelompok yang diperkirakan memiliki perilaku sistem yang sama. Penguji memilih perwakilan dari kelompok valid dan tidak valid agar pengujian lebih terarah.

Contoh penerapan pada FAMS:

- Credential login valid dan credential login tidak valid (TC-001 dan TC-002).
- Kode Chart of Accounts yang belum digunakan dan kode yang sudah terdaftar (TC-003 dan TC-004).
- Accounting Period berstatus Open dan Closed (TC-005 dan TC-006).
- Jurnal dengan total debit-kredit seimbang dan tidak seimbang (TC-008 dan TC-009).

### 4.2 Boundary Value Analysis

**Boundary Value Analysis** memeriksa nilai pada atau di sekitar batas yang ditetapkan oleh suatu aturan. Teknik ini dapat digunakan pada field yang memiliki batas nilai atau jumlah minimum/maksimum.

Pada FAMS, contoh area yang relevan untuk dianalisis adalah jumlah baris Journal Entry dan nilai nominal debit/kredit. Test Case yang tersedia mencatat bahwa Journal Entry dibuat dengan minimal dua baris transaksi (TC-007). Namun, dokumentasi hasil pengujian yang tersedia belum merinci serangkaian nilai batas untuk seluruh field; karena itu, tidak dinyatakan bahwa seluruh boundary telah diuji.

## 5. Contoh Pelaksanaan Black-Box Testing

| Test Case | Input atau tindakan | Expected Result | Actual Result awal | Status awal |
|---|---|---|---|---|
| TC-001 | Login menggunakan credential valid. | Pengguna berhasil login dan diarahkan ke Dashboard. | Login berhasil dan Dashboard ditampilkan. | Pass |
| TC-002 | Login menggunakan password salah. | Login ditolak dan pesan kesalahan ditampilkan. | Login ditolak dan pesan credential tidak valid ditampilkan. | Pass |
| TC-004 | Membuat account menggunakan kode yang sudah terdaftar. | Sistem menolak kode account duplikat. | Sistem menolak penyimpanan dan menampilkan validasi. | Pass |
| TC-006 | Membuat jurnal pada Accounting Period berstatus Closed. | Sistem menolak pembuatan jurnal. | Journal Entry tidak dapat dibuat. | Pass |
| TC-009 | Memposting jurnal dengan total debit dan kredit tidak seimbang. | Jurnal tidak dapat diposting. | Sistem menolak posting karena jurnal tidak seimbang. | Pass |
| TC-010 | Memposting jurnal yang valid dan seimbang. | Status berubah dari Draft menjadi Posted. | Jurnal berhasil diposting. | Pass |
| TC-016 | Auditor membuka daftar General Journal berstatus Draft. | Auditor dapat melihat Draft sesuai hak akses yang ditentukan. | Auditor tidak dapat membuka atau melihat Draft. | Fail — BUG-001 |
| TC-018 | Memilih account pada level sub-parent sebagai parent. | Account sub-parent dapat dipilih. | Account sub-parent tidak tersedia atau tidak dapat dipilih. | Fail — BUG-002 |

Status pada tabel merupakan hasil eksekusi awal yang tercatat dalam Test Execution Report. TC-017 juga gagal pada eksekusi awal karena aktivitas Journal Posting dicatat sebagai UPDATE, bukan POST (BUG-003).

## 6. Hasil Pengujian

Berdasarkan Test Execution Report, terdapat **18 Test Case** yang dijalankan dengan hasil awal:

| Status awal | Jumlah |
|---|---:|
| Pass | 15 |
| Fail | 3 |
| Blocked | 0 |
| Not Executed | 0 |
| **Total** | **18** |

Pass Rate awal adalah **15 / 18 × 100% = 83,33%**.

Tiga defect yang ditemukan dicatat pada Bug Management:

- **BUG-001 (TC-016):** Auditor tidak dapat melihat General Journal berstatus Draft.
- **BUG-002 (TC-018):** Account pada level sub-parent tidak dapat dipilih sebagai parent pada Chart of Accounts.
- **BUG-003 (TC-017):** Aktivitas Journal Posting tercatat sebagai UPDATE, bukan POST.

Menurut Bug Management, ketiga defect telah diperbaiki dan Test Case terkait dijalankan kembali. Hasil retest untuk TC-016, TC-018, dan TC-017 adalah **Pass**, sehingga ketiga defect berstatus **Closed**.

## 7. Kesimpulan

Black-Box Testing digunakan untuk memeriksa kesesuaian perilaku FAMS dengan kebutuhan pengguna dan business rules tanpa memeriksa kode internal aplikasi. Cakupan pengujian meliputi Authentication, Chart of Accounts, Accounting Period, General Journal, validasi debit-kredit, Journal Posting, laporan keuangan, RBAC, dan Audit Logs.

Pada eksekusi awal, 15 dari 18 Test Case memperoleh status Pass dan tiga Test Case menghasilkan defect. Dokumentasi Bug Management menyatakan ketiga defect telah diperbaiki dan seluruh Test Case terkait berhasil melewati retest. Rincian langkah, hasil aktual, dan bukti pengujian tersedia pada [Test Cases](../04-test-design/test-cases.md), [Test Execution Report](../05-test-execution/test-execution-report.md), dan [Bug Report](../06-bug-management/bug-report.md).

## 8. Referensi Internal

- [Application Overview](../01-object-under-test/application-overview.md)
- [Feature List](../01-object-under-test/feature-list.csv)
- [Test Plan](../03-test-plan/test-plan.md)
- [Test Scenarios](../04-test-design/test-scenarios.md)
- [Test Cases](../04-test-design/test-cases.md)
- [Test Execution Report](../05-test-execution/test-execution-report.md)
- [Bug Report](../06-bug-management/bug-report.md)
