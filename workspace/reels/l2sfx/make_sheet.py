# L-2 sound sheet: a real sound on everything new, keystrokes per typed character, no more than 2 non-typing cues per 200 ms.
import json,glob,os,random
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
 'fl1':ov('whoosh','wooden-stick',[0,0.4],-20),'fl2':ov('swish','swish-5',[0,0.4],-20),'fl3':ov('whoosh','swing-1-5',[0,0.4],-20),'fl1b':ov('whoosh','a-simple-voice',[0,0.35],-22),
 'l1':ov('tap','steps1',[0,0.25],-18),'l2':ov('tap','steps2',[0,0.25],-18),'l3':ov('tap','steps3',[0,0.25],-18),'pl':ov('paper_flip','page-turn-02',[0,0.4],-16),'pg':ov('paper_flip','page-turn-1_',[0,0.4],-16),
 'slap1':ov('paper_stack','es-papershuffle',[0.03,0.45],-14),'slap2':ov('paper_stack','paper-shuffling',[0,0.4],-14),'slap3':ov('paper_slide','paper-slide-wav',[0,0.4],-15),
 'shake':ui('snap','rubber',-20),'funnel':ov('whoosh','swing-1-5',[0,0.4],-16),'drop':ui('drag-start','soft',-19),'drop2':ui('swipe','rubber',-18),'drop3':ui('hover','soft',-16),
 'badge':ui('badge','soft',-19),'badge2':ui('badge','glass',-21),'card':ov('paper_flip','page-turn-04',[0,0.5],-13),
 'done0':ui('check','organic',-19),'done1':ui('check','glass',-19),'done2':ui('check','soft',-18),
 'env':ov('paper_slide','sliding-envelope',[0,0.5],-15),'ping':ov('notification','ping-wav',[0,0.6],-17),'box':ov('paper_slide','paper-slide_7092',[0,0.4],-16),
 'chip2':ui('progress-step','organic',-19),'chip3':ui('progress-step','glass',-19),'chip4':ui('progress-step','rubber',-19),
 'squash':ui('press','soft',-20),'sorter':ui('badge','organic',-20),'m3b':ui('swipe','zen',-20),'pulse':ui('select','soft',-22),'m3c':ui('swipe','studio',-20),'coin2b':ov('pop','brush2-wav',[0,0.4],-14),
 'send':ui('send','glass',-14),'loop':ov('whoosh','wooden-stick',[0,0.5],-16),
 'toggle':ui('toggle-on','organic',-11),'qmark':ui('select','organic',-16),'click':ov('mouse_click','mouse-click_69f154e0',[0,0.3],-13)}
KD=os.path.abspath('keys/')+'/'
for _i in range(7): S['key%d'%_i]=(KD+'key%d.wav'%_i,None,-12)
for k,(f,_,_) in S.items(): assert os.path.exists(f),(k,f)
HIT={'stamp','stamp2','shake'}; UIK={k for k,(f,_,_) in S.items() if '/uisfx/' in f}
PRI={'head':3,'mark':3,'bite':2,'bite2':2,'swish':3,'sw2':3,'sw3':3,'sw4':3,'sw5':3,'sw6':3,'m2':3,'m3':3,'m4':3,'m5':3,'m6':3,'chip':3,'chip2':3,'chip3':3,'chip4':3,'pulse':3,'squash':3,'m3b':3,'m3c':3,'coin2b':2,'loop':2}
for p in ['ig','tt']:
    E=json.load(open(f'../../remotion/src/l2events_{p}.json')); s=E['s']; T=E['TOTAL']; LS=E['LS']
    C=[]; rnd=random.Random(2)
    def c(fr,k,label,dg=0,typing=False):
        f,sl,g=S[k]; d={'t':round(max(fr,1)/30,3),'label':label,'file':f,'role':'hit' if k in HIT else 'ui' if k in UIK else 'foley','gain_db':g+3+dg,'_fr':max(fr,1),'_k':k,'_typing':typing,'_pri':PRI.get(k,1)}
        if sl: d['slice']=sl
        if k in HIT: d['highpass']=170
        C.append(d)
    W=['sw2','sw3','sw4','sw5','sw6']; MK=['mark','m2','m3','m4','m5','m6']
    s1,s2,s3,s4,s5,s6=E['s1'],E['s2'],E['s3'],E['s4'],E['s5'],E['s6']
    # S1
    c(1,'head','headline + coin'); c(5,'mark','mint marker sweep')
    for i,fr in enumerate(s1['bite']): c(fr,'bite' if i%2==0 else 'bite2',f'bite {i+1}')
    c(s1['out']+1,'bite2','last bite'); 
    FL=['fl2','fl3','sw4','fl1']; SL=['slap1','slap2','slap3','slap1']
    for i,L in enumerate(s1['land']):
        c(L-11,FL[i],f'note {i+1} flies',-3); c(L,SL[i],f'note {i+1} lands'); c(L+1,'shake',f'coin shake {i+1}',-6)
    c(s1['land'][0],'coin2','Opus coin pulse',-4)
    c(s1['ones']+5,'stamp','RAN OUT stamp')
    # scene changes
    for k,sx in enumerate(s[1:]):
        c(sx-2,W[k],f'headline out s{k+2}',-2); c(sx+1,['swish','sw6','sw5','sw2','sw3'][k],f'headline in s{k+2}',-3); c(sx+6,MK[k+1],f'marker sweep s{k+2}')
    for k,(sx,ch) in enumerate(zip(s[1:],['chip','chip2','chip3','chip4','chip'])): c(sx,ch,f'chip s{k+2}')
    c(LS,'chip4','chip back to Opus')
    # S2
    c(s[1]-1,'pl','settings card'); c(s2['built']+6,'stamp2','BUILT IN stamp'); c(s2['fix']+2,'m3b','advisor row highlight')
    c(s2['turn']+4,'toggle','toggle flips on'); c(s2['turn']+5,'pulse','row pulse',-4)
    c(s2['advisor']+1,'badge','/advisor label'); c(s2['called']+1,'pg','claude decides card',-3)
    # S3
    c(s[2]-1,'funnel','funnel pop'); c(s3['sonnet']+1,'coin','Sonnet coin'); c(s[2]+7,'sorter','SORTER tag'); c(s3['everyday']+2,'badge','everyday work pill')
    for i,(a,l) in enumerate(zip(s3['drops'],s3['land'])):
        c(a-1,['drop','drop2','drop3'][i],f'chore {i+1} drops',-3); c(l,['l1','l2','l3'][i],f'chore {i+1} lands'); c(l+2,['done0','done1','done2'][i],f'badge {i+1}',-1)
    # S4
    c(s[3]-1,'coin3','Sonnet coin'); c(s4['hard']+6,'stamp','HARD stamp',-2)
    c(s4['plan']-10,'fl2','note flies',-3); c(s4['plan'],'slap1','plan note lands'); c(s4['bug']-10,'fl3','note flies',-3); c(s4['bug'],'slap2','bug note lands')
    c(s4['crack']+3,'qmark','? bubble'); c(s4['crack']+1,'shake','coin shake',-6)
    c(s4['asks']+1,'whoosh','ask arrow'); c(s4['asks']+5,'chip2','ask pill',-3); c(s4['opus']+1,'coin2','Opus wakes'); c(s4['opus']+6,'badge2','advisor pill',-3)
    c(s4['then']+1,'sw4','advice arrow'); c(s4['then']+5,'badge','advice pill',-3); c(s4['back']+2,'done0','back to work')
    # S5
    c(s[4]-1,'card','terminal in'); c(s5['calls']+6,'stamp2','Opus hard calls stamp'); c(s5['chores']+6,'stamp','Sonnet chores stamp')
    SP=[2,3,5]; last=-1
    def keys(frs,text,lab):
        global last
        for j,(fr,ch) in enumerate(zip(frs,text)):
            if ch==' ': kk=rnd.choice(SP)
            else:
                kk=rnd.choice([x for x in range(6) if x!=last]); last=kk
            c(fr,'key%d'%kk,f'{lab} {ch}',-1+rnd.choice([-1,0,0,1]),True)
    keys(s5['type1'],'/model sonnet','type1'); keys(s5['type2'],'/advisor opus','type2')
    c(s5['enter1']-1,'key6','enter 1',0,True); c(s5['enter1']+1,'m2','command lands',-4); c(s5['enter1']+4,'tick','model label flips',-2)
    c(s5['enter2']-1,'key6','enter 2',0,True); c(s5['res']+1,'ping','Advisor set to Opus',-1)
    c(s5['low']+1,'pg','pairing card',-3)
    # S6
    c(s[5]-2,'env','envelope'); c(s[5]+8,'ping','notification badge',-4); c(s[5],'box','comment box'); c(s6['setup']+2,'badge','Limit Fix pill',-2); c(s6['comment']-4,'pulse','focus ring')
    keys([s6['comment']+3*i for i in range(5)],'LIMIT','LIMIT')
    c(s6['comment']+14,'key6','enter',0,True); c(s6['comment']+15,'click','send click',-2); c(s6['comment']+15,'send','send',-6)
    c(LS,'loop','fold back to coin'); c(T-2,'coin2b','coin lands (loop)')
    # density pruner: <=2 non-typing cues per 6 frames
    changed=True; dropped=[]
    while changed:
        changed=False
        N=sorted([x for x in C if not x['_typing']],key=lambda x:x['_fr'])
        for x in N:
            win=[y for y in N if x['_fr']<=y['_fr']<x['_fr']+6]
            if len(win)>2:
                v=max(win,key=lambda y:(y['_pri'],y['_fr'])); C.remove(v); dropped.append((v['_fr'],v['label'])); changed=True; break
    C.sort(key=lambda d:d['t'])
    for d in C:
        for k in ['_fr','_k','_typing','_pri']: d.pop(k)
    json.dump({'duration':round(T/30,3),'keep_audio':'yes','base_audio':[os.path.abspath(f'../../remotion/public/l2v/mix_{p}.wav')],'cues':C},open(f'sheet_{p}.json','w'),indent=0)
    print(p,len(C),'cues; dropped',len(dropped),dropped)
