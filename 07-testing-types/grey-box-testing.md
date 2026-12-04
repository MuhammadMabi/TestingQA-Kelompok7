# Grey Box Testing

## Tujuan

Grey Box Testing dilakukan untuk memverifikasi fungsi **Financial Accounting Management System (FAMS)** dengan menggabungkan pengujian dari sisi pengguna dan pengetahuan terhadap struktur internal aplikasi.

Pada FAMS, pengujian difokuskan pada validasi konsistensi data antara antarmuka aplikasi dan database MySQL, khususnya setelah proses Journal Posting dilakukan.

## Penerapan

Grey Box Testing dilakukan dengan memverifikasi status Journal Entry setelah proses posting melalui antarmuka aplikasi dan database.

| Test ID | Modul | Skenario | Expected Result |
|---|---|---|---|
| GT-001 | General Journal | Memverifikasi status Journal Entry setelah posting melalui UI dan database. | Status jurnal pada UI menunjukkan Posted dan pada database bernilai `posted`. |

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

## Hasil Pengujian

| Test ID | Expected Result | Actual Result | Status |
|---|---|---|---|
| GT-001 | Status jurnal pada UI menunjukkan Posted dan pada database bernilai `posted`. | Status Journal Entry pada UI menunjukkan Posted dan record jurnal yang sama pada database memiliki status `posted`. | **Pass** |

Hasil pengujian menunjukkan bahwa perubahan status Journal Entry setelah posting telah tersimpan secara konsisten antara antarmuka aplikasi dan database.

Evidence pengujian:

- **UI Journal Posting:** [TC-010 Journal Posting](../05-test-execution/screenshots/TC-010-journal-posting.png)
- **Database Validation:** [GT-001 Database Evidence](../05-test-execution/screenshots/GT-001-journal-database.png)

## Referensi

- [../04-test-design/test-cases.md](../04-test-design/test-cases.md)
- [../05-test-execution/test-execution-report.md](../05-test-execution/test-execution-report.md)
- [./integration-testing.md](./integration-testing.md)
- [./black-box-testing.md](./black-box-testing.md)