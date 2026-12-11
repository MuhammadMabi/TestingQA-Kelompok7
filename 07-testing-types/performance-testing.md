# Performance Testing

## Tujuan

Performance Testing dilakukan untuk mengevaluasi **response time, throughput, error rate, dan kestabilan Financial Accounting Management System (FAMS)** ketika menerima beberapa request secara bersamaan.

Pengujian menggunakan Apache JMeter 5.6.3 terhadap deployment FAMS untuk mengamati performa aplikasi pada beban ringan.

## Penerapan

Performance Testing menggunakan metode **Lightweight Load Testing**, yaitu memberikan sejumlah request melalui virtual users untuk mengukur respons aplikasi pada beban pengujian yang ditentukan.

### Tool dan Environment

| Informasi | Keterangan |
|---|---|
| Tool | Apache JMeter 5.6.3 |
| Application | Financial Accounting Management System |
| Environment | Deployment / Hosting |
| Target | [Website FAMS](https://fams.dinamika-si.com) |
| Protocol | HTTPS |
| Virtual Users | 10 |
| Ramp-Up | 10 detik |
| Iteration | 1 |

### Test Scenario

| Test ID | Endpoint | Method | Virtual Users |
|---|---|---|---:|
| PT-001 | Login Page (`/login`) | GET | 10 |
| PT-002 | Application Root (`/`) | GET | 10 |

Setiap virtual user mengakses kedua endpoint sehingga total pengujian menghasilkan **20 HTTP samples**.

Metrics yang diamati meliputi:

- Average Response Time
- Minimum Response Time
- Maximum Response Time
- Error Rate
- Throughput

Metode ini digunakan untuk mengamati performa aplikasi pada beban ringan dan tidak mencakup Stress Testing maupun Spike Testing.

## Hasil Pengujian

| Scenario | Samples | Average | Min | Max | Error Rate | Throughput |
|---|---:|---:|---:|---:|---:|---:|
| PT-001 - Login Page | 10 | 433 ms | 176 ms | 1.509 ms | 0.00% | 1.1/sec |
| PT-002 - Application Root | 10 | 713 ms | 208 ms | 4.861 ms | 0.00% | 57.4/min |
| **Total** | **20** | **573 ms** | **176 ms** | **4.861 ms** | **0.00%** | **1.6/sec** |

Seluruh **20 samples berhasil diproses tanpa error** dengan Error Rate sebesar **0.00%**.

Rata-rata response time keseluruhan adalah **573 ms**. Maximum response time tertinggi sebesar **4.861 ms** tercatat pada Application Root.

Hasil tersebut menunjukkan bahwa deployment FAMS berhasil menangani beban ringan pada skenario pengujian yang dilakukan.

Pengujian ini tidak digunakan sebagai ukuran kapasitas maksimum server atau jaminan performa pada beban yang lebih tinggi.

## Referensi

- [Test Plan](../03-test-plan/test-plan.md)
- [Non-Functional Testing](./non-functional-testing.md)
- [Additional Test Execution](../05-test-execution/additional-test-execution.md)
- [JMeter Test Plan](../08-automation-testing/tests/performance/fams-performance.jmx)
- [JMeter Summary Report](../08-automation-testing/tests/performance/screenshots/jmeter-summary.png)
- [Automation Testing](../08-automation-testing/README.md)