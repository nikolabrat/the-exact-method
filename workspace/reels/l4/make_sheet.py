# L-4 sound sheet: copy of L-3's process. Real library sounds only, a sound on everything new, on the exact frame
# events: ../../remotion/src/l4events_<p>.json  ; voice: ../../remotion/public/l4v/mix_<p>.wav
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
    ev=json.load(open(f'{base}src/l4events_{p}.json')); s=ev['s']
    T=round(wave.open(f'{base}public/l4v/mix_{p}.wav').getnframes()/48000,3)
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
        a,b,g=TS[ti[0]%4]; ti[0]+=1; c(fr,a,tag+' terminal open',1); c(fr+2,b,tag+' terminal paper',-3); c(fr+6,g,tag+' glow',-6)
    # 01-02 hook
    c(1,'pop2','hook tile pop',2); c(4,'pill2','Limit reached pill',1)
    for i,f in enumerate([ev['card1'],ev['over1a'],ev['over1b']]): c(f,['ncard','pf3','pw5'][i],'same conversation card %d'%(i+1),[1,1,2][i]); (c(f+3,['pop2','bu1','bu2'][i],'card pop %d'%(i+1),-3) if i<2 else None)
    c(ev['limit1'],pick('nthunk','v6'),'limit tile shake',0); c(ev['over1b'],'kf2','red burst',0)
    c(ev['fix2'],'nstamp','here is the fix stamp',-5); c(ev['fix2']+3,'k1w','fix stamp knock',-2)
    # 03
    c(s['03']-3,'pi3','scene 03',0); c(ev['session3'],'pf2','1 session card',1); c(ev['day3'],'stamp2','open all day stamp',0)
    for i in range(10): c(ev['day3']-6+i*int(max(3,(ev['e']['03']-ev['day3'])/10)),['tmr','t1','t2','t3'][i%4],'clock tick %d'%i,-4,True)
    for i in range(6): c(ev['q3']+i*5,['o1','bu1','o2','bu3','o3','pill'][i],'question pill %d'%(i+1),-1,False,[0,2,4,1,3,5][i])
    c(ev['real3'],'pill2','without noticing pill',0)
    # 04
    c(s['04']-3,'pi1','scene 04',0); c(s['04'],'pdrop','conversation card',0)
    for i,f in enumerate([ev['sends4'],ev['whole4']+10,ev['every4']]): c(f,['pw4','pi2','send'][i],'stack flies to Claude %d'%(i+1),[0,1,2][i]); c(f+14,['cc','coin3','cc'][i],'Claude takes it %d'%(i+1),-2,False,[0,2,4][i])
    c(ev['every4']+2,'bu2','every message pill',-2)
    # 05
    c(ev['burn5'],pick('nriser','reveal'),'bar races',2); c(ev['faster5'],'stR','way faster stamp',1); c(ev['faster5']+8,'bam','bar hits full',0); c(ev['faster5']+9,'lz1','red burst',-2)
    # 06
    c(ev['screen6']-3,'pw2','rays',0); term(ev['screen6']-2,'06'); c(ev['exactly6'],pick('nmarker','scribble'),'mint scribble',1); c(ev['how6'],'stS','how it works stamp',0)
    # 07
    term(s['07']-3,'07'); [key(ev['usage7']-4+2*i,'keystroke /usage',-1) for i in range(6)]
    c(ev['skills7']-6,'card','usage card',2); c(ev['skills7'],'bar1','skills bar',0); c(ev['sub7'],'bar3b','subagents bar',0); c(ev['mcp7'],'pi2','mcp bar',-1)
    # 08-10
    c(s['08']-3,'pf3','fixes card',1); c(ev['fixes8']+9,'o2','blank row 2',-3,False,2); c(ev['share8'],'tick','% column highlight',1)
    c(ev['fixes8']-3,'tap','docs row lands',-2); c(ev['docs9'],'stamp','docs stamp',-2); c(ev['docs9']+3,'pw2','docs stamp paper',-3)
    c(ev['md9']+6,pick('nmarker','scribble'),'red scribble',1); c(ev['k9'],'pill','49k burst',-1)
    c(ev['press10']-4,pick('nkey','wb'),'F keycap',3); c(ev['f10'],'mc2','F press click',2); c(ev['f10']+1,'nzing','mint burst',-1); c(ev['applies10'],pick('nconfirm','ding'),'row fixed',2)
    # 11
    c(s['11']-3,'pi1','scene 11',0); c(ev['same11']-4,'cpour','stack collapses',0); c(ev['same11'],'stamp2','same plan stamp',1); c(ev['further11'],pick('nchime','chime'),'goes further chime',1); c(ev['further11']+2,'stS','goes further stamp',-2)
    # 12-13
    term(s['12']-3,'12'); c(ev['open12'],'o1','step 1',0); [key(ev['usage12']+2*i,'keystroke /usage',-1) for i in range(6)]; c(ev['top12'],'tick','read the top row',1)
    [key(ev['clear13']-4+2*i,'keystroke /clear',-1) for i in range(6)]; c(ev['clear13']+4,'lz2','clear burst',0); c(ev['switch13'],'stampbig','switch tasks stamp',-3)
    # 14
    c(s['14']-3,'slide','phone pops',2); c(s['14'],'open','phone land',-6)
    for f in ev['keys14']: key(f,'keystroke LIMIT',0)
    c(ev['send14'],'send','send swoosh',0); c(ev['play14']-2,'np1','DM card lands',3); c(ev['play14']-4,'chime2','DM chime',-4)
    c(ev['LS'],'loop','loop fade',-2)
    others=[x['_fr'] for x in C]
    for i,f in enumerate([s[k]-3 for k in ('03','04','06','08','09','10','11','12','14')]):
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
    json.dump({'duration':round(T+1,3),'keep_audio':'yes','base_audio':[os.path.abspath(f'{base}public/l4v/mix_{p}.wav')],'cues':C},open(f'sheet_{p}.json','w'),indent=0)
    print(p,len(C),'cues; dropped',len(dropped))
