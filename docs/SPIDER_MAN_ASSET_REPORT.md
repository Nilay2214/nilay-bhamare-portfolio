# Spider-Man 3D Asset Inspection & License Report (V8.3)

## 1. Source Asset Inventory (Preserved Unmodified)
- **Primary Source Rig (`FBX`):** `ffhrig.fbx` (`4,822,028` bytes, FBX v7400)
- **Blender Reference (`BLEND`):** `ffhfinalrig.blend` (`5,037,580` bytes, 344-bone control rig)
- **Texture Archive (`ZIP`):** `Textures.zip` (`422,415,691` bytes, 40 PBR PNG maps across 8 materials)

> Note: Raw source `.blend`, `.fbx`, and 4K texture archives are kept outside `public/` and are not redistributed as standalone downloadable files.

---

## 2. Technical Inspection Report (`ffhrig.fbx`)
- **Model Format:** FBX v7400 → compiled to glTF 2.0 Binary (`public/models/spider-man/spider-man.glb`)
- **Mesh Count:** `3` (`bands`, `eyes`, `ffh` / `body`)
- **Polygon Count:** `49,662` polygons (`50,729` vertices)
- **Material Count:** `8` PBR materials (`Black`, `Boots`, `Frames`, `Lens`, `Logo`, `Mask`, `Red`, `Rubber`)
- **Texture Resolution:** Source `Textures.zip` maps; compiled into `1024×1024` WebP (`Black`, `Red`, `Mask`, `Boots`) and `512×512` WebP (`Frames`, `Lens`, `Logo`, `Rubber`) for `BaseColor`, `Metallic`, `Roughness`, and `Normal`
- **Armature & Bone Count:** `1` humanoid deform armature (`root`, `65` bones including articulated fingers `c_thumb1..3`, `c_index1..3`, `c_middle1..3`, `c_ring1..3`, `c_pinky1..3`)
- **Dimensions & Orientation:** `1.623 m × 0.454 m × 1.679 m` (upright `+Z` up in Blender / `+Y` up in glTF, facing viewer)
- **Existing Animation Clips in Source:** `1` 1-frame Mixamo T-pose placeholder (`Armature|mixamo.com|Layer0`), replaced with `14` custom-authored clips (`Idle`, `Greeting`, `Thinking`, `Pointing`, `Walking`, `Running`, `JumpStart`, `Jump`, `WebShoot`, `WebSwing`, `SwingRelease`, `Landing`, `Sitting`, `Celebrating`)
- **Optimized Web GLB Size:** `4,938,676` bytes (`4.93 MB`, Draco level 6 + WebP PBR textures)

---

## 3. License & Attribution Summary
- No standalone license or README text file was bundled inside `Textures.zip`, `ffhfinalrig.blend`, or `ffhrig.fbx`.
- In accordance with standard 3D asset licensing hygiene:
  - Raw source files (`.blend`, `.fbx`, and 4K texture maps) are **not** placed in `public/` or redistributed publicly.
  - Only the compiled, Draco-compressed web runtime asset (`public/models/spider-man/spider-man.glb`) is embedded in the portfolio website.
  - Character design depicts Spider-Man (Far From Home suit) for non-commercial personal portfolio showcase purposes; retain your original marketplace/creator download terms and attribution record alongside your project archive.
