# P-7: src/p7timing_<p>.json (frames) + src/p7mouth_<p>.json from whisper word align (mix.py) + mix RMS.
import json, subprocess, numpy as np, re
R='/home/claude/the-exact-method/workspace/'; FPS=30
lines=[l.rstrip('\n').split('|',1) for l in open(R+'remotion/public/p7v/lines.txt') if '|' in l]
NUM={'nine':'9','zero.':'0.','Zero.':'0.','seven.':'7.','three':'3','five':'5','Nine':'9','zero':'0'}
for p in ['ig','tt']:
    A=json.load(open(R+f'remotion/public/p7v/align_{p}.json'))['words']; k=0; out=[]
    for i,txt in lines:
        if i.startswith('09') and i!=f'09{p}': continue
        ws=[]
        for t in txt.split():
            a=A[k]; k+=1
            s=round(a['start']*FPS); ws.append({'w':NUM.get(t,t),'s':s,'e':max(round(a['end']*FPS),s+2)})
        out.append({'id':i[:2],'start':ws[0]['s'],'end':ws[-1]['e'],'text':txt,'words':ws})
    assert k==len(A),(p,k,len(A))
    end=out[-1]['end']+3; total=end+30
    json.dump({'lines':out,'end':end,'total':total},open(R+f'remotion/src/p7timing_{p}.json','w'))
    pcm=subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-i',R+f'remotion/public/p7v/mix_{p}.wav','-f','f32le','-ac','1','-ar','48000','-'],capture_output=True).stdout
    x=np.frombuffer(pcm,np.float32); spf=48000//FPS; n=total
    rms=np.array([np.sqrt(np.mean(x[f*spf:(f+1)*spf]**2)) if f*spf<len(x) else 0 for f in range(n)])
    speak=np.zeros(n,bool)
    for l in out:
        for w in l['words']: speak[w['s']:w['e']+1]=True
    v=rms[speak]; lo,hi=np.percentile(v,35),np.percentile(v,70)
    lvl=[0 if not speak[f] else (2 if rms[f]>=hi else 1 if rms[f]>=lo else 0) for f in range(n)]
    json.dump(lvl,open(R+f'remotion/src/p7mouth_{p}.json','w'))
    print(p,'end',end,'total',total,[(l['id'],l['start']) for l in out])
