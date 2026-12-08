# L-2: src/l2timing_<p>.json (frames) + src/l2mouth_<p>.json. EL forced alignment ran on RAW lines; process.sh trims pauses + atempo 1.07,
# so each raw word time is mapped onto the processed line by envelope matching (monotone Viterbi over the trimmed-pause offset).
import json, subprocess, numpy as np
R='/home/claude/the-exact-method/workspace/'; FPS=30; V=R+'remotion/public/l2v/'
EL=json.load(open(R+'reels/l2/el_raw.json'))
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
        if i.startswith('06') and i!=f'06{p}': continue
        off=S[i[:2]]; m=mapped(i); toks=[]; k=0
        while k<len(m):
            t,a,b=m[k]
            if t=='slash': t2,a2,b2=m[k+1]; toks.append(('/'+t2,a,b2)); k+=2
            else: toks.append((t,a,b)); k+=1
        ws=[]
        for t,a,b in toks:
            s=round((a+off)*FPS); ws.append({'w':t,'s':s,'e':max(round((b+off)*FPS),s+2)})
        out.append({'id':i[:2],'start':ws[0]['s'],'end':ws[-1]['e'],'text':txt,'words':ws})
    end=out[-1]['end']+3; total=end+8
    json.dump({'lines':out,'end':end,'total':total},open(R+f'remotion/src/l2timing_{p}.json','w'))
    x=pcm(V+f'mix_{p}.wav',48000); spf=48000//FPS; n=total
    rms=np.array([np.sqrt(np.mean(x[f*spf:(f+1)*spf]**2)) if f*spf<len(x) else 0 for f in range(n)])
    speak=np.zeros(n,bool)
    for l in out:
        for w in l['words']: speak[w['s']:w['e']+1]=True
    v=rms[speak]; lo,hi=np.percentile(v,35),np.percentile(v,70)
    json.dump([0 if not speak[f] else (2 if rms[f]>=hi else 1 if rms[f]>=lo else 0) for f in range(n)],open(R+f'remotion/src/l2mouth_{p}.json','w'))
    print(p,'end',end,'total',total,[(l['id'],l['start'],l['end']) for l in out])
