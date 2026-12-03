
# Security Testing

## 1. Pengertian

Security Testing merupakan proses pengujian untuk memastikan bahwa aplikasi Financial Accounting Management System (FAMS) memiliki perlindungan terhadap akses yang tidak sah dan penggunaan fitur di luar hak akses pengguna.

Pengujian difokuskan pada Authentication, Authorization, Role-Based Access Control (RBAC), dan Audit Logs untuk menjaga keamanan serta integritas data keuangan.

## 2. Tujuan

- Memastikan proses login hanya menerima credential yang valid.
- Memastikan pengguna memperoleh akses sesuai role dan permission.
- Mencegah pengguna melakukan tindakan di luar kewenangannya.
- Memastikan aktivitas penting pengguna tercatat pada Audit Logs.
- Mengidentifikasi kelemahan pada mekanisme kontrol akses aplikasi.

## 3. Ruang Lingkup Pengujian

Security Testing pada FAMS difokuskan pada beberapa bagian berikut:

### 3.1 Authentication
Memeriksa proses login menggunakan credential valid dan invalid serta memastikan pengguna yang gagal login tidak dapat masuk ke aplikasi.

### 3.2 Authorization
Memeriksa apakah pengguna dapat mengakses fitur berdasarkan permission yang diberikan.

### 3.3 Role-Based Access Control (RBAC)
Memastikan setiap role, seperti Administrator, Finance Staff, Finance Manager, dan Auditor, memperoleh akses sesuai kewenangannya.

### 3.4 Access Restriction
Memastikan pengguna tanpa permission tertentu tidak dapat melakukan tindakan seperti Edit, Post, atau Delete.

### 3.5 Audit Logs
Memastikan aktivitas penting, khususnya Journal Posting, tercatat dengan action yang sesuai.

## 4. Security Test Scenarios

| Test ID | Test Scenario | Expected Result | Referensi |
|---|---|---|---|
| ST-01 | Login menggunakan credential valid | Pengguna berhasil masuk ke Dashboard | TC-001 |
| ST-02 | Login menggunakan password salah | Sistem menolak login | TC-002 |
| ST-03 | Mengakses fitur menggunakan permission yang sesuai | Pengguna dapat mengakses fitur yang diizinkan | TC-015 |
| ST-04 | Auditor membuka General Journal berstatus Draft | Auditor dapat melihat jurnal tanpa akses Edit | TC-016 |
| ST-05 | Memeriksa pembatasan tombol Edit, Post, dan Delete pada Auditor | Tindakan yang tidak diizinkan tidak tersedia | TC-016 |
| ST-06 | Memeriksa aktivitas Journal Posting pada Audit Logs | Aktivitas tercatat dengan action POST | TC-017 |

## 5. Metode Pengujian

Pengujian dilakukan menggunakan pendekatan Security Testing dari sisi pengguna dengan memanfaatkan akun testing yang memiliki role berbeda.

Tahapan pengujian:

1. Menyiapkan akun Administrator dan Auditor.
2. Melakukan login menggunakan credential yang valid dan tidak valid.
3. Membuka fitur General Journal menggunakan role yang berbeda.
4. Memeriksa kesesuaian akses berdasarkan permission.
5. Memeriksa tindakan yang tersedia pada setiap role.
6. Melakukan Journal Posting dan memeriksa hasil pencatatannya pada Audit Logs.
7. Membandingkan hasil aktual dengan Expected Result.

## 6. Hasil Pengujian

Berdasarkan Test Execution Report dan Bug Report, hasil pengujian yang berkaitan dengan keamanan adalah:

| Test Case | Pengujian | Hasil Awal | Hasil Retest |
|---|---|---|---|
| TC-001 | Login credential valid | Pass | - |
| TC-002 | Login password salah | Pass | - |
| TC-015 | Akses fitur berdasarkan permission | Pass | - |
| TC-016 | Auditor melihat Draft Journal | Fail | Pass |
| TC-017 | Audit Logs pada Journal Posting | Fail | Pass |

Dua temuan yang berkaitan dengan kontrol akses dan pencatatan aktivitas ditemukan pada pengujian awal, yaitu:

- BUG-001: Auditor tidak dapat melihat General Journal berstatus Draft.
- BUG-003: Journal Posting tercatat sebagai UPDATE, bukan POST, pada Audit Logs.

Berdasarkan Bug Report, kedua defect tersebut telah diperbaiki dan berhasil melewati retesting.

## 7. Tools dan Environment

| Komponen | Penggunaan |
|---|---|
| Financial Accounting Management System | Aplikasi yang diuji |
| Laravel | Framework aplikasi |
| Spatie Permission | Pengelolaan role dan permission |
| Google Chrome | Menjalankan pengujian |
| Local Development Environment | Lingkungan pengujian |
| Test Execution Report | Dokumentasi hasil pengujian |
| Bug Report | Dokumentasi defect dan retesting |

## 8. Kesimpulan

Security Testing pada FAMS berfokus pada keamanan autentikasi, pembatasan akses berdasarkan role dan permission, serta pencatatan aktivitas pengguna.

Berdasarkan dokumentasi pengujian kelompok, ditemukan dua defect yang berkaitan dengan akses Auditor dan pencatatan Journal Posting. Kedua defect tersebut telah diperbaiki dan dinyatakan berhasil pada tahap retesting.

Pengujian ini membantu meningkatkan keamanan akses dan menjaga integritas aktivitas pada sistem FAMS.

## 9. Referensi Internal

- [Application Overview](../01-object-under-test/application-overview.md)
- [Test Plan](../03-test-plan/test-plan.md)
- [Test Cases](../04-test-design/test-cases.md)
- [Test Execution Report](../05-test-execution/test-execution-report.md)
- [Bug Report](../06-bug-management/bug-report.md)
- [Automation Testing](../08-automation-testing/README.md)
