# Role-Based Access Control (RBAC) and Authorization Testing

## Tujuan

RBAC Testing dilakukan untuk memastikan pengguna hanya dapat membuka fitur dan menjalankan tindakan sesuai role serta permission yang diberikan. Pengujian juga memeriksa apakah pembatasan akses diterapkan pada route dan proses backend, bukan hanya dengan menyembunyikan tombol pada antarmuka.

## Metode Pengujian

Metode yang digunakan adalah **role-permission matrix testing** dan **negative authorization testing**. Setiap role diuji terhadap aksi yang diizinkan dan tidak diizinkan. Pengujian dilakukan melalui antarmuka serta request langsung ke route yang dilindungi untuk memastikan server menolak akses tanpa permission.

## Penerapan

Hak akses yang didefinisikan pada `database/seeders/RolePermissionSeeder.php` menjadi dasar matriks pengujian.

| Role | Contoh Hak Akses | Pengujian yang Diharapkan |
|---|---|---|
| Administrator | Seluruh permission terdaftar | Dapat mengakses fungsi sesuai seluruh permission yang diberikan. |
| Finance Staff | `journal-view`, `journal-create`, `journal-edit`, `journal-delete`; tidak memiliki `journal-post` | Dapat mengelola Draft tetapi tidak dapat memposting jurnal. |
| Finance Manager | Memiliki `journal-post` dan pengelolaan Accounting Period | Dapat memposting jurnal yang memenuhi aturan. |
| Auditor | `journal-view`, `ledger-view`, `report-view`, `audit-log-view`; tidak memiliki permission pengelolaan jurnal | Dapat melakukan pemeriksaan baca, tetapi tidak dapat membuat, mengubah, menghapus, atau memposting jurnal. |

| Test Case | Pengujian | Expected Result |
|---|---|---|
| TC-015 | Mengakses fitur dengan permission yang sesuai | Akses diberikan. |
| TC-016 | Auditor membuka General Journal berstatus Draft | Auditor dapat melihat data sesuai permission `journal-view`, tanpa memperoleh hak perubahan. |

Pengujian lanjutan harus memastikan request ke route yang membutuhkan `journal-post`, `journal-create`, `journal-edit`, `journal-delete`, `account-manage`, dan `user-manage` ditolak untuk role yang tidak memiliki permission tersebut.

Catatan: status login aktif juga perlu diuji. `AuthController` memeriksa `is_active` setelah autentikasi dan melakukan logout kembali jika akun tidak aktif.

## Hasil Pengujian

Hasil pengujian RBAC dicatat per role dan per permission. Status Pass hanya diberikan jika akses yang diizinkan berhasil dan akses yang tidak diizinkan ditolak oleh backend. Catatan pada dokumen RBAC terdahulu menyebut TC-016 pernah Fail dan kemudian Pass; hasil tersebut perlu diuji ulang pada source baseline yang sekarang sebelum dianggap terkonfirmasi.

## Referensi

- [Test Plan](../01-test-plan/test-plan.md)
- [Test Scenarios](../03-test-design/test-scenarios.md)
- [Test Cases](../03-test-design/test-cases.md)
- [Test Execution Matrix](../05-test-execution/test-execution-matrix.md)
- [Test Execution Report](../05-test-execution/test-execution-report.md)
- [Bug Report](../06-bug-management/bug-report.md)
