# Test Plan

## 1. Tujuan

Pengujian dilakukan untuk memastikan **Financial Accounting Management System (FAMS)** berjalan sesuai fungsi dan business rules yang ditetapkan, serta menghasilkan proses pencatatan dan laporan keuangan yang sesuai.

Pengujian mencakup validasi fungsi, integrasi data, kontrol akses, performa, dan penerimaan hasil perbaikan oleh pengguna dalam ruang lingkup pengujian akademik.

## 2. Ruang Lingkup

Pengujian mencakup fitur utama FAMS:

- Authentication dan Dashboard
- Chart of Accounts
- Fiscal Year dan Accounting Period
- General Journal dan Journal Posting
- General Ledger
- Trial Balance
- Profit and Loss
- Balance Sheet
- User Management
- Roles and Permissions
- Audit Logs
- Application Settings dan User Profile

Pengujian utama terdiri dari **18 Manual Test Case**, sedangkan pengujian tambahan dilakukan berdasarkan kebutuhan validasi masing-masing metode.

## 3. Pendekatan dan Metode Pengujian

Pengujian FAMS menggunakan beberapa pendekatan dan teknik yang disesuaikan dengan karakteristik fitur serta business rules aplikasi.

### Pendekatan Pengujian

| Pendekatan | Metode atau Teknik | Penerapan |
|---|---|---|
| Black Box Testing | Equivalence Partitioning, Boundary Value Analysis, Decision Table Testing, State Transition Testing, dan Use Case Testing | Validasi input, kondisi, perubahan status, dan alur proses bisnis. |
| Grey Box Testing | Matrix Testing | Verifikasi konsistensi status Journal Posting antara UI dan database MySQL. |
| White Box Testing | Code Inspection dan Root Cause Analysis | Analisis source code untuk mengidentifikasi penyebab defect dan melakukan perbaikan. |

### Jenis Pengujian Tambahan

| Testing Type | Metode atau Teknik |
|---|---|
| Unit Testing | Positive and Negative Testing menggunakan PHPUnit Assertions |
| Functional Testing | Requirement-Based Functional Testing |
| Integration Testing | Data Flow dan Integration Verification |
| Negative Testing | Invalid Input Testing |
| Non-Functional Testing | Evaluasi Performance dan Security |
| Performance Testing | Lightweight Load Testing |
| Security Testing | Authentication dan Authorization Testing |
| RBAC Testing | Role-Permission Verification |
| Regression Testing | Defect-Based Regression Testing |
| HTTP Endpoint Testing | HTTP Response Assertion |
| User Acceptance Testing | Business Scenario-Based Testing |
| Automation Testing | End-to-End Functional Testing |

Metode yang digunakan dipilih berdasarkan skenario pengujian yang relevan. Tidak seluruh teknik yang terdapat dalam materi perkuliahan diterapkan apabila tidak sesuai dengan ruang lingkup pengujian.

Detail metode tersedia pada [Testing Types](../07-testing-types/README.md).

### Alur Pengujian (QA Lifecycle)

Alur Software Testing & Quality Assurance pada FAMS menggambarkan proses pengujian mulai dari perencanaan hingga penyusunan laporan akhir.

```mermaid
flowchart TD
    A["Test Planning"] --> B["Test Design"]
    B --> C["Test Execution"]
    C --> D{"Test Result"}

    D -->|Pass| E["Test Summary"]
    D -->|Fail| F["Defect Reporting"]

    F --> G["Bug Fixing"]
    G --> H["Retesting"]
    H --> I{"Retest Result"}

    I -->|Fail| G
    I -->|Pass| J["Regression Testing"]

    J --> K{"Regression Result"}
    K -->|Fail| F
    K -->|Pass| E

    E --> L["Final Test Report"]
```

Diagram menunjukkan bahwa hasil pengujian yang tidak sesuai Expected Result dicatat sebagai defect, diperbaiki, dan diuji kembali sebelum disertakan dalam laporan akhir.

## 4. Tools Pengujian

| Tool | Penggunaan |
|---|---|
| PHPUnit | Unit Testing dan HTTP Endpoint Testing melalui Laravel Feature Testing |
| Cypress | End-to-End Automation Testing |
| Apache JMeter 5.6.3 | Performance Testing terhadap deployment FAMS |
| Laravel dan Spatie Permission | Authentication, Authorization, dan RBAC Testing |
| MySQL Database Client | Grey Box Testing melalui verifikasi database |
| Google Chrome dan Microsoft Edge | Manual Functional Testing dan UAT |

## 5. Test Environment

| Komponen | Environment |
|---|---|
| Application | Financial Accounting Management System |
| Primary Environment | Local Development |
| Deployment | [Website FAMS](https://fams.dinamika-si.com) |
| Platform | Web |
| Backend | Laravel |
| Database | MySQL |
| Browser | Google Chrome dan Microsoft Edge |
| Test Data | Data khusus pengujian |
| Automation | Cypress dan PHPUnit |
| Performance Tool | Apache JMeter 5.6.3 |

Manual Testing, Unit Testing, Grey Box Testing, Security Testing, HTTP Endpoint Testing, dan Cypress Automation dilakukan pada local development environment.

Performance Testing dilakukan terhadap deployment FAMS menggunakan 10 virtual users, ramp-up 10 detik, dan 1 iteration.

UAT dilakukan secara internal oleh anggota kelompok yang juga merupakan karyawan PT Dinamika Solusi Informatika sebagai perwakilan pengguna dalam konteks akademik.

## 6. Kriteria Pengujian

Test Case dinyatakan:

- **Pass:** Actual Result sesuai Expected Result.
- **Fail:** Actual Result tidak sesuai Expected Result.
- **Blocked:** Pengujian tidak dapat dilanjutkan karena dependency atau kondisi tertentu.
- **Not Executed:** Test Case belum dijalankan.

Kriteria tambahan:

| Pengujian | Kriteria |
|---|---|
| Boundary Value Analysis | Sistem menangani jumlah Journal Entry Lines sesuai batas minimum. |
| Decision Table Testing | Keputusan Journal Posting sesuai kombinasi permission, status, dan keseimbangan jurnal. |
| Grey Box Testing | Status Journal Entry pada UI dan database konsisten. |
| Security Testing | Authentication dan Authorization berjalan sesuai permission. |
| Unit Testing | Assertions menghasilkan nilai sesuai kondisi pengujian. |
| HTTP Endpoint Testing | Public endpoint menghasilkan HTTP 200 dan protected endpoint mengarahkan guest ke Login. |
| Cypress Automation | Automated Test menghasilkan Actual Result sesuai Expected Result. |
| Performance Testing | HTTP request berhasil diproses, error rate dicatat, serta response time dan throughput dievaluasi. |
| UAT | Skenario diterima setelah hasil sesuai Expected Result dan memperoleh persetujuan pengguna. |

## 7. Fokus Pengujian

Pengujian diprioritaskan pada:

- Validasi input dan business rules.
- Keseimbangan debit dan kredit Journal Entry.
- Batas minimum jumlah Journal Entry Lines.
- Kombinasi kondisi dalam proses Journal Posting.
- Integrasi Journal, Ledger, dan Financial Reports.
- Konsistensi data antara UI dan database.
- Pembatasan akses berdasarkan role dan permission.
- Route Protection dan HTTP Response Validation.
- Pencatatan aktivitas pada Audit Logs.
- Response time dan kestabilan deployment.
- Retesting dan Regression Testing setelah defect diperbaiki.
- Penerimaan hasil perbaikan melalui UAT internal.

## 8. Dokumentasi Hasil Pengujian

Hasil pengujian didokumentasikan pada:

- [Test Scenarios](../04-test-design/test-scenarios.md)
- [Test Cases](../04-test-design/test-cases.md)
- [Test Data](../04-test-design/test-data.csv)
- [Requirements Traceability Matrix](../04-test-design/requirements-traceability-matrix.csv)
- [Main Test Execution](../05-test-execution/test-execution-report.md)
- [Additional Test Execution](../05-test-execution/additional-test-execution.md)
- [Bug Report](../06-bug-management/bug-report.md)
- [Testing Types](../07-testing-types/README.md)
- [Automation Testing](../08-automation-testing/README.md)
- [Test Summary Report](../10-test-summary/test-summary-report.md)