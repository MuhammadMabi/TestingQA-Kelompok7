# Functional Testing

## 1. Pengertian

**Functional Testing** adalah jenis pengujian perangkat lunak yang bertujuan memastikan setiap fungsi aplikasi berjalan sesuai kebutuhan dan spesifikasi yang telah ditentukan. Pengujian berfokus pada apa yang dilakukan sistem, mulai dari menerima input, menjalankan proses atau aturan bisnis, hingga menghasilkan output yang diharapkan.

Functional Testing memeriksa perilaku fitur dari sudut pandang pengguna. Hasil aktual dibandingkan dengan *Expected Result* untuk menentukan apakah fungsi tersebut berjalan dengan benar.

## 2. Tujuan Functional Testing pada FAMS

Functional Testing pada **Financial Accounting Management System (FAMS)** dilakukan untuk memastikan fitur utama sistem mendukung proses pencatatan dan pengelolaan transaksi keuangan. Tujuan pengujian meliputi:

- Memastikan proses Authentication berjalan sesuai credential pengguna.
- Memastikan pengelolaan Chart of Accounts dan Accounting Period mengikuti aturan yang ditetapkan.
- Memastikan pengguna dapat membuat Journal Entry dengan data yang valid.
- Memastikan validasi keseimbangan total debit dan kredit berjalan sebelum jurnal diposting.
- Memastikan proses Journal Posting mengubah status jurnal dengan benar.
- Memastikan posted journal menjadi dasar tampilan General Ledger dan laporan keuangan.
- Memastikan fitur hanya dapat digunakan oleh pengguna yang memiliki role dan permission sesuai.
- Memastikan aktivitas penting tercatat pada Audit Logs.

## 3. Ruang Lingkup Functional Testing

Ruang lingkup mengacu pada fitur dan Test Scenario yang tercantum dalam dokumentasi kelompok.

| No. | Fitur | Fungsi yang diuji | Test Case |
|---:|---|---|---|
| 1 | Authentication | Login dengan credential valid dan penolakan password salah. | TC-001, TC-002 |
| 2 | Chart of Accounts | Membuat account, menolak kode duplikat, dan memilih account sub-parent sebagai parent. | TC-003, TC-004, TC-018 |
| 3 | Accounting Period | Mengizinkan pembuatan jurnal pada periode Open dan menolak pada periode Closed. | TC-005, TC-006 |
| 4 | General Journal | Membuat Journal Entry minimal dua baris dan menyimpannya sebagai Draft. | TC-007 |
| 5 | Journal Balance Validation | Memastikan total debit dan kredit seimbang sebelum posting. | TC-008, TC-009 |
| 6 | Journal Posting | Memposting jurnal valid dan mengubah status Draft menjadi Posted. | TC-010 |
| 7 | General Ledger | Menampilkan transaksi dari posted journal pada account terkait. | TC-011 |
| 8 | Trial Balance | Menampilkan total debit dan kredit yang sama. | TC-012 |
| 9 | Profit and Loss | Menampilkan pendapatan, beban, dan hasil laba atau rugi berdasarkan posted journal. | TC-013 |
| 10 | Balance Sheet | Menampilkan aset, liabilitas, dan ekuitas berdasarkan posted journal. | TC-014 |
| 11 | Role-Based Access Control | Mengizinkan akses berdasarkan permission dan memeriksa akses Auditor terhadap Draft Journal. | TC-015, TC-016 |
| 12 | Audit Logs | Mencatat aktivitas Journal Posting dengan action POST. | TC-017 |

## 4. Pendekatan dan Prosedur Pengujian

Functional Testing dilakukan dengan menjalankan Test Case yang telah disusun pada tahap Test Design. Secara umum, prosedurnya adalah:

1. Menentukan fitur dan kebutuhan yang akan diuji berdasarkan Feature List dan Test Scenario.
2. Menyiapkan akun pengguna serta Test Data yang sesuai.
3. Membuka fitur FAMS melalui browser pada local development environment.
4. Melakukan langkah pengujian sesuai Test Case.
5. Mengamati respons aplikasi dan hasil proses.
6. Membandingkan Actual Result dengan Expected Result.
7. Mencatat status Pass atau Fail serta menyimpan screenshot sebagai evidence.
8. Jika ditemukan ketidaksesuaian, mencatat defect pada Bug Management untuk ditindaklanjuti.

Test Case dinyatakan **Pass** apabila Actual Result sesuai dengan Expected Result, dan **Fail** apabila hasil aktual tidak sesuai.

## 5. Contoh Functional Test Case

| Test Case | Skenario | Expected Result | Actual Result awal | Status awal |
|---|---|---|---|---|
| TC-003 | Membuat Chart of Account dengan data valid. | Account berhasil disimpan. | Account berhasil dibuat dan ditampilkan pada Chart of Accounts. | Pass |
| TC-005 | Membuat jurnal pada Accounting Period terbuka. | Journal Entry dapat disimpan. | Journal Entry berhasil disimpan pada periode berstatus Open. | Pass |
| TC-008 | Membuat jurnal dengan total debit dan kredit seimbang. | Jurnal dinyatakan balanced. | Total debit dan kredit sama. | Pass |
| TC-009 | Membuat jurnal dengan total debit dan kredit tidak seimbang. | Jurnal tidak dapat diposting. | Sistem menolak posting karena total debit dan kredit tidak seimbang. | Pass |
| TC-010 | Memposting jurnal valid dan seimbang. | Status berubah dari Draft menjadi Posted. | Jurnal berhasil diposting dan status berubah menjadi Posted. | Pass |
| TC-012 | Membuka Trial Balance setelah jurnal diposting. | Total debit sama dengan total kredit. | Trial Balance menampilkan total debit dan kredit dengan nilai yang sama. | Pass |
| TC-013 | Membuka Profit and Loss pada periode yang memiliki posted journal. | Pendapatan, beban, dan laba atau rugi ditampilkan dengan benar. | Laporan menampilkan nilai sesuai posted journal. | Pass |
| TC-014 | Membuka Balance Sheet pada periode yang memiliki posted journal. | Aset, liabilitas, dan ekuitas ditampilkan dengan benar. | Laporan menampilkan nilai berdasarkan posted journal dan berada dalam kondisi balance. | Pass |
| TC-017 | Memeriksa Audit Logs setelah Journal Entry diposting. | Aktivitas posting tercatat dengan action POST. | Aktivitas tercatat sebagai UPDATE. | Fail — BUG-003 |

Tabel menunjukkan contoh hasil eksekusi awal. Hasil lengkap 18 Test Case dapat dilihat pada [Test Execution Report](../05-test-execution/test-execution-report.md).

## 6. Tools dan Environment

| Komponen | Penggunaan |
|---|---|
| Financial Accounting Management System | Aplikasi yang diuji. |
| Local Development Environment | Environment untuk manual Functional Testing. |
| Google Chrome dan Microsoft Edge | Browser untuk menjalankan pengujian manual. |
| Cypress | Otomatisasi beberapa skenario end-to-end terkait Authentication, General Journal, dan RBAC. |
| Screenshot Evidence | Bukti visual hasil pelaksanaan Test Case. |

Cypress digunakan untuk beberapa skenario otomatis yang mendukung pengujian fungsi, yaitu TC-001, TC-002, TC-009, TC-010, TC-015, dan TC-016. Dokumentasi Automation Testing mencatat keenam automated test tersebut berstatus Pass. Hasil otomatisasi tidak menggantikan keseluruhan 18 Test Case manual.

## 7. Hasil Functional Testing

Berdasarkan Test Execution Report, hasil awal pelaksanaan adalah:

| Status | Jumlah |
|---|---:|
| Pass | 15 |
| Fail | 3 |
| Blocked | 0 |
| Not Executed | 0 |
| **Total** | **18** |

Pass Rate awal:

**15 / 18 × 100% = 83,33%**

Tiga defect yang ditemukan adalah:

| Defect ID | Test Case | Temuan | Status akhir menurut Bug Management |
|---|---|---|---|
| BUG-001 | TC-016 | Auditor tidak dapat melihat General Journal berstatus Draft. | Closed — retest Pass |
| BUG-002 | TC-018 | Account pada level sub-parent tidak dapat dipilih sebagai parent. | Closed — retest Pass |
| BUG-003 | TC-017 | Journal Posting tercatat sebagai UPDATE, bukan POST, pada Audit Logs. | Closed — retest Pass |

Bug Management menyatakan seluruh defect telah diperbaiki dan ketiga Test Case terkait berhasil melewati retesting. Dengan demikian, hasil awal dan hasil setelah perbaikan perlu dibedakan ketika membaca laporan: angka 15 Pass dan 3 Fail merupakan hasil eksekusi awal, sedangkan tiga defect tersebut kemudian berstatus Closed setelah retest.

## 8. Kesimpulan

Functional Testing dilakukan untuk memastikan fungsi FAMS berjalan sesuai kebutuhan dan aturan bisnis, mulai dari Authentication, pengelolaan akun dan periode, pencatatan serta posting jurnal, penyajian laporan keuangan, kontrol akses, hingga Audit Logs.

Pada pelaksanaan awal, 15 dari 18 Test Case memperoleh status Pass dan tiga Test Case menghasilkan defect. Ketiga defect tersebut telah diperbaiki dan dinyatakan Pass pada retesting berdasarkan Bug Management. Hasil ini menunjukkan pentingnya pelaksanaan Functional Testing untuk menemukan ketidaksesuaian fungsi sebelum aplikasi digunakan lebih lanjut.

## 9. Referensi Internal

- [Application Overview](../01-object-under-test/application-overview.md)
- [Feature List](../01-object-under-test/feature-list.csv)
- [Test Plan](../03-test-plan/test-plan.md)
- [Test Scenarios](../04-test-design/test-scenarios.md)
- [Test Cases](../04-test-design/test-cases.md)
- [Test Data](../04-test-design/test-data.csv)
- [Test Execution Report](../05-test-execution/test-execution-report.md)
- [Bug Report](../06-bug-management/bug-report.md)
- [Automation Testing](../08-automation-testing/README.md)
