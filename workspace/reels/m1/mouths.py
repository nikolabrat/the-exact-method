# Paste only the mouth from each Gemini edit onto Brick's original pose, so faces/lines stay identical between frames.
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage
U='/mnt/user-data/uploads/Downloads/'; B='/home/claude/the-exact-method/workspace/remotion/public/brick/'
G=lambda n: U+f'Gemini_Generated_Image_{n}.jpeg'
JOBS=[('brick','open',G('6oasws6oasws6oas')),('b-arms','mid',U+'brick-arms-mid.png'),('b-arms','open',G('8k2qow8k2qow8k2q')),
('b-catch','mid',G('8lbh168lbh168lbh')),('b-catch','open',G('vkdlupvkdlupvkdl')),('b-facepalm','mid',G('tnhr11tnhr11tnhr')),('b-facepalm','open',G('ez3va4ez3va4ez3v')),
('b-hips','mid',G('79b77m79b77m79b7')),('b-hips','open',G('2fvy1z2fvy1z2fvy')),('b-phone','mid',G('x9nsanx9nsanx9ns')),('b-phone','open',G('euae0reuae0reuae')),
('b-shock','closed',G('ayt8q6ayt8q6ayt8')),('b-shock','mid',G('9hxys89hxys89hxy')),('b-shrug','mid',G('fj4trfj4trfj4trf')),('b-shrug','open',G('vaq69vvaq69vvaq6')),
('b-think','mid',G('lq116flq116flq11')),('b-think','open',G('ks534rks534rks53'))]
def shift_est(a,b):
    F=np.fft.fft2(a)*np.conj(np.fft.fft2(b)); c=np.fft.ifft2(F/(abs(F)+1e-6)).real
    y,x=np.unravel_index(c.argmax(),c.shape); H,W=a.shape
    return (y if y<H//2 else y-H, x if x<W//2 else x-W)
log=[]
for pose,var,src in JOBS:
    base=np.asarray(Image.open(B+pose+'.jpg').convert('RGB')).astype(float)
    g=np.asarray(Image.open(src).convert('RGB').resize((848,1264),Image.LANCZOS)).astype(float)
    H=base.shape[0]; top=slice(0,int(H*0.32))
    dy,dx=shift_est(base[top].mean(2),g[top].mean(2))
    g=ndimage.shift(g,(dy,dx,0),order=1,mode='nearest')
    d=np.abs(base-g).mean(2); W0=np.zeros_like(d); W0[235:340,365:515]=1; d=d*W0
    m=ndimage.binary_closing(d>30,iterations=2)
    lab,n=ndimage.label(m)
    if n==0: log.append((pose,var,'NO DIFF')); continue
    sizes=ndimage.sum(m,lab,range(1,n+1)); k=int(np.argmax(sizes))+1
    ys,xs=np.where(lab==k); cy,cx=ys.mean(),xs.mean(); h=np.ptp(ys)+1; w=np.ptp(xs)+1
    yy,xx=np.mgrid[0:H,0:848]
    ell=(((yy-cy-6)/(h/2+34))**2+((xx-cx)/(w/2+26))**2)<=1
    mask=np.asarray(Image.fromarray((ell*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(6)))/255.
    out=base*(1-mask[...,None])+g*mask[...,None]
    Image.fromarray(out.clip(0,255).astype(np.uint8)).save(B+f'gen/{pose}-{var}.jpg',quality=95)
    log.append((pose,var,f'shift {dy},{dx} mouth {int(cx)},{int(cy)} {w}x{h}'))
for l in log: print(*l)
