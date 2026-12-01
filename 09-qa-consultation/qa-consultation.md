# QA Professional Consultation & Interview

## Informasi Wawancara

| Informasi | Keterangan |
|---|---|
| Tanggal Wawancara | 1 Desember 2026 |
| Metode Wawancara | Online - Microsoft Teams |
| Pewawancara | Kelompok 7 |
| Durasi | ±20 menit |
| Topik | Penerapan Software Testing & Quality Assurance pada Website dan Aplikasi |

## Profil Narasumber

| Informasi | Keterangan |
|---|---|
| Nama | Ade Firmansyah |
| Posisi Saat Ini | Functional Consulting Manager |
| Bidang | Information Technology / Software Implementation |
| Spesialisasi | Business Application dan Enterprise Resource Planning |
| Pengalaman Profesional | ±13 tahun |
| Pengalaman Sebelumnya | Functional Consultant |
| Keterkaitan dengan Testing & QA | Functional Testing, Integration Testing, System Testing, UAT, Regression Testing, Defect Management, Retesting, dan Go-Live Validation |

## Latar Belakang Narasumber

Narasumber merupakan profesional di bidang implementasi software dengan pengalaman sekitar **13 tahun di dunia IT**, terutama pada bidang functional consulting dan implementasi sistem ERP.

Saat ini narasumber memiliki tanggung jawab pada level consulting management dan sebelumnya memiliki pengalaman sebagai Functional Consultant.

Dalam proyek implementasi software, pengalaman tersebut berkaitan dengan validasi kebutuhan bisnis, penyusunan skenario pengujian, functional testing, integration testing, User Acceptance Testing (UAT), regression testing, defect management, retesting, serta validasi kesiapan sistem sebelum deployment atau go-live.

## Tujuan Wawancara

Wawancara bertujuan untuk:

- Memahami penerapan Software Testing dan QA dalam proyek nyata.
- Mengetahui tahapan testing dari development hingga production.
- Mengetahui jenis testing yang digunakan berdasarkan kebutuhan proyek.
- Memahami penyusunan Test Scenario dan Test Case.
- Mengetahui tools yang digunakan untuk testing, bug tracking, version control, dan CI/CD.
- Memahami proses penanganan defect dari pelaporan hingga closure.
- Mendapatkan best practice yang dapat diterapkan pada pengujian Financial Accounting Management System (FAMS).

---

# Hasil Wawancara

## 1. Peran Software Testing dan Quality Assurance

**Pertanyaan:**  
Berdasarkan pengalaman Anda, seberapa penting Software Testing dan Quality Assurance untuk menjaga kualitas website atau aplikasi sebelum digunakan oleh pengguna?

**Jawaban Narasumber:**

Software Testing dan Quality Assurance merupakan bagian yang **sangat penting dalam Software Development Life Cycle (SDLC)**.

Testing diperlukan untuk memastikan software, website, maupun sistem yang dikembangkan telah sesuai dengan requirement yang diminta oleh client. Testing juga membantu mengurangi risiko ketika sistem digunakan.

Sistem yang dirilis tanpa pengujian memadai dapat memiliki bug yang berdampak langsung terhadap proses bisnis client. Kondisi tersebut tidak hanya memengaruhi operasional, tetapi juga dapat menurunkan tingkat kepercayaan dan kredibilitas pihak yang melakukan implementasi.

**Poin Penting:**

- Testing merupakan bagian penting dari SDLC.
- Sistem perlu diverifikasi terhadap requirement client.
- Testing membantu mengurangi risiko bug saat penggunaan.
- Bug dapat memberikan dampak terhadap proses bisnis.
- Kualitas software berpengaruh terhadap kepercayaan client.

---

## 2. Tahapan Testing hingga Production

**Pertanyaan:**  
Bagaimana tahapan testing yang biasanya dilakukan, mulai dari fitur selesai dikembangkan sampai dinyatakan layak digunakan atau masuk ke production?

**Jawaban Narasumber:**

Setelah proses development selesai, developer biasanya menginformasikan kepada tim QA bahwa fitur telah siap diuji.

Sebelum pengujian dilakukan, QA perlu memiliki **Test Planning dan Test Design**. Di dalamnya terdapat scope pengujian, Test Scenario, Test Case, dan Expected Result.

Setelah skenario dan Test Case disusun, testing dijalankan dan Actual Result dibandingkan dengan Expected Result.

Jika hasil sesuai, Test Case dapat dinyatakan **Pass**. Jika tidak sesuai, perbedaan tersebut dicatat sebagai defect dengan informasi mengenai Test Case terkait, Expected Result, Actual Result, serta tindakan perbaikan yang diperlukan.

Defect kemudian diteruskan kepada tim development untuk diperbaiki. Setelah perbaikan selesai, QA melakukan **retesting**.

Proses tersebut dilakukan sampai Test Case menghasilkan hasil sesuai Expected Result dan dapat dinyatakan selesai atau closed.

**Poin Penting:**

- Development selesai sebelum fitur diserahkan ke QA.
- QA menentukan scope pengujian.
- Test Planning dan Test Design disiapkan sebelum eksekusi.
- Test Scenario memiliki Test Case dan Expected Result.
- Actual Result dibandingkan dengan Expected Result.
- Hasil yang tidak sesuai dicatat sebagai defect.
- Setelah defect diperbaiki dilakukan retesting.
- Testing selesai ketika Test Case yang ditentukan dapat dinyatakan Pass.

---

## 3. Jenis Testing yang Digunakan

**Pertanyaan:**  
Jenis testing apa yang paling penting dilakukan pada sebuah website atau aplikasi, seperti Functional Testing, Integration Testing, System Testing, UAT, dan Regression Testing? Mengapa?

**Jawaban Narasumber:**

Setiap jenis testing memiliki tujuan yang berbeda sehingga penggunaannya disesuaikan dengan kondisi dan requirement proyek.

**Functional Testing** digunakan untuk memastikan fitur bekerja sesuai dengan fungsi yang diharapkan.

**Integration Testing** digunakan untuk memastikan suatu proses atau data dapat terhubung dengan modul maupun tabel lainnya. Sebagai contoh, perubahan atau penambahan master data perlu diverifikasi dampaknya terhadap data lain yang memiliki relasi.

**System Testing** digunakan untuk menguji alur sistem secara end-to-end dari proses awal hingga akhir.

**User Acceptance Testing (UAT)** biasanya dilakukan bersama user berdasarkan skenario proses bisnis yang digunakan dalam pekerjaan sehari-hari. Jika hasil pengujian telah sesuai requirement, dapat dilakukan approval atau sign-off sebagai bagian dari kesiapan sistem menuju go-live.

**Regression Testing** dilakukan ketika terdapat perubahan, patch, penambahan fitur, atau perbaikan. Tujuannya memastikan perubahan pada satu bagian tidak memberikan dampak negatif terhadap fungsi lain yang sebelumnya berjalan.

Tidak ada satu jenis testing yang selalu paling penting. Jenis testing dipilih berdasarkan objektif, kondisi, dan requirement proyek.

**Poin Penting:**

- Setiap testing memiliki objektif yang berbeda.
- Functional Testing memverifikasi fungsi.
- Integration Testing memverifikasi hubungan antarbagian sistem.
- System Testing menguji proses end-to-end.
- UAT dilakukan bersama user berdasarkan proses bisnis.
- Regression Testing diperlukan setelah perubahan atau perbaikan.
- Pemilihan testing menyesuaikan requirement proyek.

---

## 4. Penyusunan Test Scenario dan Test Case

**Pertanyaan:**  
Bagaimana cara menyusun Test Scenario dan Test Case yang baik agar fitur utama website atau aplikasi dapat diuji secara efektif?

**Jawaban Narasumber:**

Penyusunan Test Scenario harus dimulai dari pemahaman terhadap **requirement**. Tim QA perlu mengetahui kebutuhan dari setiap fitur yang akan dirilis dan alasan mengapa fitur tersebut dibutuhkan.

Test Scenario menggambarkan objektif atau proses yang ingin divalidasi. Scope juga harus ditentukan dengan jelas agar pengujian tidak berkembang ke luar kebutuhan yang sebenarnya.

Setelah Test Scenario ditentukan, Test Case dibuat sebagai langkah pengujian yang lebih detail.

Dalam satu Test Scenario dapat terdapat beberapa Test Case dengan penggunaan modul, data, maupun kondisi yang berbeda.

Setiap Test Case perlu memiliki Expected Result sehingga tester dapat menentukan apakah hasil aktual sesuai dengan kebutuhan.

**Poin Penting:**

- QA harus memahami requirement sebelum membuat test.
- Test Scenario berorientasi pada objektif pengujian.
- Scope harus ditentukan dengan jelas.
- Test Case merupakan penjabaran detail dari Test Scenario.
- Satu Test Scenario dapat memiliki beberapa Test Case.
- Expected Result harus ditentukan dengan jelas.
- Test Case perlu merepresentasikan proses yang benar-benar digunakan.

---

## 5. Tools Testing dan CI/CD

**Pertanyaan:**  
Tools apa yang biasa digunakan untuk mengelola Test Case, mencatat bug, melakukan testing, version control, serta mendukung proses CI/CD?

**Jawaban Narasumber:**

Pemilihan tools dapat berbeda pada setiap perusahaan.

Tools yang sering digunakan narasumber adalah **Jira** dan **Azure DevOps**.

Jira digunakan untuk mendukung kolaborasi dalam tim, mengelola issue atau ticket, memantau progress pekerjaan, dan mengetahui status pekerjaan masing-masing anggota tim.

Azure DevOps juga dapat digunakan untuk pengelolaan pekerjaan serta mendukung version control dan aktivitas development.

Pemilihan tools pada akhirnya menyesuaikan standar, kebutuhan, dan lingkungan kerja masing-masing perusahaan.

**Poin Penting:**

- Tools menyesuaikan kebutuhan perusahaan.
- Jira digunakan untuk collaboration dan issue tracking.
- Status defect dan pekerjaan dapat dipantau melalui ticket.
- Azure DevOps dapat digunakan untuk pengelolaan pekerjaan dan version control.
- Tidak terdapat satu tool yang wajib digunakan pada seluruh proyek.

---

## 6. Alur Penanganan Bug

**Pertanyaan:**  
Ketika ditemukan bug atau hasil testing tidak sesuai dengan Expected Result, bagaimana alur penanganannya mulai dari pelaporan, perbaikan, retesting, hingga bug dinyatakan selesai?

**Jawaban Narasumber:**

Defect yang ditemukan biasanya memiliki ID dan dikaitkan dengan Test Case yang menghasilkan masalah tersebut.

QA membandingkan Actual Result dengan Expected Result. Jika terdapat ketidaksesuaian, defect dicatat melalui sistem pencatatan seperti Jira dengan membuat ticket.

Bug Report perlu menjelaskan Test Case atau scenario terkait, alur yang menyebabkan masalah, Expected Result, Actual Result, dan data yang dibutuhkan untuk melakukan reproduksi.

Pengujian biasanya memiliki environment tersendiri seperti development atau sandbox. QA menyiapkan sample data agar developer dapat mereproduksi masalah.

Evidence seperti screenshot atau screen recording juga dapat disertakan agar proses identifikasi defect lebih mudah.

Setelah informasi diberikan, developer melakukan assessment dan perbaikan. Setelah perbaikan selesai dan status ticket diperbarui, QA melakukan **retesting**.

Defect dapat dinyatakan selesai setelah hasil retesting sesuai dengan Expected Result.

**Poin Penting:**

- Defect memiliki ID dan traceability terhadap Test Case.
- Expected Result dibandingkan dengan Actual Result.
- Defect dapat dicatat melalui Jira ticket.
- Steps to reproduce dan sample data perlu tersedia.
- Screenshot atau recording dapat digunakan sebagai evidence.
- Developer melakukan assessment dan fixing.
- QA melakukan retesting setelah perbaikan.
- Defect dapat ditutup setelah retesting berhasil.

---

## 7. Tantangan dan Best Practice

**Pertanyaan:**  
Berdasarkan pengalaman Anda, apa kesalahan yang sering terjadi dalam proses testing dan apa best practice yang direkomendasikan untuk menjaga kualitas website atau aplikasi?

**Jawaban Narasumber:**

Beberapa masalah yang sering terjadi dalam testing berasal dari **requirement dan scope yang tidak dipahami secara komprehensif**.

Jika requirement atau cara penggunaan sistem oleh client tidak digali secara jelas, tester dapat menggunakan asumsi ketika menyusun Test Case. Akibatnya, proses yang diuji dapat berbeda dengan proses yang sebenarnya digunakan oleh user.

Permasalahan lain adalah keterbatasan waktu. Jika development mengalami keterlambatan sementara deadline production tetap sama, periode testing menjadi semakin pendek. Kondisi tersebut dapat menyebabkan Test Case tidak disusun atau dijalankan secara lengkap.

Testing yang belum selesai sebaiknya tidak dipaksakan untuk masuk production karena defect yang belum ditemukan dapat menjadi masalah dengan severity tinggi dan mengganggu penggunaan sistem.

Selain requirement, scope, dan timeline, komunikasi juga menjadi faktor penting. Informasi yang tidak tersampaikan dengan jelas antara client, Project Manager, developer, functional team, dan QA dapat menghasilkan perbedaan pemahaman.

**Poin Penting:**

- Tester harus memahami requirement secara menyeluruh.
- Hindari menyusun pengujian berdasarkan asumsi.
- Scope pengujian harus jelas.
- Test Case harus merepresentasikan penggunaan aktual user.
- Waktu testing harus diperhitungkan dalam project timeline.
- Fitur sebaiknya tidak dirilis sebelum testing yang diperlukan selesai.
- Bug perlu dinilai berdasarkan severity dan impact.
- Komunikasi antar client, PM, developer, functional, dan QA harus jelas.

---

# Ringkasan Alur Testing

Berdasarkan hasil wawancara, alur Software Testing & QA secara umum dapat dirangkum sebagai berikut:

1. **Business Requirement**
2. **Development atau Configuration**
3. **Test Planning dan Test Design**
4. **Functional Testing**
5. **Integration atau System Testing**
6. **Bug Reporting**
7. **Bug Fixing**
8. **Retesting**
9. **User Acceptance Testing**
10. **Regression Testing**
11. **Approval / Sign-Off**
12. **Deployment / Go-Live**

Tahapan dapat menyesuaikan jenis proyek, requirement, dan proses yang diterapkan oleh masing-masing organisasi.

# Analisis dan Keterkaitan dengan FAMS

Hasil wawancara memiliki keterkaitan yang cukup kuat dengan proses pengujian **Financial Accounting Management System (FAMS)**.

| Hasil Wawancara | Implementasi pada FAMS |
|---|---|
| Testing dimulai dari requirement dan scope yang jelas. | FAMS memiliki Test Plan, Test Scenario, Test Case, Test Data, dan Requirements Traceability Matrix. |
| Actual Result dibandingkan dengan Expected Result. | 18 Test Case FAMS memiliki Expected dan Actual Result pada Test Execution Report. |
| Defect harus memiliki ID dan traceability terhadap Test Case. | BUG-001, BUG-002, dan BUG-003 terhubung dengan TC-016, TC-018, dan TC-017. |
| Defect membutuhkan Expected Result, Actual Result, evidence, dan langkah reproduksi. | Bug Management FAMS mencatat root cause, evidence before/after, perbaikan, dan retesting. |
| Setelah fixing dilakukan retesting. | Ketiga defect FAMS dijalankan kembali dan seluruhnya menghasilkan status Pass. |
| Regression Testing diperlukan setelah perubahan. | Regression Testing dilakukan pada fungsi terkait setelah ketiga defect diperbaiki. |
| Testing perlu menggunakan environment tersendiri. | Pengujian utama FAMS dilakukan pada local development environment menggunakan data testing. |
| Automation membantu skenario yang berulang. | FAMS menggunakan Cypress untuk End-to-End Testing dan PHPUnit untuk Unit Testing. |
| Kualitas bukan hanya fungsi utama. | FAMS juga menggunakan Apache JMeter untuk Performance Testing serta pengujian Authentication dan Authorization. |

Terdapat satu perbedaan penting: **UAT dibahas sebagai praktik profesional dalam wawancara, tetapi tidak diklaim sebagai bagian dari pelaksanaan testing FAMS**, karena pengujian FAMS pada proyek akademik ini tidak melibatkan proses UAT formal dengan business user.

# Kesimpulan

Berdasarkan wawancara, Software Testing dan Quality Assurance merupakan bagian penting dari SDLC untuk memastikan sistem sesuai requirement dan mengurangi risiko defect ketika digunakan.

Testing yang efektif membutuhkan requirement dan scope yang jelas, Test Scenario dan Test Case yang terstruktur, Expected Result yang dapat diverifikasi, serta dokumentasi defect yang memiliki traceability dan evidence.

Proses QA juga tidak berhenti ketika defect diperbaiki. Retesting dan Regression Testing diperlukan untuk memastikan perbaikan berhasil dan tidak memberikan dampak terhadap fungsi lain.

Praktik tersebut memiliki keterkaitan langsung dengan pengujian FAMS, terutama pada Test Planning, Test Design, Test Execution, Bug Management, Retesting, Regression Testing, dan Automation Testing.

Wawancara juga menunjukkan bahwa kualitas pengujian sangat dipengaruhi oleh pemahaman requirement, kecukupan waktu testing, kejelasan scope, dan komunikasi antara seluruh pihak yang terlibat.

# Persetujuan Dokumentasi

Pada akhir wawancara, narasumber menyatakan bersedia apabila hasil jawaban wawancara digunakan dan diunggah pada repository publik untuk kepentingan tugas akademik karena materi yang dibahas bersifat general knowledge.

# Dokumentasi

Dokumentasi pendukung pelaksanaan wawancara terdiri dari:

| Dokumentasi | Keterangan |
|---|---|
| [./evidence/interview-teams.png](./evidence/interview-teams.png) | Tangkapan layar pelaksanaan wawancara melalui Microsoft Teams pada 1 Desember 2026. |
| [./transcript/interview-transcript.pdf](./transcript/interview-transcript.pdf) | Transkrip hasil wawancara Software Testing & Quality Assurance. |

Rekaman video wawancara disimpan sebagai dokumentasi internal dan tidak disertakan dalam public repository. Ringkasan jawaban narasumber telah disusun pada dokumen ini agar hasil wawancara lebih mudah dibaca dan dikaitkan dengan proses pengujian FAMS.

> Dokumentasi, transkrip, dan hasil wawancara digunakan untuk kepentingan akademik dan pembelajaran sesuai persetujuan narasumber.