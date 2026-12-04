# Security Testing

## Tujuan

Security Testing dilakukan untuk memverifikasi mekanisme **Authentication dan Authorization** pada FAMS.
Pengujian difokuskan pada pembatasan akses berdasarkan kondisi autentikasi, role, dan permission pengguna, sehingga setiap pengguna hanya dapat mengakses fitur sesuai kewenangannya.

## Penerapan

Security Testing diterapkan dengan menguji Authentication, Authorization, Role-Based Access Control (RBAC), Route Protection, dan Permission Validation. Pengujian mencakup skenario berikut:

| ID | Skenario Pengujian | Expected Result |
|---|---|---|
| ST-001 | Pengguna belum login mengakses halaman protected. | Pengguna diarahkan ke halaman Login. |
| ST-002 | Pengguna login menggunakan password yang salah. | Authentication ditolak. |
| ST-003 | Auditor mencoba menjalankan Journal Posting tanpa permission. | Action ditolak oleh sistem. |
| ST-004 | Pengguna tanpa permission mencoba mengakses User Management. | Akses ditolak oleh sistem. |

Pengujian tidak mencakup penetration testing, vulnerability scanning, atau eksploitasi terhadap deployment aplikasi.

## Hasil Pengujian

Sebanyak **4 dari 4 Security Test Scenario berhasil dijalankan** dengan hasil:

| Status | Jumlah |
|---|---:|
| Pass | 4 |
| Fail | 0 |
| Blocked | 0 |
| Not Executed | 0 |
| **Total** | **4** |

Seluruh skenario menghasilkan status **Pass**. Mekanisme Authentication, Authorization, Route Protection, RBAC, dan Permission Validation yang diuji telah bekerja sesuai Expected Result.

## Referensi

- [../05-test-execution/test-execution-report.md](../05-test-execution/test-execution-report.md)
- [./rbac-testing.md](./rbac-testing.md)
- [./regression-testing.md](./regression-testing.md)
- [../06-bug-management/bug-report.md](../06-bug-management/bug-report.md)
- [../08-automation-testing/README.md](../08-automation-testing/README.md)