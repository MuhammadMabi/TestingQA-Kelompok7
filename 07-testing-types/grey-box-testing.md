# Grey Box Testing

## Tujuan

Grey Box Testing dilakukan untuk memverifikasi fungsi **Financial Accounting Management System (FAMS)** dengan menggabungkan pengujian dari sisi pengguna dan pengetahuan terhadap struktur internal aplikasi.

Pada FAMS, pengujian difokuskan pada validasi konsistensi data antara antarmuka aplikasi dan database MySQL, khususnya setelah proses Journal Posting dilakukan.

## Penerapan

Grey Box Testing pada FAMS menggunakan teknik **Matrix Testing** melalui pemetaan hasil pengujian antarmuka aplikasi dengan kondisi data yang tersimpan pada database MySQL.

Teknik ini diterapkan dengan membandingkan status Journal Entry pada UI dan database untuk memastikan hasil proses Journal Posting tersimpan secara konsisten.

| Test ID | Modul | Teknik Pengujian | Skenario |
|---|---|---|---|
| GT-001 | General Journal | Matrix Testing | Memverifikasi konsistensi status Journal Entry setelah posting melalui UI dan database. |

### Langkah Pengujian

1. Login menggunakan akun dengan permission `journal-post`.
2. Buka menu General Journal.
3. Pilih Journal Entry berstatus Draft dengan total debit dan kredit seimbang.
4. Lakukan Journal Posting.
5. Verifikasi status jurnal pada aplikasi berubah menjadi Posted.
6. Buka database MySQL menggunakan database client.
7. Cari Journal Entry berdasarkan nomor jurnal yang sama.
8. Verifikasi field `status` pada database bernilai `posted`.

Pengujian dilakukan pada **local development environment** menggunakan data khusus pengujian.

### Matrix Testing

Matrix Testing diterapkan dengan memetakan hasil yang ditampilkan pada antarmuka aplikasi terhadap nilai yang tersimpan pada database.

| Test ID | Kondisi Pengujian | Status UI | Status Database | Expected Result |
|---|---|---|---|---|
| GT-001 | Journal Entry setelah proses posting | Posted | `posted` | Status pada UI dan database konsisten. |

Matriks tersebut digunakan untuk memverifikasi kesesuaian status Journal Entry setelah proses posting.

Penerapan Matrix Testing pada pengujian ini terbatas pada **validasi konsistensi status antara UI dan database**, bukan pengujian seluruh struktur atau relasi database.

## Hasil Pengujian

| Test ID | Teknik | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| GT-001 | Matrix Testing | Status Journal Entry pada UI menunjukkan Posted dan database bernilai `posted`. | Status Journal Entry pada UI menunjukkan Posted dan record jurnal yang sama pada database memiliki status `posted`. | **Pass** |

Hasil pengujian menunjukkan bahwa perubahan status Journal Entry setelah posting telah tersimpan secara konsisten antara antarmuka aplikasi dan database.

Pengujian menggunakan pendekatan Grey Box karena verifikasi dilakukan melalui UI dengan memanfaatkan pengetahuan mengenai struktur penyimpanan data Journal Entry pada database MySQL.

### Evidence

- **UI Journal Posting:** [../05-test-execution/screenshots/TC-010-journal-posting.png](../05-test-execution/screenshots/TC-010-journal-posting.png)
- **Database Validation:** [../05-test-execution/screenshots/GT-001-journal-database.png](../05-test-execution/screenshots/GT-001-journal-database.png)

## Referensi

- [../04-test-design/test-cases.md](../04-test-design/test-cases.md)
- [../05-test-execution/test-execution-report.md](../05-test-execution/test-execution-report.md)
- [../05-test-execution/additional-test-execution.md](../05-test-execution/additional-test-execution.md)
- [./integration-testing.md](./integration-testing.md)
- [./black-box-testing.md](./black-box-testing.md)