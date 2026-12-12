# Additional Test Execution Report

## 1. Tujuan

Dokumen ini mencatat hasil pelaksanaan pengujian tambahan pada **Financial Accounting Management System (FAMS)** di luar 18 Manual Test Case utama.

Pengujian tambahan dilakukan untuk memperluas validasi kualitas aplikasi melalui Grey Box Testing, Security Testing, Unit Testing, HTTP Endpoint Testing, End-to-End Automation Testing, dan Performance Testing.

Setiap pengujian menggunakan metode atau teknik yang disesuaikan dengan tujuan, karakteristik sistem, serta skenario yang dijalankan.

Hasil pengujian manual utama didokumentasikan pada [Test Execution Report](./test-execution-report.md).

## 2. Metode dan Tools Pengujian

Pengujian tambahan menggunakan metode dan teknik berikut:

| Testing Type | Metode atau Teknik | Tool | Environment |
|---|---|---|---|
| Grey Box Testing | Matrix Testing melalui UI-to-Database Verification | Browser dan MySQL Database Client | Local Development |
| Security Testing | Authentication dan Authorization Testing | Manual Testing, Laravel, dan Spatie Permission | Local Development |
| Unit Testing | Positive and Negative Testing menggunakan PHPUnit Assertions | PHPUnit | Local Development |
| HTTP Endpoint Testing | HTTP Response Assertion | Laravel Feature Testing dan PHPUnit | Local Development |
| Automation Testing | End-to-End Functional Testing | Cypress | Local Development |
| Performance Testing | Lightweight Load Testing | Apache JMeter 5.6.3 | Deployment / Hosting |
| User Acceptance Testing (UAT) | Business Scenario-Based Testing | Internal User Testing | Local Development |

Metode yang digunakan dipilih berdasarkan skenario pengujian yang benar-benar dilaksanakan.

Pengujian tidak mengklaim penerapan seluruh teknik dalam materi perkuliahan apabila belum memiliki hasil eksekusi dan evidence.

Detail pendekatan, metode, dan teknik tersedia pada [Testing Types](../07-testing-types/README.md).

## 3. Hasil Pengujian Tambahan

| Testing Type | Test ID | Total | Pass | Fail | Hasil |
|---|---|---:|---:|---:|---|
| Grey Box Testing | GT-001 | 1 | 1 | 0 | 100% Pass |
| Security Testing | ST-001 sampai ST-004 | 4 | 4 | 0 | 100% Pass |
| Unit Testing | UT-001 sampai UT-002 | 2 | 2 | 0 | 100% Pass |
| HTTP Endpoint Testing | HTTP-001 sampai HTTP-010 | 10 | 10 | 0 | 100% Pass |
| Cypress Automation | AT-001 sampai AT-006 | 6 | 6 | 0 | 100% Pass |
| Performance Testing | PT-001 dan PT-002 | 20 samples | 20 | 0 | 0.00% Error |
| User Acceptance Testing (UAT) | UAT-001 sampai UAT-003 | 3 | 3 | 0 | 100% Pass, Accepted |

Hasil Performance Testing dihitung berdasarkan jumlah HTTP samples, bukan jumlah Test Case.

Pengujian tambahan juga tidak digabungkan dengan 18 Manual Test Case utama untuk menghindari perhitungan ganda, terutama karena sebagian Cypress Automation mengacu pada Test Case manual yang sama.

## 4. Detail Hasil Pengujian

### 4.1 Grey Box Testing

Grey Box Testing dilakukan menggunakan teknik **Matrix Testing** melalui UI-to-Database Verification.

Teknik ini diterapkan dengan membandingkan status Journal Entry pada antarmuka aplikasi dengan nilai yang tersimpan pada database MySQL.

Pengujian memanfaatkan pengetahuan mengenai struktur penyimpanan data untuk memverifikasi konsistensi status setelah proses Journal Posting.

| Test ID | Teknik | Skenario | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| GT-001 | Matrix Testing | Memverifikasi status Journal Entry setelah posting melalui UI dan database. | Status UI menunjukkan Posted dan database bernilai `posted`. | Status Journal Entry pada UI dan database menunjukkan hasil yang konsisten. | **Pass** |

Hasil pengujian menunjukkan bahwa perubahan status Journal Entry setelah posting tersimpan secara konsisten antara antarmuka aplikasi dan database.

Penerapan Matrix Testing terbatas pada validasi konsistensi status Journal Posting, bukan pengujian seluruh struktur atau relasi database.

**Dokumentasi dan Evidence:**

- [Grey Box Testing](../07-testing-types/grey-box-testing.md)
- [Journal Posting Evidence](./screenshots/TC-010-journal-posting.png)
- [Database Validation Evidence](../05-test-execution/screenshots/GT-001-journal-database.png)

### 4.2 Security Testing

Security Testing dilakukan menggunakan teknik **Authentication dan Authorization Testing** untuk memverifikasi akses terhadap halaman dan action berdasarkan kondisi login, role, dan permission pengguna.

Pengujian difokuskan pada:

- Authentication pengguna.
- Penolakan credential tidak valid.
- Authorization berdasarkan role dan permission.
- Route Protection.
- Permission Validation.

| Test ID | Teknik | Skenario | Actual Result | Status |
|---|---|---|---|---|
| ST-001 | Authentication Testing | Guest mengakses halaman protected. | Pengguna diarahkan ke halaman Login. | **Pass** |
| ST-002 | Authentication Testing | Login menggunakan password salah. | Authentication ditolak. | **Pass** |
| ST-003 | Authorization Testing | Auditor mencoba menjalankan Journal Posting tanpa permission. | Auditor tidak memperoleh action Post, Edit, atau Delete pada General Journal. | **Pass** |
| ST-004 | Authorization Testing | Pengguna tanpa permission mengakses User Management. | Akses User Management ditolak. | **Pass** |

Sebanyak **4 dari 4 Security Test Scenario** menghasilkan status **Pass**.

Hasil tersebut menunjukkan bahwa mekanisme Authentication dan pembatasan akses berjalan sesuai Expected Result pada skenario yang diuji.

Pengujian ini tidak mencakup Vulnerability Scanning, Penetration Testing, Fault Injection, maupun Resilience Testing.

**Dokumentasi:**

- [Security Testing](../07-testing-types/security-testing.md)
- [RBAC Testing](../07-testing-types/rbac-testing.md)
- [Bug Management](../06-bug-management/bug-report.md)

### 4.3 Unit Testing

Unit Testing dilakukan menggunakan **PHPUnit** untuk memverifikasi logic keseimbangan debit dan kredit Journal Entry.

Teknik yang digunakan adalah **Positive and Negative Testing** melalui assertion terhadap kondisi seimbang dan tidak seimbang.

Positive Testing digunakan untuk memverifikasi input yang memenuhi aturan keseimbangan jurnal, sedangkan Negative Testing digunakan untuk memverifikasi kondisi yang tidak memenuhi aturan tersebut.

| Test ID | Teknik | Skenario | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| UT-001 | Positive Testing | Total Debit = Total Credit | Journal dinyatakan balanced. | Pemeriksaan keseimbangan menghasilkan nilai true. | **Pass** |
| UT-002 | Negative Testing | Total Debit ≠ Total Credit | Journal dinyatakan unbalanced. | Pemeriksaan keseimbangan menghasilkan nilai false. | **Pass** |

Sebanyak **2 dari 2 Unit Test** menghasilkan status **Pass**.

Pengujian menggunakan PHPUnit Assertions untuk membandingkan hasil aktual dengan kondisi yang diharapkan.

**Source dan Evidence:**

- [Unit Testing](../07-testing-types/unit-testing.md)
- [JournalBalanceTest.php](../08-automation-testing/tests/phpunit/JournalBalanceTest.php)
- [PHPUnit Result](../08-automation-testing/tests/phpunit/screenshots/phpunit-result.png)

### 4.4 HTTP Endpoint Testing

HTTP Endpoint Testing dilakukan menggunakan **Laravel Feature Testing dengan PHPUnit** untuk memverifikasi respons HTTP pada public endpoint dan protected endpoint.

Teknik yang digunakan adalah **HTTP Response Assertion**.

Assertion yang diterapkan meliputi:

- `assertStatus(200)` untuk memverifikasi public endpoint.
- `assertRedirect(route('login'))` untuk memverifikasi protected endpoint.

| Test ID | Endpoint | Kondisi | Expected Result | Status |
|---|---|---|---|---|
| HTTP-001 | `GET /` | Guest | HTTP 200 OK | **Pass** |
| HTTP-002 | `GET /login` | Guest | HTTP 200 OK | **Pass** |
| HTTP-003 | `GET /accounting/dashboard` | Guest | Redirect ke Login | **Pass** |
| HTTP-004 | `GET /accounting/profile` | Guest | Redirect ke Login | **Pass** |
| HTTP-005 | `GET /accounting/accounts` | Guest | Redirect ke Login | **Pass** |
| HTTP-006 | `GET /accounting/journal-entries` | Guest | Redirect ke Login | **Pass** |
| HTTP-007 | `GET /accounting/general-ledger` | Guest | Redirect ke Login | **Pass** |
| HTTP-008 | `GET /accounting/reports/trial-balance` | Guest | Redirect ke Login | **Pass** |
| HTTP-009 | `GET /accounting/reports/profit-loss` | Guest | Redirect ke Login | **Pass** |
| HTTP-010 | `GET /accounting/reports/balance-sheet` | Guest | Redirect ke Login | **Pass** |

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

Hasil pengujian menunjukkan bahwa public endpoint dapat diakses tanpa Authentication, sedangkan protected endpoint mengarahkan pengguna yang belum login ke halaman Login.

Pengujian ini tidak mencakup HTTP POST, PUT, DELETE, maupun validasi permission terhadap pengguna yang sudah terautentikasi.

**Source dan Evidence:**

- [HTTP Endpoint Testing](../07-testing-types/http-endpoint-testing.md)
- [HttpEndpointTest.php](../08-automation-testing/tests/phpunit/HttpEndpointTest.php)
- [HTTP Endpoint Result](../08-automation-testing/tests/phpunit/screenshots/http-endpoint-result.png)

### 4.5 Cypress Automation Testing

Automation Testing dilakukan menggunakan **Cypress** dengan pendekatan **End-to-End Functional Testing**.

Pengujian dilakukan melalui browser untuk memverifikasi alur Authentication, General Journal, Journal Posting, dan Role-Based Access Control.

| Automation ID | Test Case | Skenario | Status |
|---|---|---|---|
| AT-001 | TC-001 | Valid Login | **Pass** |
| AT-002 | TC-002 | Invalid Login | **Pass** |
| AT-003 | TC-009 | Unbalanced Journal | **Pass** |
| AT-004 | TC-010 | Balanced Journal Posting | **Pass** |
| AT-005 | TC-015 | Authorized Access | **Pass** |
| AT-006 | TC-016 | Auditor View Draft Journal | **Pass** |

Sebanyak **6 dari 6 Automated Test** menghasilkan status **Pass**.

Pengujian dilakukan menggunakan Cypress Assertions untuk memverifikasi hasil yang ditampilkan pada aplikasi berdasarkan Expected Result.

Automation TC-016 juga digunakan sebagai Regression Testing terhadap perbaikan BUG-001.

**Source dan Evidence:**

- [Automation Testing](../08-automation-testing/README.md)
- [Authentication Test](../08-automation-testing/tests/cypress/e2e/authentication.cy.js)
- [General Journal Test](../08-automation-testing/tests/cypress/e2e/journal.cy.js)
- [RBAC Test](../08-automation-testing/tests/cypress/e2e/rbac.cy.js)
- [Authentication Result](../08-automation-testing/tests/cypress/screenshots/authentication-result.png)
- [Journal Result](../08-automation-testing/tests/cypress/screenshots/journal-result.png)
- [RBAC Result](../08-automation-testing/tests/cypress/screenshots/rbac-result.png)

### 4.6 Performance Testing

Performance Testing dilakukan menggunakan **Apache JMeter 5.6.3** dengan metode **Lightweight Load Testing**.

Metode ini digunakan untuk mengamati response time, throughput, dan error rate ketika deployment FAMS menerima beberapa request dalam periode pengujian.

Konfigurasi pengujian:

| Komponen | Nilai |
|---|---|
| Environment | Deployment / Hosting |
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

Seluruh **20 samples berhasil diproses tanpa error**, dengan rata-rata response time keseluruhan sebesar **573 ms**.

Maximum response time tertinggi sebesar **4.861 ms** tercatat pada Application Root.

Pengujian ini merupakan load testing ringan dan tidak digunakan sebagai pengukuran kapasitas maksimum server.

Pengujian tidak mencakup Stress Testing maupun Spike Testing.

**Test Plan dan Evidence:**

- [Performance Testing](../07-testing-types/performance-testing.md)
- [JMeter Test Plan](../08-automation-testing/tests/performance/fams-performance.jmx)
- [JMeter Summary Report](../08-automation-testing/tests/performance/screenshots/jmeter-summary.png)
- [JMeter Aggregate Report](../08-automation-testing/tests/performance/screenshots/jmeter-aggregate-report.png)
- [JMeter Results Tree](../08-automation-testing/tests/performance/screenshots/jmeter-result-tree.png)

### 4.7 User Acceptance Testing (UAT)

User Acceptance Testing dilakukan menggunakan metode **Business Scenario-Based Testing** untuk memvalidasi hasil perbaikan defect berdasarkan kebutuhan pengguna.

Pengujian dilakukan secara internal oleh karyawan PT Dinamika Solusi Informatika sebagai perwakilan pengguna dalam konteks akademik.

| UAT ID | Defect ID | Skenario | Actual Result | Status |
|---|---|---|---|---|
| UAT-001 | BUG-001 | Auditor mengakses General Journal Draft. | Auditor dapat melihat jurnal Draft tanpa akses Edit, Post, atau Delete. | **Pass** |
| UAT-002 | BUG-002 | Memilih account sub-parent sebagai parent. | Account sub-parent berhasil dipilih sebagai parent. | **Pass** |
| UAT-003 | BUG-003 | Memeriksa Audit Logs setelah Journal Posting. | Aktivitas posting tercatat menggunakan action POST. | **Pass** |

Seluruh **3 skenario UAT menghasilkan status Pass dan Accepted** oleh perwakilan pengguna.

Acceptance berlaku pada ruang lingkup pengujian akademik dan bukan sign-off resmi perusahaan untuk penggunaan FAMS di production.

**Dokumentasi:**

- [UAT Testing](../07-testing-types/uat-testing.md)
- [Bug Report](../06-bug-management/bug-report.md)

## 5. Ringkasan Hasil

Berdasarkan seluruh pengujian tambahan yang telah dilaksanakan:

| Testing Type | Metode Utama | Hasil |
|---|---|---|
| Grey Box Testing | Matrix Testing | 1/1 Pass |
| Security Testing | Authentication & Authorization Testing | 4/4 Pass |
| Unit Testing | Positive & Negative Testing | 2/2 Pass |
| HTTP Endpoint Testing | HTTP Response Assertion | 10/10 Pass |
| Cypress Automation | End-to-End Functional Testing | 6/6 Pass |
| Performance Testing | Lightweight Load Testing | 20 samples, 0.00% Error |
| User Acceptance Testing | Business Scenario-Based Testing | 3/3 Pass, Accepted |

Hasil tersebut dicatat secara terpisah dari **18 Manual Test Case utama**.

Pengujian tambahan memberikan evidence terhadap aspek konsistensi data, kontrol akses, validasi logic, HTTP response, otomatisasi pengujian, dan performa aplikasi.

## 6. Kesimpulan

Pengujian tambahan pada **Financial Accounting Management System (FAMS)** telah dilakukan menggunakan metode dan teknik yang disesuaikan dengan tujuan masing-masing pengujian.

Hasil pengujian menunjukkan bahwa:

1. **Grey Box Testing** menggunakan Matrix Testing menghasilkan 1 Test Pass.
2. **Security Testing** menggunakan Authentication dan Authorization Testing menghasilkan 4 Test Pass.
3. **Unit Testing** menggunakan Positive dan Negative Testing menghasilkan 2 Test Pass.
4. **HTTP Endpoint Testing** menggunakan HTTP Response Assertion menghasilkan 10 Test Pass dengan 18 assertions.
5. **Cypress Automation** menggunakan End-to-End Functional Testing menghasilkan 6 Automated Test Pass.
6. **Performance Testing** menggunakan Lightweight Load Testing berhasil memproses 20 samples tanpa error.
7. **User Acceptance Testing** menggunakan Business Scenario-Based Testing menghasilkan 3 skenario Pass dengan status Accepted.

Hasil pengujian tersebut menunjukkan bahwa skenario tambahan yang dipilih telah menghasilkan Actual Result sesuai Expected Result pada environment dan kondisi yang diuji.

Pengujian tidak mencakup seluruh metode yang tersedia dalam materi perkuliahan, melainkan difokuskan pada teknik yang relevan dan memiliki hasil eksekusi serta evidence.

Ringkasan keseluruhan kegiatan Software Testing & Quality Assurance tersedia pada [Test Summary Report](../10-test-summary/test-summary-report.md).