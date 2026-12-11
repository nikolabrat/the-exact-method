# WV sound sheet: real library sounds only, a sound on everything new, on the exact frame (events from src/wvevents_<p>.json)
import json,glob,os,random
UI='/root/.claude/skills/real-sfx/vendor/node_modules/uisfx/sounds/'
OV=os.path.expanduser('~/sfx-library/openverse-cc0/'); EL=os.path.expanduser('~/sfx-library/elevenlabs/')
def ov(cat,part,sl=None,g=-11): return (glob.glob(f'{OV}{cat}/*{part}*')[0],sl,g)
def ui(n,style='organic',g=-14,sl=None): return (f'{UI}{style}/{n}.mp3',sl,g)
def el(n,g=-11,sl=None): return (EL+n,sl,g)
S={
 # whooshes (camera moves), varied
 'wh1':ov('whoosh','swing-1-5',[0,0.5],-15),'wh2':ov('whoosh','swing-1-9',[0,0.45],-15),'wh3':ov('whoosh','wooden-stick',[0,0.45],-15),
 'wh4':ov('whoosh','digital-whoosh-soft',[0,0.5],-17),'wh5':ov('swish','swish-5',[0,0.5],-15),
 'swish_s':ov('swish','bamboo',[0,0.45],-19),'swish_t':ov('swish','funny-swish',[0,0.35],-17),
 # pops
 'pop1':ui('select','soft',-17),'pop2':ui('select','glass',-18),'pop3':ui('select','organic',-17),'pop4':ui('select','minimal',-18),'pop5':ui('select','studio',-18),
 'badge1':ui('badge','soft',-19),'badge2':ui('badge','glass',-20),'badge3':ui('badge','organic',-19),
 'burst1':ui('progress-step','soft',-21),'burst2':ui('progress-step','glass',-21),'burst3':ui('progress-step','organic',-21),
 # checks
 'chk1':ui('check','soft',-16,[0,0.18]),'chk2':ui('check','glass',-16,[0,0.18]),'chk3':ui('check','minimal',-16,[0,0.18]),'chk4':ui('check','organic',-16,[0,0.18]),
 # paper
 'pt1':ov('paper_flip','page-turn-02',[0,0.13],-19),'pt2':ov('paper_slide','paper-slide-wav',[0,0.13],-19),'pt3':ov('paper_flip','page-turn-1_',[0,0.13],-19),'pt4':ov('paper_slide','sliding-envelope',[0,0.13],-19),'pt5':ov('paper_flip','page-turn-04',[0,0.13],-19),'pt6':ov('paper_slide','paper-slide_7092',[0,0.13],-19),
 'slide1':ov('paper_slide','paper-slide-wav',[0,0.45],-17),'slide2':ov('paper_slide','sliding-envelope',[0,0.45],-17),'slide3':ov('paper_flip','page-turn-1_',[0,0.45],-17),
 'crumple':ov('paper_stack','shuffling',[0,0.5],-14),
 # hits
 'hit_counter':el('v6-thud.mp3',-11,[0,0.45]),'stamp':ov('stamp','thump',[0,0.3],-12),'stamp2':el('stamp.wav',-12),'slap':ov('drop','wood-knock-clean',[0,0.3],-12),
 'shake':el('v6-thud.mp3',-14,[0,0.4]),'buzz':el('v6-error.mp3',-13,[0,0.5]),'err':ui('error','organic',-17),
 # pens
 'pen':ov('pencil_scratch','scribbling',[0,0.35],-14),'pen2':ov('pen_tick','sharpie',[0.1,0.4],-15),'pen3':ov('pen_tick','pen-writing',[0.1,0.4],-17),
 'scrib':ov('pencil_scratch','scribbling',[0,0.5],-12),
 # tones
 'down':ui('collapse','soft',-19),'zap':ui('streak','minimal',-18),'rise':ui('progress-step','glass',-20),'chime':ui('success','glass',-15),'confirm':ui('complete','soft',-18),
 'zap2':ui('snap','glass',-16),
}
KD='/home/claude/the-exact-method/workspace/reels/i1/keys/'
for i in range(7): S['key%d'%i]=(KD+'key%d.wav'%i,None,-9)
for k,(f,_,_) in S.items(): assert os.path.exists(f),(k,f)
HIT={'hit_counter','stamp','stamp2','slap','shake','buzz'}; UIK={k for k,(f,_,_) in S.items() if '/uisfx/' in f}
PRI={'hit_counter':5,'stamp':4,'stamp2':4,'buzz':4,'chime':4,'slap':4,'pen':3,'scrib':3,'crumple':3,'confirm':3}
for p in ['a','b']:
    E=json.load(open(f'../../remotion/src/wvevents_{p}.json')); s={k:v for k,v in E['s'].items()}; T=E['T']
    C=[]; rnd=random.Random(11); cnt={}
    def c(fr,k,label,dg=0,typing=False,pitch=0):
        f,sl,g=S[k]; fr=max(int(round(fr)),1)
        d={'t':round(fr/30,3),'label':label,'file':f,'role':'hit' if k in HIT else 'ui' if k in UIK else 'foley','gain_db':g+3+dg,'_fr':fr,'_typing':typing,'_pri':PRI.get(k,1)}
        if sl: d['slice']=sl
        if k in HIT: d['highpass']=260
        if pitch: d['pitch']=pitch
        C.append(d); cnt[label.split(' ')[0]]=cnt.get(label.split(' ')[0],0)+1
    # hook: keystrokes frame 2..claude+6, one every 3 frames, alternating keys
    j=0
    for f in range(2,E['claude']+7,3):
        c(f,'key%d'%((j*3+j//4)%7),f'hookkey {j+1}',rnd.choice([-1,0,0,1]),True); j+=1
    c(E['claude']-6,'swish_s','hook pull-back zoom swish',1)
    for nm in ['camera','editor']:
        c(E[nm]-3,'pop1' if nm=='camera' else 'pop3',f'pill pop {nm}'); c(E[nm]+4,'pen2' if nm=='camera' else 'pen3',f'strike scratch {nm}',2)
    # camera moves
    ws=['wh1','wh2','wh3','wh4','wh5']
    for i,k in enumerate(['02','03','04','05','06']): c(s[k]-{'02':4}.get(k,5),ws[i],f'whip-pan whoosh {k}')
    # wall cascade: 12 soft ticks last-4 .. reels+4
    a=E['last']-4; b=E['reels']+4; n=12; pts=['pt1','pt2','pt3','pt4','pt5','pt6']
    for i in range(n): c(a+(b-a)*i/(n-1),pts[i%6],f'cover tick {i+1}',rnd.choice([3,5,6]))
    c(E['reels']+4,'hit_counter','counter hits 25',0)
    c(E['every']+2,'slide1','drop card paper slide'); c(E['tested'],'stamp','TESTED stamp thud')
    # tutorial
    c(E['tutorials']+4,'chk1','checkbox tick 1'); c(E['possible'],'chk2','checkbox tick 2')
    c(E['break'],'buzz','error buzz'); c(E['break']+1,'shake','shake thud',-5)
    c(E['yourself']-2,'crumple','paper crumple'); c(E['yourself']+4,'swish_t','crumple toss swish')
    # drops
    c(s['04']-2,'pop4','headline soft pop',-1); c(E['ourselves']-2,'scrib','scribble circle')
    c(E['bot']-2,'pop2','card pop bot'); c(E['bot']-1,'burst1','card burst bot',-1)
    c(E['setup4']-2,'pop5','card pop setup4'); c(E['setup4']-1,'burst2','card burst setup4',-1)
    c(E['skills']-2,'pop1','card pop skills'); c(E['skills']-1,'burst3','card burst skills',-1)
    c(E['bot']+6,'pen2','arrow draw',2); c(E['bot']+13,'badge1','DM sent pop')
    c(E['setup4']+6,'down','bar shrink slide down'); c(E['skills']+6,'zap','lightning zap'); c(E['skills']+12,'badge3','1 prompt pop')
    # files
    for nm,pk,ck in [('how','pop3','chk3'),('prompts','pop4','chk4'),('setup5','pop2','chk1')]:
        c(E[nm]-2,pk,f'file card pop {nm}'); c(E[nm]+4,ck,f'file tick {nm}')
    c(E['vote']-4,'pop5','poll card pop'); c(E['vote']+2,'rise','poll bars fill rising tone',-1); c(E['vote']+24,'chime','winner check chime')
    # end: handwriting typing s06+2..s06+20, every 3 frames
    j=0
    for f in range(s['06']+2,s['06']+21,3):
        c(f,'key%d'%((j*2+1)%7),f'title key {j+1}',-3+rnd.choice([-1,0,1]),True); j+=1
    c(E['dollars']-2,'slap','price tape slap'); c(E['join']-2,'badge2','button pop'); c(E['drop'],'confirm','button pulse confirm')
    ch=True; dropped=[]
    while ch:
        ch=False
        N=sorted([x for x in C if not x['_typing']],key=lambda x:x['_fr'])
        for x in N:
            win=[y for y in N if x['_fr']<=y['_fr']<x['_fr']+6]
            if len(win)>2:
                v=min(win,key=lambda y:(y['_pri'],-y['_fr'])); C.remove(v); dropped.append((v['_fr'],v['label'])); ch=True; break
    C=[x for x in C if x['t']<T/30-0.05]
    C.sort(key=lambda d:d['t'])
    for d in C:
        for k in ['_fr','_typing','_pri']: d.pop(k)
    json.dump({'duration':round(T/30,3),'keep_audio':'yes','base_audio':[f'/home/claude/the-exact-method/workspace/remotion/public/wvv/mix_{p}.wav'],'cues':C},open(f'sheet_{p}.json','w'),indent=0)
    print(p,len(C),'cues; dropped',len(dropped),dropped); print(cnt)
