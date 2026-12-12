# Financial Accounting Management System - Software Testing & Quality Assurance

![Course](https://img.shields.io/badge/Mata_Kuliah-Testing%20%26%20QA-blue)
![Semester](https://img.shields.io/badge/Semester-7-green)
![Tahun](https://img.shields.io/badge/Tahun-2026-orange)
![Application](https://img.shields.io/badge/Application-FAMS-696CFF)
![Framework](https://img.shields.io/badge/Framework-Laravel-FF2D20)

## Tentang Proyek

Repository ini berisi dokumentasi kegiatan **Software Testing & Quality Assurance** terhadap **Financial Accounting Management System (FAMS)**, yaitu aplikasi akuntansi berbasis web yang dikembangkan menggunakan Laravel dan MySQL sebagai studi kasus pada **PT Dinamika Solusi Informatika**.

Proyek ini dibuat untuk memenuhi tugas mata kuliah **Testing dan QA Perangkat Lunak** pada semester 7, Program Studi Teknik Informatika, Universitas Pamulang.

Pengujian utama dilakukan pada **local development environment** menggunakan data khusus pengujian, sedangkan Performance Testing dilakukan terhadap deployment aplikasi.

**Deployment:** [FAMS - PT Dinamika Solusi Informatika](https://fams.dinamika-si.com)

## Alur Proses Software Testing & QA

Diagram ini memandu dosen menelusuri proses dari perencanaan hingga kesimpulan. Jalur **Fail** kembali ke eksekusi setelah perbaikan dan retesting.

```mermaid
flowchart TD
 A[01 Object Under Test] --> B[02 Standards & References]
 B --> C[03 Test Planning]
 C --> D[04 Test Design]
 D --> E[05 Test Execution]
 E --> F{Pass?}
 F -->|Tidak| G[06 Bug Management]
 G --> H[Fix & Retest]
 H --> E
 F -->|Ya| I[07 Testing Types]
 I --> J[08 Automation Testing]
 J --> K[09 QA Consultation]
 K --> L[10 Test Summary]
 classDef step fill:#e9f2ff,stroke:#3765a8,color:#162d50;
 classDef issue fill:#ffe8e8,stroke:#b34b4b,color:#5a1d1d;
 class A,B,C,D,E,I,J,K,L step;
 class G,H issue;
```

### Navigasi Interaktif Tahapan

Klik setiap tautan berikut untuk langsung membuka dokumentasi dan evidence terkait di GitHub:

1. **[01. Object Under Test](./01-object-under-test/application-overview.md)**: objek, fitur, dan business rules. [Feature List](./01-object-under-test/feature-list.csv).
2. **[02. Standards & References](./02-standards-and-references/ieee-iso-references.md)**: acuan standar pengujian.
3. **[03. Test Planning](./03-test-plan/test-plan.md)**: scope, strategi, lingkungan, dan kriteria.
4. **[04. Test Design](./04-test-design/README.md)**: skenario, test case, data uji, dan traceability.
5. **[05. Test Execution](./05-test-execution/README.md)**: pelaksanaan dan pencatatan hasil. [Hasil utama](./05-test-execution/test-execution-report.md) · [Hasil tambahan](./05-test-execution/additional-test-execution.md).
6. **[06. Bug Management](./06-bug-management/bug-report.md)**: temuan, perbaikan, dan retesting.
7. **[07. Testing Types](./07-testing-types/README.md)**: metode dan jenis pengujian, termasuk security dan UAT.
8. **[08. Automation Testing](./08-automation-testing/README.md)**: Cypress, PHPUnit, HTTP endpoint, JMeter, dan evidence.
9. **[09. QA Consultation](./09-qa-consultation/qa-consultation.md)**: dokumentasi konsultasi QA.
10. **[10. Test Summary](./10-test-summary/test-summary-report.md)**: hasil akhir dan kesimpulan.

**Jejak hasil:** Initial manual execution **15 Pass / 3 Fail** dari 18 test case. Ketiga defect diperbaiki dan lulus retesting sehingga hasil akhir **18/18 Pass**. UAT internal untuk tiga skenario terkait defect: **3/3 Pass, Accepted** dalam lingkup akademik.

> **Catatan:** Diagram Mermaid memvisualisasikan alur; tautan di bawah diagram menyediakan navigasi yang dapat diklik di GitHub tanpa bergantung pada dukungan klik node Mermaid.

---

## Objek Pengujian

| Informasi | Keterangan |
|---|---|
| Application | Financial Accounting Management System |
| Acronym | FAMS |
| Framework | Laravel |
| Database | MySQL |
| Platform | Web |
| Primary Test Environment | Local Development |
| Deployment | [Website FAMS](https://fams.dinamika-si.com) |
| Organization | PT Dinamika Solusi Informatika |
| Category | Academic Project |

FAMS menerapkan prinsip **double-entry accounting**, yaitu setiap Journal Entry harus memiliki total debit dan kredit yang seimbang sebelum dapat diposting.

Transaksi yang telah diposting menjadi sumber data General Ledger, Trial Balance, Profit and Loss, serta Balance Sheet.

Aplikasi juga menerapkan Role-Based Access Control (RBAC) dan Audit Logs untuk mengatur akses serta mencatat aktivitas pengguna.

Detail aplikasi tersedia pada:

- [Application Overview](./01-object-under-test/application-overview.md)
- [Feature List](./01-object-under-test/feature-list.csv)

## Tujuan Pengujian

Pengujian dilakukan untuk:

- Memverifikasi fungsi utama aplikasi sesuai business rules.
- Memastikan validasi Journal Entry dan Journal Posting berjalan dengan benar.
- Memverifikasi integrasi transaksi dengan laporan keuangan.
- Memastikan pembatasan akses berdasarkan role dan permission.
- Mengidentifikasi, memperbaiki, dan melakukan retesting terhadap defect.
- Menerapkan berbagai metode dan teknik Software Testing.
- Melakukan Automation Testing menggunakan Cypress dan PHPUnit.
- Mengevaluasi performa deployment menggunakan Apache JMeter.
- Mendokumentasikan seluruh proses Software Testing & QA secara terstruktur.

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

Daftar fitur aplikasi tersedia pada [Feature List](./01-object-under-test/feature-list.csv).

## Pendekatan dan Jenis Pengujian

| Pengujian | Metode atau Teknik | Tool |
|---|---|---|
| Black Box Testing | Equivalence Partitioning, BVA, Decision Table, State Transition, Use Case Testing | Manual Testing |
| Grey Box Testing | Matrix Testing melalui UI-to-Database Verification | Browser / MySQL |
| White Box Testing | Code Inspection dan Root Cause Analysis | Laravel / PHP |
| Unit Testing | Positive & Negative Testing | PHPUnit |
| Functional Testing | Requirementting | Data Flow dan Integration Verification | Manual Testing |
| Negative Testing | Invalid Input Testing | Manual / Cypress |
| Non-Functional Testing | Evaluasi Performance dan Security | JMeter / Security Test |
| Performance Testing | Lightweight Load Testing | Apache JMeter 5.6.3 |
| Security Testing | Authentication & Authorization Testing | Laravel / Manual Testing |
| RBAC Testing | Role-Permission Verification | Manual / Cypress |
| Regression Testing | Defect-Based Regression Testing | Manual / Cypress |
| HTTP Endpoint Testing | HTTP Response Assertion | Laravel Feature Testing |
| User Acceptance Testing | Business Scenario-Based Testing | Internal User Testing |
| Automation Testing | End-to-End Functional Testing | Cypress |

Detail metode dan hasil pengujian tersedia pada [Testing Types](./07-testing-types/README.md).

## Test Execution dan Defect Management

Sebanyak **18 Manual Test Case** telah dieksekusi.

| Tahap | Pass | Fail | Hasil |
|---|---:|---:|---|
| Initial Test Execution | 15 | 3 | 83,33% Pass |
| Defect Retesting | 3 | 0 | 100% Pass |
| Final Test Result | 18 | 0 | 100% Pass |

Tiga defect ditemukan pada pengujian awal:

| Defect ID | Test Case | Temuan | Status |
|---|---|---|---|
| BUG-001 | TC-016 | Auditor tidak dapat melihat General Journal Draft. | Closed |
| BUG-002 | TC-018 | Sub-parent tidak dapat dipilih sebagai parent pada Chart of Accounts. | Closed |
| BUG-003 | TC-017 | Journal Posting tercatat sebagai UPDATE pada Audit Logs. | Closed |

Seluruh defect telah diperbaiki dan menghasilkan status Pass setelah retesting.

Dokumentasi:

- [Test Execution](./05-test-execution/README.md)
- [Bug Report](./06-bug-management/bug-report.md)

## Hasil Pengujian Tambahan

| Pengujian | Hasil |
|---|---|
| Boundary Value Analysis | 3/3 Pass |
| Decision Table Testing | 4/4 Pass |
| Grey Box Testing | 1/1 Pass |
| Security Testing | 4/4 Pass |
| PHPUnit Unit Testing | 2/2 Pass |
| HTTP Endpoint Testing | 10/10 Pass, 18 Assertions |
| Cypress Automation | 6/6 Pass |
| User Acceptance Testing | 3/3 Pass, Accepted |
| JMeter Performance | 20 Samples, 0.00% Error |

### Performance Testing

Performance Testing menggunakan **Apache JMeter 5.6.3** terhadap deployment FAMS dengan konfigurasi:

- 10 Virtual Users
- Ramp-Up 10 detik
- 1 Iteration
- 20 HTTP Samples

Hasil pengujian:

- **Average Response Time:** 573 ms
- **Minimum Response Time:** 176 ms
- **Maximum Response Time:** 4.861 ms
- **Error Rate:** 0.00%
- **Throughput:** 1.6 request/detik

Pengujian dilakukan menggunakan beban ringan dan tidak digunakan sebagai pengukuran kapasitas maksimum server.

Detail tersedia pada [Performance Testing](./07-testing-types/performance-testing.md).

### User Acceptance Testing

UAT dilakukan secara internal oleh anggota kelompok yang juga merupakan karyawan PT Dinamika Solusi Informatika sebagai perwakilan pengguna dalam konteks pengujian akademik.

Pengujian difokuskan pada tiga defect yang telah diperbaiki:

- BUG-001: Auditor View Draft Journal.
- BUG-002: Chart of Accounts Sub-Parent.
- BUG-003: Audit Log Journal Posting.

Seluruh **3 skenario UAT menghasilkan Pass dan Accepted**.

Acceptance berlaku untuk ruang lingkup pengujian akademik dan bukan sign-off resmi perusahaan terhadap penggunaan FAMS di production.

Detail tersedia pada ./07-testing-types/uat-testing.md.

## Automation Testing

Automation Testing menggunakan tiga tools utama:

| Tool | Implementasi | Hasil |
|---|---|---|
| Cypress | End-to-End Testing | 6/6 Pass |
| PHPUnit | Unit Testing | 2/2 Pass |
| PHPUnit / Laravel Feature Testing | HTTP Endpoint Testing | 10/10 Pass |
| Apache JMeter | Performance Testing | 20 Samples, 0.00% Error |

Source code, konfigurasi, cara menjalankan test, dan evidence tersedia pada [Automation Testing](./08-automation-testing/README.md).

## Dokumentasi Pengujian

| Tahap | Dokumentasi |
|---|---|
| Object Under Test | [Application Overview](./01-object-under-test/application-overview.md) |
| Feature List | [Feature List](./01-object-under-test/feature-list.csv) |
| Standards & References | [Standards](./02-standards-and-references/ieee-iso-references.md) |
| Test Planning | [Test Plan](./03-test-plan/test-plan.md) |
| Test Design | [Test Design](./04-test-design/README.md) |
| Test Execution | [Test Execution](./05-test-execution/README.md) |
| Main Execution | [Test Execution Report](./05-test-execution/test-execution-report.md) |
| Additional Execution | [Additional Test Execution](./05-test-execution/additional-test-execution.md) |
| Bug Management | [Bug Report](./06-bug-management/bug-report.md) |
| Testing Types | [Testing Types](./07-testing-types/README.md) |
| Automation Testing | [Automation Testing](./08-automation-testing/README.md) |
| QA Consultation | [QA Consultation](./09-qa-consultation/qa-consultation.md) |
| Test Summary | [Test Summary Report](./10-test-summary/test-summary-report.md) |

## Struktur Repository

```text
TestingQA-Kelompok7/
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
│   ├── README.md
│   ├── test-execution-report.md
│   ├── additional-test-execution.md
│   └── screenshots/
│
├── 06-bug-management/
│   ├── bug-report.md
│   └── screenshots/
│
├── 07-testing-types/
│   ├── README.md
│   ├── black-box-testing.md
│   ├── grey-box-testing.md
│   ├── white-box-testing.md
│   ├── unit-testing.md
│   ├── functional-testing.md
│   ├── integration-testing.md
│   ├── negative-testing.md
│   ├── non-functional-testing.md
│   ├── performance-testing.md
│   ├── security-testing.md
│   ├── rbac-testing.md
│   ├── regression-testing.md
│   ├── http-endpoint-testing.md
│   └── uat-testing.md
│
├── 08-automation-testing/
│   ├── README.md
│   └── tests/
│       ├── cypress/
│       │   ├── cypress.config.js
│       │   ├── cypress.env.json.example
│       │   ├── package.json
│       │   ├── package-lock.json
│       │   ├── e2e/
│       │   └── screenshots/
│       │
│       ├── phpunit/
│       │   ├── JournalBalanceTest.php
│       │   ├── HttpEndpointTest.php
│       │   └── screenshots/
│       │
│       └── performance/
│           ├── fams-performance.jmx
│           └── screenshots/
│
├── 09-qa-consultation/
│   ├── question.md
│   ├── qa-consultation.md
│   ├── evidence/
│   └── transcript/
│
├── 10-test-summary/
│   └── test-summary-report.md
│
├── .gitignore
└── README.md
```

File `cypress.env.json` dan folder `node_modules/` tidak disertakan dalam repository karena berisi credential testing atau dependency lokal.

## Status Pengujian

| Status | Definisi |
|---|---|
| Pass | Actual Result sesuai Expected Result. |
| Fail | Actual Result tidak sesuai Expected Result. |
| Blocked | Pengujian tidak dapat dilanjutkan karena dependency atau kondisi tertentu. |
| Not Executed | Test Case belum dijalankan. |

## Defect Classification

| Severity | Keterangan |
|---|---|
| Critical | Menyebabkan kerusakan data keuangan, akses tidak sah, atau aplikasi tidak dapat digunakan. |
| High | Fungsi utama akuntansi gagal tanpa workaround yang layak. |
| Medium | Fungsi terganggu tetapi masih tersedia workaround. |
| Low | Masalah minor pada tampilan, teks, atau usability. |

Ketiga defect yang ditemukan selama pengujian diklasifikasikan sebagai **Medium** dan seluruhnya berstatus **Closed**.

## Anggota Kelompok

| No. | Nama | NIM |
|---|---|---|
| 1 | Muhammad Mabi Palaka | 231011401691 |
| 2 | Muhammad Raffi | 231011401441 |
| 3 | Muhammad Gifary Nezar | 231011401241 |
| 4 | Muhammad Fariz | 231011400080 |

**Mata Kuliah:** Testing dan QA Perangkat Lunak  
**Dosen Pengampu:** Asep Erlan Maulana, S.Kom., M.Kom.  
**Program Studi:** Teknik Informatika - Semester 7  
**Universitas:** Universitas Pamulang  
**Tahun Akademik:** 2026  
**Objek Pengujian:** Financial Accounting Management System  
**Organisasi:** PT Dinamika Solusi Informatika  

Proyek ini dilaksanakan untuk keperluan akademik dan pembelajaran. Pengujian utama dilakukan pada local development environment menggunakan data khusus pengujian.