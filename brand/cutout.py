import numpy as np, sys
from PIL import Image
from scipy import ndimage
im = np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(np.float32)
h,w,_ = im.shape
near = (im.min(axis=2) > 236)          # near-white
lab, n = ndimage.label(near)
border = set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]]))) - {0}
bg = np.isin(lab, list(border))
# letter counters in the wordmark (entirely below the lawn) are background too
for i, sl in enumerate(ndimage.find_objects(lab), 1):
    if sl is not None and sl[0].start > int(h*0.53):
        bg |= lab == i
# edge band: pixels within 3px of background get colour-to-alpha against white
band = ndimage.binary_dilation(bg, iterations=3) & ~bg
a = np.ones((h,w), np.float32)
a[bg] = 0
c = im.copy()
ab = (255 - im[band].min(axis=1)) / 255.0
ab = np.clip(ab*1.15, 0, 1)
a[band] = ab
safe = np.maximum(ab, 1e-3)[:,None]
c[band] = np.clip((im[band] - (1-safe)*255)/safe, 0, 255)
out = np.dstack([c, a*255]).round().astype(np.uint8)
img = Image.fromarray(out, 'RGBA')
bbox = img.getchannel('A').point(lambda v: 255 if v>8 else 0).getbbox()
img = img.crop(bbox)
img.save(sys.argv[2]); print(img.size, bbox)
