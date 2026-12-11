# Negative Testing

## Tujuan

Negative Testing dilakukan untuk memastikan FAMS menolak input atau tindakan yang tidak memenuhi validasi dan business rules. Pengujian ini berfokus pada kondisi invalid yang dapat menyebabkan kesalahan data, transaksi yang tidak sah, atau ketidaksesuaian laporan keuangan.

## Metode Pengujian

Metode yang digunakan adalah **Black-box Negative Testing** dengan pendekatan equivalence partitioning dan pemeriksaan nilai/kondisi tidak valid. Input dikelompokkan menjadi valid dan invalid, kemudian tester memasukkan nilai yang seharusnya ditolak oleh sistem.

## Penerapan

| Test Case | Kondisi Invalid | Expected Result |
|---|---|---|
| TC-002 | Login menggunakan password yang salah | Login ditolak dan pesan kesalahan ditampilkan. |
| TC-004 | Membuat account dengan kode yang sudah digunakan | Penyimpanan ditolak karena account code harus unik. |
| TC-006 | Membuat jurnal pada Accounting Period Closed | Sistem menolak pembuatan jurnal. |
| TC-009 | Membuat jurnal dengan total debit dan kredit tidak seimbang | Proses posting ditolak. |

Pemeriksaan tambahan berdasarkan validasi source code yang perlu dimasukkan ke siklus pengujian berikutnya:
- Tanggal transaksi berada di luar rentang Accounting Period.
- Journal Entry Lines menggunakan account tidak aktif.
- Journal Entry Lines menggunakan parent account.
- Nilai debit dan kredit pada satu baris sama-sama lebih dari nol.
- Nilai debit dan kredit pada satu baris sama-sama nol.
- Jurnal memiliki kurang dari dua baris.
- Jurnal Draft dicoba diubah atau dihapus setelah statusnya Posted.
- Percobaan posting ulang terhadap jurnal yang sudah Posted.

## Hasil Pengujian

Hasil negatif dinyatakan Pass apabila sistem menolak kondisi invalid sesuai aturan dan tidak menyimpan perubahan yang tidak sah. Status awal seluruh pengujian pada siklus dokumentasi ini adalah `Not Executed` sampai langkah dijalankan dan evidence disimpan.

## Referensi

- [Test Plan](../01-test-plan/test-plan.md)
- [Test Scenarios](../03-test-design/test-scenarios.md)
- [Test Cases](../03-test-design/test-cases.md)
- [Test Execution Matrix](../05-test-execution/test-execution-matrix.md)
- [Test Execution Report](../05-test-execution/test-execution-report.md)
- [Bug Report](../06-bug-management/bug-report.md)
