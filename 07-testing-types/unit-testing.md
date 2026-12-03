# Unit Testing

## 1. Overview
Unit Testing merupakan proses pengujian terhadap bagian terkecil dari suatu program, seperti function, method, atau modul, untuk memastikan setiap komponen bekerja sesuai dengan fungsi yang telah ditentukan.

Pada sistem Financial Accounting Management System (FAMS), Unit Testing dilakukan untuk memastikan setiap fungsi utama berjalan dengan benar sebelum digabungkan dengan komponen lainnya.

## 2. Objectives
- Memastikan setiap fungsi program berjalan sesuai kebutuhan.
- Menemukan kesalahan pada bagian kecil program.
- Memastikan hasil pengolahan data sesuai dengan yang diharapkan.
- Mengurangi risiko kesalahan ketika sistem digunakan secara keseluruhan.
- Mempermudah proses pemeliharaan dan perbaikan sistem.

## 3. Scope of Testing
Pengujian unit difokuskan pada beberapa fungsi utama FAMS:
- Authentication: Fungsi validasi username dan password.
- Account Management: Fungsi pengelolaan akun dan Chart of Accounts.
- Journal Entry: Fungsi pencatatan dan validasi jurnal.
- Accounting Period: Fungsi pemeriksaan periode akuntansi.
- User Permission: Fungsi pemeriksaan hak akses pengguna.

## 4. Unit Test Scenarios

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| UT-01 | Memvalidasi username dan password yang benar | Menghasilkan status login berhasil |
| UT-02 | Memvalidasi password yang salah | Menghasilkan status login gagal |
| UT-03 | Menambahkan akun dengan data lengkap | Data akun berhasil diproses |
| UT-04 | Menambahkan akun dengan kode duplikat | Sistem menolak data duplikat |
| UT-05 | Menghitung total debit dan kredit jurnal | Nilai debit dan kredit sesuai perhitungan |
| UT-06 | Memeriksa jurnal dengan debit dan kredit seimbang | Jurnal dinyatakan valid |
| UT-07 | Memeriksa jurnal dengan nilai tidak seimbang | Jurnal dinyatakan tidak valid |
| UT-08 | Memeriksa periode akuntansi yang berstatus Open | Transaksi dapat diproses |
| UT-09 | Memeriksa periode akuntansi yang berstatus Closed | Transaksi ditolak |

## 5. Testing Method
Unit Testing dilakukan dengan menguji setiap fungsi secara terpisah menggunakan data pengujian yang telah disiapkan.

Setiap fungsi diberikan input tertentu, kemudian hasil aktual dibandingkan dengan hasil yang diharapkan.

Pengujian dapat dilakukan menggunakan unit testing framework yang sesuai dengan bahasa pemrograman yang digunakan dalam pengembangan FAMS.

## 6. Expected Results
- Setiap fungsi menghasilkan output yang sesuai.
- Validasi data berjalan dengan benar.
- Perhitungan debit dan kredit menghasilkan nilai yang tepat.
- Kesalahan pada setiap unit dapat ditemukan lebih awal.
- Setiap modul dapat bekerja sesuai tanggung jawabnya.

## 7. Conclusion
Unit Testing membantu memastikan setiap komponen dalam FAMS berfungsi dengan baik secara individual. Pengujian ini juga membantu mengurangi kesalahan program sebelum dilakukan pengujian pada tingkat integrasi maupun sistem secara keseluruhan.
