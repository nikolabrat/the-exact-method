# V-6: src/v6timing_<p>.json (frames, from ElevenLabs forced alignment of raw lines mapped onto the processed lines) + src/v6mouth_<p>.json
import json, subprocess, numpy as np
R='/home/claude/the-exact-method/workspace/'; FPS=30
EL=json.load(open(R+'reels/v6/el_align.json'))
lines=[l.rstrip('\n').split('|',1) for l in open(R+'remotion/public/v6v/lines.txt') if '|' in l]
for p in ['ig','tt']:
    A=EL[p]; k=0; out=[]
    for i,txt in lines:
        if i.startswith('06') and i!=f'06{p}': continue
        ws=[]
        for t in txt.split():
            a=A[k]; k+=1
            assert a[0]==t,(p,i,a[0],t)
            s=round(a[1]*FPS); ws.append({'w':t,'s':s,'e':max(round(a[2]*FPS),s+2)})
        out.append({'id':i[:2],'start':ws[0]['s'],'end':ws[-1]['e'],'text':txt,'words':ws})
    assert k==len(A)
    end=out[-1]['end']+8; total=end+34
    json.dump({'lines':out,'end':end,'total':total},open(R+f'remotion/src/v6timing_{p}.json','w'))
    pcm=subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-i',R+f'remotion/public/v6v/mix_{p}.wav','-f','f32le','-ac','1','-ar','48000','-'],capture_output=True).stdout
    x=np.frombuffer(pcm,np.float32); spf=48000//FPS; n=total
    rms=np.array([np.sqrt(np.mean(x[f*spf:(f+1)*spf]**2)) if f*spf<len(x) else 0 for f in range(n)])
    speak=np.zeros(n,bool)
    for l in out:
        for w in l['words']: speak[w['s']:w['e']+1]=True
    v=rms[speak]; lo,hi=np.percentile(v,35),np.percentile(v,70)
    lvl=[0 if not speak[f] else (2 if rms[f]>=hi else 1 if rms[f]>=lo else 0) for f in range(n)]
    json.dump(lvl,open(R+f'remotion/src/v6mouth_{p}.json','w'))
    print(p,'end',end,'total',total,[(l['id'],l['start'],len(l['words'])) for l in out])
