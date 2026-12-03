# Automation Testing

## Tujuan

Automation Testing dilakukan untuk mengotomatisasi pengujian FAMS yang bersifat berulang dan memiliki hasil yang dapat diverifikasi secara konsisten.

Implementasi pengujian otomatis mencakup:

- End-to-End Testing menggunakan Cypress.
- Unit Testing menggunakan PHPUnit.
- Performance Testing menggunakan Apache JMeter.

## Tools

| Tool | Penggunaan | Environment |
|---|---|---|
| Cypress | End-to-End Web Testing | Local Development |
| PHPUnit | Unit Testing logic Journal Balance | Local Development |
| Apache JMeter 5.6.3 | Performance Testing | Deployment FAMS |

## Struktur

```text
08-automation-testing/
├── README.md
├── screenshots/
└── tests/
    ├── cypress/
    │   ├── cypress.config.js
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
    │   └── screenshots/
    │       └── phpunit-result.png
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

### Menjalankan Cypress

Pastikan Node.js dan npm telah tersedia serta FAMS sedang berjalan pada local development environment.

Masuk ke direktori project Cypress:

`cd 08-automation-testing/tests/cypress`

Install dependency berdasarkan package-lock.json:

`npm ci`

Folder `node_modules/` tidak disertakan dalam repository sehingga dependency perlu di-install terlebih dahulu setelah repository di-clone.

Salin file konfigurasi credential:

`cypress.env.json.example`

menjadi:

`cypress.env.json`

Kemudian isi cypress.env.json menggunakan credential akun testing:
```text
{
  "ADMIN_PASSWORD": "your-admin-testing-password",
  "AUDITOR_PASSWORD": "your-auditor-testing-password"
}
```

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

Sebanyak **6 dari 6 automated test berhasil dan menghasilkan status Pass**.

Automation TC-016 juga digunakan sebagai Regression Testing terhadap perbaikan BUG-001.

## PHPUnit Unit Testing

Unit Testing menggunakan PHPUnit untuk memverifikasi logic keseimbangan Journal Entry.

| Unit Test ID | Skenario | Result |
|---|---|---|
| UT-001 | Total Debit sama dengan Total Credit. | Pass |
| UT-002 | Total Debit tidak sama dengan Total Credit. | Pass |

Implementasi dan evidence:

- [./tests/phpunit/JournalBalanceTest.php](./tests/phpunit/JournalBalanceTest.php)
- [./tests/phpunit/screenshots/phpunit-result.png](./tests/phpunit/screenshots/phpunit-result.png)

Sebanyak **2 dari 2 Unit Test menghasilkan status Pass**.

File PHPUnit pada repository QA merupakan salinan dari test yang dijalankan pada project Laravel FAMS.

## Apache JMeter Performance Testing

Performance Testing dilakukan menggunakan Apache JMeter 5.6.3 terhadap deployment FAMS pada [https://fams.dinamika-si.com](https://fams.dinamika-si.com).

Konfigurasi:

| Komponen | Nilai |
|---|---|
| Virtual Users | 10 |
| Ramp-Up | 10 detik |
| Iteration | 1 |
| Total Samples | 20 |

Hasil:

| Scenario | Samples | Average | Min | Max | Error Rate | Throughput |
|---|---:|---:|---:|---:|---:|---:|
| PT-001 - Login Page | 10 | 433 ms | 176 ms | 1.509 ms | 0.00% | 1.1/sec |
| PT-002 - Application Root | 10 | 713 ms | 208 ms | 4.861 ms | 0.00% | 57.4/min |
| **Total** | **20** | **573 ms** | **176 ms** | **4.861 ms** | **0.00%** | **1.6/sec** |

Test plan dan evidence:

- [./tests/performance/fams-performance.jmx](./tests/performance/fams-performance.jmx)
- [./tests/performance/screenshots/jmeter-result-tree.png](./tests/performance/screenshots/jmeter-result-tree.png)
- [./tests/performance/screenshots/jmeter-aggregate-report.png](./tests/performance/screenshots/jmeter-aggregate-report.png)
- [./tests/performance/screenshots/jmeter-summary.png](./tests/performance/screenshots/jmeter-summary.png)

Seluruh **20 samples berhasil diproses dengan Error Rate 0.00%**.

## Ringkasan Hasil

| Tool | Total | Berhasil | Gagal | Hasil |
|---|---:|---:|---:|---|
| Cypress | 6 Automated Test | 6 | 0 | 100% Pass |
| PHPUnit | 2 Unit Test | 2 | 0 | 100% Pass |
| Apache JMeter | 20 Samples | 20 | 0 | 0.00% Error |

## Referensi

- [../04-test-design/test-cases.md](../04-test-design/test-cases.md)
- [../05-test-execution/test-execution-report.md](../05-test-execution/test-execution-report.md)
- [../06-bug-management/bug-report.md](../06-bug-management/bug-report.md)
- [../07-testing-types/unit-testing.md](../07-testing-types/unit-testing.md)
- [../07-testing-types/performance-testing.md](../07-testing-types/performance-testing.md)
- [../07-testing-types/security-testing.md](../07-testing-types/security-testing.md)
- [../07-testing-types/regression-testing.md](../07-testing-types/regression-testing.md)
- [../10-test-summary/test-summary-report.md](../10-test-summary/test-summary-report.md)

## Kesimpulan

Automation Testing berhasil diterapkan menggunakan Cypress, PHPUnit, dan Apache JMeter.

Cypress menghasilkan **6 dari 6 Automated Test Pass**, PHPUnit menghasilkan **2 dari 2 Unit Test Pass**, dan Apache JMeter berhasil mengeksekusi **20 samples dengan Error Rate 0.00%**.

Hasil tersebut menunjukkan skenario yang dipilih dapat dijalankan secara otomatis dan digunakan kembali untuk mendukung Functional Testing, Regression Testing, Unit Testing, dan Performance Testing.