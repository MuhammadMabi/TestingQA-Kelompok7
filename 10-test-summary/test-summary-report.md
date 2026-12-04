# Test Summary Report

## 1. Tujuan

Dokumen ini merangkum keseluruhan kegiatan **Software Testing & Quality Assurance** pada **Financial Accounting Management System (FAMS)**, mulai dari Test Design, Test Execution, Bug Management, Unit Testing, Retesting, Regression Testing, Automation Testing, Performance Testing, hingga Security Testing.

Pengujian utama dilakukan pada **local development environment**, sedangkan Performance Testing dilakukan secara ringan terhadap deployment FAMS.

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
- Automation Testing

Detail penerapan setiap jenis pengujian tersedia pada [../07-testing-types/README.md](../07-testing-types/README.md).

## 3. Manual Test Execution

Sebanyak **18 Test Case** telah dieksekusi berdasarkan Test Design yang telah disusun.

| Status | Jumlah |
|---|---:|
| Pass | 15 |
| Fail | 3 |
| Blocked | 0 |
| Not Executed | 0 |
| **Total** | **18** |

Hasil awal Test Execution menunjukkan **15 Test Case Pass** dan **3 Test Case Fail**, dengan tingkat keberhasilan sebesar:

**Pass Rate = 15 / 18 × 100% = 83,33%**

Detail hasil dan evidence tersedia pada [../05-test-execution/test-execution-report.md](../05-test-execution/test-execution-report.md).

## 4. Defect dan Retesting

Tiga defect ditemukan selama Test Execution.

| Defect ID | Test Case | Temuan | Initial Result | Retest | Status |
|---|---|---|---|---|---|
| BUG-001 | TC-016 | Auditor tidak dapat melihat General Journal berstatus Draft. | Fail | Pass | Closed |
| BUG-002 | TC-018 | Sub-parent tidak dapat dipilih sebagai parent pada Chart of Accounts. | Fail | Pass | Closed |
| BUG-003 | TC-017 | Journal Posting tercatat sebagai `UPDATE` pada Audit Logs. | Fail | Pass | Closed |

Perbaikan dilakukan pada kontrol permission General Journal, query Parent Account pada Chart of Accounts, dan action pencatatan Journal Posting pada Audit Logs.

Setelah perbaikan, **TC-016, TC-017, dan TC-018** dijalankan kembali dan seluruhnya menghasilkan status **Pass**.

Detail root cause, perbaikan, evidence before/after, dan hasil retesting tersedia pada [../06-bug-management/bug-report.md](../06-bug-management/bug-report.md).

## 5. Hasil Setelah Retesting

Setelah seluruh defect diperbaiki dan dilakukan retesting:

| Status | Jumlah |
|---|---:|
| Pass | 18 |
| Fail | 0 |
| **Total** | **18** |

Hasil akhir pengujian:

**Final Pass Rate = 18 / 18 × 100% = 100%**

Hasil tersebut menunjukkan seluruh Test Case dalam ruang lingkup pengujian menghasilkan Actual Result sesuai dengan Expected Result setelah proses perbaikan dan retesting.

## 6. Unit Testing

Unit Testing dilakukan menggunakan **PHPUnit** untuk memverifikasi logic keseimbangan Journal Entry secara terisolasi.

| Unit Test | Skenario | Result |
|---|---|---|
| UT-001 | Total Debit = Total Credit | Pass |
| UT-002 | Total Debit ≠ Total Credit | Pass |
| **Total** | **2 Unit Tests** | **2 Pass** |

Sebanyak **2 dari 2 Unit Test berhasil (100% Pass)**.

Source Unit Test dan evidence tersedia pada:

- [../08-automation-testing/tests/phpunit/JournalBalanceTest.php](../08-automation-testing/tests/phpunit/JournalBalanceTest.php).
- [../08-automation-testing/tests/phpunit/screenshots/phpunit-result.png](../08-automation-testing/tests/phpunit/screenshots/phpunit-result.png).

Detail pengujian tersedia pada [../07-testing-types/unit-testing.md](../07-testing-types/unit-testing.md).

## 7. Automation Testing

Automation Testing dilakukan menggunakan **Cypress** untuk End-to-End Testing terhadap skenario yang stabil dan berulang.

| Automation ID | Test Case | Skenario | Result |
|---|---|---|---|
| AT-001 | TC-001 | Valid Login | Pass |
| AT-002 | TC-002 | Invalid Login | Pass |
| AT-003 | TC-009 | Unbalanced Journal | Pass |
| AT-004 | TC-010 | Balanced Journal Posting | Pass |
| AT-005 | TC-015 | Authorized Access | Pass |
| AT-006 | TC-016 | Auditor View Draft Journal | Pass |
| **Total** | **6 Automated Tests** |  | **6 Pass** |

Seluruh **6 automated test berhasil dieksekusi dengan status Pass**, sehingga Automation Testing memperoleh tingkat keberhasilan **100%**.

TC-016 juga digunakan sebagai regression automation setelah perbaikan BUG-001.

Implementasi dan evidence tersedia pada [../08-automation-testing/README.md](../08-automation-testing/README.md).

## 8. Performance Testing

Performance Testing dilakukan menggunakan **Apache JMeter 5.6.3** terhadap deployment FAMS pada [https://fams.dinamika-si.com](https://fams.dinamika-si.com).

Pengujian menggunakan **10 virtual users**, ramp-up **10 detik**, dan **1 iteration**.

| Scenario | Samples | Average | Min | Max | Error Rate | Throughput |
|---|---:|---:|---:|---:|---:|---:|
| PT-001 - Login Page | 10 | 433 ms | 176 ms | 1.509 ms | 0.00% | 1.1/sec |
| PT-002 - Application Root | 10 | 713 ms | 208 ms | 4.861 ms | 0.00% | 57.4/min |
| **Total** | **20** | **573 ms** | **176 ms** | **4.861 ms** | **0.00%** | **1.6/sec** |

Seluruh **20 samples berhasil diproses tanpa error**, dengan rata-rata response time keseluruhan sebesar **573 ms** dan Error Rate **0.00%**.

Maximum response time tertinggi sebesar **4.861 ms** tercatat pada Application Root. Pengujian ini merupakan performance test ringan dan tidak digunakan sebagai pengukuran kapasitas maksimum atau stress testing terhadap server.

Dokumentasi dan evidence tersedia pada:

- [../07-testing-types/performance-testing.md](../07-testing-types/performance-testing.md).
- [../08-automation-testing/tests/performance/fams-performance.jmx](../08-automation-testing/tests/performance/fams-performance.jmx).
- [../08-automation-testing/tests/performance/screenshots/jmeter-summary.png](../08-automation-testing/tests/performance/screenshots/jmeter-summary.png).

## 9. Security Testing

Security Testing dilakukan untuk memverifikasi mekanisme **Authentication dan Authorization** pada FAMS.

Fokus pengujian mencakup:

- Authentication pengguna.
- Penolakan credential yang tidak valid.
- Authorization berdasarkan role dan permission.
- Pembatasan Journal Posting.
- Route Protection.
- Permission Validation.
- Role-Based Access Control.

Security Testing difokuskan pada kontrol akses aplikasi dan tidak mencakup penetration testing atau vulnerability assessment terhadap production environment.

Detail pengujian tersedia pada [../07-testing-types/security-testing.md](../07-testing-types/security-testing.md).

## 10. Regression Testing

Regression Testing dilakukan setelah perbaikan terhadap ketiga defect yang ditemukan.

| Defect | Test Case | Retest Result | Final Status |
|---|---|---|---|
| BUG-001 | TC-016 | Pass | Closed |
| BUG-002 | TC-018 | Pass | Closed |
| BUG-003 | TC-017 | Pass | Closed |

Fungsi terkait General Journal, Chart of Accounts, RBAC, dan Audit Logs diperiksa kembali setelah perubahan.

Seluruh defect berhasil diperbaiki dan dinyatakan **Closed**.

Detail tersedia pada [../07-testing-types/regression-testing.md](../07-testing-types/regression-testing.md).

## 11. Ringkasan Hasil Akhir

| Pengujian | Total | Berhasil | Gagal | Hasil |
|---|---:|---:|---:|---|
| Initial Test Execution | 18 Test Case | 15 | 3 | 83,33% Pass |
| Defect Retesting | 3 Retest | 3 | 0 | 100% Pass |
| Final Test Result | 18 Test Case | 18 | 0 | 100% Pass |
| PHPUnit | 2 Unit Test | 2 | 0 | 100% Pass |
| Cypress Automation | 6 Automated Test | 6 | 0 | 100% Pass |
| JMeter Performance | 20 Samples | 20 | 0 | 0.00% Error |
| Defect Resolution | 3 Defect | 3 Closed | 0 Open | 100% Closed |

## 12. Dokumentasi Terkait

| Tahap | Dokumentasi |
|---|---|
| Object Under Test | [../01-object-under-test/application-overview.md](../01-object-under-test/application-overview.md) |
| Test Plan | [../03-test-plan/test-plan.md](../03-test-plan/test-plan.md) |
| Test Design | [../04-test-design/README.md](../04-test-design/README.md) |
| Test Execution | [../05-test-execution/test-execution-report.md](../05-test-execution/test-execution-report.md) |
| Bug Management | [../06-bug-management/bug-report.md](../06-bug-management/bug-report.md) |
| Testing Types | [../07-testing-types/README.md](../07-testing-types/README.md) |
| Automation Testing | [../08-automation-testing/README.md](../08-automation-testing/README.md) |
| QA Consultation | [../09-qa-consultation/qa-consultation.md](../09-qa-consultation/qa-consultation.md) |

## 13. Kesimpulan

Berdasarkan seluruh proses **Software Testing & Quality Assurance** yang dilakukan, fungsi utama **Financial Accounting Management System (FAMS)** telah diuji melalui **18 Test Case**.

Pada Test Execution awal ditemukan **3 defect**, sehingga hasil awal adalah **15 Pass dan 3 Fail dengan Pass Rate 83,33%**. Seluruh defect kemudian diperbaiki dan dilakukan retesting hingga menghasilkan **18 dari 18 Test Case Pass**.

Unit Testing menggunakan PHPUnit menghasilkan **2 dari 2 Unit Test Pass**, sedangkan End-to-End Automation Testing menggunakan Cypress menghasilkan **6 dari 6 Automated Test Pass**.

Performance Testing menggunakan Apache JMeter terhadap deployment FAMS berhasil mengeksekusi **20 samples dengan Error Rate 0.00%** dan rata-rata response time keseluruhan **573 ms**.

Security Testing juga dilakukan dengan fokus pada Authentication, Authorization, RBAC, Route Protection, dan Permission Validation.

Berdasarkan ruang lingkup pengujian yang telah dilakukan, seluruh Test Case yang dirancang telah memenuhi Expected Result setelah proses perbaikan dan retesting. Hasil pengujian ini berlaku terhadap skenario dan environment yang diuji dan tidak menyatakan bahwa aplikasi sepenuhnya bebas dari defect di luar ruang lingkup pengujian.