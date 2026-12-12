---
name: "wireframe-canvas"
description: "Bikin wireframe (LP, karosel IG, static ad) sebagai board JSON untuk di-import ke Wireframe canvas milik Zai, atau buka canvas-nya. Pakai saat Zai minta wireframe/layout kasar."
---

# Wireframe canvas

Canvas drag-and-drop milik Zai (artifact privat): https://claude.ai/artifact/MMbmbPChX6SsXYWY3whQF5
Bisa di-install jadi app desktop lewat tombol "Install app" di canvas (Claude desktop app).

## Kapan dipakai
- Zai minta wireframe / layout kasar LP, karosel, static ad, atau "buka canvas".
- Kalau cuma mau buka: kasih link di atas.
- Kalau minta dibikinin draf: tulis board JSON (format di bawah), simpan sebagai file `.json`, kasih ke Zai. Zai import lewat Export > Import JSON.

## Format board JSON
```json
{"v":1,"accent":true,"grid":true,"snap":true,
 "frames":[{"id":"f1","name":"LP webinar","k":"mobile","x":0,"y":0,"w":390,"h":1100,"s":1,"g":8,"bg":"#ffffff"}],
 "els":[{"id":"e1","f":"f1","t":"heading","x":24,"y":138,"w":342,"h":116,"text":"JUDUL","p":{"fs":32,"bold":1,"upper":1,"align":"left"}}]}
```
- Preset frame (k, w×h, s = skala, g = grid): mobile 390×844 s1 g8; desktop 1440×1024 s1.5 g8; ig34 1080×1440 s2.6 g24; ig11 1080×1080 s2.6 g24; story 1080×1920 s2.6 g24. Frame berikutnya taruh di kanan dengan jarak 120.
- Koordinat elemen relatif ke frame. Urutan array `els` = urutan layer (awal = paling belakang). Section ditaruh paling awal.
- Tipe `t` dan prop `p` yang dipakai:
  - heading: fs, align, upper, hl (kotak merah di belakang teks), accent
  - text: fs, align, bold, upper, accent
  - lines (garis placeholder), divider, avatar: tanpa prop
  - list: text satu poin per baris, fs, bullet (check | dot | num), accent
  - button, pill: fs, bold, upper, accent, fill (none | light | dark), radius (999 = pill)
  - input: fs, radius; form: text satu field per baris, btn (label tombol), accent, radius
  - image, video: text label, fill, radius
  - icon: glyph (star, check, play, user, heart, arrow, chat, bell, search, menu, close, clock, cart, lock, gift, video, mail, phone, bolt), accent
  - nav: text = link per baris, btn, accent (lebar = lebar frame, x 0)
  - section: text label, fill, radius (lebar = lebar frame)
  - card: text judul, fs, radius; rect (box): fill, radius
  - story: text = handle IG, fs (header story IG: progress bar + avatar)
- Kalikan ukuran dan font dengan skala frame (s) untuk frame IG.

## Aturan konten (ikut aturan proyek SBV)
- Aksen merah #de0f3f, judul uppercase, kata kunci pakai `hl`.
- Handle ditulis suksesbarengvincent (tanpa titik).
- Untuk ads: tanpa kata "gratis", tanpa angka income/"5X gaji"/"1 milyar", tanpa klaim waktu, tanpa link yang bisa diklik.
- Foto wajah: kotak image jangan ditimpa teks; sisakan margin kiri-kanan aman.
- Copy karosel diambil persis dari Notion kalau Zai menyebut kontennya.