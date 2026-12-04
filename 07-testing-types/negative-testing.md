# Negative Testing

## Tujuan

Negative Testing dilakukan untuk memastikan Financial Accounting Management System (FAMS) mampu menolak input atau proses yang tidak sesuai dengan ketentuan validasi dan business rules yang telah ditentukan.

Pengujian ini bertujuan mengetahui apakah sistem dapat menangani kondisi yang tidak valid, seperti kesalahan login, penggunaan kode account duplikat, transaksi pada periode akuntansi tertutup, serta jurnal dengan total debit dan kredit yang tidak seimbang.

## Penerapan

Pengujian dilakukan dengan memberikan input atau menjalankan proses yang tidak memenuhi aturan sistem untuk memastikan sistem menolak proses tersebut sesuai Expected Result.

| Test Case | Kondisi Pengujian | Expected Result | Hasil |
|---|---|---|---|
| TC-002 | Login menggunakan password yang salah. | Login ditolak dan pesan kesalahan ditampilkan. | Pass |
| TC-004 | Membuat account menggunakan kode yang sudah terdaftar. | Penyimpanan account ditolak. | Pass |
| TC-006 | Membuat jurnal pada Accounting Period berstatus Closed. | Pembuatan jurnal ditolak. | Pass |
| TC-009 | Membuat jurnal dengan total debit dan kredit tidak seimbang. | Journal Posting ditolak. | Pass |

## Hasil Pengujian

Berdasarkan hasil pengujian, seluruh kondisi invalid yang diuji berhasil ditangani oleh sistem sesuai dengan Expected Result.

Sistem berhasil menolak login dengan password yang salah, kode account duplikat, pembuatan jurnal pada periode tertutup, serta proses posting jurnal yang tidak seimbang.

Dengan demikian, validasi dan business rules pada fitur yang diuji berjalan sesuai dengan kebutuhan.

## Referensi

- [../04-test-design/test-scenarios.md](../04-test-design/test-scenarios.md)
- [../04-test-design/test-cases.md](../04-test-design/test-cases.md)
- [../05-test-execution/test-execution-report.md](../05-test-execution/test-execution-report.md)
- [../06-bug-management/bug-report.md](../06-bug-management/bug-report.md)
