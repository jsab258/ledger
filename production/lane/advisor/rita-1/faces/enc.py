import zipfile, pickle, numpy as np, json, struct, sys, time
from PIL import Image
def load(p):
    z=zipfile.ZipFile(p); pre=[n for n in z.namelist() if n.endswith('data.pkl')][0][:-8]
    DT={'FloatStorage':np.float32,'HalfStorage':np.float16}
    class S: 
        def __init__(s,n): s.n=n
    class U(pickle.Unpickler):
        def find_class(s,m,n):
            if n=='_rebuild_tensor_v2': return lambda st,off,size,stride,*a: np.lib.stride_tricks.as_strided(st[off:],size,[x*st.itemsize for x in stride]).copy()
            if n in DT: return n
            if n=='OrderedDict': return __import__('collections').OrderedDict
            raise ValueError((m,n))          # nothing else is let through
        def persistent_load(s,i): return np.frombuffer(z.read(pre+'data/'+i[2]),DT[i[1]])
    return U(z.open(pre+'data.pkl')).load()
W=load('taesd/taesdxl_encoder.pth')
def conv(x,k,stride=1):
    w=W[k+'.weight'].astype(np.float32); b=W.get(k+'.bias'); C,H,Wd=x.shape; f=w.shape[2]; p=f//2; X=np.pad(x,((0,0),(p,p),(p,p))) if p else x
    h2=(H+2*p-f)//stride+1; w2=(Wd+2*p-f)//stride+1; out=np.empty((w.shape[0],h2,w2),np.float32); M=w.reshape(w.shape[0],-1)
    for a in range(0,h2,48):
        n=min(48,h2-a); cols=[]
        for i in range(f):
            for j in range(f): cols.append(X[:,a*stride+i:a*stride+i+n*stride:stride,j:j+w2*stride:stride][:,:n,:w2])
        A=np.stack(cols,1).reshape(C*f*f,-1); out[:,a:a+n]=(M@A).reshape(-1,n,w2)
    if b is not None: out+=b.astype(np.float32)[:,None,None]
    return out
relu=lambda x:np.maximum(x,0)
def enc(img):
    x=img; i=0; ks=sorted({int(k.split('.')[0]) for k in W})
    for i in ks:
        if f'{i}.conv.0.weight' in W: y=relu(conv(x,f'{i}.conv.0')); y=relu(conv(y,f'{i}.conv.2')); y=conv(y,f'{i}.conv.4'); x=relu(y+(conv(x,f'{i}.skip') if f'{i}.skip.weight' in W else x))
        else: x=conv(x,str(i),2 if f'{i}.bias' not in W else 1)
    return x
def save(t,p):
    h=json.dumps({"latent_tensor":{"dtype":"F32","shape":list(t.shape),"data_offsets":[0,t.nbytes]},"latent_format_version_0":{"dtype":"F32","shape":[0],"data_offsets":[t.nbytes,t.nbytes]}}).encode(); h+=b' '*(-len(h)%8); open(p,'wb').write(struct.pack('<Q',len(h))+h+t.tobytes())
if __name__=='__main__':
    for n in sys.argv[1:]:
        t=time.time(); im=np.asarray(Image.open(f'{n}.png').convert('RGB'),np.float32).transpose(2,0,1)/255; L=enc(im)/.13025; print(n,L.shape,L.mean((1,2)).round(2),L.std((1,2)).round(2),round(time.time()-t,1)); save(L[None].astype(np.float32),f'/mnt/user-data/outputs/faces4/{n}c.latent')
