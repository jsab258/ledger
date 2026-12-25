# Where the tokens go: per job, by kind, by size of memory, by hour; and what a smaller memory would have saved.
# Reads only usage numbers, times, model names and the names of tools. No text is printed.
import json,os,sys,glob,collections,datetime
root,since=sys.argv[1],sys.argv[2]
P={'opus':(5,25),'fable':(10,50),'sonnet':(2,10),'haiku':(.1,.5)}
MARK=['2026-12-24T09:14','2026-12-24T11:14','2026-12-24T13:14','2026-12-24T15:14','2026-12-24T17:09','2026-12-24T19:14','2026-12-24T21:13','2026-12-24T23:13','2026-12-25T23:59']
def slot(t):
    for i,m in enumerate(MARK):
        if t<m: return i
    return len(MARK)
J=collections.defaultdict(lambda:collections.defaultdict(float)); H=collections.Counter(); T=collections.Counter(); TN=collections.Counter()
for f in glob.glob(os.path.join(root,'**','*.jsonl'),recursive=True):
    try:
        if os.path.getmtime(f)<datetime.datetime.fromisoformat(since.replace('Z','+00:00')).timestamp(): continue
        msgs={};order=[]
        for line in open(f,encoding='utf-8',errors='ignore'):
            if '"usage"' not in line and 'compact_boundary' not in line: continue
            try:d=json.loads(line)
            except Exception: continue
            t=d.get('timestamp') or ''
            if t<since: continue
            if d.get('subtype')=='compact_boundary': order.append(('C',t)); continue
            m=d.get('message') or {}
            if not isinstance(m,dict) or not m.get('usage'): continue
            i=m.get('id') or d.get('uuid')
            if i not in msgs: msgs[i]=[m['usage'],m.get('model','') or '',t,set()]; order.append(('M',i))
            else: msgs[i][0]=m['usage']
            for c in m.get('content') or []:
                if isinstance(c,dict) and c.get('type')=='tool_use': msgs[i][3].add(c.get('name'))
    except Exception: continue
    k=os.path.relpath(f,root).split(os.sep); name=k[0].replace('C--Users-Jafar-ledger-work-','')
    base=name.split('-')[0] if name.split('-')[0] in('words','words2') else name
    if 'subagents' in k or 'agent-' in k[-1]: base+=' helpers'
    j=J[base]
    for kind,i in order:
        if kind=='C': j['compactions']+=1; continue
        u,mo,t,tools=msgs[i]
        inp,cw,cr,o=[u.get(x) or 0 for x in('input_tokens','cache_creation_input_tokens','cache_read_input_tokens','output_tokens')]
        cc=u.get('cache_creation') or {}; h1=cc.get('ephemeral_1h_input_tokens') or 0; m5=max(cw-h1,0)
        pi,po=next((v for n,v in P.items() if n in mo),(5,25))
        new=(inp*pi+m5*pi*1.25+h1*pi*2)/1e6; again=cr*pi*.1/1e6; out=o*po/1e6; c=new+again+out
        j['new']+=new; j['again']+=again; j['out']+=out; j['all']+=c; j['calls']+=1; j['ctx']+=inp+cw+cr; j['max']=max(j['max'],inp+cw+cr); j['h1']+=h1; j['m5']+=m5
        for cap in(120,200):
            j['save%d'%cap]+=max(cr-cap*1000*.7,0)*pi*.1/1e6 if inp+cw+cr>cap*1000*.7 else 0
        H[slot(t)]+=c
        tn='+'.join(sorted(x for x in tools if x))[:40] or 'only words'; T[tn]+=c; TN[tn]+=1
tot=sum(j['all'] for j in J.values())
print('ALL %.0f'%tot)
print('%-22s %6s %5s %5s %5s %6s %6s %6s %5s %7s %7s'%('job','all','new','again','out','calls','ctx_k','max_k','cmpct','sv120','sv200'))
for n,j in sorted(J.items(),key=lambda x:-x[1]['all'])[:34]:
    print('%-22s %6.0f %5.0f %5.0f %5.0f %6d %6.0f %6.0f %5d %7.0f %7.0f'%(n[-22:],j['all'],j['new'],j['again'],j['out'],j['calls'],j['ctx']/j['calls']/1e3,j['max']/1e3,j['compactions'],j['save120'],j['save200']))
for k in('new','again','out','save120','save200','h1','m5'): print(k,'%.0f'%sum(j[k] for j in J.values()))
print('by time',[(i,round(v)) for i,v in sorted(H.items())])
print('by tool'); 
for n,v in T.most_common(14): print('%6.0f %6d %s'%(v,TN[n],n))
