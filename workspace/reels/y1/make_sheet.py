# Y-1 sound sheet: real library sounds only, a sound on everything new, on the exact frame (events from src/i1events_<p>.json)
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
KD='/home/claude/the-exact-method/workspace/reels/i1/keys/'
for i in range(7): S['key%d'%i]=(KD+'key%d.wav'%i,None,-9)
S['pen']=ov('pencil_scratch','scribbling',[0,0.35],-14); S['pen2']=ov('pen_tick','sharpie',[0,0.3],-16)
S['riser']=ov('whoosh','swing-1-5',[0,0.7],-15)
for k,(f,_,_) in S.items(): assert os.path.exists(f),(k,f)
HIT={'k6w','k1w','k2w','k3w','stamp','stamp2','stampbig','thud','slam','big3'}; UIK={k for k,(f,_,_) in S.items() if '/uisfx/' in f}
PRI={'pw1':3,'pw2':3,'pw3':3,'pw4':3,'pw5':3,'pw6':3,'pw7':3,'stamp':4,'stamp2':4,'stampbig':4,'slam':5,'big3':5,'thud':4,'sent':3,'chime':4,'loop':3,'mag':2,'badge':2,'riser':3,'ding':4}
for p in ['ig','tt']:
    E=json.load(open(f'../../remotion/src/y1events_{p}.json')); s={int(k):v for k,v in E['s'].items()}; T=E['T']; LS=E['LS']
    C=[]; rnd=random.Random(7)
    def c(fr,k,label,dg=0,typing=False,pitch=0):
        f,sl,g=S[k]; fr=max(int(fr),1)
        d={'t':round(fr/30,3),'label':label,'file':f,'role':'hit' if k in HIT else 'ui' if k in UIK else 'foley','gain_db':g+3+dg,'_fr':fr,'_typing':typing,'_pri':PRI.get(k,1)}
        if sl: d['slice']=sl
        if k in HIT: d['highpass']=170
        if pitch: d['pitch']=pitch
        C.append(d)
    c(1,'loop','opening card whoosh',-2)
    for j,(nm,fr_) in enumerate([('why',E['why']-1),('claude',E['claude']-1),('telling',E['telling']-1),('absol',E['absol']-1)]):
        c(fr_,['cp1','cp2','cp3','cp4'][j],f'bubble pop {nm}',[0,0,0,2][j],False,[0,1,-1,0][j])
    S_=S['pen']; c(E['absol']-2,'pen','red scribble circle',0)
    c(E['learned']-6,'swoosh2','bubbles fly off',3)
    c(E['learned']-3,'pw1','round table card'); c(E['learned'],'ok','row Round 1 honest check')
    c(E['rated'],'k2w','gold stars stamp')
    c(E['agreed'],'badge','AGREE pin pulse'); c(E['agreed']-3,'pen2','ink arrow to AGREE',3); c(E['higher'],'x1','row Round 2 agree x',0,False)
    c(E['higher']+0,'badge2','AGREE pin pulse 2',-2)
    c(E['shortcut']-4,'riser','orange path draws'); c(E['shortcut']-3,'chipb','stars leave',-2)
    c(E['score'],'ding','+1 rating ding')
    c(E['anth'],'stamp2','Anthropic research stamp'); c(E['five'],'stampbig','5 AI assistants stamp'); c(E['syc'],'k1w','Sycophancy pulse',2)
    c(s[5]-3,'pw6','map and table fade out'); c(s[5],'dialog','settings box pops in')
    c(E['retrain']-2,'cp2','chat bubble slides up')
    a=E['oneline']-2; b=E['every']-4; n=57
    fr=[a+(b-a)*i/(n-1) for i in range(0,n,2)]
    last=-1
    for j,f in enumerate(fr):
        kk=j%7
        c(f,'key%d'%kk,f'line key {j+1}',rnd.choice([-1,0,0,1]),True)
    c(E['every'],'chime2','strikethrough + answer bubble'); c(E['every']+8,'k3w','every chat stamp',-10)
    c(E['cmt']-2,'k6w','CTA slam',0)
    for j in range(5): c(E['kw']+2*j,'key%d'%((j*3)%7),f'PLAIN key {j+1}',rnd.choice([-1,0]),True)
    c(E['kw']+10,'chime','keyword chime')
    c(LS,'loop','loop whoosh')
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
    json.dump({'duration':round(T/30,3),'keep_audio':'yes','base_audio':[f'/home/claude/the-exact-method/workspace/remotion/public/y1v/mix_{p}.wav'],'cues':C},open(f'sheet_{p}.json','w'),indent=0)
    print(p,len(C),'cues; dropped',len(dropped),dropped)
