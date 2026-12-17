# L-4: src/l4timing_<p>.json (frames; words from mix.py align, display merges) + src/l4mouth_<p>.json
import json, subprocess, numpy as np
R='/home/claude/the-exact-method/workspace/'; FPS=30; V=R+'remotion/public/l4v/'
lines=[l.rstrip('\n').split('|',1) for l in open(V+'lines.txt') if '|' in l]
MERGE={('slash','usage'):'/usage',('slash','usage.'):'/usage.',('slash','clear'):'/clear',('Claude','MD'):'CLAUDE.md',('forty-nine','thousand'):'49,000'}
for p in ['ig','tt']:
    A=json.load(open(V+f'align_{p}.json'))['words']; k=0; out=[]
    for i,txt in lines:
        if i.startswith('14') and i!='14'+p: continue
        ws=[]
        for w in txt.split():
            a=A[k]; k+=1; s=round(a['start']*FPS); ws.append({'w':w,'s':s,'e':max(round(a['end']*FPS),s+2)})
        j=0; m=[]
        while j<len(ws):
            if j+1<len(ws) and (ws[j]['w'],ws[j+1]['w']) in MERGE:
                m.append({'w':MERGE[(ws[j]['w'],ws[j+1]['w'])],'s':ws[j]['s'],'e':ws[j+1]['e']}); j+=2
            else: m.append(ws[j]); j+=1
        out.append({'id':i[:2],'start':m[0]['s'],'end':m[-1]['e'],'words':m})
    end=out[-1]['end']+3; total=end+40
    json.dump({'lines':out,'end':end,'total':total},open(R+f'remotion/src/l4timing_{p}.json','w'))
    x=np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-i',V+f'mix_{p}.wav','-af','highpass=250,lowpass=3500','-f','f32le','-ac','1','-ar','48000','-'],capture_output=True).stdout,np.float32)
    spf=48000//FPS; n=total
    rms=np.array([np.sqrt(np.mean(x[f*spf:(f+1)*spf]**2)) if f*spf<len(x) else 0 for f in range(n)])
    rms=np.convolve(rms,np.ones(3)/3,'same'); loc=np.array([rms[max(0,f-6):f+7].max() for f in range(n)])
    m=[0 if (loc[f]==0 or rms[f]/loc[f]<0.3 or rms[f]<0.012) else (2 if rms[f]/loc[f]>0.72 else 1) for f in range(n)]
    run=0
    for f in range(n):
        run=run+1 if f and m[f]==m[f-1] and m[f]>0 else 0
        if run and run%3==0: m[f]=1 if m[f]==2 else 2
    json.dump(m,open(R+f'remotion/src/l4mouth_{p}.json','w'))
    print(p,'end',end,'total',total,[(l['id'],l['start']) for l in out])
