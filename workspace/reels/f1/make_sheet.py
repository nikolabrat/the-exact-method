# F-1 sound sheet: copy of L-3's process. Real library sounds only, a sound on everything new, on the exact frame
# events: ../../remotion/src/f1events_<p>.json  ; voice: ../../remotion/public/f1v/mix_<p>.wav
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
    ev=json.load(open(f'{base}src/f1events_{p}.json')); s=ev['s']
    T=round(wave.open(f'{base}public/f1v/mix_{p}.wav').getnframes()/48000,3)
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
    # 0: hook scene
    c(1,'pop2','hook dial pop',2); c(3,'bu1','hook dial pill',0); c(6,'pill2','Limit reached pill',2)
    c(ev['fix1'],pick('nzing','kf1'),'fix1 orange burst',1); c(ev['fix1']+2,'bu1','fix1 burst pop',-3)
    c(ev['free1'],'nstamp','$0 stamp',-5); c(ev['free1']+3,'k1w','$0 stamp knock',-2)
    # 02 terminal
    term(s['02']-3,'02'); [key(f,'keystroke /usage',-1) for f in ev['keys2']]
    # 03 breakdown card
    c(ev['eat3'],'ncard','breakdown card pops',2); c(ev['eat3']+3,'pop2','breakdown card pop',-2); c(ev['eat3']+8,'bar1','eat3 bar slides',-1)
    c(ev['skill4']+3,'bar3b','skill bar slides',0); c(ev['sub4'],'pi1','sub bar slides',-1); c(ev['plug4'],'pi2','plug bar slides',-1)
    for i in range(5): c(ev['pct4']+i*3,['tmr','t1','t2','t3','tmr'][i],'pct4 count tick %d'%i,2,True)
    # 05-06
    for i,f in enumerate(ev['opstamps5']): c(f,['stamp2','wk1','k5w','k3w'][i],'Opus badge stamp %d'%(i+1),[1,0,0,0][i])
    c(ev['types6']+13,pick('nmarker','scribble'),'red scribble circle',1); c(ev['code6'],'pill','even typing code pill',-3); c(ev['code6']+2,'bu2','code pill pop',-12)
    # 07
    c(s['07']-3,'pi3','scene change 07',0)
    c(ev['anth7'],'stR','Anthropic docs stamp',1); c(ev['anth7']+2,'pw2','docs paper',-2)
    c(ev['opus7'],pick('ncoin','cc'),'Opus coin stack',2); c(ev['opus7']+8,'cpour','Opus coins pour',-1); c(ev['opus7']+18,'o3','Opus coin clink',-4,False,3)
    c(ev['sonnet7'],pick('ncoin','cc'),'Sonnet coin stack',0,False,4); c(ev['sonnet7']+5,'coin3','Sonnet coin clink',-3)
    c(ev['several7']-4,'bam','scale wind-up',-3); c(ev['several7'],pick('nthunk','v6'),'scale tips thunk',2); c(ev['several7']+3,'wooden','scale creak',-1); c(ev['several7']+8,'stS','several x per turn stamp',0)
    # 08 terminal
    term(s['08']-3,'08'); [key(f,'keystroke /model opusplan',-1) for f in ev['keys8']]
    c(ev['slash8']+30,'ding','success line ding',0)
    c(ev['op8'],'sign','mint scribble',1); c(ev['op8']+1,'nzing','mint burst',0); c(ev['op8']+6,'nstamp','built in free stamp',-7)
    # 09
    c(s['09']-3,'pf3','PLAN card',1); c(s['09']-3+2,'pf2','PLAN card paper',-3); c(ev['shift9'],pick('nkey','wb'),'Shift+Tab keycap',3); c(ev['shift9']+2,'mc2','keycap click',-1)
    for i,f in enumerate(ev['ticks9']): c(f,['o1','o2','o3'][i],'check tick %d'%(i+1),1,False,[0,2,4][i])
    c(ev['appr10'],pick('nconfirm','mc1'),'Approved button',2); c(ev['appr10']+1,'bu2','Approved pop',-3)
    c(ev['son10'],'pi1','arrow whoosh',3); c(ev['son10']+4,'pw5','BUILD card',0); c(ev['son10']+6,'pop2','BUILD card pop',-1)
    for i in range(8): key(ev['type10']+5*i,'code line %d'%(i+1),-3)
    c(ev['thinks11'],'bu3','thinks pill',0); c(ev['work11'],'bu1','work pill',0)
    # 12
    c(s['12']-3,'pi1','dial scene 12',0); c(ev['same12'],'stamp2','same plan stamp',1)
    c(ev['work12'],pick('nriser','reveal'),'dial needle sweep up',2); c(ev['work12']+2,'pi3','right meter refill sweep',-3)
    c(ev['work12']+4,'stS','way more work stamp',1); c(ev['work12']+16,pick('nchime','chime'),'green burst chime',2); c(ev['work12']+17,'o1','green burst sparkle',-2,False,7)
    # 13-14
    c(s['13']-3,'pw2','rays + Claude spotlight',0); c(s['13']-1,'chime2','spotlight shimmer',-2)
    for i,k in enumerate(['in14','inst14','buy14']): c(ev[k],['o1','bu1','o3'][i] if False else ['tick','bu1','o2'][i],'check pill '+k,0,False,[0,2,4][i])
    # 15
    c(s['15']-3,'ncard','phone pops',2); c(s['15']-3+3,'open','phone land',-6)
    for f in ev['keys15']: key(f,'keystroke LIMIT',0)
    c(ev['send15'],'send','send swoosh',0); c(ev['guide15'],'np1','DM card lands',3); c(ev['guide15']+2,'chime','DM chime',0); c(ev['guide15']+3,'np3','DM bell',-4)
    c(ev['LS'],'loop','loop fade',-2)
    # status chip flips: skip where another non-chip sound lands within 3 frames
    others=[x['_fr'] for x in C]
    for i,f in enumerate([0]+[s[k]-3 for k in ('02','05','07','08','09','12','13','15')]):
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
    json.dump({'duration':round(T+1,3),'keep_audio':'yes','base_audio':[os.path.abspath(f'{base}public/f1v/mix_{p}.wav')],'cues':C},open(f'sheet_{p}.json','w'),indent=0)
    print(p,len(C),'cues; dropped',len(dropped),dropped)
