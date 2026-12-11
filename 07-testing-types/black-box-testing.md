# Black Box Testing

## Tujuan

Black Box Testing dilakukan untuk memverifikasi fungsi **Financial Accounting Management System (FAMS)** berdasarkan input dan output tanpa menjadikan implementasi source code sebagai dasar penentuan hasil pengujian.

Pengujian dilakukan secara manual melalui antarmuka aplikasi dengan membandingkan **Expected Result** dan **Actual Result** berdasarkan Test Case yang telah dirancang.

## Penerapan

Black Box Testing pada FAMS menggunakan lima teknik pengujian yang disesuaikan dengan karakteristik fitur dan business rules aplikasi.

| Teknik Pengujian | Penerapan | Test Case |
|---|---|---|
| Equivalence Partitioning | Menguji kelompok input valid dan invalid pada Authentication, Chart of Accounts, Accounting Period, dan Journal Balance Validation. | TC-001 sampai TC-006, TC-008, TC-009 |
| Boundary Value Analysis | Menguji batas minimum dua Journal Entry Lines menggunakan 1, 2, dan 3 baris transaksi. | BVA-001 sampai BVA-003 |
| Decision Table Testing | Menguji kombinasi permission, status jurnal, dan keseimbangan debit/kredit dalam proses Journal Posting. | DT-001 sampai DT-004 |
| State Transition Testing | Memverifikasi perubahan status Journal Entry dari Draft menjadi Posted. | TC-010 |
| Use Case Testing | Memverifikasi alur pembuatan jurnal, posting, General Ledger, dan laporan keuangan. | TC-007, TC-010 sampai TC-014 |

### Teknik Pengujian Tambahan

**Boundary Value Analysis** diterapkan pada aturan minimal dua baris Journal Entry:

- BVA-001: Satu baris transaksi ditolak.
- BVA-002: Dua baris transaksi valid diterima.
- BVA-003: Tiga baris transaksi valid diterima.

**Decision Table Testing** diterapkan pada keputusan Journal Posting:

- DT-001: Authorized, Draft, Balanced → Posting berhasil.
- DT-002: Authorized, Draft, Unbalanced → Posting ditolak.
- DT-003: Unauthorized, Draft, Balanced → Posting ditolak.
- DT-004: Authorized, Posted, Balanced → Posting ulang ditolak.

Kedua teknik tersebut merupakan pengujian tambahan yang dicatat terpisah dari 18 Manual Test Case utama.

## Hasil Pengujian

Hasil awal pelaksanaan 18 Manual Test Case:

| Status | Jumlah |
|---|---:|
| Pass | 15 |
| Fail | 3 |
| **Total** | **18** |

Tiga defect ditemukan pada TC-016, TC-017, dan TC-018. Setelah perbaikan dan retesting, seluruh Test Case utama menghasilkan status **Pass**.

Hasil pengujian teknik tambahan:

| Teknik | Total | Pass | Fail |
|---|---:|---:|---:|
| Boundary Value Analysis | 3 | 3 | 0 |
| Decision Table Testing | 4 | 4 | 0 |
| **Total** | **7** | **7** | **0** |

Seluruh **7 skenario tambahan menghasilkan status Pass**.

## Referensi

- [Test Plan](../03-test-plan/test-plan.md)
- [Test Cases](../04-test-design/test-cases.md)
- [Test Execution Report](../05-test-execution/test-execution-report.md)
- [Additional Test Execution](../05-test-execution/additional-test-execution.md)
- [Bug Report](../06-bug-management/bug-report.md)