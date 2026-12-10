# I-1 sound sheet: real library sounds only, a sound on everything new, on the exact frame (events from src/i1events_<p>.json)
import json,glob,os,random
UI='/root/.claude/skills/real-sfx/vendor/node_modules/uisfx/sounds/'
OV=os.path.expanduser('~/sfx-library/openverse-cc0/'); EL=os.path.expanduser('~/sfx-library/elevenlabs/')
def ov(cat,part,sl=None,g=-11): return (glob.glob(f'{OV}{cat}/*{part}*')[0],sl,g)
def ui(n,style='organic',g=-14,sl=None): return (f'{UI}{style}/{n}.mp3',sl,g)
def el(n,g=-11,sl=None): return (EL+n,sl,g)
S={'k6w':ov('drop','knock-on-door',[0,0.35],-9),'k1w':ov('drop','wood-knock-clean',[0,0.3],-13),'k2w':ov('drop','pint-glass',[0,0.4],-13),'k3w':ov('tap','bullet',[0,0.3],-14),'k4w':ui('purchase','soft',-16),'k5w':ui('snap','organic',-15),
 'stamp':ov('stamp','thump',[0,0.3],-12),'stamp2':el('stamp.wav',-12),'stampbig':el('v6-thud.mp3',-9,[0,0.6]),'thud':el('v6-thud.mp3',-11,[0,0.5]),
 'pw1':ov('paper_slide','paper-slide-wav',[0,0.4],-17),'pw2':ov('paper_flip','page-turn-02',[0,0.4],-17),'pw3':ov('paper_slide','sliding-envelope',[0,0.4],-17),'pw4':ov('paper_flip','page-turn-1_',[0,0.4],-17),'pw5':ov('paper_slide','paper-slide_7092',[0,0.4],-17),
 'pw6':ov('paper_flip','page-turn-04',[0,0.5],-16),'pw7':ov('paper_stack','shuffling',[0,0.45],-18),
 'hum':ov('whoosh','digital-whoosh-soft',[0,0.9],-22),'blip':ui('select','minimal',-18),'blip2':ui('progress-step','minimal',-18),
 'badge':ui('badge','soft',-19),'badge2':ui('badge','glass',-20),'badge3':ui('badge','organic',-19),
 'x1':ui('error','organic',-21,[0,0.09]),'x2':ui('error','glass',-21,[0,0.09]),'x3':ui('snap','rubber',-21,[0,0.09]),
 'tile1':ui('select','soft',-26,[0,0.12]),'tile2':ui('select','glass',-27,[0,0.12]),'tile3':ui('select','organic',-26,[0,0.12]),'tile4':ui('select','minimal',-26,[0,0.12]),'tile5':ui('select','studio',-27,[0,0.12]),'tile6':ui('select','rubber',-26,[0,0.12]),
 'swoosh':ov('swish','swish-5',[0,0.5],-17),'swoosh2':ov('swish','bamboo',[0,0.4],-18),'mag':ov('whoosh','swing-1-5',[0,1.4],-18),
 'ding':ui('progress-step','glass',-17),'ding2':ui('progress-step','soft',-17),'ding3':ui('check','glass',-17),
 'row':ov('swish','funny-swish',[0,0.35],-18),'sent':ui('send','glass',-14),'sent2':ui('send','soft',-15),
 'chipb':ui('progress-step','soft',-19),'click':ov('mouse_click','mouse-click_69f154e0',[0,0.3],-13),
 'form':ui('check','minimal',-22,[0,0.12]),'form2':ui('check','soft',-22,[0,0.12]),
 'dialog':ui('open','soft',-16),'btn':ui('press','glass',-15),'btn2':ui('select','glass',-16),
 
 'res1':ui('check','soft',-24,[0,0.12]),'res2':ui('check','minimal',-24,[0,0.12]),'res3':ui('check','organic',-24,[0,0.12]),
 'prompt':ui('info','soft',-20),'enter':ui('press','soft',-16),'chime':ui('success','glass',-14),'chime2':ui('complete','soft',-16),
 'ok':ui('check','organic',-19,[0,0.18]),'o1':ui('check','glass',-19,[0,0.18]),'o2':ui('check','soft',-19,[0,0.18]),'o3':ui('check','minimal',-19,[0,0.18]),
 'shr':ov('whoosh','swing-1-9',[0,0.35],-15),'shr2':ov('whoosh','wooden-stick',[0,0.35],-15),
 'cp1':ui('badge','minimal',-19),'cp2':ui('select','soft',-19),'cp3':ui('select','organic',-19),'cp4':ui('progress-step','organic',-19),
 'slam':el('v6-thud.mp3',-8,[0,0.7]),'loop':ui('swipe','cinematic',-17),'big3':el('stamp.wav',-8)}
KD=os.path.abspath('keys/')+'/'
for i in range(7): S['key%d'%i]=(KD+'key%d.wav'%i,None,-9)
for k,(f,_,_) in S.items(): assert os.path.exists(f),(k,f)
HIT={'k6w','k1w','k2w','k3w','stamp','stamp2','stampbig','thud','slam','big3'}; UIK={k for k,(f,_,_) in S.items() if '/uisfx/' in f}
PRI={'pw1':3,'pw2':3,'pw3':3,'pw4':3,'pw5':3,'pw6':3,'pw7':3,'stamp':4,'stamp2':4,'stampbig':4,'slam':5,'big3':5,'thud':4,'sent':3,'chime':4,'loop':3,'mag':2,'badge':2}
R=random.Random(11)
for p in ['ig','tt']:
    E=json.load(open(f'../../remotion/src/i1events_{p}.json')); s={int(k):v for k,v in E['s'].items()}; T=E['T']; LS=E['LS']
    C=[]; rnd=random.Random(7)
    def c(fr,k,label,dg=0,typing=False,pitch=0):
        f,sl,g=S[k]; fr=max(int(fr),1)
        d={'t':round(fr/30,3),'label':label,'file':f,'role':'hit' if k in HIT else 'ui' if k in UIK else 'foley','gain_db':g+3+dg,'_fr':fr,'_typing':typing,'_pri':PRI.get(k,1)}
        if sl: d['slice']=sl
        if k in HIT: d['highpass']=170
        if pitch: d['pitch']=pitch
        C.append(d)
    def keys(frames,lab,dg=0):
        last=-1
        for j,fr in enumerate(frames):
            kk=rnd.choice([x for x in range(6) if x!=last]); last=kk
            c(fr,'key%d'%kk,f'{lab} key {j+1}',dg+rnd.choice([-1,0,0,1]),True)
    # frame 0 hook
    c(1,'hum','hook terminal hum',7,False); c(5,'blip','hook blip',-2)
    # hook: claude typed, STOP stamp, four dashed slots
    for j,d in enumerate([-4,-2,0,2,4,6]): c(E['claude01']+d,'key%d'%rnd.choice(range(6)),f'hook claude key {j+1}',rnd.choice([-1,0,1]),True)
    c(E['claude01']+14,'slam','STOP stamp',-1,False)
    for j,d in enumerate([-2,1,4,7]): c(E['four01']+d,['cp1','cp2','cp3','cp4'][j],f'dashed slot pop {j+1}',-2,False,[0,1,2,3][j])
    # card entries: paper pop + perched badge
    PW=['pw1','pw2','pw3','pw4','pw5','pw6','pw7']; BD=['badge','badge2','badge3']
    entries=[('without',E['without']-1,E['without']+3,True),('s02',s[2]-2,s[2]+3,True),('thousand-3',E['thousand']-3,E['thousand']-2+3,True),('s04',s[4]-2,s[4]-1+3,True),
      ('s05',s[5]-2,s[5]+3,True),('s06',s[6]-2,s[6]-1+3,True),('s07',s[7]-2,s[7]-1+3,True),('s08',s[8]-3,s[8]-1+3,True),('s09',s[9]-2,s[9]+3,True),
      ('tell-3',E['tell']-3,None,False),('s10',s[10]-2,s[10]-1+3,True),('s11',s[11]-2,s[11]+3,True),('s12',s[12]-2,s[12]-1+3,True),('s13',s[13]-2,s[13]-1+6,True)]
    for n,(nm,a,b,badge) in enumerate(entries):
        c(a+(2 if PW[n%7]=='pw5' else 0),PW[n%7],f'card {nm} enters'); 
        if badge: c(b,BD[n%3],f'badge perch {nm}',-1)
    # 01b
    w=E['without']
    for j,d in enumerate([4,7,10,13]): c(w+d,['x1','x2','x3','x1'][j],f'X tick {j+1}',0,True,[0,-2,-4,-1][j])
    c(E['fraction'],'swoosh','pie fill')
    # 03
    for j in range(12): c(E['thousand']+j,['tile1','tile2','tile3','tile4','tile5','tile6'][j%6],f'app tile {j+1}',0,True,[0,2,-2,1][j%4])
    c(E['gmail']-3,'mag','magnifier swish',0,False)
    for nm in ['gmail','insta','gum']: c(E[nm],['ding','ding2','ding3'][['gmail','insta','gum'].index(nm)],f'highlight {nm}',0,False,[0,2,4][['gmail','insta','gum'].index(nm)])
    c(E['free3'],'stamp','FREE stamp 03')
    # 04
    c(E['emails'],'row','email row in'); c(E['emails']+8,'sent','sent swoosh',-2); c(E['stats'],'row','stats row in',0,False); c(E['single'],'k1w','single stamp')
    # 06
    c(E['reads'],'chipb','Claude reading chip'); c(E['clicks'],'click','mouse click')
    for j in range(6):
        kk=rnd.choice(range(6)); c(E['types']+2*j,'key%d'%kk,f'type key {j+1}',rnd.choice([-1,0,1]),True)
    c(E['forms'],'form','form fill 1',0,True); c(E['forms']+4,'form2','form fill 2',0,True,3)
    # 07
    c(E['paid'],'k6w','paid stamp'); c(E['asks']-2,'dialog','dialog pop'); c(E['sensitive']+6,'btn','button click')
    # 08
    c(s[8]+3,'big3','big 3 pop',0,False,-3); c(E['more'],'k2w','more stamp',-1)
    # 09b
    keys(range(E['tell'],E['tell']+27,2),'cmd')
    for j,d in enumerate([0,3,6]): c(E['already']+d,['res1','res2','res3'][j],f'result line {j+1}',0,True)
    c(E['installs'],'prompt','install prompt line')
    c(E['yes'],'key%d'%rnd.choice([0,2,4]),'key y',1,True); c(E['yes']+3,'key6','enter',0,True); c(E['yes']+4,'chime','success chime')
    # 10
    n0=E['nine']-2; n1=E['afternoon']
    for j in range(9):
        fr=round(n0+(n1-n0)*j/8); c(fr+(1 if j==8 else 0),['ok','o1','o2','o3'][j%4],f'list tick {j+1}',-1,True,-4+round(j*1.1))
    c(E['afternoon'],'k3w','afternoon stamp',0,False)
    # 12
    c(E['short']-2,'shr','shrink whoosh 1'); c(E['trimmed']-2,'shr2','shrink whoosh 2'); c(E['filler'],'k4w','filler stamp',-9)
    # 13
    c(s[13],'blip2','terminal blip 13',-1)
    for j,d in enumerate([-4,-1,2,5]): c(E['four13']+d,['cp1','cp2','cp3','cp4'][j],f'chip pop {j+1}',-3 if j==3 else 0,False,[0,1,2,3][j])
    for j in range(7): c(E['kw13']+2*j,'key%d'%rnd.choice(range(6)),f'INSTALL key {j+1}',rnd.choice([-2,-1]),True)
    c(E['cmt13']-2,'slam','comment slam',0,False); c(LS,'loop','loop whoosh')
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
    json.dump({'duration':round(T/30,3),'keep_audio':'yes','base_audio':[os.path.abspath(f'../../remotion/public/i1v/mix_{p}.wav')],'cues':C},open(f'sheet_{p}.json','w'),indent=0)
    print(p,len(C),'cues; dropped',len(dropped),dropped)
