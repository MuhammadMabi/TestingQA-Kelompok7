# Performance Testing

## Tujuan

Performance Testing dilakukan untuk mengevaluasi **response time, throughput, error rate, dan kestabilan Financial Accounting Management System (FAMS)** ketika menerima beberapa request secara bersamaan.

Pengujian dilakukan menggunakan **Apache JMeter 5.6.3** terhadap deployment FAMS dengan beban ringan. Pengujian ini bertujuan mengamati respons aplikasi pada skenario yang ditentukan dan tidak digunakan sebagai stress testing atau pengukuran kapasitas maksimum server.

## Penerapan

### Tool dan Environment

| Informasi | Keterangan |
|---|---|
| Tool | Apache JMeter 5.6.3 |
| Application | Financial Accounting Management System |
| Environment | Deployment / Hosting |
| Target | [https://fams.dinamika-si.com](https://fams.dinamika-si.com) |
| Protocol | HTTPS |
| Virtual Users | 10 |
| Ramp-Up | 10 detik |
| Iteration | 1 |

### Test Scenario

| ID | Target | Method | Virtual Users | Ramp-Up |
|---|---|---|---:|---:|
| PT-001 | Login Page (`/login`) | GET | 10 | 10 detik |
| PT-002 | Application Root (`/`) | GET | 10 | 10 detik |

Setiap virtual user mengakses kedua endpoint sehingga total request yang dieksekusi sebanyak **20 samples**.

Metrics yang diamati meliputi:

- Average Response Time
- Minimum Response Time
- Maximum Response Time
- Error Rate
- Throughput

Test plan yang digunakan tersedia pada [../08-automation-testing/tests/performance/fams-performance.jmx](../08-automation-testing/tests/performance/fams-performance.jmx).

## Hasil Pengujian

| Scenario | Samples | Average | Min | Max | Error Rate | Throughput |
|---|---:|---:|---:|---:|---:|---:|
| PT-001 - Login Page | 10 | 433 ms | 176 ms | 1.509 ms | 0.00% | 1.1/sec |
| PT-002 - Application Root | 10 | 713 ms | 208 ms | 4.861 ms | 0.00% | 57.4/min |
| **Total** | **20** | **573 ms** | **176 ms** | **4.861 ms** | **0.00%** | **1.6/sec** |

Seluruh **20 samples berhasil diproses tanpa error** dengan Error Rate sebesar **0.00%**.

Rata-rata response time keseluruhan adalah **573 ms**. Login Page memiliki rata-rata **433 ms**, sedangkan Application Root memiliki rata-rata **713 ms**.

Maximum response time tertinggi sebesar **4.861 ms** tercatat pada Application Root. Hal tersebut menunjukkan terdapat request tertentu yang membutuhkan waktu lebih lama dibandingkan rata-rata, tetapi seluruh request tetap berhasil diproses.

Berdasarkan skenario performance test ringan yang dilakukan, deployment FAMS menunjukkan respons yang stabil pada beban **10 virtual users**. Hasil ini hanya berlaku pada konfigurasi dan environment pengujian yang digunakan.

## Referensi

- [../03-test-plan/test-plan.md](../03-test-plan/test-plan.md)
- [./non-functional-testing.md](./non-functional-testing.md)
- [../08-automation-testing/tests/performance/fams-performance.jmx](../08-automation-testing/tests/performance/fams-performance.jmx)
- [../08-automation-testing/tests/performance/screenshots/jmeter-summary.png](../08-automation-testing/tests/performance/screenshots/jmeter-summary.png)
- [../08-automation-testing/README.md](../08-automation-testing/README.md)