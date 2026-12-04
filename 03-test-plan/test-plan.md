# Test Plan

## 1. Tujuan

Pengujian dilakukan untuk memastikan **Financial Accounting Management System (FAMS)** berjalan sesuai fungsi dan business rules yang ditetapkan, serta menghasilkan proses pencatatan dan laporan keuangan yang sesuai.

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

## 3. Pendekatan dan Metode Pengujian

Pendekatan dan metode yang digunakan meliputi:

- **Black Box Testing**
- **Grey Box Testing**
- **White Box Testing**
- **Unit Testing**
- **Functional Testing**
- **Integration Testing**
- **Negative Testing**
- **Non-Functional Testing**
- **Performance Testing**
- **Security Testing**
- **Role-Based Access Control Testing**
- **Regression Testing**
- **Automation Testing**

Teknik seperti **Equivalence Partitioning** dan **Boundary Value Analysis** digunakan pada fitur yang memiliki kelompok data dan batas nilai yang sesuai.

## Alur Pengujian (QA Lifecycle)

Alur Software Testing & Quality Assurance pada **Financial Accounting Management System (FAMS)** menggambarkan proses pengujian mulai dari perencanaan hingga penyusunan laporan akhir.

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

### Penjelasan Alur

1. **Test Planning:** Menentukan tujuan, ruang lingkup, metode, dan environment pengujian.
2. **Test Design:** Menyusun Test Scenario, Test Case, Test Data, dan Traceability Matrix.
3. **Test Execution:** Menjalankan Test Case dan membandingkan Actual Result dengan Expected Result.
4. **Defect Reporting:** Mencatat ketidaksesuaian hasil pengujian.
5. **Bug Fixing:** Melakukan perbaikan berdasarkan defect yang ditemukan.
6. **Retesting:** Menguji kembali fungsi yang telah diperbaiki.
7. **Regression Testing:** Memastikan perubahan tidak mengganggu fungsi terkait.
8. **Test Summary:** Merangkum hasil pengujian dan status defect.
9. **Final Test Report:** Mendokumentasikan hasil akhir kegiatan QA.

## 4. Tools Pengujian

| Tool | Penggunaan |
|---|---|
| PHPUnit | Unit Testing terhadap logic keseimbangan Journal Entry |
| Cypress | End-to-End Automation Testing |
| Apache JMeter 5.6.3 | Performance Testing terhadap deployment FAMS |
| Laravel dan Spatie Permission | Authentication, Authorization, dan RBAC Testing |
| Google Chrome dan Microsoft Edge | Manual Functional dan Compatibility Testing |

## 5. Test Environment

| Komponen | Environment |
|---|---|
| Application | Financial Accounting Management System |
| Primary Environment | Local Development |
| Deployment | [https://fams.dinamika-si.com](https://fams.dinamika-si.com) |
| Platform | Web |
| Backend | Laravel |
| Database | MySQL |
| Browser | Google Chrome dan Microsoft Edge |
| Test Data | Data khusus pengujian |
| Automation | Cypress dan PHPUnit |
| Performance Tool | Apache JMeter 5.6.3 |

Manual Testing, Unit Testing, Security Testing, dan Cypress Automation dilakukan pada local development environment.

Performance Testing dilakukan secara ringan terhadap deployment FAMS menggunakan 10 virtual users, ramp-up 10 detik, dan 1 iteration.

## 6. Kriteria Pengujian

Test Case dinyatakan:

- **Pass** apabila Actual Result sesuai dengan Expected Result.
- **Fail** apabila Actual Result tidak sesuai dengan Expected Result.
- **Blocked** apabila pengujian tidak dapat dilakukan karena dependency atau kondisi tertentu.
- **Not Executed** apabila Test Case belum dijalankan.

Kriteria Performance Testing yang diamati:

- HTTP request berhasil diproses.
- Tidak terdapat response HTTP `5xx`.
- Error Rate diharapkan sebesar `0.00%`.
- Response time dan throughput dicatat berdasarkan hasil aktual JMeter.

## 7. Fokus Pengujian

Pengujian diprioritaskan pada:

- Validasi input dan business rules.
- Keseimbangan debit dan kredit jurnal.
- Validasi proses Journal Posting.
- Perhitungan dan penyajian laporan keuangan.
- Integrasi Journal, Ledger, dan Financial Reports.
- Pembatasan akses berdasarkan role dan permission.
- Route Protection dan Permission Validation.
- Pencatatan aktivitas pada Audit Logs.
- Response time dan kestabilan deployment FAMS.
- Regression Testing setelah defect diperbaiki.

## 8. Hasil Pengujian

Hasil pengujian didokumentasikan dalam bentuk:

- [../04-test-design/test-scenarios.md](../04-test-design/test-scenarios.md)
- [../04-test-design/test-cases.md](../04-test-design/test-cases.md)
- [../04-test-design/test-data.csv](../04-test-design/test-data.csv)
- [../04-test-design/requirements-traceability-matrix.csv](../04-test-design/requirements-traceability-matrix.csv)
- [../05-test-execution/test-execution-report.md](../05-test-execution/test-execution-report.md)
- [../06-bug-management/bug-report.md](../06-bug-management/bug-report.md)
- [../07-testing-types/README.md](../07-testing-types/README.md)
- [../08-automation-testing/README.md](../08-automation-testing/README.md)
- [../10-test-summary/test-summary-report.md](../10-test-summary/test-summary-report.md)