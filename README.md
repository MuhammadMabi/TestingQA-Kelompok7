# Financial Accounting Management System - Software Testing & Quality Assurance

![Course](https://img.shields.io/badge/Mata_Kuliah-Testing%20%26%20QA-blue)
![Semester](https://img.shields.io/badge/Semester-7-green)
![Tahun](https://img.shields.io/badge/Tahun-2026-orange)
![Application](https://img.shields.io/badge/Application-FAMS-696CFF)
![Framework](https://img.shields.io/badge/Framework-Laravel-FF2D20)
![Company](https://img.shields.io/badge/Company-PT%20Dinamika%20Solusi%20Informatika-0078D4)

## Tentang Proyek

Repository ini berisi dokumentasi kegiatan **Software Testing & Quality Assurance** terhadap **Financial Accounting Management System (FAMS)**, yaitu aplikasi akuntansi berbasis web yang dikembangkan menggunakan Laravel sebagai studi kasus pada **PT Dinamika Solusi Informatika**.

Deployment aplikasi tersedia pada [FAMS - PT Dinamika Solusi Informatika](https://fams.dinamika-si.com).

Pelaksanaan pengujian utama dilakukan pada **local development environment**, sehingga data dan aktivitas testing tidak memengaruhi environment deployment.

Proyek ini dibuat untuk memenuhi tugas mata kuliah **Testing dan QA Perangkat Lunak** pada semester 7, Program Studi Teknik Informatika, Universitas Pamulang.

## Objek Pengujian

| Informasi | Keterangan |
|---|---|
| Nama Aplikasi | Financial Accounting Management System |
| Akronim | FAMS |
| Deployment | [https://fams.dinamika-si.com](https://fams.dinamika-si.com) |
| Organisasi | PT Dinamika Solusi Informatika |
| Jenis Aplikasi | Web-based Financial Accounting System |
| Framework | Laravel |
| Database | MySQL |
| Platform | Web |
| Test Environment | Local Development |
| Test URL | http://127.0.0.1:8000 |
| Automation Tool | Cypress |
| Kategori | Akademik |

Detail objek pengujian tersedia pada [./01-object-under-test/application-overview.md](./01-object-under-test/application-overview.md) dan [./01-object-under-test/feature-list.csv](./01-object-under-test/feature-list.csv).

## Deskripsi Aplikasi

**Financial Accounting Management System (FAMS)** digunakan untuk mendukung proses pencatatan transaksi hingga penyusunan laporan keuangan.

FAMS menerapkan prinsip **double-entry accounting**, sehingga jurnal harus memiliki total debit dan kredit yang seimbang sebelum dapat diposting.

Transaksi yang telah diposting digunakan sebagai sumber data untuk **General Ledger, Trial Balance, Profit and Loss, dan Balance Sheet**.

Aplikasi juga menerapkan **Role-Based Access Control (RBAC)** serta Audit Logs untuk mengontrol akses dan mencatat aktivitas penting pengguna.

## Tujuan Pengujian

Pengujian dilakukan untuk:

- Memverifikasi fungsi utama FAMS sesuai kebutuhan dan business rules.
- Memastikan validasi debit dan kredit pada General Journal berjalan dengan benar.
- Memastikan transaksi hanya dilakukan pada Accounting Period yang sesuai.
- Memastikan Journal Posting terintegrasi dengan ledger dan laporan keuangan.
- Memverifikasi akses berdasarkan role dan permission.
- Mengidentifikasi, memperbaiki, dan melakukan retesting terhadap defect.
- Melakukan Regression Testing setelah perbaikan.
- Menerapkan Automation Testing menggunakan Cypress.
- Mendokumentasikan proses Software Testing & QA secara terstruktur.

## Ruang Lingkup Pengujian

Pengujian utama mencakup:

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

Daftar fitur aplikasi secara lengkap tersedia pada [./01-object-under-test/feature-list.csv](./01-object-under-test/feature-list.csv).

## Pendekatan dan Jenis Pengujian

Pendekatan, level, dan jenis testing yang diterapkan pada FAMS meliputi:

| Pengujian | Fokus | Tool |
|---|---|---|
| Black Box Testing | Memverifikasi input dan output aplikasi dari perspektif pengguna. | Manual Testing / Cypress |
| Grey Box Testing | Memverifikasi konsistensi data antara antarmuka aplikasi dan database MySQL, khususnya pada proses Journal Posting. | Manual Testing / MySQL Database Client |
| White Box Testing | Menganalisis source code untuk mengidentifikasi root cause dan melakukan perbaikan defect. | Laravel / PHP |
| Unit Testing | Memverifikasi logic tertentu secara terisolasi. | PHPUnit |
| Functional Testing | Memastikan fungsi aplikasi berjalan sesuai Expected Result. | Manual Testing / Cypress |
| Integration Testing | Memastikan Journal, Posting, Ledger, dan Financial Reports saling terintegrasi. | Manual Testing |
| Negative Testing | Menguji input dan kondisi yang tidak valid. | Manual Testing / Cypress |
| Non-Functional Testing | Mengevaluasi aspek kualitas aplikasi di luar fungsi utama. | Apache JMeter / Security Test |
| Performance Testing | Mengukur response time, throughput, dan error rate deployment FAMS. | Apache JMeter 5.6.3 |
| Security Testing | Memverifikasi Authentication, Authorization, Route Protection, dan Permission Validation. | Laravel / Manual Security Test |
| RBAC Testing | Memastikan akses pengguna sesuai role dan permission. | Manual Testing / Cypress |
| Regression Testing | Memastikan defect telah diperbaiki tanpa mengganggu fungsi terkait. | Manual Testing / Cypress |
| Automation Testing | Mengotomatisasi skenario pengujian yang stabil dan berulang. | Cypress |

Detail penerapan setiap jenis pengujian tersedia pada [./07-testing-types/README.md](./07-testing-types/README.md).

## Unit Testing

Unit Testing dilakukan menggunakan **PHPUnit** untuk memverifikasi business logic keseimbangan Journal Entry secara terisolasi.

| Unit Test | Skenario | Expected Result |
|---|---|---|
| UT-001 | Total Debit = Total Credit | Journal dinyatakan balanced. |
| UT-002 | Total Debit ≠ Total Credit | Journal dinyatakan unbalanced. |

Implementasi PHPUnit tersedia pada [./08-automation-testing/tests/phpunit/JournalBalanceTest.php](./08-automation-testing/tests/phpunit/JournalBalanceTest.php).

Evidence hasil pengujian tersedia pada [./08-automation-testing/tests/phpunit/screenshots/phpunit-result.png](./08-automation-testing/tests/phpunit/screenshots/phpunit-result.png).

Detail Unit Testing tersedia pada [./07-testing-types/unit-testing.md](./07-testing-types/unit-testing.md).

## Performance Testing

Performance Testing dilakukan menggunakan **Apache JMeter 5.6.3** terhadap deployment FAMS pada [https://fams.dinamika-si.com](https://fams.dinamika-si.com).

Pengujian menggunakan **10 virtual users**, ramp-up **10 detik**, dan 1 iteration untuk mengakses Login Page dan Application Root.

| Scenario | Samples | Average | Min | Max | Error Rate | Throughput |
|---|---:|---:|---:|---:|---:|---:|
| PT-001 - Login Page | 10 | 433 ms | 176 ms | 1.509 ms | 0.00% | 1.1/sec |
| PT-002 - Application Root | 10 | 713 ms | 208 ms | 4.861 ms | 0.00% | 57.4/min |
| **Total** | **20** | **573 ms** | **176 ms** | **4.861 ms** | **0.00%** | **1.6/sec** |

Seluruh **20 samples berhasil diproses tanpa error** dengan rata-rata response time keseluruhan **573 ms**.

Performance Testing ini merupakan pengujian ringan dan tidak digunakan sebagai pengukuran kapasitas maksimum atau stress testing terhadap server.

Dokumen dan evidence:

- [./07-testing-types/performance-testing.md](./07-testing-types/performance-testing.md)
- [./08-automation-testing/tests/performance/fams-performance.jmx](./08-automation-testing/tests/performance/fams-performance.jmx)
- [./08-automation-testing/tests/performance/screenshots/jmeter-summary.png](./08-automation-testing/tests/performance/screenshots/jmeter-summary.png)

## Security Testing

Security Testing dilakukan untuk memverifikasi mekanisme **Authentication dan Authorization** pada FAMS.

Cakupan pengujian meliputi:

- akses halaman protected tanpa Authentication;
- penolakan credential yang tidak valid;
- pembatasan Journal Posting berdasarkan permission;
- pembatasan akses terhadap fitur berdasarkan role;
- Route Protection;
- Permission Validation.

Security Testing difokuskan pada kontrol akses aplikasi dan tidak mencakup penetration testing atau vulnerability assessment terhadap production environment.

Detail pengujian tersedia pada [./07-testing-types/security-testing.md](./07-testing-types/security-testing.md).

## Automation Testing

Automation Testing menggunakan **Cypress** untuk End-to-End Testing terhadap skenario yang stabil dan berulang.

| Automation ID | Test Case | Skenario | Result |
|---|---|---|---|
| AT-001 | TC-001 | Valid Login | Pass |
| AT-002 | TC-002 | Invalid Login | Pass |
| AT-003 | TC-009 | Unbalanced Journal | Pass |
| AT-004 | TC-010 | Balanced Journal Posting | Pass |
| AT-005 | TC-015 | Authorized Access | Pass |
| AT-006 | TC-016 | Auditor View Draft Journal | Pass |

Sebanyak **6 dari 6 automated test berhasil (100% Pass)**.

Implementasi dan evidence Cypress tersedia pada [./08-automation-testing/README.md](./08-automation-testing/README.md).

## Ringkasan Hasil Pengujian

| Tahap Pengujian | Total | Pass | Fail | Hasil |
|---|---:|---:|---:|---|
| Initial Test Execution | 18 | 15 | 3 | 83,33% Pass |
| Defect Retesting | 3 | 3 | 0 | 100% Pass |
| Final Test Result | 18 | 18 | 0 | 100% Pass |
| Cypress Automation | 6 | 6 | 0 | 100% Pass |
| PHPUnit | 2 | 2 | 0 | 100% Pass |
| JMeter Performance | 20 Samples | 20 | 0 | 0.00% Error |

Pada pengujian awal ditemukan **3 defect**. Seluruh defect berhasil diperbaiki, dilakukan retesting, dan berstatus **Closed**.

Setelah perbaikan, seluruh **18 Test Case menghasilkan status Pass**. Automation Testing menggunakan Cypress juga menghasilkan **6 dari 6 automated test Pass**, sedangkan Unit Testing menggunakan PHPUnit menghasilkan **2 dari 2 Unit Test Pass**.

Performance Testing terhadap deployment FAMS menghasilkan **20 samples dengan Error Rate 0.00%** dan rata-rata response time keseluruhan **573 ms**.

Ringkasan lengkap tersedia pada [./10-test-summary/test-summary-report.md](./10-test-summary/test-summary-report.md).

## Dokumentasi Pengujian

| Tahap | Dokumentasi |
|---|---|
| Object Under Test | [./01-object-under-test/application-overview.md](./01-object-under-test/application-overview.md) |
| Feature List | [./01-object-under-test/feature-list.csv](./01-object-under-test/feature-list.csv) |
| Standards | [./02-standards-and-references/ieee-iso-references.md](./02-standards-and-references/ieee-iso-references.md) |
| Test Planning | [./03-test-plan/test-plan.md](./03-test-plan/test-plan.md) |
| Test Design | [./04-test-design/README.md](./04-test-design/README.md) |
| Test Execution | [./05-test-execution/test-execution-report.md](./05-test-execution/test-execution-report.md) |
| Bug Management | [./06-bug-management/bug-report.md](./06-bug-management/bug-report.md) |
| Testing Types | [./07-testing-types/README.md](./07-testing-types/README.md) |
| Unit Testing | [./07-testing-types/unit-testing.md](./07-testing-types/unit-testing.md) |
| Performance Testing | [./07-testing-types/performance-testing.md](./07-testing-types/performance-testing.md) |
| Security Testing | [./07-testing-types/security-testing.md](./07-testing-types/security-testing.md) |
| Automation Testing | [./08-automation-testing/README.md](./08-automation-testing/README.md) |
| QA Consultation | [./09-qa-consultation/qa-consultation.md](./09-qa-consultation/qa-consultation.md) |
| Test Summary | [./10-test-summary/test-summary-report.md](./10-test-summary/test-summary-report.md) |

## Struktur Repository

```text
TestingQA-Kelompok7/
│
├── 01-object-under-test/
│   ├── application-overview.md
│   └── feature-list.csv
│
├── 02-standards-and-references/
│   └── ieee-iso-references.md
│
├── 03-test-plan/
│   └── test-plan.md
│
├── 04-test-design/
│   ├── README.md
│   ├── test-scenarios.md
│   ├── test-cases.md
│   ├── test-data.csv
│   └── requirements-traceability-matrix.csv
│
├── 05-test-execution/
│   ├── test-execution-report.md
│   └── screenshots/
│
├── 06-bug-management/
│   ├── bug-report.md
│   └── screenshots/
│
├── 07-testing-types/
│   ├── README.md
│   ├── black-box-testing.md
│   ├── white-box-testing.md
│   ├── unit-testing.md
│   ├── functional-testing.md
│   ├── grey-box-testing.md
│   ├── http-endpoint-testing.md
│   ├── integration-testing.md
│   ├── negative-testing.md
│   ├── non-functional-testing.md
│   ├── performance-testing.md
│   ├── security-testing.md
│   ├── uat-testing.md
│   ├── rbac-testing.md
│   └── regression-testing.md
│
├── 08-automation-testing/
│   ├── README.md
│   ├── screenshots/
│   └── tests/
│       ├── cypress/
│       │   ├── cypress.config.js
│       │   ├── package.json
│       │   ├── package-lock.json
│       │   └── e2e/
│       │       ├── authentication.cy.js
│       │       ├── journal.cy.js
│       │       └── rbac.cy.js
│       │
│       ├── phpunit/
│       │   ├── JournalBalanceTest.php
│       │   └── screenshots/
│       │       └── phpunit-result.png
│       │
│       └── performance/
│           ├── fams-performance.jmx
│           └── screenshots/
│               └── jmeter-summary.png
│
├── 09-qa-consultation/
│   ├── question.md
│   └── qa-consultation.md
│
├── 10-test-summary/
│   └── test-summary-report.md
│
├── .gitignore
└── README.md
```

> `cypress.env.json` tidak disertakan dalam repository karena digunakan untuk menyimpan credential testing.

## Status Pengujian

| Status | Definisi |
|---|---|
| Pass | Actual Result sesuai dengan Expected Result. |
| Fail | Actual Result tidak sesuai dengan Expected Result. |
| Blocked | Pengujian tidak dapat dilanjutkan karena dependency atau kondisi tertentu. |
| Not Executed | Test Case belum dijalankan. |

## Defect Classification

| Severity | Keterangan |
|---|---|
| Critical | Menyebabkan kerusakan data keuangan, akses tidak sah, atau aplikasi tidak dapat digunakan. |
| High | Fungsi utama akuntansi gagal tanpa workaround yang layak. |
| Medium | Fungsi terganggu tetapi masih tersedia workaround. |
| Low | Masalah minor pada tampilan, teks, atau usability. |

Tiga defect yang ditemukan selama pengujian diklasifikasikan sebagai **Medium** dan seluruhnya telah berstatus **Closed** setelah perbaikan dan retesting.

## Anggota Kelompok

| No. | Nama | NIM |
|---|---|---|
| 1 | Muhammad Mabi Palaka | 231011401691 |
| 2 | Muhammad Raffi | 231011401441 |
| 3 | Muhammad Gifary Nezar | 231011401241 |
| 4 | Muhammad Fariz | 231011400080 |

---

**Mata Kuliah:** Testing dan QA Perangkat Lunak  
**Dosen Pengampu:** Asep Erlan Maulana, S.Kom., M.Kom.  
**Program Studi:** Teknik Informatika - Semester 7  
**Universitas:** Universitas Pamulang  
**Tahun Akademik:** 2026  
**Objek Pengujian:** Financial Accounting Management System  
**Organisasi:** PT Dinamika Solusi Informatika  

Proyek ini dilaksanakan untuk keperluan akademik dan pembelajaran. Pengujian utama dilakukan pada local development environment menggunakan data khusus pengujian.