# B-1 sound sheet: copy of L-3's process. Real library sounds only, a sound on everything new, on the exact frame
# events: ../../remotion/src/b1events_<p>.json  ; voice: ../../remotion/public/b1v2/mix_<p>.wav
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
    T=round(wave.open(f'{base}public/b1v2/mix_{p}.wav').getnframes()/48000,3)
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
    c(1,'pop2','hook headline pop',2); c(2,'card','brief card in',-2); c(E['killed'],'stamp2','killed thud',0); c(E['killed']+1,'k1w','burst',-4)
    c(E['assist']+4,'scribble','squiggle draw',-3)
    c(E['inbox2'],'nstamp','your inbox stamp',-4); c(E['cal2'],'v6','your week stamp',-4); c(E['day2'],'st1','top 3 stamp',-2); c(E['replies3'],'pill2','replies pill',0)
    swaps=[E['inbox2']-2,E['cal2']-2,E['day2']-2,E['replies3']-4,s['04'],E['switch5']-6,s['06'],E['instr7'],s['08'],E['inv8']-8,s['10'],E['then11'],E['eight11']+14,s['12'],s['12']+24,s['12']+48,s['12']+72,s['13']]
    SW=['wb','ncard','pw1','pi1','slide','pw2','pi2','card','pw3','pi3','stack','pw4','wk2','pw5','lz1','paste','lz2','cw']
    for i,f in enumerate(swaps): c(f,SW[i%len(SW)],'card swap %d'%i,-2)
    for i,k in enumerate(['04','06','08','10']):
        c(s[k],['tick','o1','o2','o3'][i],'rail step %d'%(i+1),1,False,[0,2,4,6][i]); c(s[k]+3,['po1','po2','po3','bu2'][i],'step title %d'%(i+1),-2)
    for j,k in enumerate(['12','13','14']): c(s[k]+2,['bu1','bu3','ppop'][j],'title '+k,-3)
    STP=['nstamp','stamp','st2','sign','pin','st3','stamp2','tap','ok','st1','sign']
    for k,lab in [('plus5','plus menu stamp'),('typos7','typos stamp'),('instr7','instructions stamp'),('voice8','your voice stamp'),('inv8','overdue stamp'),('brief11','daily brief stamp'),('drafts11','draft replies stamp'),('weekly11','weekly review stamp'),('drafts13','0 sent stamp'),('decide13','you decide stamp')]:
        c(E[k],STP.pop(0),lab,-3)
    c(s['09']-2,'pout','card out',-3); c(E['but9'],'chip','But word',-1); c(E['but9']+12,'stampbig','step 4 slam',0); c(E['but9']+14,'kf1','step 4 burst',-4); c(E['work9']-10,'pill','actually work pill',-2)
    c(E['real12'],'chime2','real run shimmer',-4)
    c(s['14']-4,'ncard','comment box in',0)
    for i in range(5): key(s['14']+6+3*i,'key BRIEF %d'%i,0)
    c(E['setup14'],'chime','setup chime',-2)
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
    json.dump({'duration':round(T+1,3),'keep_audio':'yes','base_audio':[os.path.abspath(f'{base}public/b1v2/mix_{p}.wav')],'cues':C},open(f'sheet_{p}.json','w'),indent=0)
    print(p,len(C),'cues; dropped',len(dropped),dropped)
