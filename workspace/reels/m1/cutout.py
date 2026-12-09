# Brick JPGs (white bg) -> transparent PNGs in public/brick/png/, same canvas size so mouth frames line up.
import sys, numpy as np
from PIL import Image
from scipy import ndimage
D='/home/claude/the-exact-method/workspace/remotion/public/brick/'
def cut(src, dst):
    a=np.asarray(Image.open(src).convert('RGB')).astype(int)
    white=(a.min(2)>232)&((a.max(2)-a.min(2))<18)
    lab,_=ndimage.label(white)
    edge=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
    bg=np.isin(lab,list(edge))
    H=a.shape[0]
    for i,sl in enumerate(ndimage.find_objects(lab),1):
        if i in edge or sl is None: continue
        m=lab[sl]==i; area=m.sum(); cy=(sl[0].start+sl[0].stop)/2
        if area>2500 and cy<0.62*H and (a[sl][m].min(1)>244).mean()>0.9: bg[sl]|=m
    bg=ndimage.binary_opening(bg,iterations=1)
    alpha=np.where(bg,0,255).astype(np.uint8)
    alpha=np.asarray(Image.fromarray(alpha).filter(__import__('PIL.ImageFilter',fromlist=['x']).GaussianBlur(0.8)))
    out=np.dstack([a.astype(np.uint8),alpha]); Image.fromarray(out,'RGBA').save(dst)
import glob,os
os.makedirs(D+'png',exist_ok=True)
for f in sorted(glob.glob(D+'*.jpg')+glob.glob(D+'gen/*.png')):
    n=os.path.splitext(os.path.basename(f))[0]
    cut(f,D+'png/'+n+'.png'); print(n)
