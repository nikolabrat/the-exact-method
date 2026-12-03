# L-1 sound sheet: a sound on every new element, real library sounds only (same libraries as V-4/N-7/A-1)
import json,glob,os,re
UI='/root/.claude/skills/real-sfx/vendor/node_modules/uisfx/sounds/'
OV=os.path.expanduser('~/sfx-library/openverse-cc0/'); EL=os.path.expanduser('~/sfx-library/elevenlabs/')
def ov(cat,part,sl=None,g=-11): return (glob.glob(f'{OV}{cat}/*{part}*')[0],sl,g)
def ui(n,style='organic',g=-14,sl=None): return (f'{UI}{style}/{n}.mp3',sl,g)
def el(n,g=-11,sl=None): return (EL+n,sl,g)
S={'head':ov('pop','brush-wav',[0,0.4],-15),'bite':ui('press','glass',-24),'bite2':ui('press','organic',-24),
 'coin':el('pop.wav',-15),'coin2':ov('pop','brush2-wav',[0,0.4],-16),'coin3':ui('select','glass',-19),
 'whoosh':ov('whoosh','digital-whoosh-soft',[0,0.5],-17),'tick':ui('check','soft',-19),
 'stamp':ov('stamp','thump',[0,0.3],-12),'stamp2':el('stamp.wav',-12),
 'swish':ov('swish','swish-5',[0,0.4],-18),'chip':ui('progress-step','soft',-19),'mark':ov('paper_slide','underlining-stroke',[0,0.5],-15),'m2':ui('swipe','soft',-19),'m3':ui('swipe','organic',-19),'m4':ui('swipe','glass',-20),'m5':ui('swipe','minimal',-19),'m6':ui('swipe','rubber',-19),
 'sw2':ov('swish','funny-swish',[0,0.4],-18),'sw3':ov('swish','knife-swish-2',[0,0.4],-18),'sw4':ov('whoosh','swing-1-9',[0,0.4],-18),'sw5':ov('swish','knife-swish-1',[0,0.4],-18),'sw6':ov('swish','bamboo',[0,0.4],-19),
 'fl1':ov('whoosh','wooden-stick',[0,0.4],-20),'fl2':ov('swish','swish-5',[0,0.4],-20),'fl3':ov('whoosh','swing-1-5',[0,0.4],-20),
 'l1':ov('tap','steps1',[0,0.25],-18),'l2':ov('tap','steps2',[0,0.25],-18),'l3':ov('tap','steps3',[0,0.25],-18),'pl':ov('paper_flip','page-turn-02',[0,0.4],-16),'pg':ov('paper_flip','page-turn-1_',[0,0.4],-16),
 'slap1':ov('paper_stack','es-papershuffle',[0.03,0.45],-14),'slap2':ov('paper_stack','paper-shuffling',[0,0.4],-14),'slap3':ov('paper_slide','paper-slide-wav',[0,0.4],-15),
 'shake':ui('snap','rubber',-20),'drain':ui('tick','soft',-27) if os.path.exists(UI+'soft/tick.mp3') else ui('check','soft',-27),
 'funnel':ov('whoosh','swing-1-5',[0,0.4],-16),'drop':ui('drag-start','soft',-19),'drop2':ui('swipe','rubber',-18),'drop3':ui('hover','soft',-16),'land':ui('drop','soft',-18),
 'badge':ui('badge','soft',-19),'badge2':ui('badge','glass',-21),'card':ov('paper_flip','page-turn-04',[0,0.5],-13),
 'scribble':ov('pencil_scratch','scribbling',[0,0.5],-13),'wall':el('impact.wav',-12,[0,0.4]),
 'done0':ui('check','organic',-19),'done1':ui('check','glass',-19),'done2':ui('check','soft',-18),
 'env':ov('paper_slide','sliding-envelope',[0,0.5],-15),'ping':ov('notification','ping-wav',[0,0.6],-17),'box':ov('paper_slide','paper-slide_7092',[0,0.4],-16),
 'k0':ui('typing','mechanical',-15),'k1':ui('typing','soft',-15),'send':ui('send','glass',-14),'loop':ov('whoosh','wooden-stick',[0,0.5],-16)}
for k,(f,_,_) in S.items(): assert os.path.exists(f),(k,f)
HIT={'stamp','stamp2','wall','drop','shake','bite2'}; UIK={k for k,(f,_,_) in S.items() if '/uisfx/' in f}
for p in ['ig','tt']:
    T=json.load(open(f'../../remotion/src/l1timing_{p}.json')); L={l['id']:l for l in T['lines']}
    def wd(i,word,n=0): return [w['s'] for w in L[i]['words'] if re.sub(r'[^A-Za-z0-9%$.]','',w['w']).rstrip('.').lower()==word][n]
    s2,s3,s4,s5,s6=[L[i]['start'] for i in ['02','03','04','05','06']]
    ninety=wd('01','90%'); everything=wd('02','everything'); renaming=wd('02','renaming'); every=wd('02','every')
    searching=wd('03','searching'); logs=wd('03','logs'); hard=wd('03','hard'); stays=wd('03','stays')
    n90=wd('04','90%'); easy=wd('04','easy'); wall=wd('05','wall'); kw=L['06']['words'][-1]['s']; total=T['total']; LS=total-8
    C=[]
    def c(fr,k,label,dg=0):
        f,sl,g=S[k]; d={'t':round(max(fr,1)/30,3),'label':label,'file':f,'role':'hit' if k in HIT else 'ui' if k in UIK else 'foley','gain_db':g+3+dg}
        if sl: d['slice']=sl
        if k in HIT: d['highpass']=170
        C.append(d)
    # S1
    c(1,'head','headline + coin'); c(5,'mark','mint marker sweep')
    for i,fr in enumerate([4,12,20,28,36]): c(fr,'bite' if i%2==0 else 'bite2',f'bite {i+1}')
    c(45,'coin','Haiku coin pop'); c(58,'fl1','note flies'); c(76,'tick','note lands'); c(min(ninety,84),'stamp','90% CHEAPER stamp')
    # S2
    c(s2-2,'swish','headline swap 2'); c(s2+3,'coin2','Opus coin pop')
    for k,(a,sl) in enumerate([(everything,'slap1'),(renaming,'slap2'),(every,'slap3')]):
        c(a+8,sl,f'note {k+1} lands')
    # S3
    c(s3-2,'sw2','headline swap 3'); c(s3,'chip','chip Chores'); c(s3+1,'funnel','funnel pop')
    for k,a in enumerate([searching,logs-4,hard]): c(a,['drop','drop2','drop3'][k],f'note {k+1} drops',-3); c(a+16,['l1','l2','l3'][k],f'note {k+1} lands')
    c(logs+10,'badge','pill chores'); c(stays+3,'badge2','pill hard part',-9)
    # S4
    c(s4-2,'sw3','headline swap 4'); c(s4,'chip','chip API prices'); c(s4-2,'pl','price card')
    c(n90-4,'scribble','scribble circle'); c(n90+4,'stamp2','-90% stamp')
    # S5
    c(s5-2,'sw4','headline swap 5'); c(s5,'wall','wall rises')
    for i in range(6): c(s5+i*7,f'done{i%3}',f'done block {i+1}',-1-(4 if i==2 else 0))
    c(wall-2,'badge','wall pill')
    # S6
    c(s6-2,'sw6','headline swap 6'); c(s6,'chip','chip keyword'); c(s6,'env','envelope pop'); c(s6+8,'ping','notification badge')
    for i in range(5): c(kw+i*2,f'k{i%2}',f'key {i+1}',-1)
    c(kw+10,'send','send button green')
    c(LS,'loop','fold back to coin')
    C.sort(key=lambda d:d['t'])
    json.dump({'duration':round(total/30,3),'keep_audio':'yes','base_audio':[os.path.abspath(f'../../remotion/public/l1v/mix_{p}.wav')],'cues':C},open(f'sheet_{p}.json','w'),indent=0)
    print(p,len(C),'cues',total)
