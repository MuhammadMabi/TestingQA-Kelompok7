# Test Summary Report

## 1. Tujuan

Dokumen ini merangkum keseluruhan kegiatan **Software Testing & Quality Assurance** pada **Financial Accounting Management System (FAMS)**, mulai dari Test Planning, Test Design, Test Execution, Bug Management, Retesting, Regression Testing, Automation Testing, hingga pengujian tambahan.

Pengujian utama dilakukan pada **local development environment**, sedangkan Performance Testing dilakukan terhadap deployment FAMS menggunakan beban ringan.

## 2. Ruang Lingkup

Pengujian difokuskan pada fungsi dan business rules utama FAMS, meliputi:

- Authentication
- Chart of Accounts
- Accounting Period
- General Journal
- Journal Balance Validation
- Journal Posting
- General Ledger
- Trial Balance
- Profit and Loss
- Balance Sheet
- Role-Based Access Control
- Audit Logs

Pendekatan dan jenis pengujian yang diterapkan meliputi:

- Black Box Testing
- Grey Box Testing
- White Box Testing
- Unit Testing
- Functional Testing
- Integration Testing
- Negative Testing
- Non-Functional Testing
- Performance Testing
- Security Testing
- RBAC Testing
- Regression Testing
- HTTP Endpoint Testing
- User Acceptance Testing
- Automation Testing

Detail metode pengujian tersedia pada [Testing Types](../07-testing-types/README.md).

## 3. Manual Test Execution

Sebanyak **18 Manual Test Case** telah dieksekusi menggunakan pendekatan Black Box Testing.

Teknik yang digunakan meliputi:

- Equivalence Partitioning
- State Transition Testing
- Use Case Testing
- Boundary Value Analysis
- Decision Table Testing

Boundary Value Analysis dan Decision Table Testing dilaksanakan sebagai pengujian tambahan di luar 18 Test Case utama.

### Hasil Eksekusi Awal

| Status | Jumlah |
|---|---:|
| Pass | 15 |
| Fail | 3 |
| Blocked | 0 |
| Not Executed | 0 |
| **Total** | **18** |

**Initial Pass Rate = 15 / 18 × 100% = 83,33%**

Detail hasil dan evidence tersedia pada [Test Execution Report](../05-test-execution/test-execution-report.md).

### Pengujian Teknik Tambahan

| Teknik | Test ID | Total | Pass | Fail |
|---|---|---:|---:|---:|
| Boundary Value Analysis | BVA-001 sampai BVA-003 | 3 | 3 | 0 |
| Decision Table Testing | DT-001 sampai DT-004 | 4 | 4 | 0 |
| **Total** | | **7** | **7** | **0** |

Seluruh **7 skenario tambahan menghasilkan status Pass**.

Boundary Value Analysis digunakan untuk memverifikasi batas minimum dua Journal Entry Lines, sedangkan Decision Table Testing digunakan untuk memverifikasi kombinasi permission, status jurnal, dan keseimbangan debit/kredit.

## 4. Defect dan Retesting

Tiga defect ditemukan selama Test Execution awal.

| Defect ID | Test Case | Temuan | Severity | Retest | Status |
|---|---|---|---|---|---|
| BUG-001 | TC-016 | Auditor tidak dapat melihat General Journal berstatus Draft. | Medium | Pass | Closed |
| BUG-002 | TC-018 | Sub-parent tidak dapat dipilih sebagai parent pada Chart of Accounts. | Medium | Pass | Closed |
| BUG-003 | TC-017 | Journal Posting tercatat sebagai UPDATE pada Audit Logs. | Medium | Pass | Closed |

Perbaikan dilakukan pada kontrol permission General Journal, pemilihan Parent Account pada Chart of Accounts, dan pencatatan action Journal Posting pada Audit Logs.

Setelah perbaikan, ketiga Test Case dijalankan kembali dan seluruhnya menghasilkan status **Pass**.

Detail root cause, perbaikan, evidence before/after, dan retesting tersedia pada [Bug Report](../06-bug-management/bug-report.md).

## 5. Hasil Setelah Retesting

| Status | Jumlah |
|---|---:|
| Pass | 18 |
| Fail | 0 |
| **Total** | **18** |

**Final Pass Rate = 18 / 18 × 100% = 100%**

Hasil tersebut menunjukkan seluruh Test Case utama telah menghasilkan Actual Result sesuai Expected Result setelah proses perbaikan dan retesting.

## 6. Grey Box Testing

Grey Box Testing dilakukan menggunakan teknik **Matrix Testing** melalui UI-to-Database Verification.

| Test ID | Skenario | Hasil |
|---|---|---|
| GT-001 | Memverifikasi konsistensi status Journal Entry setelah posting antara UI dan database MySQL. | Pass |

Status Journal Entry pada antarmuka aplikasi menunjukkan Posted dan record yang sama pada database memiliki nilai `posted`.

**Hasil: 1/1 Pass.**

Detail dan evidence tersedia pada [Grey Box Testing](../07-testing-types/grey-box-testing.md).

## 7. Unit Testing

Unit Testing dilakukan menggunakan **PHPUnit** dengan teknik Positive and Negative Testing.

| Test ID | Skenario | Hasil |
|---|---|---|
| UT-001 | Total Debit = Total Credit | Pass |
| UT-002 | Total Debit ≠ Total Credit | Pass |

**Hasil: 2/2 Pass (100%).**

Source dan evidence:

- [JournalBalanceTest.php](../08-automation-testing/tests/phpunit/JournalBalanceTest.php)
- [PHPUnit Result](../08-automation-testing/tests/phpunit/screenshots/phpunit-result.png)

## 8. HTTP Endpoint Testing

HTTP Endpoint Testing dilakukan menggunakan **Laravel Feature Testing dengan PHPUnit**.

Metode yang digunakan adalah HTTP Response Assertion melalui `assertStatus()` dan `assertRedirect()`.

| Kategori | Test ID | Expected Result | Hasil |
|---|---|---|---|
| Public Endpoint | HTTP-001, HTTP-002 | HTTP 200 OK | 2 Pass |
| Protected Endpoint | HTTP-003 sampai HTTP-010 | Redirect ke Login | 8 Pass |

Ringkasan hasil:

| Metric | Hasil |
|---|---:|
| Total Test | 10 |
| Pass | 10 |
| Fail | 0 |
| Assertions | 18 |
| Duration | 0,77 detik |
| Pass Rate | 100% |

Seluruh **10 HTTP Endpoint Test menghasilkan status Pass dengan 18 assertions**.

Source dan evidence:

- [HTTP Endpoint Testing](../07-testing-types/http-endpoint-testing.md)
- [HttpEndpointTest.php](../08-automation-testing/tests/phpunit/HttpEndpointTest.php)
- [HTTP Endpoint Result](../08-automation-testing/tests/phpunit/screenshots/http-endpoint-result.png)

## 9. Automation Testing

Automation Testing dilakukan menggunakan **Cypress** dengan pendekatan End-to-End Functional Testing.

| Automation ID | Test Case | Skenario | Hasil |
|---|---|---|---|
| AT-001 | TC-001 | Valid Login | Pass |
| AT-002 | TC-002 | Invalid Login | Pass |
| AT-003 | TC-009 | Unbalanced Journal | Pass |
| AT-004 | TC-010 | Balanced Journal Posting | Pass |
| AT-005 | TC-015 | Authorized Access | Pass |
| AT-006 | TC-016 | Auditor View Draft Journal | Pass |

**Hasil: 6/6 Pass (100%).**

Automation TC-016 juga digunakan sebagai Regression Testing setelah perbaikan BUG-001.

Implementasi dan evidence tersedia pada [Automation Testing](../08-automation-testing/README.md).

## 10. Performance Testing

Performance Testing dilakukan menggunakan **Apache JMeter 5.6.3** dengan metode Lightweight Load Testing terhadap deployment FAMS.

Konfigurasi:

| Komponen | Nilai |
|---|---|
| Virtual Users | 10 |
| Ramp-Up | 10 detik |
| Iteration | 1 |
| Total Samples | 20 |

Hasil pengujian:

| Scenario | Samples | Average | Min | Max | Error Rate | Throughput |
|---|---:|---:|---:|---:|---:|---:|
| PT-001 - Login Page | 10 | 433 ms | 176 ms | 1.509 ms | 0.00% | 1.1/sec |
| PT-002 - Application Root | 10 | 713 ms | 208 ms | 4.861 ms | 0.00% | 57.4/min |
| **Total** | **20** | **573 ms** | **176 ms** | **4.861 ms** | **0.00%** | **1.6/sec** |

Seluruh **20 samples berhasil diproses tanpa error** dengan rata-rata response time keseluruhan **573 ms**.

Pengujian ini tidak digunakan sebagai pengukuran kapasitas maksimum server atau Stress Testing.

Dokumentasi dan evidence:

- [Performance Testing](../07-testing-types/performance-testing.md)
- [JMeter Test Plan](../08-automation-testing/tests/performance/fams-performance.jmx)
- [JMeter Summary Report](../08-automation-testing/tests/performance/screenshots/jmeter-summary.png)

## 11. Security Testing

Security Testing dilakukan menggunakan metode **Authentication dan Authorization Testing**.

Pengujian difokuskan pada Authentication, Authorization, RBAC, Route Protection, dan Permission Validation.

| Test ID | Skenario | Hasil |
|---|---|---|
| ST-001 | Guest mengakses halaman protected. | Pass |
| ST-002 | Login menggunakan password salah. | Pass |
| ST-003 | Auditor mencoba melakukan Journal Posting tanpa permission. | Pass |
| ST-004 | Pengguna tanpa permission mengakses User Management. | Pass |

**Hasil: 4/4 Pass (100%).**

Pengujian ini tidak mencakup Penetration Testing, Vulnerability Scanning, atau Resilience Testing.

Detail tersedia pada [Security Testing](../07-testing-types/security-testing.md).

## 12. User Acceptance Testing

User Acceptance Testing dilakukan menggunakan metode **Business Scenario-Based Testing**.

UAT dilaksanakan secara internal oleh anggota kelompok yang juga merupakan karyawan PT Dinamika Solusi Informatika sebagai perwakilan pengguna dalam konteks pengujian akademik.

Pengujian difokuskan pada tiga defect yang telah diperbaiki.

| UAT ID | Defect ID | Skenario | Hasil | Acceptance |
|---|---|---|---|---|
| UAT-001 | BUG-001 | Auditor dapat melihat General Journal Draft tanpa akses perubahan. | Pass | Accepted |
| UAT-002 | BUG-002 | Sub-parent dapat dipilih sebagai parent pada Chart of Accounts. | Pass | Accepted |
| UAT-003 | BUG-003 | Journal Posting tercatat sebagai POST pada Audit Logs. | Pass | Accepted |

**Hasil: 3/3 Pass (100%) dengan status Accepted.**

Acceptance tersebut merupakan penerimaan hasil pengujian internal pada ruang lingkup akademik, bukan sign-off resmi perusahaan untuk penggunaan aplikasi di production.

Detail tersedia pada [UAT Testing](../07-testing-types/uat-testing.md).

## 13. Regression Testing

Regression Testing dilakukan setelah perbaikan terhadap ketiga defect.

| Defect | Test Case | Retest Result | Final Status |
|---|---|---|---|
| BUG-001 | TC-016 | Pass | Closed |
| BUG-002 | TC-018 | Pass | Closed |
| BUG-003 | TC-017 | Pass | Closed |

Fungsi terkait General Journal, Chart of Accounts, RBAC, dan Audit Logs diperiksa kembali setelah perubahan.

Detail tersedia pada [Regression Testing](../07-testing-types/regression-testing.md).

## 14. Ringkasan Hasil Akhir

| Pengujian | Total | Berhasil | Gagal | Hasil |
|---|---:|---:|---:|---|
| Initial Test Execution | 18 TC | 15 | 3 | 83,33% Pass |
| Defect Retesting | 3 Retest | 3 | 0 | 100% Pass |
| Final Test Result | 18 TC | 18 | 0 | 100% Pass |
| Boundary Value Analysis | 3 Skenario | 3 | 0 | 100% Pass |
| Decision Table Testing | 4 Skenario | 4 | 0 | 100% Pass |
| Grey Box Testing | 1 Test | 1 | 0 | 100% Pass |
| Security Testing | 4 Skenario | 4 | 0 | 100% Pass |
| PHPUnit Unit Testing | 2 Test | 2 | 0 | 100% Pass |
| HTTP Endpoint Testing | 10 Test | 10 | 0 | 100% Pass |
| Cypress Automation | 6 Test | 6 | 0 | 100% Pass |
| User Acceptance Testing | 3 Skenario | 3 | 0 | 100% Pass, Accepted |
| JMeter Performance | 20 Samples | 20 | 0 | 0.00% Error |
| Defect Resolution | 3 Defect | 3 Closed | 0 Open | 100% Closed |

Jumlah pada tabel merupakan hasil dari aktivitas pengujian yang berbeda dan tidak dijumlahkan sebagai Test Case unik.

Sebagian pengujian tambahan menggunakan skenario yang berkaitan dengan 18 Manual Test Case utama.

## 15. Dokumentasi Terkait

| Tahap | Dokumentasi |
|---|---|
| Object Under Test | [Application Overview](../01-object-under-test/application-overview.md) |
| Test Plan | [Test Plan](../03-test-plan/test-plan.md) |
| Test Design | [Test Design](../04-test-design/README.md) |
| Test Execution | [Test Execution](../05-test-execution/README.md) |
| Main Execution | [Test Execution Report](../05-test-execution/test-execution-report.md) |
| Additional Execution | [Additional Test Execution](../05-test-execution/additional-test-execution.md) |
| Bug Management | [Bug Report](../06-bug-management/bug-report.md) |
| Testing Types | [Testing Types](../07-testing-types/README.md) |
| Automation Testing | [Automation Testing](../08-automation-testing/README.md) |
| QA Consultation | [QA Consultation](../09-qa-consultation/qa-consultation.md) |

## 16. Kesimpulan

Berdasarkan kegiatan **Software Testing & Quality Assurance** pada Financial Accounting Management System (FAMS), sebanyak **18 Manual Test Case utama** telah dieksekusi.

Pengujian awal menghasilkan **15 Pass dan 3 Fail** dengan Pass Rate **83,33%**. Setelah perbaikan dan retesting terhadap tiga defect, hasil akhir menjadi **18 dari 18 Test Case Pass**.

Pengujian tambahan menggunakan Boundary Value Analysis, Decision Table Testing, Grey Box Testing, Security Testing, PHPUnit, HTTP Endpoint Testing, Cypress, dan Apache JMeter memberikan evidence tambahan terhadap fungsi, validasi data, kontrol akses, konsistensi database, serta performa aplikasi.

User Acceptance Testing juga dilakukan secara internal terhadap tiga defect yang telah diperbaiki, dengan hasil **3/3 Pass dan Accepted** oleh perwakilan pengguna dalam konteks akademik.

Seluruh defect awal telah diperbaiki dan berstatus **Closed**.

Berdasarkan ruang lingkup pengujian yang dilakukan, seluruh skenario yang telah dinyatakan selesai menghasilkan Actual Result sesuai Expected Result.

Hasil pengujian berlaku pada skenario dan environment yang diuji serta tidak menyatakan bahwa aplikasi sepenuhnya bebas dari defect di luar ruang lingkup pengujian.