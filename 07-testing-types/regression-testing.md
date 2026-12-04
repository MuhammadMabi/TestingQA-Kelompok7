# Regression Testing

## Tujuan

Regression Testing dilakukan setelah perbaikan defect untuk memastikan fungsi yang sebelumnya mengalami kesalahan sudah berjalan sesuai Expected Result. Pengujian ini juga bertujuan memastikan perubahan yang dilakukan tidak menimbulkan masalah baru pada fitur lain yang saling berkaitan.

Pengujian difokuskan pada fitur General Journal, Chart of Accounts, dan Audit Logs untuk memastikan seluruh fungsi utama Financial Accounting Management System (FAMS) tetap berjalan dengan baik setelah proses perbaikan.

## Penerapan

Regression Testing dilakukan dengan menjalankan kembali Test Case yang sebelumnya mengalami status Fail setelah defect diperbaiki.

| Defect | Test Case | Perbaikan | Hasil Retest |
|---|---|---|---|
| BUG-001 | TC-016 | Penambahan akses View untuk pengguna tanpa permission Edit. | Pass |
| BUG-002 | TC-018 | Parent Account menampilkan seluruh account aktif termasuk sub-parent. | Pass |
| BUG-003 | TC-017 | Action Audit Log Journal Posting diubah dari `UPDATE` menjadi `POST`. | Pass |

## Hasil Pengujian

Berdasarkan hasil pengujian ulang, seluruh Test Case yang sebelumnya mengalami kegagalan berhasil dijalankan kembali dengan status Pass setelah dilakukan perbaikan.

Fungsi General Journal, Chart of Accounts, dan Audit Logs juga telah diperiksa kembali. Hasilnya menunjukkan bahwa perbaikan tidak mengganggu proses utama aplikasi.

Dengan demikian, ketiga defect dinyatakan Closed.

## Referensi

- [../04-test-design/test-cases.md](../04-test-design/test-cases.md)
- [../05-test-execution/test-execution-report.md](../05-test-execution/test-execution-report.md)
- [../06-bug-management/bug-report.md](../06-bug-management/bug-report.md)
