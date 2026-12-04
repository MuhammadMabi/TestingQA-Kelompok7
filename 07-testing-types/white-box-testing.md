# White Box Testing

## Tujuan

White Box Testing digunakan untuk menganalisis implementasi internal FAMS ketika melakukan identifikasi penyebab defect dan perbaikan source code.

Pengujian ini berfokus pada pemeriksaan logika dan bagian kode program yang berkaitan dengan defect untuk menentukan penyebab masalah serta perbaikan yang diperlukan.

## Penerapan

White Box Testing diterapkan dengan memeriksa bagian source code yang berkaitan dengan defect, kemudian melakukan perbaikan sesuai penyebab masalah yang ditemukan.

| Defect | Analisis Source Code | Perbaikan |
|---|---|---|
| BUG-001 | Pemeriksaan conditional `@can('journal-edit')` pada Blade. | Menambahkan akses View untuk pengguna tanpa permission Edit. |
| BUG-002 | Pemeriksaan query Parent Account yang menggunakan `whereNull('parent_id')`. | Menghapus filter agar account aktif pada level sub-parent dapat dipilih. |
| BUG-003 | Pemeriksaan `AuditLog::record()` yang menggunakan action `UPDATE`. | Mengubah action Journal Posting menjadi `POST`. |

Setelah perubahan source code dilakukan, Test Case terkait dijalankan kembali melalui **Regression Testing** untuk memastikan perbaikan tidak menimbulkan masalah pada fungsi yang sudah tersedia.

## Hasil Pengujian

Tiga defect telah dianalisis berdasarkan implementasi internal source code FAMS dan masing-masing memiliki perbaikan yang sesuai dengan penyebab masalahnya.

Setelah perbaikan source code dilakukan, Test Case terkait dijalankan kembali melalui Regression Testing. Hasil detail defect dan perbaikannya didokumentasikan pada Bug Report.

## Referensi

- [../06-bug-management/bug-report.md](../06-bug-management/bug-report.md)
- [./regression-testing.md](./regression-testing.md)
- [../05-test-execution/test-execution-report.md](../05-test-execution/test-execution-report.md)
- [../04-test-design/test-cases.md](../04-test-design/test-cases.md)