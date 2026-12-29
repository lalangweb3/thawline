# THAWLINE — Carry the Warmth

Game 3D HTML5 portrait (Three.js) tema winter thaw. Pemain adalah penjaga lantern
terakhir yang menyeberangi danau es retak menuju Kuil Pencairan sebelum
kehangatannya habis.

## Cara main
- **HP:** seret layar untuk berjalan. **PC:** WASD / tombol panah.
- Ambil **bara (ember)** = +kehangatan, +50 skor. Rangkai bara <6 detik untuk
  **kombo skor ×2–×5**.
- **Bara risiko** besar di bibir retakan = +16 kehangatan, +90 skor (×kombo),
  tapi harus masuk zona retak yang menguras cepat. Rute aman vs rute rakus.
- **Tungku (brazier)** = kehangatan penuh, +100 skor, sekali pakai.
- **Es retak gelap** menguras kehangatan 3,1× lebih cepat dan memperlambat.
- Level 2–3 ada **cabang rute (fork)**: pembagi es di tengah, tiang teal =
  jalur aman (kuras lebih lambat), tiang oranye = jalur bara risiko
  (kuras lebih cepat). Pilihan tertelegraf sebelum masuk.
- Level 2–3 ada **hembusan angin tertelegraf**: peringatan arah 1,25 detik
  (salju/syal/kabut miring) sebelum gust penuh mendorong pemain menyamping.
- **Lonjakan aurora** (semua level): peringatan 3 detik, lalu 7 detik kuras
  melambat (×0,45) dan skor bara dobel — jendela kumpul yang tertelegraf.
- **Roh rusa** bercahaya berlari ±9 m di depan menunjukkan jalur aman
  (menghindari retakan + jalur oranye fork); mengikuti dia selalu adil.
- Menang: capai kuil di ujung. Kalah: kehangatan habis. 3 level makin panjang,
  retakan makin banyak, drain makin cepat. Skor terbaik tersimpan lokal.
- Bahasa EN/ID bisa diganti di menu. Pause ⏸, mute 🔊.

## Jalankan lokal
```bash
cd ~/workspace/thawline-winter-jam
python3 -m http.server 8765
# buka http://localhost:8765  (HP: buka IP komputer di jaringan sama)
```
Debug bar + metrik: tambahkan `?debug=1`.

## Teknis
- Three.js r160 (vendor lokal, MIT), tanpa build step.
- Tekstur foto PBR CC0 (Poly Haven snow_01/pine_bark/rock_01/pine_tree_01
  twig + ambientCG Ice001, 512px WebP ~492 KB; lihat `CREDITS.md`) +
  tekstur prosedural canvas untuk jubah/retakan, audio WebAudio 3 lapis (pad + melodi lonceng/piano prosedural,
  langkah es retak halus, mute).
- ACES, soft shadow + contact blob, kabut tanah berlapis, god-ray sederhana,
  aurora shader 3 pita, **bloom post nyata hemat** (bright-pass blur 1/4
  resolusi + composite vignette; mati di Low, 0.38 Medium), salju partikel.
- Pohon pinus berstruktur cabang nyata: batang tapered + 6 lingkaran cabang
  silinder miring melengkung turun (instanced) + kartu ranting foto Poly Haven
  di sepanjang cabang + inti gelap sempit + pad salju hanya sisi atas cabang;
  variasi tinggi/condong/warna/kerapatan per pohon. Bank salju naik alami dari
  tepi es dengan gundukan/batu/patch salju tak beraturan (tanpa strip lurus).
- Karakter proporsi manusia ±1,78 m: kepala+wajah, torso, lengan dua segmen
  berayun, kaki/lutut/boots melangkah, jubah belakang bergelombang, lantern
  berayun dari tangan kanan. Bara instanced + halo Points (hemat draw call).
- **Quality governor otomatis**: HP mulai Medium (target 30 FPS), PC High;
  frame-time EMA menurunkan/menaikkan pixelRatio, shadow, partikel, kabut
  dengan hysteresis. Kunci tier manual via `?q=low|medium|high|ultra`.
- QA headless: `node qa/qa.cjs` (Playwright + SwiftShader).

## Status
Belum publish/submit — menunggu izin Yoga dan Kunci Manusia (uji HP asli).
Lihat `AUDIT.md` untuk Kartu Audit AUDIT_LAW.
