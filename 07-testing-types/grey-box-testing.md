# Grey Box Testing

## Tujuan

Grey Box Testing dilakukan untuk memverifikasi fungsi **Financial Accounting Management System (FAMS)** dengan menggabungkan pengujian dari perspektif pengguna dan pengetahuan terhadap struktur internal aplikasi.

Pada FAMS, pengujian difokuskan pada konsistensi data antara antarmuka aplikasi dan database MySQL setelah proses Journal Posting.

## Penerapan

Grey Box Testing menggunakan teknik **Matrix Testing** melalui pendekatan UI-to-Database Verification.

Teknik ini diterapkan dengan memetakan status Journal Entry yang ditampilkan pada antarmuka aplikasi terhadap nilai yang tersimpan pada database.

| Test ID | Teknik | Modul | Skenario |
|---|---|---|---|
| GT-001 | Matrix Testing | General Journal | Memverifikasi konsistensi status Journal Entry setelah proses posting. |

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

| Test ID | Kondisi | Status UI | Status Database | Expected Result |
|---|---|---|---|---|
| GT-001 | Setelah Journal Posting | Posted | `posted` | Status UI dan database konsisten. |

Matrix Testing digunakan untuk memverifikasi kesesuaian status Journal Entry berdasarkan dua sumber pengamatan, yaitu antarmuka aplikasi dan database.

Penerapan teknik ini terbatas pada validasi status Journal Posting dan tidak mencakup seluruh struktur atau relasi database.

## Hasil Pengujian

| Test ID | Expected Result | Actual Result | Status |
|---|---|---|---|
| GT-001 | Status jurnal pada UI menunjukkan Posted dan database bernilai `posted`. | Status Journal Entry pada UI dan record database menunjukkan nilai yang konsisten. | **Pass** |

Hasil pengujian menunjukkan bahwa perubahan status Journal Entry setelah posting telah tersimpan secara konsisten antara antarmuka aplikasi dan database.

Evidence pengujian:

- [UI Journal Posting](../05-test-execution/screenshots/TC-010-journal-posting.png)
- [Database Validation](../05-test-execution/screenshots/GT-001-journal-database.png)

## Referensi

- [Test Cases](../04-test-design/test-cases.md)
- [Test Execution Report](../05-test-execution/test-execution-report.md)
- [Additional Test Execution](../05-test-execution/additional-test-execution.md)
- [Integration Testing](./integration-testing.md)
- [Black Box Testing](./black-box-testing.md)