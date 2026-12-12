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

## 5. Verifikasi Lanjutan Setelah Perbaikan

Setelah defect diperbaiki dan **retesting** pada test case terkait menghasilkan **Pass**, verifikasi dilanjutkan dengan **Regression Testing** dan **Integration Testing**. Kedua pengujian ini memiliki tujuan berbeda:

- **Retesting:** memastikan defect yang ditemukan sebelumnya sudah diperbaiki.
- **Regression Testing:** memastikan perubahan kode tidak merusak fungsi yang sebelumnya berjalan dengan benar.
- **Integration Testing:** memastikan hubungan dan aliran data antarfitur/modul tetap berjalan sesuai aturan bisnis.

### 5.1 Regression Testing

Regression Testing dilakukan untuk memeriksa dampak perbaikan terhadap fungsi lain yang berhubungan dengan defect.

| Defect | Area yang Perlu Diverifikasi | Tujuan Pemeriksaan |
|---|---|---|
| BUG-001 | General Journal, akses View/Edit, RBAC | Perubahan tombol View untuk Auditor tidak mengubah izin Edit pengguna lain atau membuka akses tidak sah. |
| BUG-002 | Chart of Accounts, pemilihan Parent Account, struktur hierarki akun | Perluasan pilihan parent tidak mengganggu pembuatan akun dan konsistensi hierarki. |
| BUG-003 | Journal Posting dan Audit Logs | Perubahan action menjadi POST tidak mengganggu pencatatan aktivitas lain, termasuk UPDATE biasa. |

Dokumentasi pengujian dan hasilnya: **[Regression Testing](../07-testing-types/regression-testing.md)**.

### 5.2 Integration Testing

Integration Testing digunakan untuk memverifikasi interaksi antarbagian sistem yang terdampak perubahan.

| Defect | Integrasi yang Diverifikasi | Fokus Pemeriksaan |
|---|---|---|
| BUG-001 | Role/Permission ↔ General Journal | Hak akses Auditor diterapkan konsisten pada tampilan dan tindakan jurnal. |
| BUG-002 | Chart of Accounts ↔ Relasi Parent-Child | Pilihan parent pada form sesuai dengan relasi akun yang disimpan. |
| BUG-003 | Journal Posting ↔ Audit Logs | Aksi posting menghasilkan pencatatan log dengan jenis aktivitas yang sesuai. |

Dokumentasi pengujian dan hasilnya: **[Integration Testing](../07-testing-types/integration-testing.md)**.

> **Catatan evidence:** Tabel di atas menjelaskan cakupan verifikasi yang relevan dengan masing-masing perbaikan, bukan menambahkan angka hasil pengujian baru. Status dan bukti eksekusi Regression/Integration Testing mengikuti dokumen pengujian masing-masing.

### 5.3 Alur Penutupan Defect

1. Defect ditemukan pada initial test execution.
2. Root cause dianalisis dan perbaikan diterapkan.
3. Test case terkait dijalankan ulang (**retesting**).
4. Dilakukan pemeriksaan dampak perubahan (**regression testing**).
5. Dilakukan pemeriksaan integrasi modul terkait (**integration testing**).
6. Hasil dan evidence dicatat dalam dokumen pengujian, kemudian defect ditutup sesuai hasil verifikasi.

Untuk tiga defect pada laporan ini, **retesting telah menghasilkan 3/3 Pass dan status defect Closed**. Detail verifikasi tambahan dapat ditelusuri melalui tautan di atas.

## 6. Kesimpulan

Sebanyak **3 defect** ditemukan pada tahap Test Execution yang berkaitan dengan akses General Journal, struktur Chart of Accounts, dan pencatatan Audit Logs.

Perbaikan dilakukan pada kontrol tampilan berdasarkan permission, query Parent Account, dan action pencatatan Audit Log.

Setelah perbaikan, **TC-016, TC-017, dan TC-018** dijalankan kembali dan seluruhnya menghasilkan status **Pass**.

Dengan demikian, seluruh defect yang tercatat pada Bug Management telah berhasil diperbaiki dan ditutup. Pemeriksaan dampak perubahan dan integrasi modul terkait dijabarkan pada bagian Regression Testing dan Integration Testing beserta tautan dokumentasinya.