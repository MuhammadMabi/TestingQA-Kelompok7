
# Security Testing

## 1. Overview
Security Testing merupakan proses pengujian untuk memastikan bahwa sistem Financial Accounting Management System (FAMS) terlindungi dari akses yang tidak sah, kebocoran data, dan berbagai ancaman keamanan.

Pengujian ini bertujuan menjaga kerahasiaan, integritas, dan ketersediaan data keuangan yang dikelola oleh sistem.

## 2. Objectives
- Memastikan proses login berjalan dengan aman.
- Memastikan setiap pengguna hanya dapat mengakses fitur sesuai hak aksesnya.
- Mencegah pengguna yang tidak berwenang mengakses data keuangan.
- Memastikan sistem melakukan validasi terhadap input pengguna.
- Memastikan aktivitas penting pengguna tercatat dengan baik.

## 3. Scope of Testing
Pengujian keamanan dilakukan pada beberapa bagian berikut:
- Authentication: Menguji proses login dan logout.
- Authorization: Menguji pembatasan hak akses berdasarkan role pengguna.
- Input Validation: Menguji keamanan data yang dimasukkan pengguna.
- Session Management: Menguji pengelolaan sesi pengguna.
- Audit Log: Memastikan aktivitas penting tercatat dalam sistem.

## 4. Security Test Scenarios

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| ST-01 | Login menggunakan username dan password yang valid | Pengguna berhasil masuk |
| ST-02 | Login menggunakan password yang salah | Sistem menolak login |
| ST-03 | Pengguna tanpa izin mencoba mengakses fitur tertentu | Sistem menolak akses |
| ST-04 | Pengguna mencoba membuka halaman tanpa login | Sistem mengarahkan ke halaman login |
| ST-05 | Pengguna memasukkan karakter atau input tidak valid | Sistem melakukan validasi input |
| ST-06 | Pengguna melakukan logout | Sesi pengguna berakhir |
| ST-07 | Memeriksa aktivitas transaksi pada audit log | Aktivitas tercatat sesuai ketentuan |

## 5. Testing Method
Pengujian dilakukan menggunakan pendekatan black-box security testing dengan mencoba berbagai skenario akses, input, dan autentikasi dari sisi pengguna.

Pengujian juga dilakukan dengan memeriksa apakah sistem memberikan respons yang sesuai terhadap aktivitas yang berpotensi mengganggu keamanan.

## 6. Expected Results
- Sistem mampu melindungi akun pengguna.
- Hak akses berjalan sesuai role masing-masing.
- Data keuangan tidak dapat diakses oleh pengguna yang tidak berwenang.
- Sistem mampu menolak input yang tidak valid.
- Aktivitas penting dapat tercatat dalam audit log.

## 7. Conclusion
Security Testing membantu memastikan bahwa FAMS memiliki perlindungan yang memadai terhadap risiko keamanan. Dengan pengujian ini, diharapkan data keuangan dan informasi pengguna dapat terjaga dengan baik.
