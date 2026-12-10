# Additional Test Execution Report

## 1. Tujuan

Dokumen ini mencatat hasil pelaksanaan pengujian tambahan pada **Financial Accounting Management System (FAMS)** di luar 18 Manual Test Case utama.

Pengujian tambahan dilakukan untuk memperluas validasi kualitas aplikasi melalui pendekatan Grey Box Testing, Security Testing, Unit Testing, HTTP Endpoint Testing, End-to-End Automation Testing, dan Performance Testing.

Hasil pengujian manual utama didokumentasikan secara terpisah pada [Test Execution Report](./test-execution-report.md).

## 2. Metode dan Tools Pengujian

| Testing Type | Metode atau Teknik | Tool | Environment |
|---|---|---|---|
| Grey Box Testing | Matrix-Based UI-to-Database Verification | Browser dan MySQL Database Client | Local Development |
| Security Testing | Authentication dan Authorization Testing | Manual Testing dan Laravel | Local Development |
| Unit Testing | Assertion-Based Unit Testing | PHPUnit | Local Development |
| HTTP Endpoint Testing | HTTP Response Assertion | Laravel Feature Testing dan PHPUnit | Local Development |
| Automation Testing | End-to-End Testing | Cypress | Local Development |
| Performance Testing | Lightweight Load Testing | Apache JMeter 5.6.3 | Deployment / Hosting |

Detail pendekatan dan metode pengujian tersedia pada [Testing Types](../07-testing-types/README.md).

## 3. Hasil Pengujian Tambahan

| Testing Type | Test ID | Total | Pass | Fail | Hasil |
|---|---|---:|---:|---:|---|
| Grey Box Testing | GT-001 | 1 | 1 | 0 | 100% Pass |
| Security Testing | ST-001 sampai ST-004 | 4 | 4 | 0 | 100% Pass |
| Unit Testing | UT-001 sampai UT-002 | 2 | 2 | 0 | 100% Pass |
| HTTP Endpoint Testing | HTTP-001 sampai HTTP-010 | 10 | 10 | 0 | 100% Pass |
| Cypress Automation | AT-001 sampai AT-006 | 6 | 6 | 0 | 100% Pass |
| Performance Testing | PT-001 dan PT-002 | 20 samples | 20 | 0 | 0.00% Error |

Hasil Performance Testing dihitung berdasarkan jumlah HTTP samples, bukan jumlah Test Case. Oleh karena itu, hasil JMeter tidak digabungkan dengan jumlah pengujian fungsional.

## 4. Detail Hasil Pengujian

### 4.1 Grey Box Testing

Grey Box Testing dilakukan untuk memverifikasi konsistensi status Journal Entry antara antarmuka aplikasi dan database MySQL.

| Test ID | Skenario | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| GT-001 | Memverifikasi status Journal Entry setelah posting melalui UI dan database. | Status jurnal pada UI menunjukkan Posted dan database bernilai `posted`. | Status Journal Entry pada UI dan database menunjukkan hasil yang konsisten. | **Pass** |

**Dokumentasi dan Evidence:**

- [Grey Box Testing](../07-testing-types/grey-box-testing.md)
- [Journal Posting Evidence](./screenshots/TC-010-journal-posting.png)
- [Database Validation Evidence](../07-testing-types/screenshots/GT-001-journal-database.png)

### 4.2 Security Testing

Security Testing dilakukan untuk memverifikasi Authentication, Authorization, Route Protection, dan pembatasan akses berdasarkan role dan permission pengguna.

| Test ID | Skenario | Actual Result | Status |
|---|---|---|---|
| ST-001 | Guest mengakses halaman protected. | Pengguna diarahkan ke halaman Login. | **Pass** |
| ST-002 | Login menggunakan password salah. | Authentication ditolak. | **Pass** |
| ST-003 | Auditor mencoba menjalankan Journal Posting tanpa permission. | Auditor tidak memperoleh action Post, Edit, atau Delete pada General Journal. | **Pass** |
| ST-004 | Pengguna tanpa permission mengakses User Management. | Akses User Management ditolak. | **Pass** |

Sebanyak **4 dari 4 Security Test Scenario** menghasilkan status **Pass**.

**Dokumentasi:**

- [Security Testing](../07-testing-types/security-testing.md)
- [RBAC Testing](../07-testing-types/rbac-testing.md)

Pengujian ini berfokus pada kontrol akses aplikasi dan tidak mencakup penetration testing atau vulnerability assessment menyeluruh.

### 4.3 Unit Testing

Unit Testing dilakukan menggunakan PHPUnit untuk memverifikasi logic keseimbangan debit dan kredit Journal Entry.

| Test ID | SkenarioDebit tidak sama dengan Total Credit. | Journal dinyatakan unbalanced. | **Pass** |

Sebanyak **2 dari 2 Unit Test** menghasilkan status **Pass**.

**Source dan Evidence:**

- ../07-testing-types/unit-testing.md
- ../08-automation-testing/tests/phpunit/JournalBalanceTest.php
- ../08-automation-testing/tests/phpunit/screenshots/phpunit-result.png

### 4.4 HTTP Endpoint Testing

HTTP Endpoint Testing dilakukan menggunakan Laravel Feature Testing dengan PHPUnit untuk memverifikasi respons HTTP pada public endpoint dan protected endpoint.

Teknik pengujian menggunakan `assertStatus()` dan `assertRedirect()`.

| Test ID | Endpoint | Expected Result | Status |
|---|---|---|---|
| HTTP-001 | `GET /` | HTTP 200 OK | **Pass** |
| HTTP-002 | `GET /login` | HTTP 200 OK | **Pass** |
| HTTP-003 | `GET /accounting/dashboard` | Redirect ke Login | **Pass** |
| HTTP-004 | `GET /accounting/profile` | Redirect ke Login | **Pass** |
| HTTP-005 | `GET /accounting/accounts` | Redirect ke Login | **Pass** |
| HTTP-006 | `GET /accounting/journal-entries` | Redirect ke Login | **Pass** |
| HTTP-007 | `GET /accounting/general-ledger` | Redirect ke Login | **Pass** |
| HTTP-008 | `GET /accounting/reports/trial-balance` | Redirect ke Login | **Pass** |
| HTTP-009 | `GET /accounting/reports/profit-loss` | Redirect ke Login | **Pass** |
| HTTP-010 | `GET /accounting/reports/balance-sheet` | Redirect ke Login | **Pass** |

Ringkasan eksekusi:

| Metric | Hasil |
|---|---:|
| Total Test | 10 |
| Pass | 10 |
| Fail | 0 |
| Assertions | 18 |
| Duration | 0,77 detik |
| Pass Rate | 100% |

Seluruh **10 HTTP Endpoint Test berhasil dijalankan dengan 18 assertions**.

**Source dan Evidence:**

- ../07-testing-types/http-endpoint-testing.md
- ../08-automation-testing/tests/phpunit/HttpEndpointTest.php
- ../08-automation-testing/tests/phpunit/screenshots/http-endpoint-result.png

### 4.5 Cypress Automation Testing

Automation Testing dilakukan menggunakan Cypress untuk memverifikasi skenario End-to-End yang bersifat berulang.

| Automation ID | Test Case | Skenario | Status |
|---|---|---|---|
| AT-001 | TC-001 | Valid Login | **Pass** |
| AT-002 | TC-002 | Invalid Login | **Pass** |
| AT-003 | TC-009 | Unbalanced Journal | **Pass** |
| AT-004 | TC-010 | Balanced Journal Posting | **Pass** |
| AT-005 | TC-015 | Authorized Access | **Pass** |
| AT-006 | TC-016 | Auditor View Draft Journal | **Pass** |

Sebanyak **6 dari 6 Automated Test** menghasilkan status **Pass**.

**Source dan Evidence:**

- ../08-automation-testing/README.md
- ../08-automation-testing/tests/cypress/e2e/authentication.cy.js
- ../08-automation-testing/tests/cypress/e2e/journal.cy.js
- ../08-automation-testing/tests/cypress/e2e/rbac.cy.js
- ../08-automation-testing/tests/cypress/screenshots/authentication-result.png
- ../08-automation-testing/tests/cypress/screenshots/journal-result.png
- ../08-automation-testing/tests/cypress/screenshots/rbac-result.png

### 4.6 Performance Testing

Performance Testing dilakukan menggunakan Apache JMeter 5.6.3 terhadap deployment FAMS dengan konfigurasi:

- **Virtual Users:** 10
- **Ramp-Up:** 10 detik
- **Iteration:** 1
- **Total Samples:** 20

| Scenario | Samples | Average | Min | Max | Error Rate | Throughput |
|---|---:|---:|---:|---:|---:|---:|
| PT-001 - Login Page | 10 | 433 ms | 176 ms | 1.509 ms | 0.00% | 1.1/sec |
| PT-002 - Application Root | 10 | 713 ms | 208 ms | 4.861 ms | 0.00% | 57.4/min |
| **Total** | **20** | **573 ms** | **176 ms** | **4.861 ms** | **0.00%** | **1.6/sec** |

Seluruh **20 samples berhasil diproses tanpa error** dengan rata-rata response time keseluruhan sebesar **573 ms**.

Pengujian ini merupakan performance test ringan dan tidak digunakan sebagai pengukuran kapasitas maksimum server.

**Test Plan dan Evidence:**

- ../07-testing-types/performance-testing.md
- ../08-automation-testing/tests/performance/fams-performance.jmx
- ../08-automation-testing/tests/performance/screenshots/jmeter-summary.png
- ../08-automation-testing/tests/performance/screenshots/jmeter-aggregate-report.png
- ../08-automation-testing/tests/performance/screenshots/jmeter-result-tree.png

## 5. Ringkasan Hasil

Pengujian tambahan menghasilkan:

- **Grey Box Testing:** 1/1 Pass.
- **Security Testing:** 4/4 Pass.
- **Unit Testing:** 2/2 Pass.
- **HTTP Endpoint Testing:** 10/10 Pass.
- **Cypress Automation:** 6/6 Pass.
- **Performance Testing:** 20 samples, Error Rate 0.00%.

Seluruh hasil pengujian tambahan dicatat secara terpisah dari **18 Manual Test Case utama** untuk menghindari perhitungan ganda.

## 6. Kesimpulan

Pengujian tambahan pada FAMS telah dilakukan menggunakan pendekatan Grey Box Testing, Security Testing, Unit Testing, HTTP Endpoint Testing, End-to-End Automation Testing, dan Performance Testing.

Hasil pengujian menunjukkan bahwa:

1. Status Journal Posting konsisten antara antarmuka aplikasi dan database.
2. Authentication dan pembatasan akses berjalan sesuai Expected Result pada skenario Security Testing.
3. Unit Testing menggunakan PHPUnit menghasilkan 2 Test Pass.
4. HTTP Endpoint Testing menghasilkan 10 Test Pass dengan 18 assertions.
5. Cypress Automation menghasilkan 6 Automated Test Pass.
6. Apache JMeter berhasil memproses 20 samples tanpa error.

Hasil tersebut memberikan evidence tambahan terhadap kualitas FAMS pada skenario dan environment yang diuji.

Ringkasan keseluruhan kegiatan Software Testing & QA tersedia pada ../10-test-summary/test-summary-report.md.