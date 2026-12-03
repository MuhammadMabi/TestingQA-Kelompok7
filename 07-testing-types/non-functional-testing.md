# Non-Functional Testing

## Tujuan

Non-Functional Testing dilakukan untuk mengevaluasi aspek kualitas FAMS di luar fungsi bisnis utama aplikasi.

## Cakupan

Non-Functional Testing pada FAMS difokuskan pada:

| Pengujian | Fokus | Tool |
|---|---|---|
| Performance Testing | Response time, throughput, dan kestabilan aplikasi ketika menerima beberapa request secara bersamaan. | Apache JMeter 5.6.3 |
| Security Testing | Authentication, Authorization, Route Protection, dan pembatasan akses berdasarkan role dan permission. | Laravel, Spatie Permission, Cypress, dan Manual Testing |

## Performance Testing

Performance Testing dilakukan terhadap deployment FAMS pada [https://fams.dinamika-si.com](https://fams.dinamika-si.com).

Konfigurasi pengujian:

| Komponen | Nilai |
|---|---|
| Virtual Users | 10 |
| Ramp-Up | 10 detik |
| Iteration | 1 |
| Endpoint | Login Page dan Application Root |
| Total Samples | 20 |

Ringkasan hasil:

| Metric | Hasil |
|---|---:|
| Average Response Time | 573 ms |
| Minimum Response Time | 176 ms |
| Maximum Response Time | 4.861 ms |
| Error Rate | 0.00% |
| Throughput | 1.6 request/detik |

Seluruh **20 samples berhasil diproses tanpa error**.

Hasil tersebut hanya merepresentasikan performance test ringan pada skenario yang dijalankan dan tidak digunakan sebagai ukuran kapasitas maksimum server.

Detail tersedia pada [Performance Testing](./performance-testing.md).

Test plan dan evidence tersedia pada:

- [JMeter Test Plan](../08-automation-testing/tests/performance/fams-performance.jmx)
- [JMeter Summary Report](../08-automation-testing/tests/performance/screenshots/jmeter-summary.png)

## Security Testing

Security Testing difokuskan pada:

- Authentication pengguna.
- Penolakan credential tidak valid.
- Authorization berdasarkan role dan permission.
- Pembatasan Journal Posting.
- Route Protection.
- Permission Validation.

Sebanyak **3 dari 4 Security Test Scenario** telah dijalankan dengan hasil **Pass**, sedangkan 1 skenario masih berstatus **Not Executed**.

Detail tersedia pada [Security Testing](./security-testing.md).

## Kesimpulan

Performance Testing menunjukkan bahwa deployment FAMS berhasil memproses **20 samples dengan Error Rate 0.00%** dan rata-rata response time keseluruhan **573 ms**.

Security Testing menunjukkan bahwa mekanisme Authentication dan pembatasan action berdasarkan role dan permission berjalan sesuai Expected Result pada skenario yang telah dieksekusi.

Non-Functional Testing ini tidak mencakup stress testing berskala besar, penetration testing, atau vulnerability assessment menyeluruh.