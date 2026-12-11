# User Acceptance Testing (UAT)

## Tujuan

User Acceptance Testing (UAT) dilakukan untuk memvalidasi kesesuaian **Financial Accounting Management System (FAMS)** dengan kebutuhan pengguna setelah proses perbaikan defect.

Pengujian difokuskan pada tiga defect yang ditemukan selama Test Execution untuk memastikan bahwa hasil perbaikan telah memenuhi kebutuhan proses bisnis dari perspektif pengguna.

## Penerapan

UAT menggunakan metode **Business Scenario-Based Testing**, yaitu pengujian berdasarkan aktivitas dan kebutuhan pengguna dalam menjalankan proses bisnis aplikasi.

Pengujian dilakukan oleh karyawan **PT Dinamika Solusi Informatika** sebagai perwakilan pengguna dalam konteks pengujian akademik.

| UAT ID | Defect ID | Test Case | Skenario Pengujian | Expected Result |
|---|---|---|---|---|
| UAT-001 | BUG-001 | TC-016 | Auditor mengakses General Journal berstatus Draft. | Auditor dapat melihat jurnal Draft tanpa memperoleh akses Edit, Post, atau Delete. |
| UAT-002 | BUG-002 | TC-018 | Pengguna memilih account sub-parent sebagai parent pada Chart of Accounts. | Account sub-parent dapat dipilih sebagai parent. |
| UAT-003 | BUG-003 | TC-017 | Pengguna melakukan Journal Posting dan memeriksa Audit Logs. | Aktivitas Journal Posting tercatat menggunakan action POST. |

### Metode Pengujian

Pengujian dilakukan melalui antarmuka FAMS menggunakan akun dengan role dan permission sesuai kebutuhan masing-masing skenario.

Acceptance dievaluasi berdasarkan:

- Kesesuaian Actual Result dengan Expected Result.
- Kesesuaian fungsi dengan kebutuhan proses bisnis.
- Keberhasilan pengguna menjalankan skenario.
- Feedback pengguna terhadap hasil perbaikan.
- Persetujuan pengguna terhadap fungsi yang diuji.

## Hasil Pengujian

| UAT ID | Expected Result | Actual Result | Status |
|---|---|---|---|
| UAT-001 | Auditor dapat melihat jurnal Draft tanpa akses perubahan. | Auditor berhasil melihat General Journal Draft tanpa memperoleh action Edit, Post, atau Delete. | **Pass** |
| UAT-002 | Account sub-parent dapat dipilih sebagai parent. | Pengguna berhasil memilih account sub-parent sebagai parent pada Chart of Accounts. | **Pass** |
| UAT-003 | Journal Posting tercatat sebagai POST pada Audit Logs. | Aktivitas Journal Posting berhasil tercatat menggunakan action POST. | **Pass** |

### Ringkasan Hasil

| Status | Jumlah |
|---|---:|
| Pass | 3 |
| Fail | 0 |
| **Total** | **3** |

Sebanyak **3 dari 3 skenario UAT berhasil dijalankan** dan seluruhnya menghasilkan status **Pass**.

### Status Acceptance

| Informasi | Keterangan |
|---|---|
| Total Skenario | 3 |
| Pass | 3 |
| Fail | 0 |
| Pelaksana | Muhammad Mabi Palaka |
| Acceptance Status | **Accepted** |
| Bentuk Persetujuan | Konfirmasi penerimaan hasil pengujian oleh pengguna |

Berdasarkan hasil pengujian, ketiga skenario dinyatakan **Accepted** oleh perwakilan pengguna dalam ruang lingkup pengujian akademik.

Acceptance tersebut berlaku untuk tiga skenario yang diuji dan tidak dinyatakan sebagai persetujuan resmi perusahaan terhadap penggunaan FAMS di lingkungan production.

## Referensi

- [Test Cases](../04-test-design/test-cases.md)
- [Test Execution Report](../05-test-execution/test-execution-report.md)
- [Additional Test Execution](../05-test-execution/additional-test-execution.md)
- [Bug Report](../06-bug-management/bug-report.md)
- [Regression Testing](./regression-testing.md)
- [Test Summary Report](../10-test-summary/test-summary-report.md)