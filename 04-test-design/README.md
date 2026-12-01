# Test Design

Folder ini berisi dokumentasi perancangan pengujian **Financial Accounting Management System (FAMS)** sebelum proses Test Execution dilakukan.

## Dokumen

| Dokumen | Deskripsi |
|---|---|
| [test-scenarios.md](./test-scenarios.md) | Daftar skenario pengujian berdasarkan fitur utama FAMS. |
| [test-cases.md](./test-cases.md) | Test Case beserta Test Data dan Expected Result. |
| [test-data.csv](./test-data.csv) | Data yang digunakan dalam pelaksanaan Test Case. |
| [requirements-traceability-matrix.csv](./requirements-traceability-matrix.csv) | Pemetaan antara Feature, Test Scenario, dan Test Case. |

## Alur Test Design

**Feature → Test Scenario → Test Case → Test Data → Test Execution**

Setiap Test Scenario dan Test Case menggunakan ID yang konsisten agar hasil pengujian dan defect dapat ditelusuri kembali ke fitur yang diuji.

Hasil pelaksanaan Test Case didokumentasikan pada [Test Execution Report](../05-test-execution/test-execution-report.md).