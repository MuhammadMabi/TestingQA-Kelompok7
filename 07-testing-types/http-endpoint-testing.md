# HTTP Endpoint Testing

## Tujuan

HTTP Endpoint Testing dilakukan untuk memverifikasi respons HTTP dan mekanisme Authentication pada endpoint **Financial Accounting Management System (FAMS)**.

Pengujian menggunakan **Laravel Feature Testing dengan PHPUnit** untuk mengirim HTTP GET Request dan memvalidasi respons aplikasi berdasarkan status HTTP serta mekanisme redirect pada endpoint yang memerlukan Authentication.

## Penerapan

HTTP Endpoint Testing dilakukan secara otomatis menggunakan Laravel HTTP Test Client pada **local development environment**.

Pengujian difokuskan pada dua kategori endpoint:

- **Public Endpoint:** Endpoint yang dapat diakses tanpa Authentication.
- **Protected Endpoint:** Endpoint yang memerlukan Authentication sebelum pengguna dapat mengakses halaman.

Teknik yang digunakan adalah **HTTP Response Assertion**, yaitu membandingkan respons aktual dengan Expected Result menggunakan `assertStatus()` dan `assertRedirect()`.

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

Pengujian dijalankan melalui terminal pada root project Laravel FAMS menggunakan perintah:

`php artisan test tests/Feature/HttpEndpointTest.php`

## Hasil Pengujian

| Test ID | Pengujian | Actual Result | Status |
|---|---|---|---|
| HTTP-001 | Guest mengakses Landing Page | HTTP 200 OK | **Pass** |
| HTTP-002 | Guest mengakses Login Page | HTTP 200 OK | **Pass** |
| HTTP-003 | Guest mengakses Dashboard | Redirect ke Login | **Pass** |
| HTTP-004 | Guest mengakses Profile | Redirect ke Login | **Pass** |
| HTTP-005 | Guest mengakses Chart of Accounts | Redirect ke Login | **Pass** |
| HTTP-006 | Guest mengakses General Journal | Redirect ke Login | **Pass** |
| HTTP-007 | Guest mengakses General Ledger | Redirect ke Login | **Pass** |
| HTTP-008 | Guest mengakses Trial Balance | Redirect ke Login | **Pass** |
| HTTP-009 | Guest mengakses Profit and Loss | Redirect ke Login | **Pass** |
| HTTP-010 | Guest mengakses Balance Sheet | Redirect ke Login | **Pass** |

Ringkasan hasil eksekusi:

| Metric | Hasil |
|---|---:|
| Total Test | 10 |
| Pass | 10 |
| Fail | 0 |
| Assertions | 18 |
| Duration | 0,77 detik |
| **Pass Rate** | **100%** |

Seluruh **10 HTTP Endpoint Test berhasil dijalankan dengan 18 assertions** menggunakan PHPUnit.

Hasil pengujian menunjukkan bahwa public endpoint dapat diakses tanpa Authentication, sedangkan protected endpoint mengarahkan pengguna yang belum login ke halaman Login.

Pengujian ini berfokus pada HTTP GET Request dan Authentication Middleware. Pengujian tidak mencakup HTTP POST, PUT, DELETE, maupun validasi permission untuk pengguna yang sudah terautentikasi.

## Referensi

- [../08-automation-testing/tests/phpunit/HttpEndpointTest.php](../08-automation-testing/tests/phpunit/HttpEndpointTest.php)
- [../08-automation-testing/tests/phpunit/screenshots/http-endpoint-result.png](../08-automation-testing/tests/phpunit/screenshots/http-endpoint-result.png)
- [../03-test-plan/test-plan.md](../03-test-plan/test-plan.md)
- [./security-testing.md](./security-testing.md)
- [../08-automation-testing/README.md](../08-automation-testing/README.md)