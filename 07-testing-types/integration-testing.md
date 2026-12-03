# Integration Testing

## Tujuan

Integration Testing dilakukan untuk memastikan data dan proses antar modul FAMS terhubung dengan benar.

## Alur yang Diuji

### Journal → Posting → General Ledger

Journal Entry yang valid dan seimbang diposting, kemudian transaksi diverifikasi pada General Ledger.

**Test Case:** TC-007, TC-010, TC-011  
**Hasil:** Pass

### Journal → Trial Balance

Posted Journal digunakan dalam perhitungan saldo account pada Trial Balance.

**Test Case:** TC-010, TC-012  
**Hasil:** Pass

### Posted Journal → Financial Reports

Transaksi yang telah diposting digunakan sebagai sumber data Profit and Loss dan Balance Sheet.

**Test Case:** TC-010, TC-013, TC-014  
**Hasil:** Pass

Hasil pengujian menunjukkan proses utama dari pencatatan jurnal sampai pembentukan laporan keuangan telah terintegrasi dengan baik.