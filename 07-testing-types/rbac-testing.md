# Role-Based Access Control Testing

## Tujuan

Role-Based Access Control (RBAC) Testing dilakukan untuk memastikan setiap pengguna Financial Accounting Management System (FAMS) hanya dapat mengakses fitur dan melakukan tindakan sesuai dengan role dan permission yang diberikan.

Pengujian ini bertujuan menjaga keamanan data serta mencegah pengguna melakukan aktivitas yang berada di luar hak aksesnya, seperti mengubah atau mengelola data tanpa izin.

## Penerapan

Pengujian dilakukan dengan mencoba mengakses fitur menggunakan akun yang memiliki permission berbeda, termasuk akun Auditor yang memiliki hak akses untuk melihat data tanpa melakukan perubahan.

| Test Case | Pengujian | Expected Result | Hasil |
|---|---|---|---|
| TC-015 | Mengakses fitur dengan permission yang sesuai. | Akses diberikan sesuai permission. | Pass |
| TC-016 | Auditor melihat General Journal berstatus Draft. | Auditor dapat melihat jurnal tanpa melakukan perubahan. | Fail |

Pada TC-016 ditemukan masalah, yaitu Auditor tidak dapat melihat General Journal yang berstatus Draft. Masalah tersebut dicatat sebagai BUG-001 pada Bug Report.

Setelah dilakukan perbaikan berupa penambahan akses View berdasarkan permission, pengujian ulang TC-016 berhasil dengan status Pass.

## Hasil Pengujian

Hasil pengujian menunjukkan bahwa fitur pembatasan akses berdasarkan role dan permission sudah berjalan sesuai kebutuhan setelah dilakukan perbaikan.

Auditor kini dapat melihat General Journal berstatus Draft tanpa memiliki akses untuk mengubah data tersebut. Dengan demikian, kontrol akses pengguna dapat berjalan sesuai hak masing-masing.

## Referensi

- [../04-test-design/test-scenarios.md](../04-test-design/test-scenarios.md)
- [../04-test-design/test-cases.md](../04-test-design/test-cases.md)
- [../05-test-execution/test-execution-report.md](../05-test-execution/test-execution-report.md)
- [../06-bug-management/bug-report.md](../06-bug-management/bug-report.md)
