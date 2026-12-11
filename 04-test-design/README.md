# Test Design

Folder ini berisi dokumentasi perancangan pengujian **Financial Accounting Management System (FAMS)** sebelum proses Test Execution dilakukan.

Test Design mencakup penyusunan Test Scenario, Test Case, Test Data, dan Requirements Traceability Matrix untuk memastikan pengujian memiliki tujuan, kondisi, dan Expected Result yang dapat diverifikasi.

## Dokumen

| Dokumen | Deskripsi |
|---|---|
| [Test Scenarios](./test-scenarios.md) | Daftar skenario pengujian berdasarkan fitur utama FAMS. |
| [Test Cases](./test-cases.md) | Test Case beserta langkah pengujian, Test Data, dan Expected Result. |
| [Test Data](./test-data.csv) | Data yang digunakan dalam pelaksanaan Test Case. |
| [Requirements Traceability Matrix](./requirements-traceability-matrix.csv) | Pemetaan antara Feature, Test Scenario, dan Test Case. |

## Teknik Test Design

Perancangan 18 Manual Test Case utama menggunakan pendekatan **Black Box Testing** dengan teknik yang relevan terhadap karakteristik fitur FAMS.

| Teknik | Penerapan | Test Case |
|---|---|---|
| Equivalence Partitioning | Mengelompokkan kondisi valid dan invalid pada Authentication, Chart of Accounts, Accounting Period, dan Journal Balance Validation. | TC-001 sampai TC-006, TC-008, TC-009 |
| State Transition Testing | Memverifikasi perubahan status Journal Entry dari Draft menjadi Posted. | TC-010 |
| Use Case Testing | Memverifikasi alur pembuatan jurnal, posting, General Ledger, dan laporan keuangan. | TC-007, TC-010 sampai TC-014 |

Selain 18 Test Case utama, pengujian Black Box dilengkapi dengan:

| Teknik | Test ID | Fokus |
|---|---|---|
| Boundary Value Analysis | BVA-001 sampai BVA-003 | Batas minimum dua Journal Entry Lines. |
| Decision Table Testing | DT-001 sampai DT-004 | Kombinasi permission, status jurnal, dan keseimbangan debit/kredit. |

Kedua teknik tambahan tersebut memiliki skenario dan hasil eksekusi tersendiri sehingga tidak mengubah jumlah 18 Manual Test Case utama.

## Alur Test Design

**Feature → Test Scenario → Test Case → Test Data → Test Execution**

Setiap Test Scenario dan Test Case menggunakan ID yang konsisten agar hasil pengujian dan defect dapat ditelusuri kembali ke fitur yang diuji.

Hasil pengujian tersedia pada:

- [Main Test Execution](../05-test-execution/test-execution-report.md)
- [Additional Test Execution](../05-test-execution/additional-test-execution.md)
- [Bug Report](../06-bug-management/bug-report.md)

Detail penerapan metode pengujian tersedia pada [Testing Types](../07-testing-types/README.md).