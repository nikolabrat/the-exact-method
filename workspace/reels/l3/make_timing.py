# L-3: src/l3timing_<p>.json (frames, with spk S/B) + src/l3mouth_<p>.json ({S:[..],B:[..]}). EL forced alignment ran on RAW lines; process.sh trims pauses + atempo 1.07,
# so each raw word time is mapped onto the processed line by envelope matching (monotone Viterbi over the trimmed-pause offset).
import json, subprocess, numpy as np
R='/home/claude/the-exact-method/workspace/'; FPS=30; V=R+'remotion/public/l3v/'
BRICK={'02','04','10','13','17','19'}
EL=json.load(open(R+'reels/l3/el_raw.json'))
lines=[l.rstrip('\n').split('|',1) for l in open(V+'lines.txt') if '|' in l]
def pcm(f,sr=16000):
    return np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-i',f,'-f','f32le','-ac','1','-ar',str(sr),'-'],capture_output=True).stdout,np.float32)
def env(x,hop=160): 
    n=len(x)//hop; return 20*np.log10(np.sqrt((x[:n*hop].reshape(n,hop)**2).mean(1))+1e-5).clip(-70,0)
def mapped(k):
    raw=pcm(V+f'raw_{k}.mp3'); er_=env(raw)           # 10 ms hop, raw timeline
    # tempo-adjust raw env: processed time = raw/1.07 - d
    pr=pcm(V+f'f{k}.wav'); ep=env(pr)
    ws=[(t,a/1.07,b/1.07) for t,a,b in EL[k]]
    D=np.arange(0,2.5,0.01); idx=lambda t:int(round(t*100))
    cost=np.zeros((len(ws),len(D)))
    for i,(t,a,b) in enumerate(ws):
        a0,b0=a-0.12,b+0.12
        for j,d in enumerate(D):
            c=0;n=0
            for tt in np.arange(a0,b0,0.01):
                rt=int(round(tt*1.07*100)); pt=idx(tt-d)
                if 0<=rt<len(er_) and 0<=pt<len(ep): c+=abs(er_[rt]-ep[pt]);n+=1
                else: c+=40;n+=1
            cost[i,j]=c/max(n,1)
    # monotone non-decreasing d
    acc=cost.copy(); bp=np.zeros_like(cost,int)
    for i in range(1,len(ws)):
        best=np.minimum.accumulate(acc[i-1]); 
        am=np.zeros(len(D),int); m=0
        for j in range(len(D)):
            if acc[i-1][j]<acc[i-1][m]: m=j
            am[j]=m
        acc[i]=cost[i]+best+0.02; bp[i]=am
    j=int(acc[-1].argmin()); ds=[0]*len(ws)
    for i in range(len(ws)-1,-1,-1):
        ds[i]=D[j]; j=bp[i][j]
    return [(t,a-ds[i],b-ds[i]) for i,(t,a,b) in enumerate(ws)]
for p in ['ig','tt']:
    S=json.load(open(V+f'timing_{p}.json'))['starts']; out=[]
    for i,txt in lines:
        if i.startswith('20') and i!=('20' if p=='ig' else '20tt'): continue
        off=S[i[:2]]; m=mapped(i); words=txt.split(); assert len(words)==len(m),(i,len(words),len(m))
        toks=[(w,a,b) for w,(t,a,b) in zip(words,m)]
        ws=[]
        for t,a,b in toks:
            s=round((a+off)*FPS); ws.append({'w':t,'s':s,'e':max(round((b+off)*FPS),s+2)})
        out.append({'id':i[:2],'spk':'B' if i[:2] in BRICK else 'S','start':ws[0]['s'],'end':ws[-1]['e'],'text':txt,'words':ws})
    out.sort(key=lambda l:l['start'])
    end=out[-1]['end']+3; total=end+8
    json.dump({'lines':out,'end':end,'total':total},open(R+f'remotion/src/l3timing_{p}.json','w'))
    x=pcm(V+f'mix_{p}.wav',48000); spf=48000//FPS; n=total
    rms=np.array([np.sqrt(np.mean(x[f*spf:(f+1)*spf]**2)) if f*spf<len(x) else 0 for f in range(n)])
    mouth={}
    for sp in ['S','B']:
        speak=np.zeros(n,bool)
        for l in out:
            if l['spk']!=sp: continue
            for w in l['words']: speak[w['s']:w['e']+1]=True
        v=rms[speak]; lo,hi=np.percentile(v,35),np.percentile(v,70)
        mouth[sp]=[0 if not speak[f] else (2 if rms[f]>=hi else 1 if rms[f]>=lo else 0) for f in range(n)]
    json.dump(mouth,open(R+f'remotion/src/l3mouth_{p}.json','w'))
    print(p,'end',end,'total',total)
    for l in out: print(p,l['id'],l['spk'],l['start'],l['end'])
