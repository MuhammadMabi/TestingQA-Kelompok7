# Test Execution

## Tujuan

Folder ini berisi dokumentasi hasil pengujian **Financial Accounting Management System (FAMS)**, mencakup Manual Test Execution dan Additional Test Execution.

Pengujian dilakukan untuk memverifikasi kesesuaian Actual Result dengan Expected Result serta mendokumentasikan evidence dan defect yang ditemukan.

## Dokumentasi

| Dokumen | Deskripsi |
|---|---|
| [Test Execution Report](./test-execution-report.md) | Hasil 18 Manual Test Case menggunakan pendekatan Black Box Testing. |
| [Additional Test Execution](./additional-test-execution.md) | Hasil pengujian Metode Pengujian

### Manual Test Execution

Pengujian utama menggunakan **Manual Black Box Testing** dengan teknik:

- Equivalence Partitioning
- Boundary Value Analysis
- Decision Table Testing
- State Transition Testing
- Use Case Testing

### Additional Test Execution

| Testing Type | Metode atau Teknik |
|---|---|
| Grey Box Testing | Matrix Testing |
| Security Testing | Authentication & Authorization Testing |
| Unit Testing | Positive & Negative Testing |
| HTTP Endpoint Testing | HTTP Response Assertion |
| Automation Testing | End-to-End Functional Testing |
| Performance Testing | Lightweight Load Testing |

Detail metode tersedia pada [../07-testing-types/README.md](../07-testing-types/README.md).

## Hasil Pengujian

### Manual Test Execution

| Tahap | Pass | Fail | Hasil |
|---|---:|---:|---|
| Initial Execution | 15 | 3 | 83,33% Pass |
| Final After Retesting | 18 | 0 | 100% Pass |

Sebanyak **3 defect** ditemukan, diperbaiki, dan dinyatakan Closed setelah retesting.

### Additional Test Execution

| Pengujian | Hasil |
|---|---|
| Boundary Value Analysis | 3/3 Pass |
| Decision Table Testing | 4/4 Pass |
| Grey Box Testing | 1/1 Pass |
| Security Testing | 4/4 Pass |
| Unit Testing | 2/2 Pass |
| HTTP Endpoint Testing | 10/10 Pass |
| Cypress Automation | 6/6 Pass |
| Performance Testing | 20 samples, 0.00% Error |

Hasil pengujian tambahan dicatat secara terpisah dari 18 Manual Test Case utama.

## Evidence dan Referensi

- [./test-execution-report.md](./test-execution-report.md)
- [./additional-test-execution.md](./additional-test-execution.md)
- [../06-bug-management/bug-report.md](../06-bug-management/bug-report.md)
- [../07-testing-types/README.md](../07-testing-types/README.md)
- [../08-automation-testing/README.md](../08-automation-testing/README.md)
- [../10-test-summary/test-summary-report.md](../10-test-summary/test-summary-report.md)

## Kesimpulan

Pengujian FAMS mencakup **18 Manual Test Case utama** serta pengujian tambahan menggunakan berbagai teknik dan tools.

Hasil akhir menunjukkan seluruh 18 Test Case utama menghasilkan **Pass** setelah perbaikan dan retesting. Pengujian tambahan memberikan evidence terhadap fungsi, keamanan, konsistensi data, dan performa aplikasi.