# Bug Report

## 1. Tujuan

Dokumen ini mencatat defect yang ditemukan selama pengujian **Financial Accounting Management System (FAMS)** beserta penyebab, perbaikan, dan hasil retesting.

Hasil awal pengujian dapat dilihat pada [../05-test-execution/test-execution-report.md](../05-test-execution/test-execution-report.md).

## 2. Ringkasan Defect

| Defect ID | Test Case ID | Judul | Severity | Status |
|---|---|---|---|---|
| BUG-001 | TC-016 | Auditor tidak dapat melihat General Journal berstatus Draft | Medium | Closed |
| BUG-002 | TC-018 | Sub-parent tidak dapat dipilih sebagai parent pada Chart of Accounts | Medium | Closed |
| BUG-003 | TC-017 | Journal Posting tercatat sebagai UPDATE pada Audit Logs | Medium | Closed |

## 3. Detail Defect

### BUG-001 - Auditor Tidak Dapat Melihat General Journal Draft

| Informasi | Keterangan |
|---|---|
| Defect ID | BUG-001 |
| Test Case ID | TC-016 |
| Modul | General Journal |
| Severity | Medium |
| Status | Closed |

**Deskripsi**

Auditor tidak dapat membuka General Journal yang masih berstatus Draft meskipun Auditor seharusnya memiliki akses View tanpa hak Edit.

**Root Cause**

Tombol untuk mengakses Journal Entry hanya tersedia di dalam pengecekan permission `journal-edit`. Pengguna yang tidak memiliki permission tersebut tidak mendapatkan tombol untuk membuka detail jurnal.

**Perbaikan**

Sebelum perbaikan, hanya pengguna dengan permission `journal-edit` yang memperoleh tombol **Edit**.

Setelah perbaikan, pengguna dengan permission `journal-edit` tetap memperoleh tombol **Edit**, sedangkan pengguna tanpa permission tersebut memperoleh tombol **View**.

Keduanya menggunakan route Journal Entry yang sama, tetapi tampilan dan tindakan pengguna dibedakan berdasarkan permission.

**Evidence**

- **Before Fix:** [./screenshots/BUG-001-before.png](./screenshots/BUG-001-before.png)
- **After Fix:** [./screenshots/BUG-001-after.png](./screenshots/BUG-001-after.png)

**Retest**

TC-016 dijalankan kembali menggunakan role Auditor.

**Hasil Retest**

Auditor dapat membuka dan melihat General Journal berstatus Draft tanpa memperoleh tombol Edit.

**Status Akhir:** **Closed**

---

### BUG-002 - Sub-Parent Tidak Dapat Dipilih sebagai Parent pada Chart of Accounts

| Informasi | Keterangan |
|---|---|
| Defect ID | BUG-002 |
| Test Case ID | TC-018 |
| Modul | Chart of Accounts |
| Severity | Medium |
| Status | Closed |

**Deskripsi**

Account yang berada pada level sub-parent tidak tersedia sebagai pilihan Parent Account saat membuat Chart of Account baru.

**Root Cause**

Query Parent Account hanya mengambil account dengan `parent_id` bernilai `null`. Akibatnya, hanya root account yang tersedia sebagai Parent Account.

**Perbaikan**

Filter `whereNull('parent_id')` dihapus dari query Parent Account.

Query setelah perbaikan mengambil seluruh account aktif dan mengurutkannya berdasarkan `account_code`. Dengan demikian, root account maupun account pada level sub-parent dapat digunakan sebagai Parent Account.

**Evidence**

- **Before Fix:** [./screenshots/BUG-002-before.png](./screenshots/BUG-002-before.png)
- **After Fix:** [./screenshots/BUG-002-after.png](./screenshots/BUG-002-after.png)

**Retest**

TC-018 dijalankan kembali dengan membuka form Chart of Accounts dan memilih account pada level sub-parent.

**Hasil Retest**

Account aktif pada level sub-parent berhasil ditampilkan dan dapat dipilih sebagai Parent Account.

**Status Akhir:** **Closed**

---

### BUG-003 - Journal Posting Tercatat sebagai UPDATE pada Audit Logs

| Informasi | Keterangan |
|---|---|
| Defect ID | BUG-003 |
| Test Case ID | TC-017 |
| Modul | Audit Logs |
| Severity | Medium |
| Status | Closed |

**Deskripsi**

Aktivitas posting Journal Entry tercatat pada Audit Logs menggunakan action `UPDATE`, bukan action `POST`.

**Root Cause**

Pemanggilan `AuditLog::record()` pada proses Journal Posting menggunakan nilai action `UPDATE`.

**Perbaikan**

Action pada `AuditLog::record()` diubah dari `UPDATE` menjadi `POST`.

Dengan perubahan tersebut, aktivitas posting jurnal dapat dibedakan dari aktivitas update Journal Entry biasa pada Audit Logs.

**Evidence**

- **Before Fix:** [./screenshots/BUG-003-before.png](./screenshots/BUG-003-before.png)
- **After Fix:** [./screenshots/BUG-003-after.png](./screenshots/BUG-003-after.png)

**Retest**

TC-017 dijalankan kembali dengan melakukan posting Journal Entry yang valid dan memeriksa Audit Logs.

**Hasil Retest**

Aktivitas Journal Posting berhasil tercatat pada Audit Logs menggunakan action `POST`.

**Status Akhir:** **Closed**

## 4. Hasil Perbaikan dan Retesting

| Defect ID | Test Case ID | Initial Result | Retest Result | Final Status |
|---|---|---|---|---|
| BUG-001 | TC-016 | Fail | Pass | Closed |
| BUG-002 | TC-018 | Fail | Pass | Closed |
| BUG-003 | TC-017 | Fail | Pass | Closed |

Seluruh defect berhasil diperbaiki dan Test Case terkait telah dijalankan kembali.

Hasil retesting menunjukkan **3 dari 3 defect berhasil diperbaiki**, sehingga seluruh defect berstatus **Closed**.

## 5. Kesimpulan

Sebanyak **3 defect** ditemukan pada tahap Test Execution yang berkaitan dengan akses General Journal, struktur Chart of Accounts, dan pencatatan Audit Logs.

Perbaikan dilakukan pada kontrol tampilan berdasarkan permission, query Parent Account, dan action pencatatan Audit Log.

Setelah perbaikan, **TC-016, TC-017, dan TC-018** dijalankan kembali dan seluruhnya menghasilkan status **Pass**.

Dengan demikian, seluruh defect yang tercatat pada Bug Management telah berhasil diperbaiki dan ditutup.