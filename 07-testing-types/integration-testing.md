# Integration Testing

## 1. Pengertian

**Integration Testing** adalah jenis pengujian perangkat lunak yang memeriksa apakah dua atau lebih modul atau komponen dapat bekerja sama dengan benar setelah dihubungkan. Pengujian ini berfokus pada aliran data, hubungan antarproses, dan kesesuaian hasil ketika satu fungsi menggunakan keluaran dari fungsi lainnya.

Berbeda dengan pengujian satu fungsi secara terpisah, Integration Testing memeriksa apakah proses yang saling berkaitan tetap berjalan sesuai kebutuhan ketika digunakan sebagai satu alur.

## 2. Tujuan Integration Testing pada FAMS

Pada **Financial Accounting Management System (FAMS)**, Integration Testing bertujuan memastikan proses akuntansi yang saling berhubungan dapat berjalan dengan benar. Fokus pengujian meliputi:

- Memastikan Chart of Accounts dan Accounting Period dapat digunakan dalam proses pembuatan Journal Entry.
- Memastikan Journal Entry yang valid dapat melalui validasi debit dan kredit sebelum diposting.
- Memastikan proses Journal Posting mengubah jurnal Draft menjadi Posted.
- Memastikan posted journal menjadi sumber transaksi yang ditampilkan pada General Ledger.
- Memastikan data posted journal tercermin pada Trial Balance, Profit and Loss, dan Balance Sheet.
- Memastikan proses Journal Posting menghasilkan pencatatan aktivitas yang sesuai pada Audit Logs.
- Memastikan hak akses pengguna tetap diterapkan ketika pengguna membuka fitur yang saling berkaitan.

## 3. Komponen dan Alur Integrasi

Berdasarkan Application Overview dan Test Scenario, alur utama proses akuntansi FAMS dapat digambarkan sebagai berikut:

```text
Chart of Accounts ───────┐
                         ├──> Journal Entry
Accounting Period ───────┘          |
                                    v
                         Journal Balance Validation
                                    |
                                    v
                             Journal Posting
                                    |
                 ┌──────────────────┼──────────────────┐
                 v                  v                  v
          General Ledger       Trial Balance      Audit Logs
                 |
                 └──────────────┬───────────────────┘
                                v
                       Financial Reports
                       ├── Profit and Loss
                       └── Balance Sheet
```

Diagram tersebut menggambarkan hubungan proses berdasarkan dokumentasi alur utama FAMS. Chart of Accounts menyediakan daftar akun, sedangkan Accounting Period menentukan periode transaksi. Journal Entry menggunakan akun dan periode tersebut. Setelah jurnal divalidasi dan diposting, data posted journal digunakan pada General Ledger dan laporan keuangan; aktivitas posting juga diperiksa pada Audit Logs.

## 4. Ruang Lingkup Integration Testing

| No. | Integrasi atau alur | Hal yang diverifikasi | Referensi Test Case |
|---:|---|---|---|
| 1 | Chart of Accounts → General Journal | Account yang tersedia digunakan dalam pembuatan Journal Entry. | TC-003, TC-007 |
| 2 | Accounting Period → General Journal | Status periode memengaruhi apakah Journal Entry dapat dibuat. | TC-005, TC-006 |
| 3 | Journal Entry → Journal Balance Validation | Total debit dan kredit diperiksa untuk menentukan apakah jurnal seimbang. | TC-008, TC-009 |
| 4 | Journal Balance Validation → Journal Posting | Jurnal valid dan seimbang dapat diposting; jurnal tidak seimbang ditolak. | TC-009, TC-010 |
| 5 | Journal Posting → General Ledger | Transaksi dari posted journal muncul pada account terkait. | TC-010, TC-011 |
| 6 | Posted Journal → Trial Balance | Saldo debit dan kredit ditampilkan dengan nilai yang seimbang. | TC-010, TC-012 |
| 7 | Posted Journal → Profit and Loss | Pendapatan, beban, dan laba atau rugi ditampilkan berdasarkan posted journal. | TC-010, TC-013 |
| 8 | Posted Journal → Balance Sheet | Aset, liabilitas, dan ekuitas ditampilkan berdasarkan posted journal. | TC-010, TC-014 |
| 9 | Journal Posting → Audit Logs | Aktivitas posting dicatat dengan action POST. | TC-010, TC-017 |
| 10 | Authentication / RBAC → General Journal | Akses dan tindakan pengguna pada General Journal mengikuti role dan permission. | TC-015, TC-016 |

## 5. Skenario dan Hasil Pengujian Integrasi

### 5.1 Chart of Accounts dan Accounting Period dengan General Journal

**Tujuan:** Memastikan pembuatan Journal Entry menggunakan account yang tersedia dan mengikuti status Accounting Period.

**Langkah dan hasil yang tercatat:**

1. Membuat Chart of Account dengan data valid. Hasil: account berhasil dibuat dan ditampilkan (TC-003 — Pass).
2. Membuat Journal Entry pada Accounting Period berstatus Open. Hasil: Journal Entry berhasil disimpan (TC-005 — Pass).
3. Mencoba membuat jurnal pada Accounting Period berstatus Closed. Hasil: sistem menolak pembuatan jurnal (TC-006 — Pass).

### 5.2 Journal Entry, Validasi Saldo, dan Journal Posting

**Tujuan:** Memastikan proses validasi saldo menjadi bagian dari alur sebelum jurnal diposting.

**Langkah dan hasil yang tercatat:**

1. Membuat Journal Entry dengan minimal dua baris transaksi dan menyimpannya sebagai Draft (TC-007 — Pass).
2. Memeriksa jurnal dengan total debit dan kredit yang sama (TC-008 — Pass).
3. Memastikan jurnal yang tidak seimbang tidak dapat diposting (TC-009 — Pass).
4. Memposting jurnal yang valid dan seimbang (TC-010 — Pass). Status berubah dari Draft menjadi Posted.

Dokumentasi Cypress juga mencatat skenario otomatis TC-010: test mencari jurnal Draft dengan total debit dan kredit sama, menjalankan aksi Post, kemudian memeriksa jurnal yang sama pada daftar berstatus Posted.

### 5.3 Journal Posting dengan General Ledger dan Laporan Keuangan

**Tujuan:** Memastikan data transaksi yang telah diposting dapat ditampilkan oleh modul pencatatan dan pelaporan.

| Test Case | Pemeriksaan | Actual Result | Status |
|---|---|---|---|
| TC-011 | General Ledger setelah jurnal diposting. | Transaksi dari posted journal muncul pada account terkait. | Pass |
| TC-012 | Trial Balance setelah jurnal diposting. | Total debit dan kredit memiliki nilai yang sama. | Pass |
| TC-013 | Profit and Loss pada periode dengan posted journal. | Pendapatan, beban, dan hasil laba atau rugi ditampilkan sesuai posted journal. | Pass |
| TC-014 | Balance Sheet pada periode dengan posted journal. | Aset, liabilitas, dan ekuitas ditampilkan berdasarkan posted journal dan laporan berada dalam kondisi balance. | Pass |

### 5.4 Journal Posting dengan Audit Logs

**Tujuan:** Memastikan aktivitas posting jurnal terhubung dengan pencatatan aktivitas pada Audit Logs.

- **Expected Result:** Aktivitas posting tercatat menggunakan action `POST`.
- **Actual Result awal:** Aktivitas tercatat menggunakan action `UPDATE`.
- **Test Case:** TC-017.
- **Defect:** BUG-003.
- **Perbaikan:** Nilai action pada pemanggilan `AuditLog::record()` diubah dari `UPDATE` menjadi `POST`.
- **Hasil retest:** Aktivitas Journal Posting berhasil tercatat menggunakan action `POST`; status defect Closed.

### 5.5 Authentication dan RBAC pada General Journal

**Tujuan:** Memastikan integrasi proses Authentication dengan kontrol akses fitur General Journal.

- TC-015 memeriksa bahwa pengguna dengan permission yang sesuai dapat mengakses fitur; hasil awal Pass.
- TC-016 memeriksa akses Auditor terhadap General Journal Draft. Pada pengujian awal, Auditor tidak dapat melihat Draft sesuai kebutuhan yang ditetapkan dalam Test Case; defect BUG-001 ditemukan.
- Setelah perbaikan, TC-016 dijalankan kembali dan dinyatakan Pass pada Bug Management.

## 6. Tools dan Evidence

| Tool / Dokumen | Peran dalam pengujian | Evidence atau referensi |
|---|---|---|
| Manual Test Execution | Menjalankan dan mencatat alur antarfitur FAMS. | [Test Execution Report](../05-test-execution/test-execution-report.md) |
| Cypress | Mengotomatisasi beberapa alur end-to-end Authentication, General Journal, dan RBAC. | [Journal Test](../08-automation-testing/tests/cypress/e2e/journal.cy.js), [RBAC Test](../08-automation-testing/tests/cypress/e2e/rbac.cy.js) |
| Screenshot Evidence | Mendukung hasil aktual tiap Test Case. | [Test Execution Screenshots](../05-test-execution/screenshots/) |
| Bug Management | Mencatat defect dan hasil retesting setelah perbaikan. | [Bug Report](../06-bug-management/bug-report.md) |

Repository mencatat enam automated test Cypress yang seluruhnya berstatus Pass. Namun, dokumentasi tidak menunjukkan adanya suite atau laporan terpisah yang secara khusus diberi nama Integration Test. Oleh karena itu, bagian ini menjelaskan alur integrasi yang diverifikasi melalui Test Case manual dan beberapa skenario end-to-end yang tersedia, bukan mengklaim adanya eksekusi suite Integration Testing tersendiri.

## 7. Hasil Pengujian dan Temuan

Test Execution Report mencatat hasil awal 18 Test Case sebagai berikut:

| Status awal | Jumlah |
|---|---:|
| Pass | 15 |
| Fail | 3 |
| Blocked | 0 |
| Not Executed | 0 |
| **Total** | **18** |

Tiga defect awal yang berkaitan dengan alur atau interaksi fitur adalah:

- BUG-001 (TC-016): akses Auditor terhadap General Journal Draft.
- BUG-002 (TC-018): pemilihan account sub-parent sebagai parent pada Chart of Accounts.
- BUG-003 (TC-017): pencatatan aktivitas Journal Posting pada Audit Logs.

Bug Management mencatat bahwa ketiga defect telah diperbaiki. TC-016, TC-018, dan TC-017 berhasil melewati retest dan seluruh defect berstatus Closed.

## 8. Kesimpulan

Integration Testing pada FAMS berfokus pada hubungan antarfitur dalam alur akuntansi, mulai dari penggunaan Chart of Accounts dan Accounting Period untuk membuat jurnal, validasi debit-kredit, Journal Posting, hingga penyajian transaksi pada General Ledger dan laporan keuangan. Integrasi dengan Audit Logs dan kontrol akses pengguna juga diperiksa.

Hasil Test Execution menunjukkan bahwa sebagian besar alur yang diuji berjalan sesuai harapan. Tiga defect ditemukan pada eksekusi awal dan menurut Bug Management seluruhnya telah diperbaiki serta berhasil melewati retesting. Pengujian ini membantu memastikan bahwa keluaran dari satu proses dapat digunakan dengan benar oleh proses atau modul berikutnya.

## 9. Referensi Internal

- [Application Overview](../01-object-under-test/application-overview.md)
- [Feature List](../01-object-under-test/feature-list.csv)
- [Test Plan](../03-test-plan/test-plan.md)
- [Test Scenarios](../04-test-design/test-scenarios.md)
- [Test Cases](../04-test-design/test-cases.md)
- [Test Execution Report](../05-test-execution/test-execution-report.md)
- [Bug Report](../06-bug-management/bug-report.md)
- [Cypress Journal Test](../08-automation-testing/tests/cypress/e2e/journal.cy.js)
- [Cypress RBAC Test](../08-automation-testing/tests/cypress/e2e/rbac.cy.js)
