import sys, numpy as np, align
from align import *
align.W,align.H=768,1344
U='/mnt/user-data/uploads/output/ledger-'
def fin(n,v,i,tag,src=None,k=1.0):
    align.BOX=[((384 if v=='qf' else 360,575),430)]; p=Image.open(src or U+f'{tag}-{v}-{n}-{i}_00001_.png').convert('RGB'); b=Image.open(f'{v}-{n}-{i}.png').convert('RGB'); o,info=warp(p,b,k); return p,b,o,info
if __name__=='__main__':
    n,v,tag=sys.argv[1:4]; ids=sys.argv[4].split(','); w,h=250,437; S=Image.new('RGB',(w*len(ids),h*2))
    for k,i in enumerate(ids):
        p,b,o,info=fin(n,v,i,tag); o.save(f'fin-{tag}-{v}-{n}-{i}.png'); q=lmk(np.asarray(o),info[0][4],info[0][5])[0]; print(n,v,i,'offset after mm',round(float(np.hypot(*(q-info[0][1]).T).mean()/2.72),1),'before',round(float(np.hypot(*(info[0][0]-info[0][1]).T).mean()/2.72),1)); S.paste(p.resize((w,h)),(k*w,0)); S.paste(o.resize((w,h)),(k*w,h))
    S.crop((0,0,S.width,h*2)).save('look.jpg',quality=88)
