# Generates the app icon, splash screens and web icons (gold mark on warm black).
from PIL import Image, ImageDraw
import os
os.makedirs("resources", exist_ok=True)
BG=(23,22,21,255); GOLD=(224,168,90,255)
def mark(size, pad=0, bg=BG):
    im=Image.new("RGBA",(size,size),bg); d=ImageDraw.Draw(im)
    s=size-2*pad; o=pad+int(s*.2); e=pad+int(s*.8); r=int(s*.13); i=int((e-o)*.29)
    d.rounded_rectangle([o,o,e,e],radius=r,fill=GOLD)
    d.rounded_rectangle([o+i,o+i,e-i,e-i],radius=int(r*.45),fill=BG)
    return im
mark(1024).save("resources/icon-only.png")
mark(1024,120,(0,0,0,0)).save("resources/icon-foreground.png")
Image.new("RGBA",(1024,1024),BG).save("resources/icon-background.png")
mark(2732,900).save("resources/splash.png"); mark(2732,900).save("resources/splash-dark.png")
base=mark(1024)
for n in (192,512): base.resize((n,n),Image.LANCZOS).save(f"www/icon-{n}.png")
base.resize((180,180),Image.LANCZOS).save("www/apple-touch-icon.png")
