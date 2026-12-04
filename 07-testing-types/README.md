# Testing Types

Folder ini berisi dokumentasi pendekatan, level, dan jenis pengujian yang diterapkan pada **Financial Accounting Management System (FAMS)** berdasarkan Test Scenario, Test Case, Test Execution, defect, serta pengujian tambahan yang dilakukan.

## Pendekatan Pengujian

| Testing Approach | Dokumentasi | Fokus |
|---|---|---|
| Black Box Testing | [./black-box-testing.md](./black-box-testing.md) | Menguji fungsi berdasarkan input dan output tanpa berfokus pada implementasi internal. |
| Grey Box Testing | [./grey-box-testing.md](./grey-box-testing.md) | Memverifikasi konsistensi data antara antarmuka aplikasi dan database MySQL. |
| White Box Testing | [./white-box-testing.md](./white-box-testing.md) | Menganalisis implementasi source code untuk mengidentifikasi penyebab defect dan melakukan perbaikan. |

## Jenis dan Level Pengujian

| Testing Type | Dokumentasi | Fokus |
|---|---|---|
| Unit Testing | [./unit-testing.md](./unit-testing.md) | Memverifikasi logic keseimbangan debit dan kredit secara terisolasi menggunakan PHPUnit. |
| Functional Testing | [./functional-testing.md](./functional-testing.md) | Memastikan fungsi utama aplikasi berjalan sesuai kebutuhan dan business rules. |
| Integration Testing | [./integration-testing.md](./integration-testing.md) | Memastikan proses Journal, Posting, Ledger, dan Financial Reports saling terintegrasi. |
| Negative Testing | [./negative-testing.md](./negative-testing.md) | Memastikan sistem menangani input dan kondisi yang tidak valid. |
| Non-Functional Testing | [./non-functional-testing.md](./non-functional-testing.md) | Mengevaluasi aspek kualitas aplikasi di luar fungsi utama. |
| Performance Testing | [./performance-testing.md](./performance-testing.md) | Mengukur response time, throughput, dan error rate menggunakan Apache JMeter. |
| Security Testing | [./security-testing.md](./security-testing.md) | Memverifikasi Authentication, Authorization, Route Protection, dan Permission Validation. |
| RBAC Testing | [./rbac-testing.md](./rbac-testing.md) | Memastikan akses pengguna sesuai role dan permission. |
| Regression Testing | [./regression-testing.md](./regression-testing.md) | Memastikan defect telah diperbaiki dan perubahan tidak mengganggu fungsi terkait. |

## Tools Pengujian

| Tool | Penggunaan | Implementasi |
|---|---|---|
| PHPUnit | Unit Testing | [JournalBalanceTest.php](../08-automation-testing/tests/phpunit/JournalBalanceTest.php) |
| Cypress | End-to-End Automation Testing | [Automation Testing](../08-automation-testing/README.md) |
| Apache JMeter | Performance Testing | [fams-performance.jmx](../08-automation-testing/tests/performance/fams-performance.jmx) |

## Evidence

Evidence pengujian tambahan tersedia pada:

- **PHPUnit:** [PHPUnit Result](../08-automation-testing/tests/phpunit/screenshots/phpunit-result.png)
- **JMeter:** [JMeter Summary Report](../08-automation-testing/tests/performance/screenshots/jmeter-summary.png)
- **Cypress:** [Automation Testing](../08-automation-testing/README.md)
- **Defect dan Retesting:** [Bug Report](../06-bug-management/bug-report.md)

## Ringkasan Penerapan

Pengujian FAMS mencakup pengujian dari beberapa perspektif:

1. **Black Box Testing** digunakan untuk memverifikasi perilaku aplikasi berdasarkan input dan output.
2. **Grey Box Testing** digunakan untuk memverifikasi konsistensi data antara antarmuka aplikasi dan database MySQL, khususnya pada proses Journal Posting.
3. **White Box Testing** digunakan ketika melakukan root cause analysis dan perbaikan source code terhadap defect.
4. **Unit Testing** menggunakan PHPUnit untuk memverifikasi logic keseimbangan Journal Entry.
5. **Functional dan Integration Testing** digunakan untuk memverifikasi fungsi serta hubungan antar modul akuntansi.
6. **Negative Testing** digunakan untuk menguji kondisi seperti credential invalid, duplicate account, closed period, dan unbalanced journal.
7. **RBAC dan Security Testing** digunakan untuk memverifikasi Authentication, Authorization, Route Protection, role, dan permission. Seluruh 4 Security Test Scenario menghasilkan status Pass.
8. **Performance Testing** menggunakan Apache JMeter terhadap deployment FAMS dengan 10 virtual users dan menghasilkan 20 samples dengan Error Rate 0.00%.
9. **Regression Testing** dilakukan setelah perbaikan BUG-001, BUG-002, dan BUG-003.
10. **Automation Testing** menggunakan Cypress pada 6 Test Case yang dipilih dan seluruh automated test menghasilkan status Pass.

## Referensi Dokumentasi

- [../03-test-plan/test-plan.md](../03-test-plan/test-plan.md)
- [../04-test-design/test-scenarios.md](../04-test-design/test-scenarios.md)
- [../04-test-design/test-cases.md](../04-test-design/test-cases.md)
- [../04-test-design/test-data.csv](../04-test-design/test-data.csv)
- [../04-test-design/requirements-traceability-matrix.csv](../04-test-design/requirements-traceability-matrix.csv)
- [../05-test-execution/test-execution-report.md](../05-test-execution/test-execution-report.md)
- [../06-bug-management/bug-report.md](../06-bug-management/bug-report.md)
- [../08-automation-testing/README.md](../08-automation-testing/README.md)
- [../10-test-summary/test-summary-report.md](../10-test-summary/test-summary-report.md)

Dokumentasi pada folder ini merangkum penerapan setiap jenis pengujian, sedangkan hasil detail, evidence, source test, defect, perbaikan, dan retesting mengacu pada dokumen pengujian terkait.