import sys
from PIL import Image, ImageDraw, ImageFont
import glob
U='/mnt/user-data/uploads/output/ledger-'; F=[f for f in glob.glob('/usr/share/fonts/**/*.ttf',recursive=True) if 'Bold' in f and ('Sans' in f)][0]
def num(im,t,s=64): d=ImageDraw.Draw(im); f=ImageFont.truetype(F,s); b=d.textbbox((0,0),t,font=f); d.rectangle((0,0,b[2]+44,b[3]+28),fill=(20,20,20)); d.text((22,8),t,font=f,fill=(255,255,255)); return im
P='/home/claude/picpage/pics/'
for n,get in(('rita',lambda v,i:f'fin-h54-{v}-rita-{i}.png'),('mandy',lambda v,i:U+f'f55-{v}-mandy-{i}_00001_.png')):
    O=Image.new('RGB',(6*400,505))
    for i in range(1,7):
        a=[Image.open(get(v,i)).convert('RGB').crop((0,40,768,1010)) for v in('qf','qs')]; s=Image.new('RGB',(1546,970),(255,255,255)); s.paste(a[0],(0,0)); s.paste(a[1],(778,0)); num(s,str(i)).save(P+f'{n}-face-{i}.jpg',quality=90)
        O.paste(num(a[0].copy(),str(i),90).resize((400,505),Image.LANCZOS),((i-1)*400,0))
    O2=Image.new('RGB',(1200,1010)); O2.paste(O.crop((0,0,1200,505)),(0,0)); O2.paste(O.crop((1200,0,2400,505)),(0,505)); O2.save(P+f'{n}-faces.jpg',quality=90)
