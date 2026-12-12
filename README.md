# zai-claude-skills

Kumpulan skill Claude buatan Zai untuk produksi konten: film pendek animasi, VSL, reel edukasi, karosel Instagram, dan script video. Satu folder untuk tiap skill. Isinya `SKILL.md` beserta semua references, scripts, template, dan contoh yang dipakai skill itu.

<p align="center">
  <img src="docs/media/master-director/storyboard-strip.jpg" alt="Still dari film contoh master-director: Pizza Termahal di Dunia" width="100%">
  <br><sub>Still dari film contoh <b>master-director</b>, "Pizza Termahal di Dunia" (@alphacuan). Semua gambar dirender langsung dari kode di <code>master-director/examples/pizza</code>.</sub>
</p>

## Daftar skill

| # | Skill | Untuk apa | Output |
|---|---|---|---|
| 1 | [**master-director**](#1-master-director) ⭐ terbaru | Script bedtime-story lalu dijadikan film pendek 9:16 | Video Remotion 1080×1920 |
| 2 | [vsl-maker](#2-vsl-maker) | Membuat VSL (video sales letter) dari awal sampai jadi | Video VSL + voice-over |
| 3 | [vsl-breakdown](#3-vsl-breakdown) | Membedah VSL atau iklan frame per frame, dengan angka terukur | Laporan breakdown |
| 4 | [cartoon-3d-short](#4-cartoon-3d-short) | Short cerita kartun 2D di dunia 3D (three.js + Remotion) | Video 55–70 detik |
| 5 | [animated-shorts-3d](#5-animated-shorts-3d) | Shorts dengan karakter 3D sungguhan, gaya RicksClips | Video 9:16 |
| 6 | [zai-remotion-2d-explainer-video](#6-zai-remotion-2d-explainer-video) | Explainer 2D 9:16 dengan cue terkunci ke kata | Video Remotion |
| 7 | [zai-reel-visual-spec](#7-zai-reel-visual-spec) | Spesifikasi visual reel edukasi, lalu generate videonya | Spek + video |
| 8 | [script-writer](#8-script-writer) | Skrip reel AI motion dengan narasi (VO) | `02-script.md` |
| 9 | [zai-video-script-virality](#9-zai-video-script-virality) | Membedah atau menulis script video pendek | Laporan bedah / script |
| 10 | [karosel-sbv](#10-karosel-sbv) | Karosel IG 10 slide untuk @suksesbarengvincent | 10 PNG 1080×1440 dalam zip |
| 11 | [wireframe-canvas](#11-wireframe-canvas) | Wireframe LP, karosel, dan static ad | Board JSON |

## Cara pasang

**Claude Code:** salin folder skill yang mau dipakai ke `~/.claude/skills/`.

```bash
git clone https://github.com/zaidanrahman/zai-claude-skills
cp -r zai-claude-skills/master-director ~/.claude/skills/
```

**Claude (web/desktop):** zip satu folder skill (dengan `SKILL.md` di dalamnya), lalu upload lewat menu Skills.

Skill video butuh Node 18+, `ffmpeg`, dan Python 3. Skill yang memakai suara membutuhkan akun ElevenLabs (lewat konektor ElevenLabs di Claude).

---

## 1. master-director

> Script bedtime-story (hook, twist tersembunyi, reveal yang looping) dari sebuah topik, lalu script yang sama persis dijadikan film pendek 9:16 di Remotion, dengan gaya 2D stickman atau 3D paper-cutout Akademi Muda Indonesia.

Ini skill terbaru. Claude berperan sebagai sutradara, sinematografer, production designer, dan character designer sekaligus. Satu aturan yang tidak bisa ditawar: **script itu final**. Setiap kata diucapkan dan ditulis di caption tanpa diubah, dan angka di layar sama dengan angka di script.

### Contoh hasil: "Pizza Termahal di Dunia"

Film contoh lengkap ada di [`master-director/examples/pizza`](master-director/examples/pizza): 22 shot, sekitar 45 detik, untuk @alphacuan. Dunianya bernama "value has mass": bitcoin digambarkan sebagai satu tumpukan koin emas yang ukurannya selalu setara dengan nilai dolarnya.

<p align="center">
  <img src="docs/media/master-director/stack-scene.gif" alt="Animasi scene Stack: tumpukan bitcoin membesar dari 2018 ke 2025 lalu menyusut di 2026" width="240">
  <br><sub>Scene "Stack" (2018 → 2025 → 2026). <a href="docs/media/master-director/stack-scene.mp4">Versi MP4</a></sub>
</p>

| Hook di museum | Forum 2010 | Dompet +10.000 BTC | $1,1 miliar | Loop ke awal |
|---|---|---|---|---|
| ![](docs/media/master-director/01-museum.jpg) | ![](docs/media/master-director/02-forum.jpg) | ![](docs/media/master-director/04-wallet.jpg) | ![](docs/media/master-director/06-stack-2025.jpg) | ![](docs/media/master-director/07-menyesal.jpg) |

### Alur kerja

```mermaid
flowchart LR
  S[Stage S<br>Tulis script bedtime-story] --> G1{{GATE 1<br>script final}}
  G1 --> B[1 Breakdown per baris] --> W[2 World<br>3 konsep, pilih 1] --> P[3 Palet baru] --> C[4 Cast stickman]
  C --> SH[5 Scene dan shot list] --> SFX[6 Sound dan VFX] --> G2{{GATE 2<br>PRODUCTION.md}}
  G2 --> VO[8 Voice-over ElevenLabs<br>+ timestamp per kata] --> G3{{GATE 3}} --> BU[9 Build Remotion] --> R[Still review lalu render]
```

Skill berhenti di setiap GATE dan menunggu persetujuan sebelum lanjut.

### Yang diatur skill ini

- **Script (Stage S):** aturan cerita bedtime-story, hook di 2 detik pertama, rehook untuk retensi, porsi struktur per jumlah kata, dan checklist sebelum GATE 1.
- **Tampilan:** dunia ber-outline dengan tebal garis sesuai kepentingan objek, finish pass (grain + vignette), dan detail yang meyakinkan tanpa terlihat kekanak-kanakan.
- **Karakter:** sistem stickman yang tetap di semua video (rig pose, `mixPose`, kostum, ekspresi halus, kedipan).
- **Kamera dan cahaya:** grammar kamera (kebutuhan scene → ukuran shot, angle, gerak) dan grammar cahaya (mood → cahaya).
- **Warna:** palet baru di setiap video, dengan satu warna aksen hanya untuk focal point.
- **Caption dan safe zone:** caption kecil di kotak putih di atas area UI bawah, safe zone vertikal 1080×1920, eksposur seimbang, transisi yang tidak memusingkan.
- **Look V2 Akademi Muda Indonesia:** karakter paper-cutout 2D di diorama 3D (three.js di Remotion), untuk cerita bisnis seperti Gojek atau Airbnb.
- **Foto asli:** diambil dari Wikimedia Commons, hanya yang berlisensi bebas.
- **Audio:** satu take VO dari ElevenLabs, ditranskrip untuk timestamp per kata, jeda dipangkas, tempo dinaikkan 5%, musik di volume 0,15, loudness −14 LUFS. Setiap cue dikunci ke kata.

### Isi folder

| Path | Isi |
|---|---|
| `SKILL.md` | Aturan lengkap dan pipeline |
| `toolkit/core.tsx` | Kamera `<Cam>`, `lerp`, `<Focal>`, `<Blur>`, `<Tex>`, `<Shadow>`, `<Finish>`, `<Label>` |
| `toolkit/Stickman.tsx` | Rig stickman, pose, kostum, wajah |
| `toolkit/Overlay.tsx` | Caption, `<Brand>`, `<SafeGuide>` |
| `scripts/stills.mjs`, `scripts/sheet.py` | Render still review per shot dan contact sheet |
| `examples/pizza/` | Proyek jadi: `PRODUCTION.md`, `shots.json`, worlds, props, set dressing, 22 shot |

**Contoh pemakaian:** *"Pakai master-director, bikin film pendek tentang pizza termahal di dunia untuk @alphacuan."*

---

## 2. vsl-maker

> Membuat VSL (video sales letter) dari awal sampai jadi, baik dari footage atau screenshot milik user maupun animasi penuh di Remotion atau HyperFrames kalau tidak ada footage.

Struktur, tempo, dan target suara diambil dari benchmark yang dihasilkan **vsl-breakdown** (`references/benchmark-ai-video-bootcamp.md`). Aturan script mengikuti master-director.

```mermaid
flowchart LR
  E[0 Cek ElevenLabs] --> I[1 Intake offer] --> S[2 Script] --> G2{{GATE 2}} --> A[3 Gaya audio + VO] --> G3{{GATE 3}}
  G3 --> SP[4 Scene plan] --> G4{{GATE 4}} --> BQ[5 Build + QA sebelum render] --> G5{{GATE 5}} --> D[6 QA setelah render + kirim] --> G6{{GATE 6}}
```

- Layout seimbang dengan safe zone universal yang mengalahkan aturan per frame.
- QA otomatis sebelum dan sesudah render: overlap, teks keluar frame, caption yang tidak cocok dengan audio.
- `examples/scenes_good.json` dan `scenes_bad.json` menunjukkan contoh scene plan yang benar dan yang salah. `words_sample.json` adalah contoh timestamp per kata.

| Path | Isi |
|---|---|
| `references/` | Intake, benchmark, aturan script, aturan visual, skema scene, QA |
| `template/` | Template proyek Remotion |
| `scripts/` | `check_layout.py`, `check_sync.py`, `to_words.py` |
| `examples/` | Contoh scene plan dan timestamp kata |

**Contoh pemakaian:** *"Bikin VSL untuk kelas online gue, ini screenshot dan footage-nya."*

---

## 3. vsl-breakdown

> Menonton dan membedah VSL, iklan, atau video pendek frame per frame secara lokal: struktur script, arah visual, tempo, sound design, dan eksekusi, dengan pengukuran sungguhan.

Skill ini menganalisis video seperti sutradara sekaligus copywriter direct-response, memakai angka terukur dan bukan sekadar kesan.

```mermaid
flowchart LR
  F[1 Ambil file video] --> P[2 Pipeline lokal<br>frames.sh · transcribe.py · stats.py] --> L[3 Baca semua contact sheet] --> W[4 Tulis breakdown] --> V[5 Opsional: tulis VSL baru dari breakdown]
```

Yang diukur:
- **Visual:** skor perubahan scene dan kecerahan untuk setiap frame, contact sheet tiap 0,5 detik, jumlah shot, rata-rata dan median durasi shot, cut per 10 detik.
- **Audio:** loudness EBU R128, spektrogram side-channel, level music bed di antara kata, whoosh atau impact yang jatuh tepat di hard cut.
- **Narasi:** transkrip dengan timestamp per kata (faster-whisper), kata per menit, dan jeda.

Contoh breakdown lengkap (VSL Skool berdurasi 3:06) ada di `references/ai-video-bootcamp/breakdown.md`, sebagai patokan format dan tingkat detail.

**Contoh pemakaian:** *"Bedah VSL ini frame per frame, terus bikinin VSL versi gue."*

---

## 4. cartoon-3d-short

> Short cerita kartun berdurasi sekitar 55–70 detik ("karakter 2D di dunia 3D"), dirender dengan three.js di dalam Remotion. Pilihan look: painted, PBR, diorama (house style), dan voxel ala Minecraft.

<p align="center">
  <img src="cartoon-3d-short/gold/videos/plumber-held-door/beats_1.jpg" alt="Beat sheet video The Plumber Held the Door" width="720">
  <br><sub>Beat sheet dari video yang sudah tayang, "The Plumber Held the Door" (pencurian Mona Lisa, 1911). Sumber: <code>gold/videos/plumber-held-door/</code></sub>
</p>

- Formula cerita B (diejek, lalu terbukti benar) dan C (bagaimana kamu menemukan X).
- `bible/` berisi gaya, karakter, environment, kamera, dan satu file untuk tiap look.
- `references/` berisi workflow, rendering, audio, QA, director, dan tujuh laporan terukur (motion, depth, texture, karakter, lighting, outline, grade).
- `templates/` berisi set siap pakai (rail, bridge, palace, court, diorama) beserta audio dan script QA.
- `gold/` berisi pelajaran dari video yang sudah tayang (`LESSONS.md`, `ANTI.md`), beat sheet, skor, dan parameter yang dipakai.
- Lulus review kalau skor rubrik minimal 8,5.

**Contoh pemakaian:** *"Pakai cartoon short skill, bikin short tentang jembatan yang runtuh gara-gara lagu."*

Kredit: lisensi MIT dari Mr omi (mromidev). Detail ada di `LICENSE` folder ini.

---

## 5. animated-shorts-3d

> Shorts animasi 9:16 dengan karakter kartun 3D sungguhan di three.js, gaya channel RicksClips: kepala putih berwajah datar, badan bentuk pir, tangan dan kaki seperti mie, set 3D yang terang, grade sinematik, dan caption per kata.

![Set kantor dengan jajaran karakter 3D](animated-shorts-3d/references/images/office-set.png)

| Skit kantor | Close-up karakter |
|---|---|
| ![](animated-shorts-3d/references/images/skit-tra-loi-tat-ca.jpg) | ![](animated-shorts-3d/references/images/character-closeup.png) |

- Pipeline: topik → script → voice → shot plan → still → render, semuanya dalam 3D sungguhan.
- `engine/stickrig.js` membangun karakter di atas rig Mixamo: outline brush, kostum, pola kain, topi, IK, dan wajah yang digambar.
- `engine/post.js` berisi grade ACES, bloom, DOF, SMAA, dan ambient occlusion.
- `tools/` berisi voice ElevenLabs dengan timing per kata, fit tempo, caption per kata, dan contact sheet.
- Formula cerita: aksi aneh → diejek → bencana → sains dan analogi → loop.

Kredit: berawal dari [mromidev/claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts) (MIT). Detail lisensi ada di `LICENSE` dan `README.md` folder ini. Tidak berafiliasi dengan RicksClips.

---

## 6. zai-remotion-2d-explainer-video

> Video explainer 2D vertikal 9:16 di Remotion dari script dan voice-over, dengan brand atau design system dan video referensi sebagai input, bukan nilai yang ditanam di skill.

Mengubah script pendek (40–85 detik) dan VO menjadi animasi 2D 1080×1920: satu karakter, satu dunia yang dilalui kamera, cue yang terkunci ke kata, dan SFX.

```mermaid
flowchart LR
  I[Intake<br>brand · referensi · script · metafora] --> V[Visual direction plan] --> S[Setup Remotion] --> T[Cue terkunci ke kata<br>src/timing.ts] --> A[Arsitektur adegan] --> SD[Sound design] --> Q[Verifikasi + iterasi]
```

- Template gaya baku "Sumur" dipakai dulu supaya hemat token.
- Brand dan gaya disimpan sebagai `theme` dan `reference sheet` per proyek.

---

## 7. zai-reel-visual-spec

> Menyusun spesifikasi visual reel edukasi 9:16 dari script, referensi, dan design system, lalu generate videonya dengan Remotion atau HyperFrames dan audio ElevenLabs. Semua input ditanyakan di awal.

- **Tiga input:** script, video referensi (struktur, tata letak, ritme), dan brand kit (identitas dan larangan). Tidak ada gaya, warna, font, atau karakter yang ditanam di skill.
- **Aturan universal:** kanvas dan teks, cara memecah naskah menjadi scene, peta jenis isi ke komponen visual, serta anti-pattern yang membuat video dianggap gagal.
- **Output tahap 1:** dokumen spesifikasi. Setelah itu urutan generate, pilihan renderer, audio ElevenLabs, dan checklist QC sebelum diserahkan.

---

## 8. script-writer

> Menulis skrip reel AI motion dengan narasi voice-over, dalam Bahasa Indonesia atau Inggris. Bukan untuk talking head, tutorial ke kamera, atau carousel.

Input berupa research brief (topik, akun tujuan, sumber valid, dan format opsional). Format dipilih berdasarkan **cara waktu berjalan** di cerita, bukan berdasarkan topik:

| Format | Dipakai saat |
|---|---|
| `short-movie` | Penonton perlu mengenal tokoh dan dunia selama 80–130 detik, dengan plot |
| `explainer-storytelling` | Mengajarkan satu mekanisme atau prinsip |
| `news-storytelling` | Peristiwa yang terasa sekarang |
| `storytelling` | Arc, perumpamaan, what-if, atau teka-teki |
| `kronologi-storytelling` | Tulang punggungnya jam, hari, atau tahun yang berantai |
| `documentary-storytelling` | Hidup orang nyata sepanjang tahun, dengan bukti |
| `esai-visual` | Look, prompt, atau bahasa visual tanpa tokoh |

Output `02-script.md` berisi judul, hook (0–3 detik), skrip dengan timestamp per bagian, CTA, dan QC. `topic-patterns.md` berisi sudut topik yang sudah terbukti.

---

## 9. zai-video-script-virality

> Membedah atau menulis script video pendek: struktur script, storytelling, eksekusi visual, analisis virality, plus cek keterbacaan dan aksesibilitas caption.

- **Mode Bedah:** kumpulkan data, lalu analisis script, storytelling, eksekusi visual, dan virality, dengan format laporan yang baku.
- **Mode Tulis:** script baru memakai pola dari hasil bedah, termasuk mode narasi untuk explainer ber-VO.
- **Cek keterbacaan:** kontras, ukuran teks, dan pesan yang tidak bergantung pada warna atau suara saja (prinsip antislop-human). Ada checklist akhir yang semuanya harus terpenuhi.

---

## 10. karosel-sbv

> Karosel IG 10 slide (3:4, 1080×1440) untuk @suksesbarengvincent, mengikuti SOP baku: topik, riset, copy, slide hook anime, blur, watermark, dan zip.

```mermaid
flowchart LR
  T[4 pilihan topik] --> R[Riset sumber resmi] --> N[Naskah per slide] --> OK1{{Naskah disetujui}} --> D[Desain 10 slide] --> OK2{{Revisi sampai oke}} --> Z[Zip + caption]
```

Susunan slide: 1 hook anime · 2 bukti atau before-sekarang · 3–7 poin bernomor · 8 rekap · 9 bio · 10 CTA hitam.
Aturan desain: latar `#F5F5F5`, aksen `#de0f3f`, font Inter, blur untuk nama dan wajah pihak lain, dan watermark di setiap screenshot angka.

---

## 11. wireframe-canvas

> Wireframe LP, karosel IG, dan static ad sebagai board JSON yang di-import ke canvas wireframe drag-and-drop milik Zai.

Preset frame: mobile 390×844, desktop 1440×1024, IG 3:4, IG 1:1, dan story 1080×1920. Elemen yang didukung antara lain heading, text, list, button, form, image, video, icon, nav, section, card, dan story header.

```json
{"v":1,"accent":true,"grid":true,"snap":true,
 "frames":[{"id":"f1","name":"LP webinar","k":"mobile","x":0,"y":0,"w":390,"h":1100,"s":1,"g":8,"bg":"#ffffff"}],
 "els":[{"id":"e1","f":"f1","t":"heading","x":24,"y":138,"w":342,"h":116,"text":"JUDUL","p":{"fs":32,"bold":1,"upper":1}}]}
```

---

## Lisensi dan kredit

Skill di repo ini dibuat oleh Zai, kecuali bagian yang menyebutkan sumber lain di folder masing-masing. `animated-shorts-3d` dan `cartoon-3d-short` menyertakan `LICENSE` sendiri beserta kredit upstream di `README.md` foldernya. Aset pihak ketiga (Kenney, KayKit; CC0) mengikuti lisensinya masing-masing.
