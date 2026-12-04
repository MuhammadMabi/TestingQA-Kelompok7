# Non-Functional Testing

## Tujuan

Non-Functional Testing dilakukan untuk mengevaluasi aspek kualitas **Financial Accounting Management System (FAMS)** di luar fungsi bisnis utama aplikasi.

Pada project FAMS, pengujian non-functional difokuskan pada **Performance Testing** dan **Security Testing** untuk mengevaluasi performa aplikasi serta mekanisme keamanan dan kontrol akses.

## Penerapan

Non-Functional Testing diterapkan melalui:

| Jenis Pengujian | Fokus | Detail |
|---|---|---|
| Performance Testing | Response time, throughput, error rate, dan kestabilan aplikasi. | [Performance Testing](./performance-testing.md) |
| Security Testing | Authentication, Authorization, RBAC, Route Protection, dan Permission Validation. | [Security Testing](./security-testing.md) |

Performance Testing dilakukan menggunakan **Apache JMeter 5.6.3**, sedangkan Security Testing dilakukan melalui pengujian Authentication dan Authorization berdasarkan role dan permission pengguna.

## Hasil Pengujian

Hasil Performance Testing menunjukkan bahwa seluruh **20 samples** berhasil diproses dengan **Error Rate 0.00%** dan rata-rata response time sebesar **573 ms**.

Security Testing terdiri dari **4 Security Test Scenario** dan seluruhnya menghasilkan status **Pass**.

Berdasarkan ruang lingkup pengujian tersebut, aspek performance dan security yang diuji telah menghasilkan hasil sesuai dengan kriteria pengujian yang ditetapkan.

Non-Functional Testing ini tidak mencakup stress testing berskala besar, penetration testing, atau vulnerability assessment menyeluruh.

## Referensi

- [./performance-testing.md](./performance-testing.md)
- [./security-testing.md](./security-testing.md)
- [../03-test-plan/test-plan.md](../03-test-plan/test-plan.md)
- [../08-automation-testing/README.md](../08-automation-testing/README.md)