# HTTP Endpoint Testing

## Tujuan

HTTP Endpoint Testing dilakukan untuk memverifikasi respons HTTP dan mekanisme Authentication pada endpoint **Financial Accounting Management System (FAMS)**.

Pengujian menggunakan Laravel Feature Testing dengan PHPUnit untuk memastikan public endpoint dapat diakses oleh guest, sedangkan protected endpoint memerlukan Authentication.

## Penerapan

HTTP Endpoint Testing menggunakan teknik **HTTP Response Assertion** melalui Laravel HTTP Test Client.

Assertion yang digunakan meliputi:

- `assertStatus(200)` untuk memverifikasi respons public endpoint.
- `assertRedirect(route('login'))` untuk memverifikasi pengalihan guest dari protected endpoint.

### Test Scenario

| Test ID | Endpoint | Kondisi | Expected Result |
|---|---|---|---|
| HTTP-001 | `GET /` | Guest | HTTP 200 OK |
| HTTP-002 | `GET /login` | Guest | HTTP 200 OK |
| HTTP-003 | `GET /accounting/dashboard` | Guest | Redirect ke Login |
| HTTP-004 | `GET /accounting/profile` | Guest | Redirect ke Login |
| HTTP-005 | `GET /accounting/accounts` | Guest | Redirect ke Login |
| HTTP-006 | `GET /accounting/journal-entries` | Guest | Redirect ke Login |
| HTTP-007 | `GET /accounting/general-ledger` | Guest | Redirect ke Login |
| HTTP-008 | `GET /accounting/reports/trial-balance` | Guest | Redirect ke Login |
| HTTP-009 | `GET /accounting/reports/profit-loss` | Guest | Redirect ke Login |
| HTTP-010 | `GET /accounting/reports/balance-sheet` | Guest | Redirect ke Login |

Pengujian dilakukan secara otomatis pada local development environment menggunakan Laravel Feature Testing.

Perintah eksekusi:

`php artisan test tests/Feature/HttpEndpointTest.php`

## Hasil Pengujian

| Kategori | Test ID | Expected Result | Hasil |
|---|---|---|---|
| Public Endpoint | HTTP-001, HTTP-002 | HTTP 200 OK | 2 Pass |
| Protected Endpoint | HTTP-003 sampai HTTP-010 | Redirect ke Login | 8 Pass |

Ringkasan hasil:

| Metric | Hasil |
|---|---:|
| Total Test | 10 |
| Pass | 10 |
| Fail | 0 |
| Assertions | 18 |
| Duration | 0,77 detik |
| **Pass Rate** | **100%** |

Seluruh **10 HTTP Endpoint Test berhasil dijalankan dengan 18 assertions**.

Hasil pengujian menunjukkan bahwa public endpoint dapat diakses tanpa Authentication, sedangkan protected endpoint mengarahkan guest ke halaman Login.

Pengujian ini terbatas pada HTTP GET Request dan Authentication Middleware. Pengujian tidak mencakup POST, PUT, DELETE, maupun validasi permission pengguna yang sudah login.

## Referensi

- [Additional Test Execution](../05-test-execution/additional-test-execution.md)
- [HttpEndpointTest.php](../08-automation-testing/tests/phpunit/HttpEndpointTest.php)
- [HTTP Endpoint Result](../08-automation-testing/tests/phpunit/screenshots/http-endpoint-result.png)
- [Security Testing](./security-testing.md)
- [Automation Testing](../08-automation-testing/README.md)