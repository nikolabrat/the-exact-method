# L-3 sound sheet: real library sounds only, a sound on everything new, on the exact frame (events from src/m1events_<p>.json)
import json,glob,os,random
UI='/root/.claude/skills/real-sfx/vendor/node_modules/uisfx/sounds/'
OV=os.path.expanduser('~/sfx-library/openverse-cc0/'); EL=os.path.expanduser('~/sfx-library/elevenlabs/')
def ov(cat,part,sl=None,g=-11): return (glob.glob(f'{OV}{cat}/*{part}*')[0],sl,g)
def ui(n,style='organic',g=-14,sl=None): return (f'{UI}{style}/{n}.mp3',sl,g)
def el(n,g=-11,sl=None): return (EL+n,sl,g)
S={'beam':ov('whoosh','digital-whoosh-soft',[0,0.6],-12),'shatter':ov('paper_stack','tossed',[0,0.7],-13),'glass':ov('drop','pint-glass',[0,0.4],-16),
 'impact':('/home/claude/the-exact-method/workspace/reels/m1/out/_work/_slices/v6-thud_0_500.wav',None,-11),'stamp':ov('stamp','thump',[0,0.3],-12),'stamp2':el('stamp.wav',-12),'k6w':ov('drop','knock-on-door',[0,0.35],-9),'k1w':ov('drop','wood-knock-clean',[0,0.3],-13),'k2w':ov('drop','pint-glass',[0,0.4],-13),'k3w':ov('tap','bullet',[0,0.3],-14),'k4w':ui('purchase','soft',-16),'k5w':ui('snap','organic',-16),
 'stampbig':('/home/claude/the-exact-method/workspace/reels/m1/out/_work/_slices/v6-thud_0_600.wav',None,-9),
 'pw1':ov('paper_slide','paper-slide-wav',[0,0.4],-19),'pw2':ov('paper_flip','page-turn-02',[0,0.4],-19),'pw3':ov('paper_slide','sliding-envelope',[0,0.4],-19),'pw4':ov('paper_flip','page-turn-1_',[0,0.4],-19),'pw5':ov('paper_slide','paper-slide_7092',[0,0.4],-19),
 'pin':ov('whoosh','swing-1-9',[0,0.22],-14),'pout':ov('swish','swish-5',[0,0.35],-17),
 'bubble':ov('pop','brush-wav',[0,0.4],-15),'coin':el('pop.wav',-15),'pop2':ov('pop','brush2-wav',[0,0.4],-16),
 'pill':ui('badge','soft',-19),'pill2':ui('badge','glass',-20),'tick':ui('check','soft',-19),'chip':ui('progress-step','soft',-19),
 'ding':ui('progress-step','glass',-17),'ping':ov('notification','ping-wav',[0,0.6],-17),'tap':ui('press','glass',-18),'click':ov('mouse_click','mouse-click_69f154e0',[0,0.3],-13),
 'send':ui('send','glass',-14),'open':ui('open','soft',-17),'paste':ui('paste','soft',-16),'card':ov('paper_flip','page-turn-04',[0,0.5],-15),
 'po1':ov('swish','funny-swish',[0,0.35],-17),'po2':ov('swish','bamboo',[0,0.35],-18),'po3':ui('swipe','organic',-16),'bu1':ui('select','soft',-16),'bu2':ui('select','glass',-17),'bu3':ui('select','organic',-16),
 'e2':ui('error','organic',-20,[0,0.09]),'e3':ui('error','glass',-20,[0,0.09]),'e4':ui('snap','rubber',-20,[0,0.09]),'o1':ui('check','glass',-18,[0,0.18]),'o2':ui('check','soft',-18,[0,0.18]),'o3':ui('check','minimal',-18,[0,0.18]),'bar3b':ov('swish','bamboo',[0,0.4],-17),
 'pi1':ov('whoosh','wooden-stick',[0,0.22],-14),'pi2':ov('whoosh','digital-whoosh-soft',[0,0.22],-15),'pi3':ui('swipe','soft',-14),'t1':ui('check','organic',-28),'t2':ui('check','minimal',-28),'t3':ui('progress-step','soft',-29),
 'tbed0':ov('keyboard','typing',[0,1.4],-22),'tbed1':ov('keyboard','typing',[1.4,1.4],-22),
 'tmr':ui('tick','soft',-27) if os.path.exists(UI+'soft/tick.mp3') else ui('check','soft',-28),
 'err0':ui('error','soft',-20,[0,0.09]),'err1':ui('blocked','soft',-20,[0,0.09]),'ok':ui('check','organic',-18,[0,0.18]),
 'bar1':ov('swish','swish-5',[0,0.5],-17),'bar2':ov('whoosh','swing-1-5',[0,0.6],-13),'bar3':ov('swish','knife-swish-1',[0,0.3],-24),
 'scribble':ov('pencil_scratch','scribbling',[0,0.5],-13),'cash':ui('coupon','soft',-20),
 'tok':ov('whoosh','swing-1-9',[0,0.6],-15),'loop':ui('swipe','cinematic',-17),'strike':ov('pen_tick','sharpie',[0,0.35],-16)}
KD='/home/claude/the-exact-method/workspace/reels/m1/keys/'
for i in range(7): S['key%d'%i]=(KD+'key%d.wav'%i,None,-12)
for k,(f,_,_) in S.items(): assert os.path.exists(f),(k,f)
HIT={'k6w','k1w','k2w','k3w','stamp','stamp2','stampbig','impact'}; UIK={k for k,(f,_,_) in S.items() if '/uisfx/' in f}
PRI={'pw1':2,'pw2':2,'pw3':2,'pw4':2,'pw5':2,'open':2,'card':2,'beam':4,'shatter':4,'impact':4,'stamp':4,'stamp2':4,'stampbig':4,'send':3,'ping':3,'ding':3,'loop':3,'pin':3,'pout':3,'bubble':3,'token':3,'tok':3}

for i in range(7): pass
# extra L-3 variants
S['wooden']=ov('drop','wood-knock-clean',[0,0.3],-11)
S['coin2']=el('pop.wav',-13); S['coin3']=el('click.wav',-14)
S['stack']=el('stack.wav',-9,[0,0.8]); S['slide']=el('slide.wav',-15)
S['paperfall']=ov('paper_stack','tossed',[0,0.9],-11)
S['reveal']=ov('whoosh','swing-1-5',[0,0.8],-11); S['openbig']=ui('open','cinematic',-13) if os.path.exists(UI+'cinematic/open.mp3') else ui('open','soft',-13)
S['chime']=ui('check','glass',-12,[0,0.4]); S['chime2']=ui('progress-step','glass',-14)

S['wk1']=ov('drop','wood-knock_19',[0,0.3],-12); S['wk2']=ov('drop','wood-knock_4f',[0,0.3],-12)
S['st1']=ov('tap','steps1',[0,0.3],-12); S['st2']=ov('tap','steps2',[0,0.3],-12); S['st3']=ov('tap','steps3',[0,0.3],-12)
for i,n in enumerate(['left-mouse-click','double-00','click-sounds','mouse-clicks']): S['mc%d'%(i+1)]=ov('mouse_click',n,[0,0.25],-15)
S['pp3']=ov('pop','3-popping',[0,0.4],-15); S['pp5']=ov('pop','beer-can',[0,0.3],-17)
S['pf2']=ov('paper_flip','page-turn-2_',[0,0.5],-17); S['pf3']=ov('paper_flip','page-turn_ae',[0,0.5],-17); S['pcab']=ov('paper_slide','archive-cabinet',[0,0.6],-17); S['pul']=ov('paper_slide','underlining',[0,0.5],-17)
S['kf1']=ov('swish','knife-swish-1',[0,0.35],-14); S['kf2']=ov('swish','knife-swish-2',[0,0.35],-14); S['bam']=ov('swish','bamboo-pole',[0,0.4],-14)
S['np1']=ov('notification','ping-wav',[0,0.6],-16); S['np2']=ov('notification','ding-dong',[0,0.8],-17); S['np3']=ov('notification','high-pitched-bell',[0,0.7],-18)
S['pen']=ov('pen_tick','pen-writing',[0,0.6],-14); S['sign']=ov('pencil_scratch','signing',[0,0.6],-14)

N=EL
S['lz1']=(N+'l3n_laser_zap.wav',None,-12); S['lz2']=(N+'l3n_laser_zap2.wav',None,-12); S['stR']=(N+'l3n_stamp_rubber.wav',None,-11); S['stS']=(N+'l3n_stamp_slam.wav',None,-11)
S['cc']=(N+'l3n_coin_clink.wav',None,-15); S['cpour']=(N+'l3n_coin_pour.wav',None,-15); S['ppop']=(N+'l3n_paper_pop.wav',None,-15); S['wb']=(N+'l3n_wood_block.wav',None,-12)
S['cw']=(N+'l3n_card_whoosh.wav',None,-15); S['pdrop']=(N+'l3n_paper_drop.wav',None,-12); S['v6']=(N+'l3n_v6_thud.wav',None,-10)
S['impact']=S['v6']; S['stampbig']=(N+'l3n_v6_thud.wav',None,-9)
for k,(f,_,_) in S.items(): assert os.path.exists(f),(k,f)
HIT|={'lz1','lz2','stR','stS','wb','v6','pdrop','wooden','stack','paperfall','wk1','wk2','st1','st2','st3'}
PRI.update({'reveal':4,'chime':4,'stack':4,'paperfall':3,'chip':1})
import re
PW=['pw1','pw2','pw3','pw4','pw5']; CARD=['card','pop2','bubble','pop2']; TICK=['tick','o1','o2','o3','chip','mc1','mc3']; BUB=['bubble','bu1','bu2','bu3']
STP=['k1w','k5w','k3w']; WH=['pi1','pi2','pi3','pi1']; WO=['po1','pout','po3','po1']; COIN=['coin','coin2','coin3']
for p in ['ig','tt']:
    cues=json.load(open(f'cues_{p}.json')); T=round(float(__import__('wave').open(f'../../remotion/public/l3v/mix_{p}.wav').getnframes())/48000,3)
    C=[]; rnd=random.Random(7); n={}
    def nx(key): n[key]=n.get(key,-1)+1; return n[key]
    def c(fr,k,label,dg=0,typing=False,pitch=0):
        f,sl,g=S[k]; fr=max(int(fr),1)
        d={'t':round(fr/30,3),'label':label,'file':f,'role':'hit' if k in HIT else 'ui' if k in UIK else 'foley','gain_db':g+3+dg,'_fr':fr,'_typing':typing,'_pri':PRI.get(k,1)}
        if sl: d['slice']=sl
        if k in HIT: d['highpass']=230 if k not in ('stampbig','impact') else 190
        if pitch: d['pitch']=pitch
        C.append(d)
    lastk=-1
    for fr,what,fam in cues:
        w=what
        if w.startswith('laser beam'): i=int(w.split()[-1])-1; c(fr,['lz1','lz2','beam'][i],w,[3,4,3][i])
        elif w.startswith('token eater'): i=int(w.split()[2])-1; c(fr,['k6w','wb','stamp'][i],w,[0,0,1][i]); c(fr+[3,3,7][i],['shatter','pcab','pw5'][i],w+' shards',[-2,5,0][i]); 
        elif w=='KILLED stamp': c(fr,'stampbig','KILLED stamp BIG',3); c(fr+1,'wk2','KILLED knock',0); c(fr+6,'glass','debris',-3); c(fr-4,'bam','KILLED riser',0)
        elif w.startswith('close-up cut'): j=nx('cin'); c(fr,WH[j%4],w,2); 
        elif w.startswith('speech bubble'): c(fr,BUB[nx('bub')%4],w)
        elif w.startswith('back to wide'): c(fr,WO[nx('cout')%4],w,-1)
        elif w.startswith('Claude Pro'): c(fr,'pw2',w,2); c(fr+2,'bu1',w+' pop',-1)
        elif re.match(r'coin \d drops',w): j=int(w.split()[1])-1; c(fr,['cc','o1','o2','o3','t2'][j],w,[-1,-2,-2,-2,-9][j],False,[0,3,1,5,0][j])
        elif w.startswith('Claude orb'): c(fr,'pill2',w,0)
        elif w.startswith('scribble circle around'): c(fr,'pen',w,1)
        elif w=='scale appears': c(fr,'pcab',w,2); c(fr+6,'slide',w+' settle',-2)
        elif w=='file drops onto the scale': c(fr,'st1',w,-3); c(fr+2,'k3w',w+' thud',-1)
        elif w.startswith('scale tips'): c(fr,'stR',w,1); c(fr+3,'wooden',w+' wood creak',-1)
        elif re.match(r'task card \d pops',w): c(fr,['bu1','pop2','bu2','bu3'][nx('tc')%4],w,1)
        elif w.startswith('Opus badge'): c(fr,['tick','o1','o2','o3'][nx('ob')%4],w,-4)
        elif w.startswith('small speech bubble'): c(fr,['bu1','bu2','bu3','pop2'][nx('sb')%4],w,-3)
        elif w=='top status chip flips': c(fr,['chip','tick','pill2','chip','pill'][nx('chipf')%5],w,-3)
        elif w=='model picker card': c(fr,'open',w,1); c(fr+2,'pul',w+' paper',0)
        elif w.startswith('helper card'): c(fr,['pw1','pf2','pf3'][nx('hc')%3],w,2)
        elif w.startswith('Opus stamp'): c(fr,STP[nx('os')%3],w,-1)
        elif w=='search helper zooms in': c(fr,'cw',w,2); c(fr+3,'pi3',w+' tail',-3)
        elif w=='BIG Opus stamp': c(fr,'stS',w,3); c(fr-3,'pi1',w+' wind-up',-2)
        elif w=='quote card': c(fr,'pw4',w,2); c(fr+4,'ppop',w+' pop',0)
        elif w=='Opus coin column rises': c(fr,'cpour',w,3); c(fr+6,'bu1',w+' 1',-1); c(fr+14,'o3',w+' 2',-4); c(fr+24,'o2',w+' 3',-1,False,2); c(fr+36,'bu3',w+' 4',-3,False,3)
        elif w=='Sonnet column': c(fr,'pill2',w,2); c(fr+8,'t1',w+' 2',0); c(fr+20,'bu2',w+' 3',-5)
        elif w=='Haiku column (small)': c(fr,'cc',w,0)
        elif w.startswith('scribble circle'): c(fr,'sign',w,1)
        elif w.startswith('terminal opens'): c(fr-4,'reveal',w+' whoosh',2); c(fr,'openbig',w+' open',3); c(fr+2,'wk1',w+' burst',0); c(fr+8,'chime2',w+' glow',-3)
        elif w=='keystroke': 
            kk=rnd.choice([x for x in range(6) if x!=lastk]); lastk=kk; c(fr,'key%d'%kk,w,-1+rnd.choice([-1,0,0,1]),True)
        elif w.startswith('keystroke (keyword)'): kk=rnd.choice([x for x in range(6) if x!=lastk]); lastk=kk; c(fr,'key%d'%kk,w,0,True)
        elif w.startswith('model: haiku'): c(fr,'chime',w,4); c(fr+1,'scribble',w+' scribble',-1); c(fr+3,'ding',w+' ding',1,False,5); c(fr+12,'o1',w+' sparkle',0,False,7)
        elif w=='intern tag drops': c(fr,'wb',w,1); c(fr+3,'bu1',w+' pop',0)
        elif w=='two lanes appear': c(fr,'pul',w,2); c(fr+5,'slide',w+' settle',-1)
        elif w=='hard thinking card (Opus lane)': c(fr,'pw2',w,1)
        elif w.startswith('chore chip'): c(fr,['tick','o2','o3','o1','chip','t1'][nx('cc')%6],w,-2,False,[0,1,2,3,4,5][nx('ccp')%6]-0)
        elif w=='log pile falls': c(fr,'stack',w,1); c(fr+4,'pdrop',w+' scatter',0)
        elif w=='summary note pops': c(fr,'bu3',w,0)
        elif w=='summary slides to Opus': c(fr,'pf2',w,1)
        elif w=='usage card': c(fr,'open',w,0); c(fr+2,'pw1',w+' paper',-2)
        elif w.startswith('chore tick'): c(fr,TICK[nx('ct')%5],w,-3,False,min(nx('ctp')*2,4))
        elif w=='the wall appears': c(fr,'impact',w,-1); c(fr+2,'wk2',w+' brick',-1); c(fr-3,'po3',w+' sweep',-2)
        elif w=='way more room pill': c(fr,'pill',w,2); c(fr+2,'ding',w+' ding',0,False,4)
        elif w=='phone appears': c(fr,'cw',w,2); c(fr+3,'open',w+' land',-6)
        elif w=='send': c(fr,'send',w,0)
        elif w=='DM lands': c(fr,'np1',w,4); c(fr+2,'chime',w+' chime',1); c(fr+3,'np3',w+' bell',-3)
        elif w=='free guide stamp': c(fr,'k6w',w,3); c(fr+1,'st3',w+' knock',2); c(fr+5,'ding',w+' ding',-2,False,3)
        elif w.startswith('loop back'): c(fr,'loop',w,2); c(fr+4,'po1',w+' sweep',-3)
        else: raise SystemExit('unmapped: '+w)
    # density pruner
    ch=True; dropped=[]
    while ch:
        ch=False
        N=sorted([x for x in C if not x['_typing']],key=lambda x:x['_fr'])
        for x in N:
            win=[y for y in N if x['_fr']<=y['_fr']<x['_fr']+6]
            if len(win)>3:
                v=min(win,key=lambda y:(y['_pri'],-y['_fr'])); C.remove(v); dropped.append((v['_fr'],v['label'])); ch=True; break
    # gap filler: >3s gaps get a soft movement sound
    C.sort(key=lambda d:d['t'])
    ts=[0]+[d['t'] for d in C]+[T]; add=[]
    S['fa']=ui('swipe','soft',-24); S['fb']=ui('swipe','glass',-24); S['fc']=ui('swipe','minimal',-23); S['fd']=ui('swipe','rubber',-24); S['fe']=ui('swipe','zen',-24); S['ff']=ui('swipe','dreamy',-24)
    UIK|={'fa','fb','fc','fd','fe','ff'}
    FILL=['fa','fb','fc','fd','fe','ff']
    for a,b in zip(ts,ts[1:]):
        if b-a>2.4 and a>0:
            m=a+(b-a)/2; k=FILL[len(add)%6]; f,sl,g=S[k]
            d={'t':round(m,3),'label':'gap movement (%s)'%k,'file':f,'role':'ui','gain_db':g+3-1}
            if sl: d['slice']=sl
            add.append(d)
    for d in C:
        if d['label'].startswith(('the wall','BIG Opus stamp','free guide stamp')) and 'wind' not in d['label']: d['highpass']=300
        if d['label'].startswith(('coin 4','coin 5','file drops onto the scale thud')): d['keep_level']=True; d['gain_db']-=10
    C+=add; C.sort(key=lambda d:d['t'])
    for d in C:
        for k in ['_fr','_typing','_pri']: d.pop(k,None)
    json.dump({'duration':round(T+1,3),'keep_audio':'yes','base_audio':[os.path.abspath(f'../../remotion/public/l3v/mix_{p}.wav')],'cues':C},open(f'sheet_{p}.json','w'),indent=0)
    print(p,len(C),'cues; gap fillers',len(add),'dropped',len(dropped),dropped)
