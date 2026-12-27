import os, sys, json, numpy as np
os.environ['HUMAN_WORK']=os.path.dirname(os.path.abspath(__file__)); import body
B=body.Body()
def person(ident, scale, height, arm=62):
    i=np.zeros(45); 
    for k,v in ident.items(): i[k]=v
    th=np.zeros(204)
    for k,v in scale.items(): th[B.P[k]]=v
    return i,th
def build(ident,scale,pose):
    i,th=person(ident,scale,0)
    for k,v in pose.items(): th[B.P[k]]=np.radians(v)
    v,T,Q,S=B.pose(B.rest(i),th); return v,T
def girth(v,y,xmax=.30):
    # convex hull length of a slice without arms
    from scipy.spatial import ConvexHull
    m=(np.abs(v[:,1]-y)<.006)&(np.abs(v[:,0])<xmax); p=v[m][:,[0,2]]
    return ConvexHull(p).area*100 if len(p)>5 else 0
if __name__=='__main__':
    for n,id_ in (('zero',{}),('docker',{0:.55,1:-1.5,2:.6}),('f1',{1:1.5}),('f2',{1:2.5}),('f1thin',{0:-1,1:1.5}),('f1fat',{0:1,1:1.5})):
        v,T=build(id_,{},{}); h=v[:,1].max()-v[:,1].min()
        g=[(round(y,2),round(girth(v-[0,v[:,1].min(),0],y*h,.22))) for y in np.arange(.46,.80,.03)]
        print(n,round(h,3),g)
