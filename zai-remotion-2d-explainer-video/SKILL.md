---
name: "zai-remotion-2d-explainer-video"
description: "Bangun video explainer 2D vertikal 9:16 di Remotion dari script + voice over, dengan brand/design system dan video referensi sebagai input (bukan hardcoded). Cue terkunci ke kata, kamera, SFX."
---

# Remotion 2D Explainer Video (9:16)

Pipeline untuk mengubah script pendek (40-85 detik) dan voice over menjadi animasi 2D vertikal 1080x1920: satu karakter, dunia yang dilalui kamera, cue terkunci ke kata, dan SFX. Brand, gaya, dan referensi TIDAK ditanam di skill ini: semuanya dikumpulkan di langkah Intake dan disimpan sebagai `theme` + `reference sheet` untuk proyek itu.

## 0. Gaya baku, hemat token: pakai template Sumur dulu
Gaya baku untuk video berikutnya (keputusan pengguna 2026-10-31) adalah **"Keluar dari Sumur 2D v2"**, tersimpan sebagai `zai-2d-explainer-template-sumur-v1.zip` (cek file terlampir, folder terhubung, atau proyek video sebelumnya). Tiga bagian yang dipertahankan: (1) karakter sederhana dan bersih dari `character.tsx` Sumur (hanya wajah dan telapak tangan terlihat), BUKAN karakter berlapis IK dari template Kamar/Telepon/Obrolan; (2) satu dunia vertikal tinggi dengan kamera berupa `viewBox` yang bergerak (`camY`, daftar zoom `SC`), bukan potongan antar ruangan; (3) ritme potongan dan teks Sumur: beat pendek terikat kata narasi, teks kecil, caption sekitar 30% dari bawah, properti yang membawa pesan (papan, toples, koin, bar) alih-alih kartu teks. **Audio baku: voice over + SFX saja, tanpa musik latar** (`MUSIC = false`); pasang musik hanya bila pengguna meminta.
Jika template ada, JANGAN menulis ulang karakter, kamera, efek, caption, atau daftar SFX. Salin ke folder kerja, `npm i`, lalu ubah hanya: `src/theme` (jika brand berubah), `src/audio_meta.json` + `public/vo.mp3`, daftar cue di `src/timing.ts`, koreografi pose dan daftar kamera di `Composition.tsx`, label dan SFX per cue. Dunia (sumur, tangga, gunung, sungai, dll.) diganti hanya bila metafora topik baru; bangun dengan pola properti yang sama. Template lama (Kamar/Telepon/Obrolan, karakter berlapis dengan beberapa ruangan) hanya dipakai bila pengguna memintanya. Jika template tidak ada, bangun dari nol (bagian 3-6) mengikuti gaya Sumur, lalu kemas hasilnya sebagai zip template dan serahkan ke pengguna untuk disimpan.
Aturan hemat lain: satu contact sheet kecil (scale 0.2-0.3) per putaran dan hanya untuk shot yang berubah; render penuh sekali; pantau render dengan sedikit panggilan (sleep panjang), bukan polling rapat; jangan mengulang intake yang sudah ada di memori.

## 1. Intake (selesaikan sebelum menulis kode)

Kumpulkan input berikut. Cari dulu di tempat yang sudah ada (memori pengguna, file proyek, link yang diberikan); tanyakan HANYA yang benar-benar kosong, lewat pertanyaan pilihan singkat.

### A. Brand identity / design system
Sumber yang diterima: file/folder (DESIGN.md, tokens json/css), link (Claude Design, Figma, website, akun sosial), token yang ditempel, atau catatan brand di memori. Ekstrak ke tema proyek:
- **Warna per peran**: latar, tinta/teks, aksen, highlight, warna karakter utama dan sekunder, warna bahaya/netral.
- **Tipografi**: font, bobot judul/label/caption, aturan spasi huruf.
- **Karakter & visual boundary**: siapa yang boleh digambar, pakaian, bagian tubuh yang boleh terlihat (contoh jenis aturan: "hanya wajah dan telapak tangan"), gaya wajah (berekspresi penuh / minimal). Tokoh lain (mis. suami) tidak digambar bila brand melarang; cukup tersirat lewat benda.
- **Larangan**: elemen yang tidak boleh ada (mis. sticker/playful, emoji, logo pihak lain), jenis klaim yang dilarang (hasil, angka karangan).
- **Tone & bahasa**: bahasa konten, nada, istilah merek.
- **Aturan teks**: posisi dan ukuran label/caption, kepadatan teks (mis. kecil dan secukupnya), posisi karakter di layar.
- **CTA & caption**: contoh caption akun sebelumnya (struktur, emoji, hashtag, handle).
Jika ada brand yang belum final, pakai token yang sudah pasti, tandai yang belum, dan jadikan file tema satu-satunya tempat yang diganti nanti. Tidak ada nilai brand yang boleh ditulis langsung di komponen.

### B. Video referensi (opsional tapi sangat disarankan)
Terima link (Instagram/TikTok/YouTube) atau file, bisa lebih dari satu. Bedah dengan sampling frame (seek video di browser + screenshot, atau ffmpeg untuk file) lalu tulis **reference sheet**: struktur hook-isi-penutup, durasi per beat, jenis shot dan framing, gerak kamera, gaya karakter/ilustrasi, kepadatan dan gaya teks, caption, ritme potongan, nuansa SFX/musik, dan alasan mengapa efektif. Jika link tidak bisa dibuka, minta deskripsi atau screen recording; jangan menebak. Gunakan referensi untuk STRUKTUR dan TEKNIK saja: jangan menyalin karakter, ilustrasi, aset, atau teks spesifiknya.

### C. Script dan audio
Dua kondisi: (1) audio sudah ada -> pakai apa adanya, kunci semua timing ke kata; (2) belum ada -> tulis script (jalankan `zai-video-script-virality`), lalu generate SATU take voice over lewat konektor ElevenLabs (creative_generate_speech, eleven_v4, generations_count 1) dan transkrip timestamp per kata (creative_add_flow_asset_node + creative_transcribe_audio, eleven_scribe_v1). Ambil audio otomatis: creative_get_generations / creative_get_flow_run_status mengembalikan URL storage.googleapis.com (berlaku sekitar 2 jam); unduh dengan curl ke `public/vo.mp3`. Jika unduhan diblokir (403/proxy), jelaskan pembatasan akses jaringan dan minta pengguna mengizinkan domain itu atau melampirkan file; jangan mencari jalan lain. Jangan generate berulang (kredit). Jangan pernah memakai atau menyimpan API key yang ditempel di chat; sarankan pengguna mencabutnya.
**Bila transkripsi kena batas permintaan (429)**: tunggu 60 detik dan coba satu kali; bila masih 429, berhenti (jangan menekan) dan beri pengguna pilihan. Cadangan tanpa jaringan: hitung timing kata sendiri dari jeda audio (`ffmpeg silencedetect`, noise -38dB, d 0.12) dan script pasti: bobot per suku kata, snap batas kalimat/frasa ke jeda terdekat (maks 0.8 s), distribusi kata proporsional di antara jangkar. Titik awal kalimat akurat; kata di tengah kalimat bisa meleset sekitar 0,3 detik, jadi kunci cue ke awal kalimat bila bisa, dan katakan batas akurasi ini ke pengguna. Model transkripsi lokal biasanya tidak bisa diunduh (host model diblokir); jangan mencari jalan lain.
Narasi Indonesia berjalan sekitar 2 kata per detik dengan jeda (160 kata sekitar 80 detik); beri tahu pengguna durasi sebenarnya setelah suara jadi.

### D. Dunia/metafora
Tentukan metafora visual tunggal yang konsisten dengan topik (mis. sumur, tangga, jalan, gunung), karakter, dan satu aksi dunia per langkah script. Bila script berupa satu adegan berkelanjutan (mis. dapur ke sofa), pertahankan satu dunia dan gerakkan kamera di dalamnya.

## 2. Visual direction plan (teks, sebelum build)
Tulis ringkas dan minta persetujuan: konsep, gaya (turunan dari tema dan reference sheet), karakter, dunia + kamera, tabel beat (waktu, narasi, visual/aksi, kamera, SFX), aturan teks, suara, risiko dan keputusan terbuka. Untuk video pertama dengan gaya baru, bangun klip pendek (beat pertama) dan minta penilaian rasa gerak sebelum membangun sisanya; dengan template yang sudah disetujui, langsung bangun penuh.

## 3. Setup Remotion
- `npx create-video@latest --yes --blank --no-tailwind .`, `npm i`, `npx remotion add @remotion/media` (atau salin template).
- Audio: `<Audio>` dari `@remotion/media` di dalam `<Sequence from>`. SFX di `public/sfx`, timestamp kata di `src/audio_meta.json`. Musik hanya bila diminta (flag `MUSIC`).
- Lingkungan cloud: tidak ada chrome-headless-shell terunduh -> `--browser-executable` ke Chromium Playwright (`/opt/pw-browsers/chromium-*/chrome-linux64/chrome`). `--concurrency` tidak boleh melebihi jumlah core (2). Render penuh ~12-15 menit: jalankan dengan nohup di background lalu cek dengan sleep panjang. Jika suatu host diblokir, unduh aset lewat npm atau minta pengguna melampirkan.
- Output ke `/mnt/user-data/outputs/`, kirim dengan SendUserFile; cek `ffprobe` (resolusi, durasi, audio).

## 4. Cue terkunci ke kata (`src/timing.ts`)
```ts
const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, "");
function TA(word, after) { for (const w of WORDS) { const t = +(VO_START + w.start).toFixed(3); if (t > after + 0.01 && norm(w.text).startsWith(norm(word))) return t; } throw new Error(`cue "${word}" not found`); }
let cur = -1; const C = w => (cur = TA(w, cur));
export const cue = { a: C("kata1"), b: C("kata2") /* STRICT narration order */ };
```
Semua animasi dan SFX memakai `cue.x`. Error dari TA = script berubah, perbarui cue. Hindari prefix yang cocok di tempat lain (mis. "langkah" di "tiga langkah": pakai "pertama/kedua/ketiga"). Teks kata di audio_meta menyimpan tanda baca (caption memecah di tanda baca dan maks 4 kata).

## 5. Arsitektur adegan
- Gaya Sumur: satu dunia vertikal tinggi dengan `viewBox` bergerak; karakter dari `character.tsx`; properti yang membawa pesan. Bila topik butuh beberapa lokasi, tetap pakai pola yang sama dan cross-dissolve ~0.4 s, bukan template karakter berlapis kecuali diminta.
- Setiap langkah = aksi dunia (objek bergerak, berubah), bukan kartu teks. Papan/kertas di pangkuan atau meja boleh membawa kutipan dan tabel kecil.
- Teks properti dan label dijaga cukup besar lewat zoom; label kecil di atas (hindari menabrak kepala), caption sekitar 30% dari bawah, jangan menutupi aksi atau papan. Karakter sebagai focal point.
- Kualitas visual: gradien, bayangan lembut, berkas cahaya dan glow, debu, grain overlay, vignette. Animasi hanya dengan `useCurrentFrame` + `interpolate`/`Easing` (tanpa CSS transition). Beri jarak antar label agar tidak bertumpuk.

## 6. Sound design
SFX saja (tanpa musik latar kecuali diminta): sintesis sendiri (Python numpy/scipy + ffmpeg ke mp3 di `public/sfx`) atau pakai pustaka di template: whoosh, splash, thud, koin, ketukan, goresan pena, ding, rumble, klik, creak, stamp dll. sesuai aksi. Suara dasar halus (mis. detak jam) boleh sebagai SFX berulang volume sangat rendah. Mix awal: VO 1, SFX 0.15-0.6. Tempatkan SFX pada `cue` yang sama. Tanpa musik, jeda bisa terasa sunyi: sampaikan jujur bila belum didengar.

## 7. Verifikasi
`npx tsc --noEmit`; stills dengan `npx remotion still <id> out.png --frame=N --scale=0.3` di titik-titik cue, gabung jadi satu contact sheet lalu lihat. Cek terhadap tema (batasan penampilan karakter, palet, posisi teks/caption), tidak ada teks bertumpuk, label tidak menutup kepala, papan tidak ditabrak caption, zoom tidak memotong aksi penting. Setelah render: ffprobe (1080x1920, durasi, aac) dan ambil 3 frame dari MP4. Katakan jujur bila belum menonton/mendengar video penuh dan sebutkan kelemahan yang terlihat.

## 8. Iterasi
Urutan perbaikan berdampak: (1) zoom/cut ke objek besar, (2) teks properti lebih besar, (3) SFX, (4) akting karakter (pose kunci, gerak sekunder), (5) detail dunia/cahaya. Jeda panjang di voice over dapat dirapatkan dengan memotong jeda pada rekaman yang sama (tanpa rekam ulang dan tanpa mempercepat): potong di pusat jeda yang lebih panjang dari 0.30 s menjadi 0.26 s dengan fade 8 ms di tempat, lalu geser ulang timestamp kata; biasanya hanya memangkas 2-3 detik, sampaikan itu. Tanyakan dulu karena durasi berubah.

## 9. Deliverables
MP4 final (1080x1920, H.264/AAC), caption sosial mengikuti contoh akun di tema (tidak mengulang isi video, satu CTA yang sama dengan ajakan di video, handle dan hashtag dari brand), template zip yang diperbarui, dan ringkasan satu-dua kalimat tentang hasil serta kelemahan yang tersisa.