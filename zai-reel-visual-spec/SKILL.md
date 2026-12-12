---
name: "zai-reel-visual-spec"
description: "Susun spesifikasi visual reel edukasi 9:16 dari script, referensi, dan design system, lalu generate dengan Remotion/HyperFrames + audio ElevenLabs. Tanya semua input dulu."
---

# Spesifikasi Visual dan Generate Reel Edukasi (9:16)

Skill ini mengubah tiga input menjadi spesifikasi eksekusi visual, lalu menghasilkan videonya: script, video referensi (struktur, tata letak, ritme), dan brand identity atau design system (identitas, larangan). Tidak ada gaya, warna, font, karakter, atau brand yang tertanam di skill ini. Semua nilai identitas datang dari input pengguna.

Alur: intake → spesifikasi → persetujuan → audio → generate video → verifikasi → serah.

## 0. Gerbang intake (sebelum membuat apa pun)

Sebelum menulis spesifikasi, dokumen, storyboard, gambar, audio, atau kode, selesaikan intake. Jangan menebak, dan jangan memakai contoh di skill ini sebagai identitas.

1. **Cari yang sudah ada dulu:** memori pengguna, file terlampir, folder proyek, link di percakapan. Tampilkan temuan sebagai "yang sudah saya punya" dan minta konfirmasi.
2. **Cek tool yang tersedia** (lihat bagian 6 dan 7): renderer (Remotion atau HyperFrames) dan ElevenLabs. Laporkan hasil cek sebagai bagian intake.
3. **Tanyakan semua yang masih kosong dalam satu ronde.** Pakai AskUserQuestion untuk pilihan (maks 4 pertanyaan per panggilan, panggilan berurutan tanpa pekerjaan di antaranya). Materi bebas seperti script dan link diminta lewat pesan teks.
4. **Jangan lanjut** sebelum item WAJIB di bawah terjawab. Item bukan-wajib yang kosong dicatat sebagai "memakai bawaan" di spesifikasi.
5. Bila sesi berjalan tanpa pengguna (terjadwal atau ditinggal), siapkan yang aman, tulis daftar input yang kurang, lalu berhenti. Jangan mengisi sendiri, dan jangan menghabiskan kredit generate.

### Daftar input

| # | Input | Status | Yang ditanyakan |
| --- | --- | --- | --- |
| 1 | Script atau naskah | WAJIB | Tempel, file, atau minta ditulis (bila ditulis, jalankan skill `zai-video-script-virality` lebih dulu). Bahasa dan durasi target |
| 2 | Topik, tujuan, audiens | WAJIB | Pesan inti, siapa penonton, CTA, akun dan platform tujuan |
| 3 | Sumber klaim | WAJIB bila ada fakta | URL atau nama sumber tiap klaim; apakah topiknya sensitif (kesehatan, keuangan) |
| 4 | Brand identity atau design system | WAJIB | Sumber (file, link, token, memori), warna per peran, font, karakter dan batas tampilan, larangan elemen, tone dan bahasa, tag brand atau logo, gaya caption |
| 5 | Video referensi | Sangat disarankan | 1–3 link atau file; bagian yang ditiru (struktur, tata letak, komponen, ritme, dunia) dan bagian yang tidak boleh ditiru |
| 6 | Audio | WAJIB | Sudah punya voice-over (file), mau digenerate dengan ElevenLabs, atau pakai audio lain. Bila ElevenLabs: gaya suara, bahasa, atau voice pilihan |
| 7 | Renderer | WAJIB | Remotion atau HyperFrames; bila pengguna tidak punya preferensi, rekomendasikan berdasarkan tool yang terpasang |
| 8 | Output yang diinginkan | WAJIB | Spesifikasi saja, storyboard, atau sampai video jadi; format dokumen |
| 9 | Batasan lain | Bila ada | Deadline, jumlah varian, hal yang harus dihindari |

Bila pengguna tidak punya brand kit, berhenti dan minta mereka menyediakan atau menetapkannya. Jangan membuat identitas sendiri. Bila tidak ada referensi, pakai nilai bawaan di bagian 3 dan nyatakan itu di spesifikasi.

## 1. Input A: profil referensi

Isi satu profil per video referensi. Jika referensi milik akun lain, tiru strukturnya (zona, hierarki, komponen, ritme), bukan karakter, logo, nama, atau ilustrasi spesifiknya.

Cara mengekstrak lewat browser:

1. Ambil frame tiap 2–4 detik. Setelah seek, tunggu render; frame yang berulang berarti seek belum merender, ulangi.
2. Ukur posisi dan ukuran sebagai persen kanvas, lalu konversi ke piksel 1080×1920.
3. Ambil warna dominan di area teks, wadah, dan latar (bukan satu piksel).
4. Catat tiap scene: durasi, kicker, headline, objek utama, komponen, teks caption.
5. Tulis hanya yang terlihat. Nama font, durasi tepat, audio, dan motion tidak bisa dipastikan dari frame diam: tandai sebagai dugaan.

Bidang profil: sumber; zona; tipografi (peran, ukuran, gaya, jumlah baris); caption (wadah, mode, sorot, posisi); komponen; struktur scene (jumlah, durasi, hook, CTA); dunia (setting, zona kamera, properti, gaya gambar); peran warna (hex terukur); karakter; motion; kekuatan bukti (berapa video yang menunjukkan pola ini).

## 2. Input B: brand kit

Brand kit adalah satu-satunya sumber identitas. Impor dari design system yang ada, jangan salin ulang.

Bidang: nama dan tag brand; warna dan pemetaannya ke peran; tipografi; bentuk (radius, outline, bayangan); karakter dan batas penampilan (kulit, pakaian, ekspresi); komponen yang dilarang; preferensi teks di layar dan caption; bahasa dan nada; struktur caption posting; format.

Prioritas bila bertabrakan:

1. Larangan di brand kit mengalahkan semua aturan lain, termasuk WAJIB di bawah.
2. Identitas (warna, font, karakter) diambil dari brand kit, bukan dari referensi.
3. Struktur (zona, hierarki, komponen, ritme) diambil dari referensi; yang kosong diisi aturan di bagian 3.
4. Bila warna brand tidak cukup membedakan peran (mis. mitos vs fakta), cari pembeda lain (bentuk label, ikon, posisi). Jangan menambah warna di luar brand kit tanpa persetujuan.
5. Catat tiap konflik dan keputusannya di spesifikasi.

## 3. Aturan universal

Label: WAJIB (dilanggar = gagal), SARAN (default kuat), BAWAAN (nilai awal; diganti Input A bila diisi). Angka piksel untuk kanvas 1080×1920.

### Kanvas dan teks

- Rasio 9:16. WAJIB.
- Margin kiri-kanan ≈ 58 px (BAWAAN). Kicker ≈ 10% dari atas, headline ≈ 13% (BAWAAN). Kartu bukti 19–28% tinggi (BAWAAN). Objek utama 35–65% tinggi (SARAN).
- Caption ≈ 30–32% dari bawah. WAJIB posisi sekitar 30% dari bawah; tidak boleh menutup objek utama.
- 28% bawah tanpa elemen penting (UI platform). WAJIB. Jaga ≈ 120 px sisi kanan bebas di bawah 55% tinggi (SARAN).
- Teks atas tiga lapis: kicker (≤ 4 kata, label topik scene), headline (satu baris, ≤ 35 karakter), 1–2 kata kunci diberi penekanan. WAJIB. Headline menamai poin; caption mengikuti narasi; keduanya tidak boleh kalimat yang sama.
- Caption butuh kontras kuat di latar apa pun (wadah gelap + teks terang, atau sebaliknya). WAJIB. Mode (per kata atau per frasa), ukuran, dan kepadatan mengikuti brand kit.
- Ukuran teks terkecil ≈ 20 px; jangan menaruh informasi penting di teks sekecil itu. SARAN.

### Dari naskah ke scene

1. Satu klaim atau kalimat = satu scene. Tiap scene: kicker + headline baru, satu objek utama, paling banyak satu komponen bukti. WAJIB.
2. Durasi scene 3–6 detik, total 30–60 detik. BAWAAN; scene dengan kutipan boleh sampai ≈ 12 detik.
3. Urutan: hook → taruhan (mitos atau masalah) → bukti berotoritas → penjelasan sebab → angka inti → solusi → ajakan komentar. SARAN.
4. Buka dengan close-up, tutup dengan wide shot yang menampilkan semua objek dunia dan menjadi latar CTA. SARAN.
5. Hook di 2 detik pertama, dan headline = hook. Tipe: pertanyaan dua kubu, bantahan, angka mengejutkan.

### Peta jenis isi ke komponen

| Jenis isi scene | Komponen |
| --- | --- |
| Mitos atau klaim yang diuji | Label pill (warna peran mitos) + objek atau karakter kecil yang mempersonifikasikan mitos |
| Pernyataan otoritas | Kartu kutipan: jabatan, satu kalimat kutipan, nama · media (bulan tahun) |
| Angka tunggal | Objek fisik yang terisi atau terhitung (tabung ukur, timbangan, tumpukan) + angka yang menghitung naik |
| Angka vs batas | Kartu data dengan bar dan baris hitungan; hitungan sendiri diberi label |
| Langkah atau saran | Checklist 2–4 baris, baris aktif tegas, sisanya pudar |
| Sebab-akibat | Satu objek berubah keadaan + label penunjuk |
| Cerita atau pengalaman | Satu karakter di satu setting, caption sebagai suara karakter (belum teruji) |
| Pilihan atau CTA | Wide shot dengan dua kubu berlabel di dua sisi |

Visual peragaan yang mirip data wajib diberi badge "ILUSTRASI". Setiap klaim fakta wajib membawa nama sumber, media, dan waktu di layar.

### Dunia visual, karakter, warna, motion

- Satu dunia per video. WAJIB. Pilih objek paling konkret dari topik, ruang tempat objek itu wajar berada, 6–8 properti (minimal dua bisa jadi komponen bukti), dan 3–4 zona kamera. Perpindahan scene = geser kamera antar zona, bukan ganti latar.
- Topik abstrak: ubah dulu jadi objek fisik (tagihan, timbangan, jalan bercabang). Belum teruji.
- Paling banyak satu karakter per scene; fungsinya pemandu atau personifikasi mitos; tidak menutup caption. Batas tampilan mengikuti brand kit.
- Warna dipakai sebagai peran, bukan hex: mitos atau perhatian, fakta atau solusi, angka atau batas, sorot, teks dan wadah. Warna satu peran tidak boleh dipakai untuk peran lain di video yang sama. WAJIB. Hex diambil dari brand kit.
- Selalu ada gerak kecil; angka menghitung bersamaan dengan objek yang terisi; komponen masuk bergantian dengan teks atas; transisi scene berupa gerak kamera. SARAN.

### Anti-pattern (video dianggap gagal)

- Headline dan caption berisi kalimat yang sama.
- Lebih dari satu komponen bukti dalam satu scene.
- Lebih dari dua kata berpenekanan di satu headline.
- Caption menutup objek utama, atau elemen penting masuk 28% bawah.
- Latar berganti tiap scene.
- Angka tanpa sumber, atau hitungan sendiri tanpa label.
- Peragaan tanpa badge ILUSTRASI padahal terlihat seperti data.
- Identitas (warna, font, karakter) diambil dari referensi, bukan dari brand kit.

## 4. Format spesifikasi (output tahap 1)

Buat satu dokumen berisi:

1. Ringkasan input: sumber tiap input, dan input yang dipakai sebagai bawaan.
2. Token: zona (px), tipografi, peran warna (dari Input B), caption.
3. Dunia: setting, properti, zona kamera, dan alasan pilihannya.
4. Tabel scene: nomor, perkiraan detik, kicker → headline, kalimat naskah, objek utama, komponen bukti, teks sumber di layar.
5. Konflik A vs B dan keputusannya.
6. Renderer dan sumber audio yang dipilih.
7. Hasil checklist QC.

**Gerbang persetujuan:** tampilkan spesifikasi dan minta persetujuan pengguna sebelum audio atau video digenerate. Generate memakai kredit dan waktu; jangan memulainya sebelum ada "ya" yang jelas.

## 5. Urutan generate

1. Audio dulu (bagian 7), karena durasi tiap scene dan cue kata harus mengikuti suara.
2. Ambil timestamp tingkat kata dari audio (transkripsi audio, atau yang disediakan skill renderer). Perbarui durasi scene di spesifikasi agar sesuai.
3. Generate video dengan renderer terpilih (bagian 6), mengikuti spesifikasi. Seluruh nilai identitas dibaca dari satu berkas tema; tidak ada nilai brand yang ditulis langsung di komponen.
4. Verifikasi (bagian 8), lalu serahkan.

## 6. Renderer: Remotion atau HyperFrames

Pakai salah satu. Cek dulu skill yang tersedia sebelum bertanya soal instalasi.

| Renderer | Skill yang dicari | Bila tidak ada |
| --- | --- | --- |
| Remotion | Skill `remotion` (best-practices, create, captions, render) dan `zai-remotion-2d-explainer-video` | Jangan membangun dari nol. Arahkan pengguna memasang skill Remotion dari katalog plugin atau dokumentasi Remotion, lalu lanjutkan setelah terpasang. Tawarkan lewat SearchPlugins dan SuggestPluginInstall bila tersedia |
| HyperFrames | Skill `hyperframe-pro` (beats, voice, footage) atau perintah `/hyperframes` | Arahkan pengguna memasangnya dengan `npx skills add heygen-com/hyperframes`, lalu lanjutkan setelah terpasang |

Aturan:

- Bila keduanya ada, rekomendasikan yang lebih cocok: Remotion untuk kontrol kode penuh atas komponen dan tema, HyperFrames untuk komposisi HTML yang cepat diiterasi. Pengguna yang memutuskan.
- Bila keduanya tidak ada, hentikan tahap generate, serahkan spesifikasi yang sudah disetujui, dan jelaskan langkah instalasi di atas. Jangan mengganti dengan alat lain tanpa persetujuan.
- Serahkan spesifikasi ke skill renderer sebagai input; jangan mengulang intake yang sudah selesai.

## 7. Audio: ElevenLabs

Bila pengguna belum punya voice-over, generate dengan ElevenLabs.

1. **Cek koneksi.** Cari tool ElevenLabs (generate speech, list voices, transcribe). Bila tidak ada atau gagal terhubung, minta pengguna menghubungkan konektor ElevenLabs (tawarkan lewat SuggestConnectors bila tersedia), atau minta mereka menyediakan audio lain (file voice-over yang direkam atau digenerate di tempat lain). Jangan lanjut tanpa salah satunya, dan jangan membuat audio lewat jalan lain tanpa persetujuan.
2. **Pilih suara.** Ambil voice dari daftar voice milik akun, atau dari pengguna. Pilih yang sesuai gaya dan bahasa yang diminta saat intake. Jangan mengarang voice id; sebut voice yang dipilih.
3. **Teks yang dibacakan** adalah naskah yang sudah disetujui, persis. Ubah angka dan singkatan ke bentuk yang diucapkan sesuai bahasa (mis. "1.400 mg" jadi cara baca yang wajar) tanpa mengubah makna.
4. **Satu kali generate** untuk satu take penuh. Generate memakai kredit: jangan mengulang panggilan generate untuk mencoba lagi. Bila hasil kurang, tanyakan perubahan ke pengguna lebih dulu.
5. **Simpan** hasil audio dan timestamp kata sebagai input tahap generate. Bila audio dari pengguna, transkripsikan untuk mendapat timestamp.

Musik latar dan SFX bersifat opsional; tanyakan di intake bila relevan, dan pastikan sumbernya boleh dipakai.

## 8. Verifikasi dan serah

Sebelum menyerahkan, cek hasil render terhadap spesifikasi:

- Ambil frame tiap scene dari video jadi dan bandingkan dengan zona, hierarki teks, caption, dan peran warna di spesifikasi.
- Putar atau periksa sinkronisasi cue kata ke audio pada minimal tiga titik (awal, tengah, akhir).
- Jalankan checklist QC di bawah. Laporkan yang gagal dan perbaiki sebelum menyerahkan.
- Serahkan: file video, spesifikasi akhir, daftar input yang dipakai sebagai bawaan, dan renderer plus sumber audio yang dipakai.

### Checklist QC

- 9:16; objek utama di 35–65% tinggi; 28% bawah kosong.
- Satu dunia, satu ide, dan satu komponen bukti per scene.
- Kicker + headline berganti tiap scene; headline satu baris; penekanan maksimal dua kata.
- Headline dan caption tidak berisi kalimat yang sama.
- Setiap klaim punya nama, media, dan waktu sumber di layar; hitungan sendiri diberi label.
- Peragaan memakai badge ILUSTRASI.
- Peran warna konsisten; semua warna, font, dan karakter berasal dari brand kit.
- Caption tidak menutup objek utama dan terbaca di ponsel.
- Pembuka close-up, penutup wide shot, CTA berupa pilihan.
- Suara dan cue kata sinkron; teks yang dibacakan sama dengan naskah yang disetujui.
- Semua larangan brand kit terpenuhi.