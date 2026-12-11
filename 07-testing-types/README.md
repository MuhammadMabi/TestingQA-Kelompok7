# Testing Types

Folder ini berisi dokumentasi pendekatan, metode, teknik, dan jenis pengujian yang diterapkan pada **Financial Accounting Management System (FAMS)**.

Setiap dokumen menjelaskan tujuan, penerapan metode, hasil pengujian, dan referensi terkait. Hasil eksekusi utama dan tambahan didokumentasikan pada folder `05-test-execution`.

## Pendekatan Pengujian

| Testing Approach | Metode atau Teknik | Dokumentasi |
|---|---|---|
| Black Box Testing | Equivalence Partitioning, Boundary Value Analysis, Decision Table Testing, State Transition Testing, dan Use Case Testing. | [Black Box Testing](./black-box-testing.md) |
| Grey Box Testing | Matrix Testing melalui UI-to-Database Verification. | [Grey Box Testing](./grey-box-testing.md) |
| White Box Testing | Code Inspection dan Root Cause Analysis terhadap defect. | [White Box Testing](./white-box-testing.md) |

## Jenis dan Level Pengujian

| Testing Type | Metode atau Teknik | Dokumentasi |
|---|---|---|
| Unit Testing | Positive and Negative Testing menggunakan PHPUnit Assertions. | [Unit Testing](./unit-testing.md) |
| Functional Testing | Requirement-Based Functional Testing. | [Functional Testing](./functional-testing.md) |
| Integration Testing | Data Flow dan Integration Verification. | [Integration Testing](./integration-testing.md) |
| Negative Testing | Invalid Input dan Negative Scenario Testing. | [Negative Testing](./negative-testing.md) |
| Non-Functional Testing | Evaluasi aspek Performance dan Security. | [Non-Functional Testing](./non-functional-testing.md) |
| Performance Testing | Lightweight Load Testing menggunakan Apache JMeter. | [Performance Testing](./performance-testing.md) |
| Security Testing | Authentication dan Authorization Testing. | [Security Testing](./security-testing.md) |
| RBAC Testing | Role-Permission Verification. | [RBAC Testing](./rbac-testing.md) |
| Regression Testing | Defect-Based Regression Testing. | [Regression Testing](./regression-testing.md) |
| HTTP Endpoint Testing | HTTP Response Assertion menggunakan Laravel Feature Testing. | [HTTP Endpoint Testing](./http-endpoint-testing.md) |
| User Acceptance Testing (UAT) | Business Scenario-Based Testing untuk mengevaluasi kesesuaian aplikasi dengan kebutuhan pengguna. | [UAT Testing](./uat-testing.md) |

## Tools Pengujian

| Tool | Penggunaan | Implementasi |
|---|---|---|
| PHPUnit | Unit Testing | [JournalBalanceTest.php](../08-automation-testing/tests/phpunit/JournalBalanceTest.php) |
| PHPUnit / Laravel Feature Testing | HTTP Endpoint Testing | [HttpEndpointTest.php](../08-automation-testing/tests/phpunit/HttpEndpointTest.php) |
| Cypress | End-to-End Automation Testing | [Automation Testing](../08-automation-testing/README.md) |
| Apache JMeter 5.6.3 | Performance Testing | [fams-performance.jmx](../08-automation-testing/tests/performance/fams-performance.jmx) |
| MySQL Database Client | Grey Box Testing | [Grey Box Testing](./grey-box-testing.md) |

## Ringkasan Hasil Pengujian

### Manual Black Box Testing

| Pengujian | Hasil |
|---|---|
| Initial Test Execution | 15 Pass, 3 Fail |
| Final After Retesting | 18/18 Pass |
| Boundary Value Analysis | 3/3 Pass |
| Decision Table Testing | 4/4 Pass |

Pengujian awal menemukan **3 defect** yang telah diperbaiki dan dinyatakan Closed setelah retesting.

### Pengujian Tambahan

| Testing Type | Metode Utama | Hasil |
|---|---|---|
| Grey Box Testing | Matrix Testing | 1/1 Pass |
| Security Testing | Authentication & Authorization Testing | 4/4 Pass |
| Unit Testing | Positive & Negative Testing | 2/2 Pass |
| HTTP Endpoint Testing | HTTP Response Assertion | 10/10 Pass |
| Cypress Automation | End-to-End Functional Testing | 6/6 Pass |
| Performance Testing | Lightweight Load Testing | 20 samples, 0.00% Error |
| User Acceptance Testing (UAT) | Business Scenario-Based Testing | 3/3 Pass, Accepted |

Hasil pengujian tambahan tidak digabungkan dengan 18 Manual Test Case utama untuk menghindari perhitungan ganda.

UAT dilaksanakan secara internal oleh perwakilan pengguna dalam konteks pengujian akademik. Seluruh 3 skenario menghasilkan status **Pass dan Accepted**.

Acceptance tersebut tidak dinyatakan sebagai sign-off resmi perusahaan untuk penggunaan FAMS di production.

## Evidence

Evidence dan hasil eksekusi tersedia pada:

- [Manual Test Execution](../05-test-execution/test-execution-report.md)
- [Additional Test Execution](../05-test-execution/additional-test-execution.md)
- [Bug Report dan Retesting](../06-bug-management/bug-report.md)
- [Grey Box Evidence](../05-test-execution/screenshots/GT-001-journal-database.png)
- [PHPUnit Result](../08-automation-testing/tests/phpunit/screenshots/phpunit-result.png)
- [HTTP Endpoint Result](../08-automation-testing/tests/phpunit/screenshots/http-endpoint-result.png)
- [Cypress Automation](../08-automation-testing/README.md)
- [JMeter Summary Report](../08-automation-testing/tests/performance/screenshots/jmeter-summary.png)

## Referensi Dokumentasi

- [Test Plan](../03-test-plan/test-plan.md)
- [Test Scenarios](../04-test-design/test-scenarios.md)
- [Test Cases](../04-test-design/test-cases.md)
- [Test Data](../04-test-design/test-data.csv)
- [Requirements Traceability Matrix](../04-test-design/requirements-traceability-matrix.csv)
- [Test Execution](../05-test-execution/README.md)
- [Automation Testing](../08-automation-testing/README.md)
- [Test Summary Report](../10-test-summary/test-summary-report.md)

Dokumentasi pada folder ini menjelaskan pendekatan dan metode pengujian yang digunakan. Hasil aktual, status, dan evidence lengkap dapat ditelusuri melalui dokumen Test Execution dan Automation Testing.