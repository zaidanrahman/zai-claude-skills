---
name: "karosel-sbv"
description: "Bikin karosel IG 10 slide (3:4) untuk @suksesbarengvincent sesuai SOP baku: topik, riset, copy, slide anime hook, blur, watermark, zip. Panggil dengan /karosel-sbv."
---

# Karosel IG Sukses Bareng Vincent

Dipanggil saat Zaidan bilang "karosel-sbv", "bikin karosel SBV", atau minta karosel baru untuk @suksesbarengvincent (tulis handle tanpa titik). Output: 10 slide, 1080x1440 (3:4).

## Langkah pertama (wajib)
Baca dokumen di project "Sukses Bareng Vincent" sebelum mengerjakan apa pun. Jangan mengandalkan ingatan.
1. `claude/SOP Karosel SBV - aturan baku (topik sampai slide terakhir).md` (alur, desain, slide 1-10, pengecekan)
2. `claude/SOP Karosel SBV - tambahan (variasi hook, before story, slide 2).md` (menimpa SOP utama bila bertentangan)
3. `claude/SOP Caption Karosel SBV + caption Jangan masuk YouTube 2027.md`
4. `claude/Karosel YPP 2027 - link, fakta, gaya & caption.md`
5. Skrip render di project: `SBV render - karosel tanpa tampil (slide 1 hook / slide 2-8, skia-canvas).js` dan `SBV render - center + bio (python).py` sebagai titik awal.

## Alur kerja
1. Kalau topik belum disebut, tawarkan 4 topik (AskUserQuestion) lalu tunggu pilihan.
2. Riset dari sumber resmi, hitung ulang angka, catat sumber untuk Zaidan (bukan di slide).
3. Tulis naskah per slide, gaya conversational/storytelling lo-gua, tiap slide bisa berdiri sendiri. Kirim naskah dulu, tunggu persetujuan sebelum desain.
4. Bikin slide: 1 hook anime (ChatGPT lewat Chrome, variasi pose "more absurd photoshoot angle" atau "candid"), 2 bukti/before-sekarang, 3-7 poin dengan nomor inline di judul, 8 rekap, 9 Bio (11.png dari Notion), 10 CTA hitam.
5. Tampilkan semua slide inline dulu (SendUserFile display render). Revisi sampai Zaidan bilang oke.
6. Setelah disetujui kirim SATU file zip (`sbv-karosel-<slug>-10-slide.zip`, isi `sbv-karosel-<slug>-NN.png`).
7. Buat caption sesuai SOP caption (tidak mengulang isi karosel).
8. Simpan aturan atau keputusan baru ke project bila diminta.

## Aturan keras (selalu)
- **Blur rapi**: semua nama channel, foto/avatar channel, wajah orang selain Vincent, dan wajah istri Vincent. Judul video YouTube juga di-blur. Foto profil Vincent (jas abu-abu) dipakai utuh, tidak di-zoom atau di-crop.
- **Watermark wajib** pada setiap screenshot penghasilan/hasil/angka (YT Studio, AdSense, dll): teks tipis `@SUKSESBARENGVINCENT`, putih sekitar 16% (atau abu 20% di latar terang), miring, mengikuti postingan terakhir. Screenshot hasil tidak boleh di-crop sampai kehilangan konteks.
- Aset Vincent: Dropbox stok (link privat, lihat project Sukses Bareng Vincent) dan "Footage JOURNEY" untuk foto before. Cara ambil gambar Dropbox ada di SOP tambahan.
- Tidak ada klaim hasil dengan jangka waktu. Klaim income hanya boleh di organik dan harus diberi tahu ke Zaidan bahwa tidak untuk ads.
- Desain: bg #F5F5F5, aksen #de0f3f, Inter, teks isi #1a1a1a, blok ditengahkan vertikal, tanpa baris yatim, wajah tidak tertutup teks.
- Jangan reproduksi teks artikel; tulis ulang dengan kata sendiri.
- Selalu kirim file ke komputer dalam satu zip, bukan file satuan.