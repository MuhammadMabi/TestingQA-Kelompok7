# Integration Testing

## Tujuan

Integration Testing dilakukan untuk memastikan data dan proses antar modul Financial Accounting Management System (FAMS) terhubung dengan benar setelah masing-masing fungsi dijalankan.

## Penerapan

Pengujian dilakukan menggunakan pendekatan skenario integrasi dengan memeriksa aliran data dari satu modul ke modul lainnya.

Alur pengujian meliputi:

1. **Journal → Posting → General Ledger**

   Journal Entry yang valid dan seimbang diposting, kemudian transaksi diverifikasi pada General Ledger.

   Test Case: TC-007, TC-010, TC-011.

2. **Journal → Trial Balance**

   Posted Journal digunakan dalam perhitungan saldo account pada Trial Balance.

   Test Case: TC-010, TC-012.

3. **Posted Journal → Financial Reports**

   Transaksi yang telah diposting digunakan sebagai sumber data Profit and Loss dan Balance Sheet.

   Test Case: TC-010, TC-013, TC-014.

## Hasil Pengujian

Seluruh skenario integrasi yang tercantum memperoleh hasil Pass. Hasil pengujian menunjukkan proses utama dari pencatatan jurnal, posting, hingga pembentukan laporan keuangan telah terintegrasi dengan baik.

## Referensi

- [Test Plan](../03-test-plan/test-plan.md)
- [Test Cases](../04-test-design/test-cases.md)
- [Test Execution Report](../05-test-execution/test-execution-report.md)