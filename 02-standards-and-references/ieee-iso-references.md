# Standards and References

## Referensi

Pengujian mengacu pada standar **ISO/IEC/IEEE** dan **IEEE** yang relevan dengan Software Testing dan Software Quality Assurance.

Referensi utama:

- [**ISO/IEC/IEEE 29119-5** - Keyword-Driven Testing (2024)](https://github.com/MuhammadMabi/TestingQA-Kelompok7-References/blob/main/IEEE-SofwareTesting-29119-5-2024.pdf).
- [**IEEE 730** - Software Quality Assurance Processes (2026)](https://github.com/MuhammadMabi/TestingQA-Kelompok7-References/blob/main/IEEE-SoftwareQualityAssuranceProcess-730-2026.pdf).

## Penerapan Standar pada FAMS

Standar digunakan sebagai referensi dalam penyusunan dokumentasi dan pelaksanaan Software Testing & Quality Assurance pada **Financial Accounting Management System (FAMS)**.

### IEEE 730-2026

IEEE 730-2026 digunakan sebagai acuan dalam pengelolaan proses Software Quality Assurance, mulai dari perencanaan, pelaksanaan, evaluasi, hingga dokumentasi hasil pengujian.

| Aspek Standar | Penerapan pada FAMS | Dokumentasi |
|---|---|---|
| SQA Planning | Menentukan tujuan, ruang lingkup, metode, dan environment pengujian. | [Test Plan](../03-test-plan/test-plan.md) |
| Test Execution | Melaksanakan pengujian dan mencatat Expected Result, Actual Result, serta evidence. | [Test Execution](../05-test-execution/README.md) |
| Requirements Traceability | Memetakan fitur, Test Scenario, dan Test Case. | [Traceability Matrix](../04-test-design/requirements-traceability-matrix.csv) |
| Defect Management | Mendokumentasikan tiga defect, root cause, perbaikan, dan retesting. | [Bug Report](../06-bug-management/bug-report.md) |
| Product Measurement | Mengevaluasi Pass Rate, hasil automation, dan performance metrics. | [Test Summary](../10-test-summary/test-summary-report.md) |
| Product Acceptance | Melaksanakan UAT internal terhadap tiga defect yang telah diperbaiki. | [UAT Testing](../07-testing-types/uat-testing.md) |

Penerapan tersebut menunjukkan keterkaitan proses QA FAMS dengan prinsip Software Quality Assurance pada IEEE 730-2026.

### ISO/IEC/IEEE 29119-5:2024

ISO/IEC/IEEE 29119-5:2024 membahas **Keyword-Driven Testing**, yaitu pendekatan penyusunan Test Case menggunakan keyword yang dapat digunakan kembali.

Pada FAMS, konsep tersebut dijadikan referensi untuk pengembangan pengujian yang modular dan reusable.

| Konsep | Keterkaitan dengan FAMS |
|---|---|
| Test Case Modularity | Test Case disusun berdasarkan skenario dan fungsi aplikasi. |
| Test Data Separation | Data pengujian didokumentasikan secara terpisah pada `test-data.csv`. |
| Reusable Test Actions | Cypress Automation berpotensi dikembangkan menggunakan reusable commands. |
| Test Result Verification | Expected Result dan Actual Result digunakan untuk menentukan status Pass atau Fail. |

Implementasi FAMS saat ini belum menggunakan framework Keyword-Driven Testing secara formal.

Oleh karena itu, ISO/IEC/IEEE 29119-5:2024 digunakan sebagai **referensi konseptual**, bukan klaim penerapan penuh.

Teknik Black Box seperti Equivalence Partitioning, Boundary Value Analysis, dan Decision Table Testing lebih berkaitan dengan cakupan **ISO/IEC/IEEE 29119-4 tentang Test Techniques**.

## Batas Penerapan

Standar digunakan sebagai referensi akademik untuk mendukung praktik Software Testing & Quality Assurance pada FAMS.

Proyek ini tidak mengklaim full conformance atau sertifikasi terhadap IEEE 730-2026 maupun ISO/IEC/IEEE 29119-5:2024.

Penerapan disesuaikan dengan ruang lingkup, kebutuhan, dan environment pengujian yang digunakan.

## Dokumen Referensi

Dokumen standar yang digunakan sebagai referensi pendukung disimpan secara terpisah pada repository private untuk membatasi akses terhadap dokumen.

**Repository:** [TestingQA-Kelompok7-References](https://github.com/MuhammadMabi/TestingQA-Kelompok7-References)

Repository tersebut hanya dapat diakses oleh collaborator yang telah diberikan izin.

Dokumen referensi digunakan untuk mendukung penyusunan Test Plan, Test Design, Test Execution, dan dokumentasi Software Testing & Quality Assurance.

> Akses dan penggunaan dokumen standar mengikuti ketentuan lisensi serta hak cipta yang berlaku.