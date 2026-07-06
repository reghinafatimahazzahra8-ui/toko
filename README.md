# 🌟 Reaz's Sweet Corner

> **Proyek Akhir Mata Kuliah:** KAIT II (Administrasi Bisnis)
> **Program Studi:** Administrasi Bisnis
> **Semester:** Genap 2025/2026
> **Identitas:** Reghina Fatimah Azzahra NIM 209250205 Kelas ABI 8
> ### 🌐 Live Website Links
* **Halaman Utama (Customer):** [Klik di Sini](https://reazsweetcorner.example.com/)
* **Halaman Login Admin:** [Klik di Sini](https://reazsweetcorner.example.com/admin_login.html)

---

📌 Deskripsi Proyek
Reaz's Sweet Corner adalah sebuah *prototype platform e-commerce* fungsional, responsif, dan profesional yang dikembangkan khusus untuk memenuhi tugas akhir mata kuliah KAIT II. Platform ini mengintegrasikan aspek teknis *front-end development* modern dengan strategi manajemen bisnis bakery, pastry, dan roti premium di era digital.

---

## 🛠️ Fitur Utama & Spesifikasi Teknis

### 1. Fitur Website (Client & Admin)
* **Responsive Layout:** Mengoptimalkan tampilan antarmuka di perangkat Mobile, Tablet, dan Desktop menggunakan CSS Media Queries, Flexbox, dan Grid.
* **Katalog & Detail Produk:** Menyajikan koleksi roti, pastry, kue, dan cemilan premium dengan visual yang menggugah serta informasi produk lengkap.
* **Sistem Keranjang Belanja:** Fitur *Add to Cart, Update Quantity*, dan *Remove* yang terintegrasi secara *real-time*.
* **Persistent Data Storage:** Penyimpanan keranjang belanja menggunakan `localStorage` browser sehingga data tidak hilang saat halaman dimuat ulang.
* **Sistem Checkout Mandiri:** Form pengisian data pengiriman lengkap dengan simulasi perhitungan total belanja otomatis.
* **Dashboard Admin Terintegrasi:** Halaman khusus bagi manajemen untuk mengelola daftar produk, memantau perubahan stok, dan melihat ringkasan pesanan masuk.

### 2. Struktur Folder Proyek
```text
📁 REAZ SWEET CORNER/
├── 📁 css/          -> Seluruh berkas styling (.css) termasuk admin_style.css
├── 📁 js/           -> Logika fungsional interaktif (.js) untuk keranjang & checkout
├── 📁 images/       -> Dokumentasi visual produk dan aset gambar pendukung
├── index.html       -> Halaman Utama / Katalog Produk
├── keranjang.html   -> Manajemen Keranjang Pengguna
├── checkout.html    -> Form Data Pengiriman & Simulasi Pembayaran
├── login.html       -> Pintu Masuk Autentikasi Pengguna
├── admin_login.html -> Pintu Masuk Admin
├── admin_dashboard.html -> Ringkasan Utama Panel Admin
├── admin_produk.html    -> Manajemen Katalog & Stok Produk
└── admin_pesanan.html   -> Laporan Riwayat Transaksi Masuk

3. Teknologi & Library yang Digunakan
HTML5 & CSS3 (Struktur & Desain Modern)

Vanilla JavaScript ES6+ (Logika Keranjang & LocalStorage)

Google Analytics Script (Dummy Integration): Tersemat di seluruh file HTML untuk simulasi pelacakan metrik bisnis.

💼 Dokumentasi Strategi Bisnis (Business Overview)
A. Value Proposition
"Sharing Joy in Every Bite with Warm, Artisanal Bakery Classics."

Kami memposisikan diri sebagai artisan bakery premium yang mengutamakan kesegaran bahan, kelembutan tekstur, dan pengalaman rasa istimewa untuk setiap gigitan, menjadikan setiap produk kami teman setia dalam momen perayaan maupun santai Anda.

B. Segmentasi Pasar & Target Konsumen
Geografis: Masyarakat urban kelas menengah ke atas yang berdomisili di area pemukiman dan perkantoran kota besar di Indonesia.

Demografis: Wanita dan pria (fokus utama usia 18–45 tahun), keluarga muda, mahasiswa, pekerja kantoran, serta individu yang gemar menikmati pastry atau mencari kue untuk kebutuhan hampers dan perayaan.

Psikografis: Individu dengan gaya hidup modern yang menghargai kualitas bahan baku (natural ingredients), estetika visual produk, serta kenyamanan layanan pesan-antar yang menjamin kesegaran produk sampai di tujuan.

C. Analisis Pasar & Keunggulan Kompetitif
Analisis Pasar: Industri bakery & pastry di Indonesia terus tumbuh pesat seiring dengan meningkatnya gaya hidup leisure dining. Konsumen kini sangat selektif dalam memilih produk roti dan kue yang tidak hanya enak, tetapi juga higienis, berkualitas tinggi, dan memiliki visual yang menarik.

Keunggulan Kompetitif: Berbeda dari bakery massal di supermarket, konsep "Atelier" kami menawarkan kurasi produk freshly baked yang dibuat dengan teknik handcrafted. Kami memberikan alur belanja yang ringkas, transparan mengenai komposisi bahan, serta layanan pengiriman yang menjaga suhu dan kualitas produk agar tetap prima saat tiba.

D. Revenue Stream & Strategi Harga
Revenue Stream: Penjualan langsung produk ritel (daily fresh baked goods seperti croissant, sourdough, cakes, dan roti klasik). Penyediaan paket eksklusif untuk kebutuhan perayaan (hampers, kue ulang tahun, dan catering acara khusus).

Strategi Harga: Menerapkan value-based pricing yang mencerminkan kualitas bahan premium, keahlian tangan (craftsmanship), serta pengalaman rasa yang autentik, namun tetap memberikan nilai kompetitif di pasar bakery premium.

F. Rencana Optimasi Data (Web Analytics)
Melalui skrip Google Analytics yang disematkan (G-DUMMY123), metrik utama yang akan dipantau secara berkala untuk keputusan bisnis adalah:

Conversion Rate (CR): Tolok ukur efektivitas halaman checkout dalam mengubah pengunjung menjadi pembeli resmi.

Bounce Rate: Mengidentifikasi tingkat ketertarikan visual konsumen terhadap halaman katalog utama.
Cart Abandonment Rate: Menilai hambatan psikologis konsumen (misal: kendala form atau ongkos kirim) yang membuat mereka batal membeli produk setelah memasukkannya ke keranjang.

🚀 Panduan Instalasi Lokal
Unduh repositori ini dalam bentuk file ZIP atau jalankan perintah git clone.

Pastikan susunan folder css/, js/, dan images/ berada dalam direktori yang sama.

Klik dua kali pada file index.html untuk menjalankan platform di Google Chrome atau browser pilihan Anda.

Selesai.
