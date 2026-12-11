# Regression Testing

## Tujuan

Regression Testing dilakukan setelah perubahan kode atau perbaikan defect untuk memastikan fungsi yang diperbaiki berjalan sesuai kebutuhan dan perubahan tersebut tidak merusak fungsi lain yang sebelumnya sudah berjalan.

Pada FAMS, regression testing diprioritaskan pada modul yang saling berkaitan, terutama Chart of Accounts, General Journal, Role & Permission, Audit Logs, dan laporan keuangan.

## Metode Pengujian

Metode yang digunakan adalah **impact analysis, retesting, dan targeted regression testing**.

1. Identifikasi file, controller, model, route, permission, dan modul yang berubah.
2. Tentukan test case yang langsung berkaitan dengan perubahan.
3. Jalankan ulang test case yang sebelumnya Fail untuk memastikan defect telah diperbaiki (retesting).
4. Jalankan test case pada modul yang terdampak untuk memastikan tidak muncul efek samping (regression).
5. Simpan hasil dan evidence pada Test Execution Report.

## Penerapan

Dokumen regression terdahulu mencatat tiga defect berikut. Catatan tersebut diperlakukan sebagai riwayat dan bukan  tela bahwa versi source code yang baru telah diuji ulang.

| Defect Historis | Test Case | Area Perubahan yang Dilaporkan | Tindakan pada Siklus Ini |
|---|---|---|---|
| BUG-001 | TC-016 | Akses View Auditor terhadap General Journal Draft | Retest akses Auditor dan uji penolakan aksi perubahan. |
| BUG-002 | TC-018 | Pemilihan parent/sub-parent pada Chart of Accounts | Retest daftar parent account dan validasi relasi parent-child. |
| BUG-003 | TC-017 | Action Audit Log pada Journal Posting | Pastikan posting mencatat action `POST`, bukan action yang keliru. |

Regression tambahan yang disarankan:
- Setelah perubahan Journal Posting, ulangi TC-007 sampai TC-014.
- Setelah perubahan permission, ulangi TC-015 dan TC-016 serta uji role lain.
- Setelah perubahan Chart of Accounts, ulangi TC-003, TC-004, dan TC-018.
- Setelah perubahan Audit Logs, ulangi TC-017 dan pemeriksaan log aktivitas lain yang terdampak.

## Hasil Pengujian

Status regression harus didasarkan pada hasil retest terhadap source baseline yang sedang digunakan. Dokumen lama mencatat ketiga defect historis sebagai Pass setelah perbaikan, tetapi hasil itu belum menggantikan eksekusi ulang pada baseline source code yang diberikan sekarang. Catat hasil aktual dan tautan defect pada Test Execution Report.

## Referensi

- [Test Plan](../01-test-plan/test-plan.md)
- [Test Scenarios](../03-test-design/test-scenarios.md)
- [Test Cases](../03-test-design/test-cases.md)
- [Test Execution Matrix](../05-test-execution/test-execution-matrix.md)
- [Test Execution Report](../05-test-execution/test-execution-report.md)
- [Bug Report](../06-bug-management/bug-report.md)
