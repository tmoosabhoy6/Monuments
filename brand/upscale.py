import sys, torch, numpy as np
from PIL import Image
from spandrel import ModelLoader
src, model_path, out = sys.argv[1:4]
m = ModelLoader().load_from_file(model_path).eval()
im = np.asarray(Image.open(src).convert('RGB')).astype(np.float32)/255
t = torch.from_numpy(im).permute(2,0,1)[None]
with torch.no_grad(): y = m(t)
y = (y[0].permute(1,2,0).clamp(0,1).numpy()*255).round().astype(np.uint8)
Image.fromarray(y).save(out); print(out, y.shape)
