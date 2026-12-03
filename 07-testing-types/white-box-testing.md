
# White Box Testing

## 1. Pengertian

White Box Testing merupakan metode pengujian perangkat lunak yang berfokus pada struktur internal program, alur logika, instruksi, dan proses pengolahan data.

Pada Financial Accounting Management System (FAMS), White Box Testing digunakan untuk memahami dan memeriksa logika program yang berkaitan dengan proses akuntansi, khususnya validasi keseimbangan debit dan kredit pada Journal Entry.

## 2. Tujuan

- Memeriksa logika internal pada fungsi program.
- Memastikan proses perhitungan debit dan kredit berjalan sesuai ketentuan.
- Memeriksa hasil evaluasi kondisi pada program.
- Mengidentifikasi kemungkinan kesalahan logika.
- Memastikan instruksi program menghasilkan keputusan yang sesuai dengan kebutuhan sistem.

## 3. Ruang Lingkup Pengujian

White Box Testing pada FAMS difokuskan pada logika internal yang berkaitan dengan:

1. Perhitungan total debit menggunakan data Journal Entry.
2. Perhitungan total kredit menggunakan data Journal Entry.
3. Pembulatan nilai hingga dua angka desimal.
4. Perbandingan total debit dan kredit.
5. Pengembalian hasil validasi berupa True atau False.

## 4. Teknik White Box Testing

### 4.1 Statement Coverage

Statement Coverage digunakan untuk memeriksa apakah instruksi pada bagian kode yang diuji telah dijalankan.

Pada fungsi validasi jurnal, pemeriksaan mencakup proses perhitungan total debit, total kredit, pembulatan, dan perbandingan nilai.

### 4.2 Condition Testing

Condition Testing digunakan untuk memeriksa hasil evaluasi kondisi logika pada program.

Pada FAMS, kondisi yang diperiksa adalah perbandingan total debit dan kredit:

- Kondisi True: Total debit sama dengan total kredit.
- Kondisi False: Total debit tidak sama dengan total kredit.

## 5. Analisis Logika Program

Berdasarkan file `JournalBalanceTest.php`, proses validasi keseimbangan jurnal menggunakan langkah berikut:

1. Mengambil seluruh nilai debit dari data Journal Entry.
2. Menjumlahkan seluruh nilai debit.
3. Mengambil seluruh nilai kredit.
4. Menjumlahkan seluruh nilai kredit.
5. Membulatkan hasil perhitungan menjadi dua angka desimal.
6. Membandingkan kedua nilai.
7. Menghasilkan True apabila seimbang dan False apabila tidak seimbang.

Alur logika:

```text
Start
  |
  v
Input Journal Entry
  |
  v
Calculate Total Debit
  |
  v
Calculate Total Credit
  |
  v
Round Values (2 Decimal)
  |
  v
Compare Debit and Credit
  |
  v
Are Both Values Equal?
  |
  +------ Yes ------> True (Balanced)
  |
  +------ No -------> False (Unbalanced)
  |
  v
End
```

## 6. White Box Test Scenarios

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| WB-01 | Menjalankan perhitungan total debit | Total debit dihitung dengan benar |
| WB-02 | Menjalankan perhitungan total kredit | Total kredit dihitung dengan benar |
| WB-03 | Memeriksa pembulatan nilai hingga dua desimal | Nilai dibulatkan sesuai ketentuan |
| WB-04 | Membandingkan total debit dan kredit dengan nilai yang sama | Kondisi menghasilkan True |
| WB-05 | Membandingkan total debit dan kredit dengan nilai berbeda | Kondisi menghasilkan False |

## 7. Hubungan dengan Unit Testing

White Box Testing memiliki hubungan dengan Unit Testing karena keduanya dapat digunakan untuk memeriksa logika internal suatu program.

Pada FAMS, pengujian keseimbangan debit dan kredit menggunakan PHPUnit menjadi salah satu bagian yang dapat dianalisis melalui pendekatan White Box Testing.

Referensi pengujian:

- UT-001: Total debit sama dengan total kredit.
- UT-002: Total debit tidak sama dengan total kredit.

## 8. Tools dan Environment

| Komponen | Penggunaan |
|---|---|
| PHP | Bahasa pemrograman |
| Laravel | Framework aplikasi FAMS |
| PHPUnit | Menjalankan pengujian unit |
| JournalBalanceTest.php | Referensi implementasi logika yang tersedia |
| Local Development Environment | Lingkungan pengujian |

## 9. Batasan dan Status Pengujian

Dokumentasi ini disusun berdasarkan logika validasi jurnal yang tersedia pada file `JournalBalanceTest.php`.

Source code utama aplikasi Laravel belum disertakan dalam repository dokumentasi QA, sehingga pemeriksaan terhadap keseluruhan struktur internal aplikasi dan pengukuran code coverage belum dapat dipastikan.

Dengan demikian, skenario White Box Testing di atas merupakan rancangan analisis logika dan belum diklaim sebagai hasil eksekusi pengujian White Box secara menyeluruh.

## 10. Kesimpulan

White Box Testing pada FAMS berfokus pada pemeriksaan struktur logika program, terutama proses perhitungan dan perbandingan total debit serta kredit pada Journal Entry.

Melalui pemeriksaan instruksi dan kondisi logika, kesalahan pada proses validasi dapat diidentifikasi lebih awal. Pengujian lebih lanjut terhadap source code aplikasi diperlukan untuk memastikan cakupan White Box Testing secara menyeluruh.

## 11. Referensi Internal

- [Application Overview](../01-object-under-test/application-overview.md)
- [Test Plan](../03-test-plan/test-plan.md)
- [Unit Testing](./unit-testing.md)
- [Automation Testing](../08-automation-testing/README.md)
- [JournalBalanceTest.php](../08-automation-testing/tests/phpunit/JournalBalanceTest.php)
