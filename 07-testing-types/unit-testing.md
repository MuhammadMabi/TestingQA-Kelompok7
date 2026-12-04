# Unit Testing

## Tujuan

Unit Testing dilakukan untuk memverifikasi logic tertentu pada FAMS secara terisolasi menggunakan **PHPUnit**.
Pengujian bertujuan memastikan logic validasi keseimbangan Journal Entry dapat membedakan kondisi jurnal yang balanced dan unbalanced sesuai dengan hasil yang diharapkan.

## Penerapan

Pengujian difokuskan pada logic validasi keseimbangan Journal Entry menggunakan PHPUnit pada lingkungan Laravel. Terdapat dua skenario pengujian:

| Unit Test ID | Kondisi | Expected Result |
|---|---|---|
| UT-001 | Total Debit = Total Credit | Journal dinyatakan balanced. |
| UT-002 | Total Debit ≠ Total Credit | Journal dinyatakan unbalanced. |

Pengujian dijalankan dari project Laravel menggunakan perintah:

`php artisan test tests/Unit/JournalBalanceTest.php`

## Hasil Pengujian

Hasil pengujian dilengkapi setelah Unit Test dijalankan. Status aktual UT-001 dan UT-002 belum dicantumkan dalam dokumentasi ini.

## Referensi

- [../04-test-design/test-cases.md](../04-test-design/test-cases.md)
- [../05-test-execution/test-execution-report.md](../05-test-execution/test-execution-report.md)
- [../08-automation-testing/README.md](../08-automation-testing/README.md)