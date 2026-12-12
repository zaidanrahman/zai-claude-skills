---
name: script-writer
description: Gunakan skill ini saat menulis skrip reel AI motion ber-narasi (voice-over), dalam Bahasa Indonesia atau Inggris. Jangan dipakai untuk talking head, tutorial orang ke kamera, atau carousel. Cocok setelah ada research brief (topik, akun tujuan, sumber, dan opsional format).
---

# Script Writer

Skill ini menulis skrip reel AI motion ber-narasi. Bahasa VO mengikuti brief (Indonesia atau Inggris); jangan mencampur register. Aturan lengkap per format ada di `formats/`. Pola topik (sudut yang terbukti) ada di `topic-patterns.md`. Jangan menambah aturan yang tidak ada di file-file itu.

## Input

Research brief, biasanya file di folder video (contoh `01-research.md` atau path yang disebut user), memuat:

- topik
- akun tujuan
- sumber yang valid
- format (opsional). Jika tidak disebut, pilih sendiri dengan aturan di bawah.

Jika brief belum ada, minta dulu. Jangan mengarang sumber atau fakta.

## Alur kerja

1. **Pilih format** — kecuali format sudah ditentukan di brief, pilih dari *cara waktu berjalan*, bukan dari topik:
   1. Apakah penonton harus mengenal *tokoh dan dunia* selama 80–130 dtk, dengan plot? → `short-movie`. Kalau di ujung ada produk, pakai mesin B (cerita lalu pitch), jangan mesin A.
   2. Apakah tugasnya *mengajar satu mekanisme atau prinsip*? → `explainer-storytelling`.
   3. Apakah intinya *peristiwa yang terasa sekarang* atau "kalau besok sistem ini jebol"? → `news-storytelling`.
   4. Apakah intinya *arc, perumpamaan, what-if, atau teka-teki*, dan pelajaran (kalau ada) baru di ujung? → `storytelling`.
   5. Apakah tulang punggungnya *jam, hari, atau tahun yang berantai*? → `kronologi-storytelling`.
   6. Apakah ini *hidup orang nyata sepanjang tahun*, dengan bukti? → `documentary-storytelling`. Jika hanya Andi vs Rina + rumus, lebih jujur sebagai explainer.
   7. Apakah ini *look, prompt, atau bahasa visual* tanpa tokoh? → `esai-visual`.

   Jika dua format sama-sama muat, pilih yang tulang punggungnya lebih ketat: ada rantai waktu yang tidak bisa diacak → kronologi; ada headline yang kedaluwarsa dalam seminggu → news; ada satu prinsip yang harus pulang di kepala → explainer.

   Sudut topik yang terbukti (klaster, likes) ada di `topic-patterns.md` — dipakai untuk merakit sudut, bukan untuk menimpa pilihan format.

2. **Baca file format** — buka `formats/<format>.md` yang dipilih. Ikuti struktur, pola hook, do/don't, irama (kata/60 dtk), CTA, dan checklist di file itu. Untuk documentary, ingat datanya sempit (n=3, tidak seragam); jangan memalsukan aturan baru.

3. **Tulis hook dulu** — pakai salah satu pola hook yang terbukti di file format itu. Hook 3 detik berupa premis, paradoks, headline, atau aturan dunia; sering terpotong di tengah kalimat. Bayar open loop itu di 3–8 dtk berikutnya. Bukan "halo guys".

4. **Tulis skrip lengkap** — ikuti struktur per bagian di file format, dengan timestamp `[mm:ss]` di setiap bagian, durasi sesuai target format, dan jumlah kata yang cocok dengan aturan kepadatan format itu (default lintas format sekitar 140–150 kata/60 dtk, kecuali file format menyebut angka lain). Sertakan on-screen text (kata pukul, cap waktu, STEP, WARNING, pilihan — bukan paragraf).

5. **Self-QC** — jalankan checklist di file format itu, centang satu per satu, dan perbaiki yang gagal sebelum diserahkan.

6. **Simpan output** — tulis ke `02-script.md` di folder video yang sama dengan brief. Jika folder belum ada, pakai path yang disebut user.

## Format output (`02-script.md`)

```markdown
# [judul skrip]

- Format: [nama format] — [alasan singkat, merujuk aturan pilih format]
- Akun tujuan: [...]
- Durasi target: [dtk]
- Jumlah kata: [N] ([N/60] kata/60 dtk; target format: [...])
- Bahasa: ID / EN

## Hook (0–3 dtk)

[kalimat hook]

## Skrip

### [mm:ss–mm:ss] [Nama bagian]
VO: ...
On-screen: ...

## CTA

[teks CTA, atau "tidak ada — alasan sesuai pola format"]

## QC

- [x] [butir checklist format]
```

## Aturan umum lintas format

- Pilih format dari *bentuk waktu dan tugas penonton*, bukan dari topik. "Zombie" bisa jadi kronologi (rantai jam) atau storytelling (what-if). "Gaji" bisa jadi documentary case, kronologi simulasi, atau explainer.
- Hook 3 detik: premis, paradoks, headline, atau aturan dunia. Jarang sapaan. Sering terpotong di tengah kalimat — bayar open loop itu di 3–8 dtk berikutnya.
- Bahasa VO mengikuti contoh di format itu (ID dan EN sama-sama lolos). Jangan mencampur register (jangan tiba-tiba "Brokie" di documentary founder).
- Typography adalah bagian skrip: kata pukul, cap waktu, STEP, WARNING, pilihan. Bukan paragraf.
- CTA mengikuti format: comment-keyword (explainer, short-movie-pitch, case keuangan); follow + sting (news); jawaban/pilihan/episode (story, kronologi, film murni); maxim tanpa komen (esai visual, sebagian explainer terbaik, film cliffhanger).
- Kepadatan default narasi AI ber-VO: **sekitar 140–150 kata/60 dtk**. Naikkan ke 170–210 hanya untuk explainer padat atau esai visual. Turunkan ke ~100 hanya jika ada dialog sinematik dan jeda gambar.
- Angka adalah alat retensi (4,5 juta, 16 miliar, $149B, 5 jam, lantai 20), bukan placeholder. Kalau tidak penting, buang.
- Open loop, "tapi", "padahal", "nobody saw it coming", kartu waktu, dan pertanyaan di tengah adalah teknik retensi yang berulang. Cliffhanger part/episode sah dan sering lebih kuat dari CTA.
- Jangan merancang talking head ke kamera sebagai tubuh reel AI. Documentary founder memakai cuplikan wawancara sebagai *arsip*, bukan sebagai format talking-head tutorial.

## File di paket ini

- `formats/short-movie.md`
- `formats/explainer-storytelling.md`
- `formats/news-storytelling.md`
- `formats/storytelling.md`
- `formats/kronologi-storytelling.md`
- `formats/documentary-storytelling.md`
- `formats/esai-visual.md`
- `topic-patterns.md`
