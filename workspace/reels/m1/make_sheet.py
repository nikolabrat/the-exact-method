# M-1 sound sheet: real library sounds only, a sound on everything new, on the exact frame (events from src/m1events_<p>.json)
import json,glob,os,random
UI='/root/.claude/skills/real-sfx/vendor/node_modules/uisfx/sounds/'
OV=os.path.expanduser('~/sfx-library/openverse-cc0/'); EL=os.path.expanduser('~/sfx-library/elevenlabs/')
def ov(cat,part,sl=None,g=-11): return (glob.glob(f'{OV}{cat}/*{part}*')[0],sl,g)
def ui(n,style='organic',g=-14,sl=None): return (f'{UI}{style}/{n}.mp3',sl,g)
def el(n,g=-11,sl=None): return (EL+n,sl,g)
S={'beam':ov('whoosh','digital-whoosh-soft',[0,0.6],-12),'shatter':ov('paper_stack','tossed',[0,0.7],-13),'glass':ov('drop','pint-glass',[0,0.4],-16),
 'impact':el('v6-thud.mp3',-11,[0,0.5]),'stamp':ov('stamp','thump',[0,0.3],-12),'stamp2':el('stamp.wav',-12),'k6w':ov('drop','knock-on-door',[0,0.35],-9),'k1w':ov('drop','wood-knock-clean',[0,0.3],-13),'k2w':ov('drop','pint-glass',[0,0.4],-13),'k3w':ov('tap','bullet',[0,0.3],-14),'k4w':ui('purchase','soft',-16),'k5w':ui('snap','organic',-16),
 'stampbig':el('v6-thud.mp3',-9,[0,0.6]),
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
KD=os.path.abspath('keys/')+'/'
for i in range(7): S['key%d'%i]=(KD+'key%d.wav'%i,None,-12)
for k,(f,_,_) in S.items(): assert os.path.exists(f),(k,f)
HIT={'k6w','k1w','k2w','k3w','stamp','stamp2','stampbig','impact'}; UIK={k for k,(f,_,_) in S.items() if '/uisfx/' in f}
PRI={'pw1':2,'pw2':2,'pw3':2,'pw4':2,'pw5':2,'open':2,'card':2,'beam':4,'shatter':4,'impact':4,'stamp':4,'stamp2':4,'stampbig':4,'send':3,'ping':3,'ding':3,'loop':3,'pin':3,'pout':3,'bubble':3,'token':3,'tok':3}
for p in ['ig','tt']:
    E=json.load(open(f'../../remotion/src/m1events_{p}.json')); s={int(k):v for k,v in E['s'].items()}; T=E['T']; LS=E['LS']
    C=[]; rnd=random.Random(5)
    def c(fr,k,label,dg=0,typing=False,pitch=0):
        f,sl,g=S[k]; fr=max(int(fr),1)
        d={'t':round(fr/30,3),'label':label,'file':f,'role':'hit' if k in HIT else 'ui' if k in UIK else 'foley','gain_db':g+3+dg,'_fr':fr,'_typing':typing,'_pri':PRI.get(k,1)}
        if sl: d['slice']=sl
        if k in HIT: d['highpass']=170
        if pitch: d['pitch']=pitch
        C.append(d)
    sc=lambda i:s[i]
    # opening: beam, impact, shatter
    z=E['zap']; c(z-2,'beam','orange beam',0,False,2); c(z,'impact','impact shake',-2); c(z+5,'shatter','card shatter'); c(z+11,'k6w','KILLED stamp',1); c(z+16,'glass','debris',-4)
    # scene entries (paper whoosh) + chip tick
    PW=['pw1','pw2','pw3','pw4','pw5']
    for n,i in enumerate([3,4,6,7,8,9,10,12,14]):
        c(sc(i)-(0 if i==6 else 3),PW[n%5],f'scene {i:02d} enters'); 
    for i in range(2,15): c(sc(i),'chip',f'chip label s{i:02d}',-6)
    # close-ups: push in/out, bubbles
    for n,(a,b) in enumerate(E['close']):
        c(a,['pin','pi1','pi2','pi3'][n],f'close-up {n+1} cut in',1); c(b,['pout','po1','po2','po3'][n],f'close-up {n+1} cut out',-3)
    for n,(a,b) in enumerate(E['close']): c(a+1,['bubble','bu1','bu2','bu3'][n],f'speech bubble {n+1}')
    # 03
    c(sc(3)+2,'coin','coin pop'); c(E['ctd'],'pill','comment pill'); c(E['free'],'stamp','FREE stamp')
    # 04
    c(sc(4)+3,'card','phone in',-2); c(E['cmt'],'pop2','comment pop')
    for j in range(3): c(E['cmt']+3*j,'key%d'%rnd.choice([0,1,2,3,4,5]),f'key {j+1}',-1,True)
    c(E['word'],'tick','keyword highlight',-1)
    for j,fr in enumerate(range(E['about'],E['later'],3)): c(fr,['tmr','t1','t2','t3'][j%4],'timer tick',0,True)
    c(E['dmIn'],'ping','DM notification'); c(E['link4'],'tap','button tap')
    # 06
    c(sc(6)+4,'open','editor window pop'); c(sc(6)+4,'tbed0','typing bed',0,True); c(sc(6)+4+42,'tbed1','typing bed 2',4,True)
    c(E['wrote'],'stamp2','WROTE stamp',-2); c(E['wrote']+1,'pill2','Claude badge',-3)
    # 07
    c(E['st7'],'ding','step 1 ding')
    last=-1
    for j,fr in enumerate(E['keys7']):
        kk=rnd.choice([x for x in range(6) if x!=last]); last=kk
        if j%9==8: kk=rnd.choice([2,3,5])
        c(fr,'key%d'%kk,f'key {j+1}',-1+rnd.choice([-1,0,0,1]),True)
    c(E['enter7']-1,'key6','enter',0,True); c(E['enter7'],'send','send',-5); c(E['free7']+4,'k1w','FREE stamp 7',-2)
    # 08
    c(E['st8'],'ding','step 2 ding',0,False,2); c(E['st8']+8,'pill','Meta card pop',-1); c(E['cf']-3,'pill2','Cloudflare card pop',-1)
    c(E['token'],'tok','token whoosh'); c(E['cf']+4,'paste','paste'); c(E['cf']+5,'k5w','stamp 8',-3)
    # 09
    for j,fr in enumerate(E['x9']): c(fr,['err0','err1','e2','e3','e4'][j%5],f'error {j+1}',-2+(j%3==0),True,[-3,0,-5,-1][j%4])
    for j,fr in enumerate(E['fix9']): c(fr,['ok','o1','o2','o3'][j%4],f'fix {j+1}',-1,True,-4+round(j*1.1))
    # 10
    c(E['st10'],'ding','step 3 ding',0,False,4)
    for j in range(3): c(E['kw10']+3*j,'key%d'%rnd.choice([0,1,2,3,4,5]),f'kw key {j+1}',-1,True)
    c(E['link10'],'pop2','link field pop'); c(E['done'],'stampbig','DONE stamp')
    # 12
    c(E['free12']-2,'bar1','bar ManyChat free'); c(E['p25']+6,'k3w','limit stamp',-3); c(E['p39']-2,'bar2','bar 39%'); c(E['p39']+4,'cash','coin',-2)
    c(E['zero']-5,'bar3b','bar zero',2); c(E['zero'],'scribble','scribble zero')
    # 14
    c(sc(14)+2,'card','phone in 14',-2)
    for j,fr in enumerate(E['keys14']): c(fr,'key%d'%rnd.choice([0,1,2,3,4,5]),f'key {j+1}',-1,True)
    c(E['send14'],'send','send 14',-4); c(E['dm14'],'ping','DM notification 14'); c(E['ev14'],'k4w','everything stamp',-1)
    c(LS,'loop','fold back to card'); c(T-2,'coin','card lands (loop)',-3)
    # density pruner: <=2 non-typing cues per 6 frames
    ch=True; dropped=[]
    while ch:
        ch=False
        N=sorted([x for x in C if not x['_typing']],key=lambda x:x['_fr'])
        for x in N:
            win=[y for y in N if x['_fr']<=y['_fr']<x['_fr']+6]
            if len(win)>2:
                v=min(win,key=lambda y:(y['_pri'],-y['_fr'])); C.remove(v); dropped.append((v['_fr'],v['label'])); ch=True; break
    C.sort(key=lambda d:d['t'])
    for d in C:
        for k in ['_fr','_typing','_pri']: d.pop(k)
    json.dump({'duration':round(T/30,3),'keep_audio':'yes','base_audio':[os.path.abspath(f'../../remotion/public/m1v/mix_{p}.wav')],'cues':C},open(f'sheet_{p}.json','w'),indent=0)
    print(p,len(C),'cues; dropped',len(dropped),dropped)
