# THAWLINE — Credits & asset licenses

All photo textures below are **CC0 1.0** (public domain, commercial use,
no attribution required; credited here anyway). Downloaded 29 Dec 2026 at
1K, compressed/resized to 512px WebP in `assets/` (~492 KB total).
No other external assets; geometry, audio and remaining textures are
procedural/original. Three.js r160 (MIT) vendored in `vendor/`.

| File in `assets/` | Source asset | Source |
|---|---|---|
| snow-diff/nor/rough.webp | snow_01 (Poly Haven) | https://polyhaven.com/a/snow_01 |
| bark-diff/nor.webp | pine_bark (Poly Haven) | https://polyhaven.com/a/pine_bark |
| rock-diff/nor.webp | rock_01 (Poly Haven) | https://polyhaven.com/a/rock_01 |
| pine-twig.webp | pine_tree_01 twig diffuse (Poly Haven), cropped + alpha + snow dusting | https://polyhaven.com/a/pine_tree_01 |
| ice-diff/nor/rough.webp | Ice001 (ambientCG), colour-graded blue | https://ambientcg.com/view?id=Ice001 |

License references (verified 29 Dec 2026):
- Poly Haven: https://polyhaven.com/license — all assets CC0.
- ambientCG: https://ambientcg.com/license — all assets CC0 1.0.

Rejected after verification (not used):
- Poly Haven pine_tree_01 / fir_tree_01 full models: glTF bin 914 MB /
  465 MB — far beyond web/HP budget; only the twig texture was taken.
- Kenney snow pines / local low-poly winter kits: CC0/free but flat
  stylized, no PBR — would not lift the photorealistic veto.
- Round 6 .glb hunt (29 Dec 2026, downloaded + inspected locally):
  kkyqr pine_tree_snowy.glb (CC0, 13.9 KB, 94 tris, 1 draw call) and
  Mint/Kenney snowman (CC0, 41 KB, 555 tris) fit budget easily but are
  flat vertex-color/low-poly with no PBR textures — same style rejection
  as Kenney; integrating them would regress the photo-textured forest.
  Mint Low Poly Snowy Pine is textured CC0 but 19,186 tris (1.3 MB) —
  >60% of the whole scene budget; no headless decimate tool on the VM
  (blender/gltfpack/meshoptimizer/assimp absent). Quaternius pines are
  textured but the pack zip is ~99 MB, per-pine tris unverified, and the
  site license now conflicts (pack page CC0 vs QAL v1.0 no-redistribution)
  — not clean CC0 for a shipped web bundle. KayKit Forest is CC0 but a
  single gradient atlas, no PBR, no snow variant. Conclusion: no verified
  CC0 PBR snow pine/character <5 MB and <3k tris exists ready to ship;
  procedural photo-textured forest strengthened instead (far-tree moonlit
  LOD tint + two-scale ice shader blend).
