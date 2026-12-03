# Performance Testing

## Tujuan

Performance Testing dilakukan untuk mengevaluasi response time dan kestabilan **Financial Accounting Management System (FAMS)** ketika menerima beberapa request secara bersamaan.

## Tool

Pengujian menggunakan **Apache JMeter 5.6.3** terhadap deployment FAMS.

| Informasi | Keterangan |
|---|---|
| Tool | Apache JMeter 5.6.3 |
| Jenis Pengujian | Performance Testing |
| Target | https://fams.dinamika-si.com |
| Virtual Users | 10 |
| Ramp-Up | 10 detik |
| Iteration | 1 |

## Test Scenario

| ID | Target | Method | Virtual Users | Ramp-Up |
|---|---|---|---:|---:|
| PT-001 | Login Page (`/login`) | GET | 10 | 10 detik |
| PT-002 | Application Root (`/`) | GET | 10 | 10 detik |

Setiap virtual user mengakses kedua endpoint sehingga total request yang dieksekusi sebanyak **20 samples**.

## Metrics

Metrics yang diamati meliputi:

- Average Response Time
- Minimum Response Time
- Maximum Response Time
- Standard Deviation
- Error Rate
- Throughput

## Test Environment

| Komponen | Keterangan |
|---|---|
| Application | Financial Accounting Management System |
| Environment | Deployment / Hosting |
| Target | https://fams.dinamika-si.com |
| Protocol | HTTPS |
| Tool | Apache JMeter 5.6.3 |
| Virtual Users | 10 |
| Test Plan | [../08-automation-testing/tests/performance/fams-performance.jmx](../08-automation-testing/tests/performance/fams-performance.jmx) |

Performance Testing dilakukan dengan beban ringan untuk mengevaluasi respons deployment aplikasi tanpa melakukan stress testing terhadap server.

## Hasil Pengujian

| Scenario | Samples | Average | Min | Max | Error Rate | Throughput |
|---|---:|---:|---:|---:|---:|---:|
| PT-001 - Login Page | 10 | 433 ms | 176 ms | 1.509 ms | 0.00% | 1.1/sec |
| PT-002 - Application Root | 10 | 713 ms | 208 ms | 4.861 ms | 0.00% | 57.4/min |
| **Total** | **20** | **573 ms** | **176 ms** | **4.861 ms** | **0.00%** | **1.6/sec** |

## Evidence

Evidence hasil Performance Testing tersedia pada:

- [../08-automation-testing/tests/performance/screenshots/jmeter-summary.png](../08-automation-testing/tests/performance/screenshots/jmeter-summary.png)
- [../08-automation-testing/tests/performance/fams-performance.jmx](../08-automation-testing/tests/performance/fams-performance.jmx)

## Analisis

Seluruh **20 request berhasil diproses tanpa error**, dengan Error Rate sebesar **0.00%**.

Rata-rata response time keseluruhan adalah **573 ms**. Login Page memiliki rata-rata response time **433 ms**, sedangkan Application Root memiliki rata-rata **713 ms**.

Maximum response time tertinggi tercatat sebesar **4.861 ms** pada Application Root. Nilai tersebut menunjukkan terdapat request tertentu yang membutuhkan waktu lebih lama dibandingkan rata-rata, meskipun keseluruhan request tetap berhasil diproses.

Performance Testing ini menggunakan beban ringan sebanyak **10 virtual users** sehingga hasil hanya merepresentasikan kondisi pada skenario pengujian yang dilakukan dan tidak digunakan sebagai ukuran kapasitas maksimum server.

## Kesimpulan

Berdasarkan Performance Testing menggunakan Apache JMeter, FAMS berhasil menangani **20 samples dari 10 virtual users tanpa error**.

Pengujian menghasilkan **Error Rate 0.00%** dan rata-rata response time keseluruhan sebesar **573 ms**.

Dengan demikian, FAMS menunjukkan hasil yang stabil pada skenario performance testing ringan yang dilakukan terhadap deployment aplikasi.