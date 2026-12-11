# Unit Testing

## Tujuan

Unit Testing dilakukan untuk memverifikasi logic keseimbangan Journal Entry pada **Financial Accounting Management System (FAMS)** secara terisolasi menggunakan PHPUnit.

Pengujian bertujuan memastikan pemeriksaan total debit dan kredit dapat membedakan kondisi jurnal balanced dan unbalanced sesuai Expected Result.

## Penerapan

Unit Testing menggunakan teknik **Positive and Negative Testing** dengan PHPUnit Assertions.

| Teknik Pengujian | Penerapan | Test ID |
|---|---|---|
| Positive Testing | Memverifikasi jurnal dengan total debit dan kredit seimbang. | UT-001 |
| Negative Testing | Memverifikasi jurnal dengan total debit dan kredit tidak seimbang. | UT-002 |

### Test Scenario

| Test ID | Teknik | Kondisi | Expected Result |
|---|---|---|---|
| UT-001 | Positive Testing | Total Debit = Total Credit | Journal dinyatakan balanced. |
| UT-002 | Negative Testing | Total Debit ≠ Total Credit | Journal dinyatakan unbalanced. |

Pengujian menggunakan PHPUnit Assertions:

- `assertTrue()` untuk memverifikasi kondisi balanced.
- `assertFalse()` untuk memverifikasi kondisi unbalanced.

Pengujian dijalankan dari root project Laravel FAMS menggunakan:

`php artisan test tests/Unit/JournalBalanceTest.php`

## Hasil Pengujian

| Test ID | Expected Result | Actual Result | Status |
|---|---|---|---|
| UT-001 | Journal dinyatakan balanced. | Pemeriksaan keseimbangan menghasilkan `true`. | **Pass** |
| UT-002 | Journal dinyatakan unbalanced. | Pemeriksaan keseimbangan menghasilkan `false`. | **Pass** |

Ringkasan hasil:

| Status | Jumlah |
|---|---:|
| Pass | 2 |
| Fail | 0 |
| **Total** | **2** |

Sebanyak **2 dari 2 Unit Test menghasilkan status Pass**.

Pengujian ini memverifikasi aturan keseimbangan debit dan kredit secara terisolasi. Cakupannya tidak otomatis membuktikan keseluruhan proses Journal Posting atau coverage source code aplikasi.

## Referensi

- [Test Cases](../04-test-design/test-cases.md)
- [Additional Test Execution](../05-test-execution/additional-test-execution.md)
- [JournalBalanceTest.php](../08-automation-testing/tests/phpunit/JournalBalanceTest.php)
- [phpunit-result.png](../08-automation-testing/tests/phpunit/screenshots/phpunit-result.png)
- [Automation Testing](../08-automation-testing/README.md)