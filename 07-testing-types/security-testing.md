# Security Testing

## Tujuan

Security Testing dilakukan untuk memverifikasi mekanisme **Authentication dan Authorization** pada Financial Accounting Management System (FAMS).

Pengujian difokuskan pada pembatasan akses berdasarkan kondisi autentikasi, role, dan permission pengguna untuk memastikan fitur hanya dapat diakses sesuai kewenangan yang diberikan.

## Penerapan

Security Testing menggunakan teknik **Authentication Testing** dan **Authorization Testing**.

| Teknik Pengujian | Penerapan | Test ID |
|---|---|---|
| Authentication Testing | Memverifikasi pembatasan akses halaman protected dan penolakan credential tidak valid. | ST-001, ST-002 |
| Authorization Testing | Memverifikasi pembatasan action dan akses fitur berdasarkan role serta permission pengguna. | ST-003, ST-004 |

### Test Scenario

| Test ID | Teknik | Skenario | Expected Result |
|---|---|---|---|
| ST-001 | Authentication Testing | Guest mengakses halaman protected. | Pengguna diarahkan ke halaman Login. |
| ST-002 | Authentication Testing | Login menggunakan password salah. | Authentication ditolak. |
| ST-003 | Authorization Testing | Auditor mencoba melakukan Journal Posting tanpa permission. | Action posting ditolak. |
| ST-004 | Authorization Testing | Pengguna tanpa permission mengakses User Management. | Akses ditolak. |

Pengujian dilakukan pada local development environment melalui antarmuka aplikasi dan pemeriksaan pembatasan akses berdasarkan role serta permission.

Pengujian tidak mencakup Vulnerability Scanning, Penetration Testing, atau Resilience Testing.

## Hasil Pengujian

| Test ID | Actual Result | Status |
|---|---|---|
| ST-001 | Guest diarahkan ke halaman Login. | **Pass** |
| ST-002 | Authentication ditolak ketika password tidak valid. | **Pass** |
| ST-003 | Auditor tidak memperoleh action Post, Edit, atau Delete pada General Journal. | **Pass** |
| ST-004 | Pengguna tanpa permission tidak dapat mengakses User Management. | **Pass** |

Ringkasan hasil:

| Status | Jumlah |
|---|---:|
| Pass | 4 |
| Fail | 0 |
| **Total** | **4** |

Seluruh **4 Security Test Scenario menghasilkan status Pass**.

Hasil tersebut menunjukkan bahwa Authentication dan pembatasan akses berdasarkan role serta permission berjalan sesuai Expected Result pada skenario yang diuji.

## Referensi

- [Test Execution Report](../05-test-execution/test-execution-report.md)
- [Additional Test Execution](../05-test-execution/additional-test-execution.md)
- [RBAC Testing](./rbac-testing.md)
- [Regression Testing](./regression-testing.md)
- [Bug Report](../06-bug-management/bug-report.md)