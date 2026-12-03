# National Monument logo

- `logo-original.png`: the logo as the owner supplied it (395×291, white ground).
- `logo-stacked-4x.png`: upscaled 4× with Real-ESRGAN (`RealESRGAN_x4plus`), background removed, trimmed.
- `logo-horizontal.png`: the mark beside the wordmark, both cut from the upscaled logo (header use).
- `logo-mark.png`: the mark alone (favicon and app icon).

The web sizes in `src/static/brand/` are made from these. To redo the upscale (needs Python with
`torch`, `spandrel`, `pillow`, `scipy`, and the `RealESRGAN_x4plus.pth` weights):

    python3 upscale.py logo-original.png RealESRGAN_x4plus.pth up.png
    python3 cutout.py up.png logo-stacked-4x.png
