# L-5 sound sheet: copy of L-3's process. Real library sounds only, a sound on everything new, on the exact frame
# events: ../../remotion/src/l5events_<p>.json  ; voice: ../../remotion/public/l5v/mix_<p>.wav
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
    ev=json.load(open(f'{base}src/l5events_{p}.json')); s=ev['s']
    T=round(wave.open(f'{base}public/l5v/mix_{p}.wav').getnframes()/48000,3)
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
    TS=[('openbig','pcab','chime2'),('pw1','pw2','ping'),('pw3','pp5','glass'),('openbig','pul','chime2')]; ti=[0]
    def term(fr,tag):
        a,b,g=TS[ti[0]%4]; ti[0]+=1; c(fr,a,tag+' terminal open',1); c(fr+6,g,tag+' glow',-6)
    # 01 hook
    c(1,'pop2','thinking bubble pop',2); c(8,'tap','sticky note',-2)
    for i in range(4): c(6+i*24,['t1','t2','t3','tmr'][i%4],'tokens tick %d'%i,-6,True)
    c(ev['limit1'],pick('nthunk','v6'),'limit shake',0); c(ev['need1']-4,'stR','does a rename need this stamp',1)
    # 02
    term(s['02']-3,'02'); c(ev['default2']-4,'mc2','toggle flips on',2); c(ev['default2'],'nstamp','ON by default stamp',-4)
    for i in range(3): c(ev['rename2']+i*6-2,['pf3','pw5','pdrop'][i],'task sticky %d'%(i+1),0)
    c(ev['eats2'],'stampbig','eats your limit pill',-2)
    # 03
    term(s['03']-3,'03'); [key(ev['effort3']-4+2*i,'keystroke /effort',-1) for i in range(7)]
    c(ev['down3']-2,'slide','slider drops',2)
    c(ev['easy3'],'bu1','low lane chips',-2)
    c(ev['high3']-2,'pi2','high lane',0); c(ev['hard3'],'stamp','plan the app chip',-2)
    # 04
    c(ev['anth4']-6,'ncard','docs card',2); c(ev['billed4'],pick('nmarker','scribble'),'highlight billed',0)
    c(ev['tens4'],'sign','highlight tens of thousands',0); c(ev['tens4']+6,'nzing','red burst',0); c(ev['req4'],'stS','per request stamp',0)
    # 05
    c(s['05']-3,'pi1','scene same plan',0); c(s['05'],'bar1','usage bar',0); c(ev['same5'],'stamp2','same plan stamp',1); c(ev['more5'],pick('nchime','chime'),'way more work chime',1)
    for i in range(3): c(s['05']+8+i*20,['tap','tok','tap'][i],'footstep %d'%i,-6,True)
    c(ev['wall5']-4,'wooden','wall appears',0)
    # 06
    c(s['06']-3,'slide','phone pops',2)
    for f in ev['keys6']: key(f,'keystroke LIMIT',0)
    c(ev['send6'],'send','send swoosh',0); c(ev['play6']-2,'np1','DM card lands',1)
    c(ev['LS'],'loop','loop fade',-2)
    others=[x['_fr'] for x in C]
    for i,f in enumerate([s[k]-3 for k in ('02','03','04','05','06')]):
        if any(abs(o-f)<=3 for o in others): continue
        c(f,['chip','tick','pill2','chip','pill'][i%5],'status chip flip',-3)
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
        for k in ['_fr','_typing','_pri']: d.pop(k,None)
    json.dump({'duration':round(T+1,3),'keep_audio':'yes','base_audio':[os.path.abspath(f'{base}public/l5v/mix_{p}.wav')],'cues':C},open(f'sheet_{p}.json','w'),indent=0)
    print(p,len(C),'cues; dropped',len(dropped))
