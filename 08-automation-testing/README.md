# Automation Testing

## Tujuan

Automation Testing dilakukan untuk mengotomatisasi pengujian **Financial Accounting Management System (FAMS)** yang bersifat berulang dan memiliki hasil yang dapat diverifikasi secara konsisten.

Implementasi pengujian otomatis mencakup:

- End-to-End Testing menggunakan Cypress.
- Unit Testing menggunakan PHPUnit.
- HTTP Endpoint Testing menggunakan Laravel Feature Testing dengan PHPUnit.
- Performance Testing menggunakan Apache JMeter.

## Tools

| Tool | Penggunaan | Environment |
|---|---|---|
| Cypress | End-to-End Web Testing | Local Development |
| PHPUnit | Unit Testing logic Journal Balance | Local Development |
| Laravel Feature Testing (PHPUnit) | HTTP Endpoint Testing dan Authentication Middleware | Local Development |
| Apache JMeter 5.6.3 | Performance Testing | Deployment FAMS |

## Struktur

```text
08-automation-testing/
├── README.md
├── screenshots/
└── tests/
    ├── cypress/
    │   ├── cypress.config.js
    │   ├── cypress.env.json.example
    │   ├── package.json
    │   ├── package-lock.json
    │   ├── screenshots/
    │   │   ├── authentication-result.png
    │   │   ├── journal-result.png
    │   │   └── rbac-result.png
    │   └── e2e/
    │       ├── authentication.cy.js
    │       ├── journal.cy.js
    │       └── rbac.cy.js
    │
    ├── phpunit/
    │   ├── JournalBalanceTest.php
    │   ├── HttpEndpointTest.php
    │   └── screenshots/
    │       ├── phpunit-result.png
    │       └── http-endpoint-result.png
    │
    └── performance/
        ├── fams-performance.jmx
        └── screenshots/
            ├── jmeter-aggregate-report.png
            ├── jmeter-result-tree.png
            └── jmeter-summary.png
```

File `cypress.env.json` digunakan untuk menyimpan credential testing dan tidak disertakan dalam repository.

## Cypress End-to-End Testing

### Scope

| Automation ID | Test Case | Skenario |
|---|---|---|
| AT-001 | TC-001 | Login menggunakan credential valid. |
| AT-002 | TC-002 | Login menggunakan credential invalid. |
| AT-003 | TC-009 | Journal tidak seimbang tidak dapat diposting. |
| AT-004 | TC-010 | Journal valid dan seimbang dapat diposting. |
| AT-005 | TC-015 | Pengguna dapat mengakses fitur sesuai permission. |
| AT-006 | TC-016 | Auditor dapat melihat General Journal Draft tanpa akses Edit. |

### Source Test

- [Authentication Test](./tests/cypress/e2e/authentication.cy.js)
- [General Journal Test](./tests/cypress/e2e/journal.cy.js)
- [RBAC Test](./tests/cypress/e2e/rbac.cy.js)
- [Cypress Configuration](./tests/cypress/cypress.config.js)
- [Cypress Dependencies](./tests/cypress/package.json)
- [Cypress Environment Example](./tests/cypress/cypress.env.json.example)

### Menjalankan Cypress

Pastikan **Node.js dan npm** telah tersedia serta FAMS sedang berjalan pada local development environment.

Masuk ke direktori project Cypress:

`cd 08-automation-testing/tests/cypress`

Install dependency berdasarkan `package-lock.json`:

`npm ci`

Folder `node_modules/` tidak disertakan dalam repository sehingga dependency perlu di-install terlebih dahulu setelah repository di-clone.

Salin file konfigurasi credential:

`cypress.env.json.example`

menjadi:

`cypress.env.json`

Pada Windows:

`copy cypress.env.json.example cypress.env.json`

Pada Linux/macOS:

`cp cypress.env.json.example cypress.env.json`

Kemudian isi `cypress.env.json` menggunakan credential akun testing:

```json
{
  "ADMIN_PASSWORD": "your-admin-testing-password",
  "AUDITOR_PASSWORD": "your-auditor-testing-password"
}
```

File `cypress.env.json` tidak disertakan dalam repository karena berisi credential testing.

Setelah konfigurasi selesai, buka Cypress Test Runner:

`npx cypress open`

Menjalankan seluruh automated test:

`npx cypress run`

### Hasil Cypress

| Automation ID | Test Case | Result | Evidence |
|---|---|---|---|
| AT-001 | TC-001 | **Pass** | [Authentication Result](./tests/cypress/screenshots/authentication-result.png) |
| AT-002 | TC-002 | **Pass** | [Authentication Result](./tests/cypress/screenshots/authentication-result.png) |
| AT-003 | TC-009 | **Pass** | [Journal Result](./tests/cypress/screenshots/journal-result.png) |
| AT-004 | TC-010 | **Pass** | [Journal Result](./tests/cypress/screenshots/journal-result.png) |
| AT-005 | TC-015 | **Pass** | [RBAC Result](./tests/cypress/screenshots/rbac-result.png) |
| AT-006 | TC-016 | **Pass** | [RBAC Result](./tests/cypress/screenshots/rbac-result.png) |

Sebanyak **6 dari 6 automated test berhasil dijalankan** menggunakan Cypress dan seluruhnya menghasilkan status **Pass**.

Automation TC-016 juga digunakan sebagai Regression Testing terhadap perbaikan BUG-001.

## PHPUnit Unit Testing

Unit Testing menggunakan PHPUnit untuk memverifikasi logic keseimbangan Journal Entry.

| Unit Test ID | Skenario | Result |
|---|---|---|
| UT-001 | Total Debit sama dengan Total Credit. | **Pass** |
| UT-002 | Total Debit tidak sama dengan Total Credit. | **Pass** |

### Source dan Evidence

- [JournalBalanceTest.php](./tests/phpunit/JournalBalanceTest.php)
- [PHPUnit Result](./tests/phpunit/screenshots/phpunit-result.png)

Sebanyak **2 dari 2 Unit Test menghasilkan status Pass**.

File PHPUnit pada repository QA merupakan salinan dari test yang dijalankan pada project Laravel FAMS.

## HTTP Endpoint Testing

HTTP Endpoint Testing dilakukan menggunakan **Laravel Feature Testing dengan PHPUnit** untuk memverifikasi respons HTTP dan mekanisme Authentication pada endpoint FAMS.

Pengujian menggunakan HTTP GET Request terhadap public endpoint dan protected endpoint.

### Scope

| Test ID | Endpoint | Kondisi | Expected Result |
|---|---|---|---|
| HTTP-001 | `GET /` | Guest | HTTP 200 OK |
| HTTP-002 | `GET /login` | Guest | HTTP 200 OK |
| HTTP-003 | `GET /accounting/dashboard` | Guest | Redirect ke Login |
| HTTP-004 | `GET /accounting/profile` | Guest | Redirect ke Login |
| HTTP-005 | `GET /accounting/accounts` | Guest | Redirect ke Login |
| HTTP-006 | `GET /accounting/journal-entries` | Guest | Redirect ke Login |
| HTTP-007 | `GET /accounting/general-ledger` | Guest | Redirect ke Login |
| HTTP-008 | `GET /accounting/reports/trial-balance` | Guest | Redirect ke Login |
| HTTP-009 | `GET /accounting/reports/profit-loss` | Guest | Redirect ke Login |
| HTTP-010 | `GET /accounting/reports/balance-sheet` | Guest | Redirect ke Login |

### Metode Pengujian

Pengujian menggunakan **HTTP Response Assertion** melalui Laravel HTTP Test Client.

Assertion yang digunakan meliputi:

- `assertStatus(200)` untuk memverifikasi public endpoint.
- `assertRedirect(route('login'))` untuk memverifikasi protected endpoint.

Pengujian dilakukan melalui aplikasi Laravel pada local development environment.

### Menjalankan HTTP Endpoint Testing

Jalankan perintah berikut dari root project Laravel FAMS:

`php artisan test tests/Feature/HttpEndpointTest.php`

### Hasil Pengujian

| Metric | Hasil |
|---|---:|
| Total Test | 10 |
| Pass | 10 |
| Fail | 0 |
| Assertions | 18 |
| Duration | 0,77 detik |
| **Pass Rate** | **100%** |

Seluruh **10 HTTP Endpoint Test berhasil dijalankan dengan 18 assertions** menggunakan PHPUnit.

Hasil pengujian menunjukkan bahwa public endpoint dapat diakses tanpa Authentication, sedangkan protected endpoint mengarahkan pengguna yang belum login ke halaman Login.

Pengujian ini tidak mencakup HTTP POST, PUT, DELETE, maupun validasi permission untuk pengguna yang sudah terautentikasi.

### Source dan Evidence

- [HttpEndpointTest.php](./tests/phpunit/HttpEndpointTest.php)
- [HTTP Endpoint Result](./tests/phpunit/screenshots/http-endpoint-result.png).

### Konfigurasi

| Komponen | Nilai |
|---|---|
| Virtual Users | 10 |
| Ramp-Up | 10 detik |
| Iteration | 1 |
| Total Samples | 20 |

### Hasil

| Scenario | Samples | Average | Min | Max | Error Rate | Throughput |
|---|---:|---:|---:|---:|---:|---:|
| PT-001 - Login Page | 10 | 433 ms | 176 ms | 1.509 ms | 0.00% | 1.1/sec |
| PT-002 - Application Root | 10 | 713 ms | 208 ms | 4.861 ms | 0.00% | 57.4/min |
| **Total** | **20** | **573 ms** | **176 ms** | **4.861 ms** | **0.00%** | **1.6/sec** |

### Test Plan dan Evidence

- [./tests/performance/fams-performance.jmx](./tests/performance/fams-performance.jmx)
- [./tests/performance/screenshots/jmeter-result-tree.png](./tests/performance/screenshots/jmeter-result-tree.png)
- [./tests/performance/screenshots/jmeter-aggregate-report.png](./tests/performance/screenshots/jmeter-aggregate-report.png)
- [./tests/performance/screenshots/jmeter-summary.png](./tests/performance/screenshots/jmeter-summary.png)

Seluruh **20 samples berhasil diproses dengan Error Rate 0.00%**.

## Ringkasan Hasil

| Tool | Pengujian | Total | Berhasil | Gagal | Hasil |
|---|---|---:|---:|---:|---|
| Cypress | End-to-End Testing | 6 | 6 | 0 | 100% Pass |
| PHPUnit | Unit Testing | 2 | 2 | 0 | 100% Pass |
| PHPUnit | HTTP Feature Testing | 10 | 10 | 0 | 100% Pass |
| Apache JMeter | Performance Testing | 20 Samples | 20 | 0 | 0.00% Error |

## Referensi

- [../04-test-design/test-cases.md](../04-test-design/test-cases.md)
- [../05-test-execution/test-execution-report.md](../05-test-execution/test-execution-report.md)
- [../06-bug-management/bug-report.md](../06-bug-management/bug-report.md)
- [../07-testing-types/unit-testing.md](../07-testing-types/unit-testing.md)
- [../07-testing-types/http-endpoint-testing.md](../07-testing-types/http-endpoint-testing.md)
- [../07-testing-types/performance-testing.md](../07-testing-types/performance-testing.md)
- [../07-testing-types/security-testing.md](../07-testing-types/security-testing.md)
- [../07-testing-types/regression-testing.md](../07-testing-types/regression-testing.md)
- [../10-test-summary/test-summary-report.md](../10-test-summary/test-summary-report.md)

## Kesimpulan

Automation Testing dan pengujian berbasis tools berhasil diterapkan menggunakan **Cypress, PHPUnit, dan Apache JMeter**.

Cypress menghasilkan **6 dari 6 Automated Test Pass**, PHPUnit Unit Testing menghasilkan **2 dari 2 Unit Test Pass**, dan Laravel HTTP Feature Testing menghasilkan **10 dari 10 Test Pass dengan 18 assertions**.

Performance Testing menggunakan Apache JMeter berhasil mengeksekusi **20 samples dengan Error Rate 0.00%** dan rata-rata response time keseluruhan sebesar **573 ms**.

Hasil tersebut menunjukkan bahwa skenario yang dipilih dapat dijalankan secara otomatis dan digunakan kembali untuk mendukung Functional Testing, Regression Testing, Unit Testing, HTTP Endpoint Testing, dan Performance Testing.