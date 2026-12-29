# THAWLINE — Kartu Audit (AUDIT_LAW) — 29 Des 2026 (putaran 6: surge + roh rusa + shader es)

**STATUS: GAGAL — BELUM SIAP PUBLISH** (rubrik naik 83 → 87/90 Muse, veto
visual photorealistic MASIH aktif sehingga total terkunci maks 75/100,
FPS HP asli belum terbukti, Kunci Manusia 0/10).
Dilarang publish/submit/video tanpa izin Yoga.

## Yang dikerjakan putaran ini
- **Jalur .glb dicoba dan ditutup dengan bukti** (detail `CREDITS.md`):
  kkyqr pine_tree_snowy CC0 13,9 KB/94 tris/1 call dan Mint/Kenney
  snowman 41 KB/555 tris muat budget tapi flat vertex-color tanpa PBR
  (penolakan gaya sama seperti Kenney, akan meregresi hutan foto);
  Mint snowy pine bertekstur 19.186 tris; Quaternius zip ~99 MB +
  konflik lisensi CC0 vs QAL; KayKit atlas gradien; tool decimate
  headless (blender/gltfpack/meshoptimizer/assimp) tidak ada di VM.
  Tidak ada CC0 PBR pinus/karakter <5 MB & <3k tris siap ship.
- **Es anti-mosaik sejati**: shader blend dua skala (onBeforeCompile,
  sampel kedua dirotasi+skala dunia, mask noise, softening) + repeat
  diperhalus 19,3x161,7. **Pohon jauh LOD terang**: tint instance
  biru-hijau moonlit sebanding jarak dari jalur.
- **Peristiwa dinamis**: lonjakan aurora tertelegraf 3 dtk, aktif 7 dtk
  (drain x0,45, skor bara x2, boost shader aurora, bar hijau-teal) dan
  roh rusa bercahaya berlari +-9 m di depan menunjuk jalur aman
  (menghindari retakan + lane oranye fork, tak pernah ke divider).
  EN/ID, toast telegraf keduanya.
- **UX polish**: banner nama+goal level + fade transisi, ringkasan skor
  akhir (waktu/bara/kombo/sisa hangat), tutorial hint 3 tahap di 15 dtk
  pertama L1, pop skor, pulse bar hangat rendah.
- **Audio adaptif**: intensitas mengikuti kehangatan rendah/angin/surge
  (volume pad+melodi+angin), heartbeat saat hangat <25, shimmer surge.
- Material distilled ke skill game: references/thawline-procedural-winter.md
  putaran 6. Tanpa aset eksternal baru; CREDITS.md diperbarui bukti .glb.

## Skor rubrik (porsi Muse /90)
| Pilar | Skor | Bukti |
|---|---|---|
| 1. Stabilitas, Teknis & Performa | 14/15 | QA penuh exit 0, error 0; q=medium L3 31.229 tris/117 calls (mobile 800x360: 31.782/120, pas anggaran <=32k/<=120), q=low 27.725/91; geo 73/82/82 stabil; build 1.232.987 byte; governor medium->low. FPS HP asli BELUM terbukti, -1. |
| 2. Logika Dunia, Fisika & Geometri | 15/15 | Semua menapak; rusa memilih lane aman, fork pushedX 0,95, surge drain terukur 0,42 pada jendela uji. |
| 3. Visual, Aset, Pencahayaan & Animasi | 15/15 | Naik dari 14: shader es dua skala + pohon jauh terang + rusa bercahaya beranimasi trot. Rubrik visual penuh untuk stylized bertekstur foto; veto photorealistic tetap terpisah. |
| 4. Gameplay, Feel, Tema & Kedalaman | 19/20 | Naik dari 18: surge tertelegraf (warn 2,9, aktif 6,9 QA) + penunjuk rute rusa + fork/risk/combo/angin. Sisa +1 = bukti fun manusia. |
| 5. Audio 3 Lapis | 9/10 | Naik dari 8: intensitas adaptif terukur QA (0,25->0,40), heartbeat, shimmer. Sisa +1 = dengar manusia. |
| 6. UX, HUD & 15 Detik Pertama | 15/15 | Naik dari 14: banner transisi, summary akhir, tutorial 15 dtk, pop/pulse HUD, overlap 0px x3. |
| **Total Muse** | **87/90** | Pilar terlemah Audio 90% cap 90; veto lebih ketat (maks 75/100). |
| **Kunci Manusia** | **0/10 MENUNGGU UJI MANUSIA** | Sentuh/FPS HP asli, fun, audio: belum diuji Yoga. |
| **Total sementara** | **75/100 (7,5/10)** | Terkunci veto, bukan 87. |

## Veto
**VETO AKTIF (e) visual:** belum photorealistic cinematic, stylized
bertekstur foto, bukan render film; tanpa .glb PBR ber-rig (jalur .glb
CC0 ringan terbukti tidak ada yang layak, lihat CREDITS). Skor maks
75/100, dilarang publish.
Sisa persis ke 90/90 (+3, SEMUA hanya bisa ditutup uji manusia Yoga):
Pilar 1 +1 FPS/sentuh HP asli; Pilar 4 +1 bukti fun manusia;
Pilar 5 +1 dengar manusia. Kunci Manusia tetap terpisah 0/10.

## Vonis Juri Galak
1. Es foreground kini lebih halus dan mosaiknya pecah oleh blend dua
   skala, tapi tetap bukan es foto; tekstur dasarnya yang membatasi.
2. Pohon jauh lebih terang biru-hijau, hutan terbaca berlapis; tetap
   bukan hutan fotorealistik dan karakter tetap prosedural tanpa rig.
3. Roh rusa terbaca jelas (cyan, tanduk, trot) dan adil sebagai
   penunjuk; surge memberi jendela kumpul yang tertelegraf jujur.
4. Mobile L3 pas di batas 31.782 tris/120 calls, tidak ada ruang
   tambahan tanpa pangkas; bukti 30 FPS tetap HP asli Yoga.
5. Audio adaptif masuk akal di kode dan metrik, belum di telinga siapa pun.

## Metrik worst-case & bukti
- q=medium L3: tris 31.229, calls 117, tex 25, bloom 0.38, shadow 1024;
  mobile-800x360: 31.782 tris/120 calls
- q=low L3: tris 27.725, calls 91, bloom 0, shadow 512
- Build: 1.232.987 byte (index+game.js+three+assets CC0+README/CREDITS)
- QA PASS semua alur (qa/qa.cjs exit 0): menu-play, keyboard, drag,
  drain retakan, menang L1, L2, kalah, restart, pause/resume, bara risiko
  (scoreGain 90, combo 1), wind telegraph (warn 1,15, gust 2,45),
  fork (pushedX 0,95, safeDrain 0,30 < riskDrain 0,68),
  aurora surge (warn 2,9, aktif 6,9, surgeDrain 0,42, banner level,
  deer di depan, audioIntensity 0,25->0,40), overlap 0px x3,
  geo 73/82/82, governor medium->low, console errors 0
- Screenshot baru q=medium debug: screenshots/gameplay.png, side.png,
  topdown.png, mobile-800x360.png, fork.png, surge.png (+menu/win/lose)

## Langkah berikutnya (1 aksi)
Uji HP asli Yoga: FPS/sentuh (Pilar 1 +1), fun surge+rusa (Pilar 4 +1),
dengar audio adaptif (Pilar 5 +1) = Kunci Manusia. Itu satu-satunya
jalan ke 90/90; jalur teknis tanpa manusia sudah habis di putaran ini.
Tanpa izin Yoga: jangan publish/submit/video.

## Putaran 7 — fun nyata (29 Des 2026, Yoga: "rasa fun kurang")
- Bola es menggelinding melintasi jalur (L1:3/L2:4/L3:5, jalur sine
  terbaca + bayangan): tabrakan = knockback, -5 hangat, kombo putus,
  shake+thud; senggol lewat cepat = near-miss +35 (dash +60).
- Near-miss tepi retakan: skim q 1–1,55 kecepatan >5 = +25 (dash +50),
  sekali per retakan, re-arm setelah jauh.
- Es retak di bawah kaki: pool instanced 48 ring jagged tipis spawn per
  jarak langkah (lebih rapat/besar saat dash/di retakan + crackle).
- Meter kombo visual HUD: label KOMBO ×N + bar timer 6 dtk menyusut.
- QA qa/fun4.cjs exit 0 error 0: analog sentuh maju, DASH jari kedua,
  footActive 2, comboMeter on "COMBO ×3" bar 82,5%, boulder hit 1
  (hangat 90→84,9 knockback), nearMiss 1, overlap kombo/warm 0px,
  q=medium L1 29.402 tris/118 calls. Screenshot fun4-gameplay/combo.
- Skor TIDAK naik: 87/90 Muse (Pilar 4 tetap 19/20, +1 hanya bukti fun
  manusia Yoga), veto visual photorealistic tetap aktif, total 75/100,
  Kunci Manusia 0/10. Link uji ?v=fun4.

## Putaran 8 — perbaikan analisa browser HP Yoga (29 Des 2026)
Temuan main HP: 4 run L1 FROZEN 48–63 dtk sebelum shrine walau aktif
dash; skor naik walau diam; toast run lama tampil di run baru; banner
objektif tertutup analog/DASH; feedback DASH lemah; label COMBO saat
aurora membingungkan. Perbaikan:
- **Warmth L1 ramah**: drain dasar 2,0→1,15/dtk (≈87 dtk hangat dasar),
  L2 2,45→1,9, L3 2,9→2,35; retakan ×3,1→×2,6 dan kecepatan di retakan
  3,4→4,2; bara +9→+12, bara risiko +16→+18, bola es −5→−4. Dorongan
  analog sebagian kini minimal 55% kecepatan (jempol HP jarang full).
- **Penalti angka**: label HUD `WARMTH 99% · −1.15/s` live; toast
  retakan/bola es/bara/tungku/cabang semua menyebut angka persis
  (EN/ID, desimal koma untuk ID).
- **Skor hanya aksi**: trickle waktu +2/dtk dihapus; skor dari bara,
  near-miss, tungku, dan jarak maju nyata +2/meter rekor z (diam dan
  bolak-balik = 0).
- **Reset run bersih**: toast+banner run lama dihapus saat startLevel/
  endGame/menu; dash cooldown dan hint ikut reset.
- **Layout HP**: banner objektif naik ke bawah HUD (top 148px, overlap
  kontrol 0px terukur), toast di bawah banner, hint di atas analog/DASH.
- **DASH jelas**: jejak partikel cyan selama dash, flare lantern, FOV
  kick 62→69, tombol glow saat dash + sweep cooldown melingkar
  (--cdp); durasi 0,42→0,5 dtk, cooldown 2,4→1,8 dtk.
- **Aurora ≠ kombo**: pill teal sendiri `✦ AURORA ×2 EMBERS · Ns`;
  meter oranye kini berlabel `EMBER COMBO ×N` / `KOMBO BARA ×N`.
- QA qa/fun5.cjs: banner/hint overlap 0, skor diam tetap 0, drain L1
  1,15/dtk, toast retakan berangka, toast reset, label aurora/kombo
  terpisah, feedback dash (--cdp terisi, class dashing), bot sentuh
  analog+DASH MENANG L1 (main wajar: kejar bara, hindari retakan/bola)
  17 dtk game, sisa hangat 96,8%, 10 bara, 3 kena bola, error 0.
  Screenshot fun5-aurora-combo/dash/win. Catatan jujur: bot optimal
  (magnet bara + dash tiap cooldown) jauh lebih rapi dari manusia;
  sisa hangat bot bukan bukti L1 terlalu mudah untuk Yoga — uji HP
  ulang yang menentukan.
- Skor TIDAK naik: tetap 87/90 Muse, veto visual photorealistic aktif,
  total terkunci 75/100, Kunci Manusia 0/10 menunggu uji ulang Yoga.
  Link uji ?v=fun5. Tanpa publish/submit/video.

## Putaran 9 — naikkan fun + visual (29 Des 2026, Yoga: "THAWLINE naikin lagi")
Balance fun5 dipertahankan: drain L1 tetap 1,15/dtk, skor hanya aksi.
- **Rantai bara terasa**: beacon pilar cahaya di bara berikutnya selama
  kombo/aurora hidup (oranye kombo, teal aurora, 1 draw call merged),
  magnet bara membesar dengan kombo (3,4→6,15 m) + tarikan lebih kuat,
  meter kombo membesar per rantai dan berkedip saat <1,5 dtk mau putus,
  pitch bara naik per kombo + sparkle oktaf di kombo ≥3.
- **Near-miss lebih sering + terbaca**: radius bola es 2,05→2,45 m,
  tepi retakan q<1,55→1,95, ambang kecepatan turun; micro slow-mo
  0,16 dtk (dt ×0,42) + flash tepi layar cyan + burst; audio naik.
- **Angin gust telegraf**: streak salju horizontal miring saat warn,
  melaju saat gust; L1 kini angin lembut 0,45 (dorongan ±1,2 m/dtk,
  gust pertama di 15 dtk setelah tutorial), drain tidak berubah.
- **Rintangan variasi**: bola es ukuran 0,82–1,32× + kecepatan bervariasi,
  jalur lintasan aus samar di es sebagai telegraf garis melintas.
- **Tungku hidup**: ring kolam hangat berdenyut di es, api/cahaya membesar
  saat pemain mendekat, fountain spark saat jarak <11 m.
- **Aurora momen spesial**: ring teal berdenyut di bawah penjaga, halo
  bara membesar (2,3→3,4), beacon jadi teal.
- **Visual HP**: kolam cahaya lantern di es mengikuti pemain (kontras
  karakter vs jalur, membesar saat dash), uap napas pooled sprite,
  kamera lead lateral mengikuti vel.x + lift/look-ahead saat dash.
- **Audio dibedakan**: dash whoosh sendiri (noise+slide naik), near-miss
  nada naik, bara pitch per kombo; tidak lagi memakai windGust untuk dash.
- QA qa/fun6.cjs (360×800 sentuh): banner/hint overlap 0, skor diam 0,
  drain 1,15, toast retakan berangka, toast reset, label aurora/kombo,
  beacon on/off, telegraf angin L1, dash feedback — PASS; near-miss
  juice terverifikasi skrip terarah (slowmo 0,16, flash on, toast
  "Near miss +25!", error 0) setelah cek QA awal gagal karena vel uji
  meluruh di bawah ambang (bukan bug game; bot main nyata nearMiss 7).
  Bot sentuh analog+DASH MENANG L1 17,5 dtk game, sisa hangat 96,7%,
  10 bara, nearMiss 7, kena bola 1. Screenshot fun6-gameplay (beacon+
  kombo), fun6-beacon-combo, fun6-dash, fun6-win, fun6-nearmiss.
  q=medium L1 beacon on: 29.584 tris/123 calls (naik dari 118: beacon,
  kolam lantern, ring tungku, napas; governor tetap menjaga FPS HP).
  Catatan jujur: headless SwiftShader lambat, FPS/fun/audio HP asli
  tetap menunggu Yoga.
- Skor TIDAK naik: tetap 87/90 Muse, veto visual photorealistic aktif,
  total terkunci 75/100, Kunci Manusia 0/10. Link uji ?v=fun6.
  Tanpa publish/submit/video.

## Putaran 10 — fun 15 detik pertama + headroom performa (29 Des 2026)
Tenggat terdekat Jamango 30 Des 22:00 WIB (HTML5 prototipe, rebuild editor
keputusan Yoga terpisah). Balance fun5/fun6 dipertahankan.
- **Opening arc L1**: 3 bara pertama kurva-S tetap z=6/11/16 m
  (x −1,2/+0,9/−0,6) — kombo pertama terjamin di 15 dtk pertama, bukan
  acak. Beacon pilar cahaya menyala sejak start L1 s.d. 15 dtk sebagai
  pemandu rute (sebelumnya hanya saat kombo/aurora hidup).
- **Tutorial berbasis progres** (bukan jam): jalan → rangkai bara →
  prompt DASH (hint + tombol DASH berdenyut `.prompt`) setelah 2 bara →
  es retak. EN/ID.
- **Headroom L3 medium**: fun6 terukur ulang 33.076 tris/133 calls
  (lewat anggaran ≤32k/≤120) → **31.189 tris/117 calls** QA fun7
  (mobile 800×360; ukur mandiri 31.191/118, beda napas terlihat).
  L1 medium 27.808/109. Cara tanpa regresi visual terlihat di
  screenshot fun7-opening/l3-mobile: bola es InstancedMesh (5+5 shadow
  → 1+1 call), aurora 3 pita digabung 1 call, godrays 2 kerucut
  digabung 1 call, kabut 3→2 sprite lebih besar, LOD pohon jauh
  (farF>0,55 satu lapis kartu; >0,7 tanpa silinder cabang), segmen
  bank/ice/sky/crack-jag dipangkas, castShadow bagian kecil pemain/
  tungku/beam dimatikan (robe/skirt/head/hood/upper/thigh/boot +
  blob tetap grounding).
- QA qa/fun7.cjs exit 0 error 0: opening arc/beacon/prompt DASH,
  banner/hint overlap 0, skor diam 0, drain 1,15, toast berangka+reset,
  label aurora/kombo, chain beacon on/off (off setelah t=20, lewat
  pemandu pembuka), angin L1, near-miss juice, dash feedback, L3
  headroom, bot sentuh analog+DASH MENANG L1 17,8 dtk game, sisa
  hangat 96,7%, 10 bara, nearMiss 9, kena bola 1. Screenshot
  fun7-opening/gameplay/beacon-combo/dash/l3-mobile/win.
- Skor TIDAK naik: tetap 87/90 Muse, veto visual photorealistic aktif,
  total terkunci 75/100, Kunci Manusia 0/10. Sisa +3 tetap hanya uji
  manusia Yoga (FPS/sentuh, fun, audio). Link uji ?v=fun7.
  Tanpa publish/submit/video.

## Putaran 11 — Movie Look 10 teknik (29 Des 2026, video tutorial Yoga)
Gap dari references/movie-look-10-techniques.md diterapkan, gameplay/balance
tidak disentuh:
- **1 Noise displacement**: bank salju/tebing segmen naik + noise 4 oktaf,
  bibir es noise, batu + bola es displacement multi-oktaf (tanpa tris baru
  di bola/batu).
- **6 Water/ice shader**: air retakan bergerak (2 sampel scroll berlawanan)
  + foam ring berdenyut di bibir retakan + glint; sheen meltwater bands
  melayang di es jalur. Uniform waktu bersama.
- **7 Volumetric cone**: shaft kuil + tungku merged 1 call additive;
  cone lantern penjaga 1 call (flare sprite lama dihapus, kabut 2→1
  sprite besar, kompensasi budget).
- **8 Emissive transisi senja**: dusk jatuh mengikuti progres penyeberangan
  — dawnGlow memudar, hemi/fog mendingin, emissive bara 1,7→2,8, retakan
  dan cone lantern menguat. Terukur QA dusk 0,168→0,259, emissive naik.
- **9 Particle spray + kunang bara**: 130 spray salju tepi pantai (jatuh)
  + 70 kunang bara oranye (hover) dalam 1 Points vertex-color, 1 call.
- **10 Bloom + ACES grading**: comp shader split-tone teal shadow/warm
  highlight + saturasi 1,14 + vignette; ACES renderer tetap.
- Sudah ada sebelumnya: procedural modeling, instanced foliage, PBR foto,
  shadow mapping, godrays aurora, partikel salju/spark.
- QA qa/fun8.cjs exit 0 error 0: movie-look PASS (200 partikel, cone,
  dusk+emissive naik), opening arc/beacon, drain 1,15, near-miss juice,
  bot sentuh MENANG L1 17,2 dtk game sisa hangat 96,8% 10 bara nearMiss 7.
  L3 medium 31.900 tris/120 calls (pas anggaran; percobaan pertama
  32.110/121 dipangkas bank+flare). Screenshot fun8-before (fun7) vs
  fun8-opening/dusk/gameplay/l3-mobile/win.
- Skor TIDAK naik: tetap 87/90 Muse, veto visual photorealistic aktif
  (teknik film ≠ bukti photorealistic), total terkunci 75/100, Kunci
  Manusia 0/10. Kekurangan: karakter prosedural tanpa rig .glb, pohon
  jauh siluet, FPS/fun/audio HP asli belum terbukti. Link uji ?v=fun8.
  Tanpa publish/submit/video.
