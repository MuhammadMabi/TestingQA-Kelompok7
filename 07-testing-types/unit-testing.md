
# Unit Testing

## 1. Pengertian

Unit Testing merupakan proses pengujian terhadap bagian terkecil dari program, seperti function atau method, untuk memastikan setiap komponen menghasilkan output sesuai dengan logika yang telah ditentukan.

Pada Financial Accounting Management System (FAMS), Unit Testing difokuskan pada pemeriksaan logika keseimbangan antara total debit dan total kredit pada Journal Entry.

## 2. Tujuan

- Memastikan perhitungan total debit dan kredit berjalan dengan benar.
- Memastikan jurnal dengan nilai debit dan kredit yang sama dinyatakan balanced.
- Memastikan jurnal dengan nilai debit dan kredit berbeda dinyatakan unbalanced.
- Menemukan kesalahan logika pada proses validasi jurnal.
- Mempermudah pemeriksaan fungsi sebelum digunakan dalam proses pengujian yang lebih luas.

## 3. Ruang Lingkup Pengujian

Unit Testing pada FAMS difokuskan pada fungsi Journal Balance Validation.

Pengujian mencakup:

- Perhitungan total nilai debit.
- Perhitungan total nilai kredit.
- Perbandingan total debit dan kredit.
- Pemeriksaan hasil validasi jurnal.

## 4. Tools Pengujian

| Tools | Fungsi |
|---|---|
| PHPUnit | Menjalankan pengujian unit secara otomatis |
| PHP | Bahasa pemrograman yang digunakan |
| Laravel | Framework aplikasi FAMS |
| JournalBalanceTest.php | File pengujian logika keseimbangan jurnal |

## 5. Unit Test Scenarios

| Unit Test ID | Test Scenario | Expected Result |
|---|---|---|
| UT-001 | Total debit sama dengan total kredit | Fungsi menghasilkan nilai True atau balanced |
| UT-002 | Total debit tidak sama dengan total kredit | Fungsi menghasilkan nilai False atau unbalanced |

## 6. Implementasi Pengujian

Pengujian dilakukan menggunakan PHPUnit melalui file `JournalBalanceTest.php`.

Fungsi yang diperiksa menggunakan perhitungan total debit dan kredit dengan `array_sum()`, kemudian membandingkan kedua nilai setelah pembulatan dua angka desimal.

Logika pemeriksaan:

```php
$totalDebit = array_sum(
    array_column($lines, 'debit')
);

$totalCredit = array_sum(
    array_column($lines, 'credit')
);

return round($totalDebit, 2) === round($totalCredit, 2);
```

### 6.1 UT-001 - Balanced Journal

Data pengujian:

| Komponen | Nilai |
|---|---:|
| Debit | Rp1.000.000 |
| Kredit | Rp1.000.000 |

Expected Result:

Fungsi menghasilkan nilai True karena total debit sama dengan total kredit.

### 6.2 UT-002 - Unbalanced Journal

Data pengujian:

| Komponen | Nilai |
|---|---:|
| Debit | Rp1.000.000 |
| Kredit | Rp900.000 |

Expected Result:

Fungsi menghasilkan nilai False karena total debit tidak sama dengan total kredit.

## 7. Hasil Pengujian

Berdasarkan dokumentasi Automation Testing, hasil pengujian PHPUnit adalah:

| Unit Test ID | Pengujian | Status |
|---|---|---|
| UT-001 | Total debit sama dengan total kredit | Pass |
| UT-002 | Total debit berbeda dengan total kredit | Pass |
| **Total** | **2 pengujian** | **2 Pass** |

Persentase keberhasilan:

**Pass Rate = 2 / 2 × 100% = 100%**

Evidence pengujian:

- [JournalBalanceTest.php](../08-automation-testing/tests/phpunit/JournalBalanceTest.php)
- [PHPUnit Result](../08-automation-testing/tests/phpunit/screenshots/phpunit-result.png)

## 8. Kesimpulan

Unit Testing pada FAMS dilakukan menggunakan PHPUnit untuk memeriksa logika keseimbangan debit dan kredit pada Journal Entry.

Berdasarkan hasil yang didokumentasikan, dua pengujian berhasil dijalankan dengan status Pass. Hasil ini menunjukkan bahwa fungsi pembanding yang diuji dapat membedakan kondisi jurnal seimbang dan tidak seimbang.

## 9. Referensi Internal

- [Test Plan](../03-test-plan/test-plan.md)
- [Test Cases](../04-test-design/test-cases.md)
- [Automation Testing](../08-automation-testing/README.md)
- [JournalBalanceTest.php](../08-automation-testing/tests/phpunit/JournalBalanceTest.php)
