import numpy as np, cv2, onnxruntime as ort, sys
from scipy.interpolate import RBFInterpolator
from PIL import Image
so=ort.SessionOptions(); so.log_severity_level=3
L=ort.InferenceSession('ins/2d106det.onnx',so); GA=ort.InferenceSession('ins/genderage.onnx',so); ID=ort.InferenceSession('ins/w600k_r50.onnx',so)
def crop(im,c,size,out): s=out/size; M=np.array([[s,0,out/2-c[0]*s],[0,s,out/2-c[1]*s]],np.float32); return cv2.warpAffine(im,M,(out,out)),M
def lmk(im,c,size,n=3):
    """im RGB; box centre and size; a few rounds so that the box settles on the face"""
    for _ in range(n):
        a,M=crop(im,c,size*1.5,192); p=L.run(None,{L.get_inputs()[0].name:a.transpose(2,0,1)[None].astype(np.float32)})[0].reshape(-1,2); p=(p+1)*96; Mi=cv2.invertAffineTransform(M); q=p@Mi[:,:2].T+Mi[:,2]; lo,hi=q.min(0),q.max(0); c=(lo+hi)/2; size=max(hi-lo)
    return q,c,size
def age(im,c,size): a,_=crop(im,c,size*1.5,96); r=GA.run(None,{GA.get_inputs()[0].name:a.transpose(2,0,1)[None].astype(np.float32)})[0][0]; return round(float(r[2]*100))
REF=np.array([[38.2946,51.6963],[73.5318,51.5014],[56.0252,71.7366],[41.5493,92.3655],[70.7299,92.2041]],np.float32)
def five(q): return np.array([q[33:43].mean(0),q[87:97].mean(0),q[86],q[52],q[61]],np.float32)
def emb(im,q): M,_=cv2.estimateAffinePartial2D(five(q),REF,method=cv2.LMEDS); a=cv2.warpAffine(im,M,(112,112)); e=ID.run(None,{ID.get_inputs()[0].name:((a.astype(np.float32)-127.5)/127.5).transpose(2,0,1)[None]})[0][0]; return e/np.linalg.norm(e)
W,H=1344,768
BOX=[((W*.27,330),230),((W*.75-10,330),230)]
def warp(paint,base,k=1.0):
    P=np.asarray(paint); B=np.asarray(base); out=np.zeros_like(P); info=[]
    X,Y=np.meshgrid(np.arange(W,dtype=np.float32),np.arange(H,dtype=np.float32)); dx=np.zeros((H,W),np.float32); dy=dx.copy()
    for (c,s) in BOX:
        qp,cp,sp=lmk(P,c,s); qb,cb,sb=lmk(B,c,s); info.append((qp,qb,cp,sp,cb,sb)); t=np.linspace(0,2*np.pi,28,endpoint=False); ring=np.stack([cb[0]+np.cos(t)*sb*1.05,cb[1]+np.sin(t)*sb*1.05],1)
        A=np.concatenate([qb,ring]); D=np.concatenate([(qp-qb)*k,ring*0]); f=RBFInterpolator(A,D,kernel='thin_plate_spline',smoothing=4.0)
        x0,x1=int(max(cb[0]-sb*1.1,0)),int(min(cb[0]+sb*1.1,W)); y0,y1=int(max(cb[1]-sb*1.1,0)),int(min(cb[1]+sb*1.1,H)); gx,gy=np.meshgrid(np.arange(x0,x1,4),np.arange(y0,y1,4)); d=f(np.stack([gx.ravel(),gy.ravel()],1)).reshape(gx.shape+(2,)); r=np.hypot(gx-cb[0],gy-cb[1])/sb; d*=np.clip((1.07-r)/.18,0,1)[...,None]
        dx[y0:y1,x0:x1]+=cv2.resize(d[...,0].astype(np.float32),(x1-x0,y1-y0)); dy[y0:y1,x0:x1]+=cv2.resize(d[...,1].astype(np.float32),(x1-x0,y1-y0))
    return Image.fromarray(cv2.remap(P,X+dx,Y+dy,cv2.INTER_LANCZOS4,borderMode=cv2.BORDER_REFLECT)),info
if __name__=='__main__':
    U='/mnt/user-data/uploads/output/'; n,tag=sys.argv[1],sys.argv[2]; w,h=448,256; ids=[int(x) for x in sys.argv[3].split(',')]; S=Image.new('RGB',(w*3,h*len(ids)))
    for r,i in enumerate(ids):
        b=Image.open(f'base-{n}-{i}.png').convert('RGB'); p=Image.open(U+f'ledger-{tag}-{n}-{i}_00001_.png').convert('RGB'); o,info=warp(p,b); o.save(f'warp-{n}-{i}.png')
        A=np.asarray(p); print(n,i,'off mm',[round(float(np.hypot(*(q[0]-q[1]).T).mean()/1.72*1.0),1) for q in info],'age',[age(A,q[2],q[3]) for q in info],'front~side',round(float(emb(A,info[0][0])@emb(A,info[1][0])),2))
        for k,x in enumerate((b,p,o)): S.paste(x.resize((w,h)),(k*w,r*h))
    S.save('look.jpg',quality=88)
