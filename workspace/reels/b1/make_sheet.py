# B-1 sound sheet: copy of L-3's process. Real library sounds only, a sound on everything new, on the exact frame
# events: ../../remotion/src/b1events_<p>.json  ; voice: ../../remotion/public/b1v/mix_<p>.wav
import json,os,random,re,glob,wave
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'_sounds_l3.py')).read())   # L-3 sound table S, HIT, UIK, PRI, helpers
EL=os.path.expanduser('~/sfx-library/elevenlabs/')
# new F-1 ElevenLabs sounds (made only if present)
for k,fn,g in [('nriser','f1_riser.wav',-13),('nkey','f1_keycap.wav',-9),('nthunk','f1_heavy_thunk.wav',-12),('nmarker','f1_marker_scribble.wav',-12),
               ('nchime','f1_chime.wav',-13),('nzing','f1_burst.wav',-12),('ncoin','f1_coin_drop.wav',-12),('nconfirm','f1_confirm_click.wav',-12)]:
    if os.path.exists(EL+fn): S[k]=(EL+fn,None,g)
S['nstamp']=(EL+'f1_stamp_ink.wav',None,-11); S['ncard']=(EL+'f1_card_slide.wav',None,-14)
HIT|={'nthunk','nkey','ncoin','nstamp','stamp2'}
HAS=lambda k:k in S
def pick(*ks):
    for k in ks:
        if k in S: return k
    raise KeyError(ks)
PRI.update({'sign':3,'stS':4,'stR':3})
base='../../remotion/'
for p in ['ig','tt']:
    ev=json.load(open(f'{base}src/b1events_{p}.json')); s=ev['s']
    T=round(wave.open(f'{base}public/b1v/mix_{p}.wav').getnframes()/48000,3)
    C=[]; rnd=random.Random(11); n={}; lastk=-1
    def nx(key): n[key]=n.get(key,-1)+1; return n[key]
    def c(fr,k,label,dg=0,typing=False,pitch=0):
        f,sl,g=S[k]; fr=max(int(fr),1)
        d={'t':round(fr/30,3),'label':label,'file':f,'role':'hit' if k in HIT else 'ui' if k in UIK else 'foley','gain_db':g+3+dg,'_fr':fr,'_typing':typing,'_pri':PRI.get(k,1)}
        if sl: d['slice']=sl
        if k in HIT: d['highpass']=380; d['gain_db']-=2
        if pitch: d['pitch']=pitch
        C.append(d)
    def key(fr,label,dg=0):
        global lastk
        kk=rnd.choice([x for x in range(7) if x!=lastk]); lastk=kk; c(fr,'key%d'%kk,label,dg+rnd.choice([-1,0,0,1]),True)
    def term(fr,tag):   # terminal card pops
        c(fr,'openbig',tag+' terminal open',1); c(fr+2,'pcab',tag+' terminal paper',-3); c(fr+6,'chime2',tag+' glow',-6)
    E=ev
    # hook: headline + card + kicker
    c(1,'pop2','hook headline pop',2); c(2,'card','brief card in',-2); c(E['killed'],'stamp2','killed thud',0)
    c(E['749a'],'nstamp','7:49 stamp',-4); c(E['three2'],'st1','top 3 stamp',-2); c(E['drafts3'],'pill2','drafts pill',0)
    # card swaps
    swaps=[E['drafts3']-4,s['05'],s['06'],s['08'],s['10'],E['cal10']+4,s['12']+4,E['sent13'],s['14'],s['15'],s['16'],s['16']+26,s['16']+52,s['16']+78,s['17']]
    SW=['ncard','pw1','pi1','slide','pw2','pi2','card','pw3','pi3','stack','pw4','ncard','pw5','slide','pi1']
    for i,f in enumerate(swaps): c(f,SW[i%len(SW)],'card swap %d'%i,-2)
    # rail + step titles
    for i,k in enumerate(['04','07','09','12']):
        c(s[k],['tick','o1','o2','o3'][i],'rail step %d'%(i+1),1,False,[0,2,4,6][i]); c(s[k]+3,['po1','po2','po3','bu2'][i],'step title %d'%(i+1),-2)
    for j,k in enumerate(['15','16','17','18']): c(s[k]+2,['bu1','bu3','ppop','pp3'][j],'title '+k,-3)
    # stamps
    STP=['nstamp','stamp','st1','sign','st2','pin','st3','stamp2','tap','ok']
    for k,lab in [('typos5','typos stamp'),('inv6','overdue stamp'),('every8','your voice stamp'),('min10','1 minute stamp'),('brief13','daily brief stamp'),('drafts13','draft replies stamp'),('weekly13','weekly review stamp'),('749b','chose 7:49 stamp'),('drafts17','0 sent stamp'),('send17','you hit send stamp')]:
        c(E[k],STP.pop(0),lab,-3)
    for k in ['logos15','sam15','refund15']: c(E[k],['o1','o2','o3'][['logos15','sam15','refund15'].index(k)],'pin '+k,0)
    # But / step 4
    c(s['11']-2,'pout','card out',-3); c(E['but11'],'chip','But word',-1); c(E['but11']+12,'stampbig','step 4 slam',0); c(E['work11']-10,'pill','actually work pill',-2)
    c(E['real16'],'chime2','real run shimmer',-4)
    # CTA
    c(s['18']-4,'ncard','comment box in',0)
    for i in range(5): key(s['18']+6+3*i,'key BRIEF %d'%i,0)
    c(E['free18'],'chime','free chime',-2)
    c(ev['LS'],'loop','loop fade',-2)
    # status chip flips: skip where another non-chip sound lands within 3 frames
    others=[x['_fr'] for x in C]
    for i,f in enumerate([]):
        f=max(f,1)
        if any(abs(o-f)<=3 for o in others): continue
        c(f,['chip','tick','pill2','chip','pill'][i%5],'status chip flip',-3)
    # density pruner (same as L-3)
    ch=True; dropped=[]
    while ch:
        ch=False
        Nn=sorted([x for x in C if not x['_typing']],key=lambda x:x['_fr'])
        for x in Nn:
            win=[y for y in Nn if x['_fr']<=y['_fr']<x['_fr']+6]
            if len(win)>3:
                v=min(win,key=lambda y:(y['_pri'],-y['_fr'])); C.remove(v); dropped.append((v['_fr'],v['label'])); ch=True; break
    C.sort(key=lambda d:d['t'])
    for d in C:
        if d['label'].startswith(('scale tips','several x','way more')): d['highpass']=380; d['gain_db']-=2
        if d['label'].startswith('scale tips'): d['keep_level']=True
    for d in C:
        for k in ['_fr','_typing','_pri']: d.pop(k,None)
    json.dump({'duration':round(T+1,3),'keep_audio':'yes','base_audio':[os.path.abspath(f'{base}public/b1v/mix_{p}.wav')],'cues':C},open(f'sheet_{p}.json','w'),indent=0)
    print(p,len(C),'cues; dropped',len(dropped),dropped)
