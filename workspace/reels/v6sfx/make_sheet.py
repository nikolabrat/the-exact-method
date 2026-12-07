# V-6 sound sheet: a real sound on everything that appears (same libraries as L-1/N-10; 3 new ElevenLabs hits: v6-wipe, v6-error, v6-thud)
import json,glob,os
UI='/root/.claude/skills/real-sfx/vendor/node_modules/uisfx/sounds/'
OV=os.path.expanduser('~/sfx-library/openverse-cc0/'); EL=os.path.expanduser('~/sfx-library/elevenlabs/')
def ov(cat,part,sl=None,g=-11): return (glob.glob(f'{OV}{cat}/*{part}*')[0],sl,g)
def ui(n,style='organic',g=-14,sl=None): return (f'{UI}{style}/{n}.mp3',sl,g)
def el(n,g=-11,sl=None): return (EL+n,sl,g)
S={'head':ov('pop','brush-wav',[0,0.4],-15),'mark':ov('paper_slide','underlining-stroke',[0,0.5],-15),
 'wipe':el('v6-wipe.mp3',-9),'thud':el('v6-thud.mp3',-12),'err':el('v6-error.mp3',-12),
 'pop1':ov('pop','brush2-wav',[0,0.4],-14),'pop2':ov('pop','3-popping',[0,0.4],-14),'pop3':el('pop.wav',-15),
 'sw1':ov('swish','swish-5',[0,0.4],-17),'sw2':ov('swish','funny-swish',[0,0.4],-18),'sw3':ov('swish','knife-swish-2',[0,0.4],-18),'sw4':ov('whoosh','swing-1-9',[0,0.4],-18),'sw5':ov('swish','knife-swish-1',[0,0.4],-18),'sw6':ov('whoosh','swing-1-5',[0,0.4],-18),
 'ps1':ov('paper_slide','paper-slide-wav',[0,0.4],-15),'ps2':ov('paper_slide','paper-slide_7092',[0,0.4],-16),'ps3':ov('paper_slide','sliding-envelope',[0,0.5],-15),
 'pg1':ov('paper_flip','page-turn-02',[0,0.4],-14),'pg2':ov('paper_flip','page-turn-04',[0,0.5],-14),
 'stamp':ov('stamp','thump',[0,0.3],-12),'stamp2':el('stamp.wav',-12),
 'scr':ov('pencil_scratch','scribbling',[0,0.5],-13),'pen':ov('pen_tick','sharpie',[0,0.35],-14),
 'tick':ui('check','soft',-19),'tick2':ui('check','glass',-19),'tick3':ui('check','minimal',-22),'chip':ui('progress-step','soft',-19),'chip2':ui('progress-step','glass',-19),
 'badge':ui('badge','soft',-19),'badge2':ui('badge','glass',-21),'sel':ui('select','soft',-21),'sel2':ui('select','glass',-21),
 'm2':ui('swipe','soft',-19),'m3':ui('swipe','organic',-19),'m4':ui('swipe','glass',-20),'m5':ui('swipe','minimal',-19),'m6':ui('swipe','rubber',-19),
 'k0':ui('typing','mechanical',-15),'k1':ui('typing','soft',-15),'send':ui('send','glass',-14),'ping':ov('notification','ping',[0,0.6],-17),
 'pop4':ui('select','organic',-15),'pop5':ui('badge','organic',-17),'done':ui('check','organic',-17),'drop':ui('drop','soft',-18)}
KD=os.path.abspath('keys/')+'/'
for _i in range(7): S['key%d'%_i]=(KD+'key%d.wav'%_i,None,-12)
S['click']=ov('mouse_click','mouse-click_69f154e0',[0,0.3],-13)
for k,(f,_,_) in S.items(): assert os.path.exists(f),(k,f)
HIT={'thud','stamp','stamp2','err','wipe'}; UIK={k for k,(f,_,_) in S.items() if '/uisfx/' in f}
for p in ['ig','tt']:
    c=json.load(open(f'../../remotion/src/v6cues_{p}.json')); T=c['TOTAL']
    C=[]; cyc=[0]
    def a(fr,k,label,dg=0):
        if k=='pop1':
            k=['pop1','pop4','pop5','pop1'][cyc[0]%4]; cyc[0]+=1
        fr+= -2 if k.startswith('sw') else 7 if label in ('SLOP? sticker','276K badge') else 0
        f,sl,g=S[k]; d={'t':round(max(fr,1)/30,3),'label':label,'file':f,'role':'hit' if k in HIT else 'ui' if k in UIK else 'foley','gain_db':g+3+dg}
        if sl: d['slice']=sl
        if k in ('mark','pen','scr') or k.startswith(('ps','pg','sw')): d['anchor']='start'
        if k in ('stamp','stamp2','thud','err','pop1','pop2','pop3','head'): d['anchor']='arrive'
        if k in HIT: d['highpass']=170
        C.append(d)
    # wipes
    for i,b in enumerate([c['b1'],c['b2'],c['b3'],c['b4']]): a(b-11,'wipe',f'halftone wipe {i+1}',-4); a(b+1,'thud',f'wipe {i+1} closes',-4)
    # headlines (13): marker sweep + swish
    heads=[4,c['s2']+4,c['every']-6,c['s3']+2,c['b1']+2,c['it3']-4,c['b2']+2,c['but']-6,c['and4']-2,c['b3']+2,c['every5']-6,c['and5']-4,c['cm']-8]
    for i,h in enumerate(heads[1:]): a(h-1,['sw2','sw3','sw4','sw5','sw6','sw1'][i%6],f'headline in {i+2}',-3); a(h+6,['m2','m3','m4','m5','m6'][i%5],f'headline marker {i+2}',-1)
    a(1,'head','headline 1'); a(8,'mark','wordmark underline')
    # S1
    a(3,'sw1','phone rises'); [a(x,k,f'cover {i+1} pops') for i,(x,k) in enumerate([(7,'pop1'),(13,'pop2'),(19,'pop3')])]
    [a(x,'tick',f'reels made {i+1}') for i,x in enumerate([10,18,26])]
    a(31,'stamp2','red burst',-2); a(c['like1'],'mark','circle round phone'); [a(c['anyw']+7*i,['m3','m4','m5'][i],f'style {i+2}') for i in range(3)]
    # S2
    s2=c['s2']; a(s2+3,'ps1','code panel'); a(s2+10,'pop1','reel phone'); a(c['works']-4,'pen','arrow draws')
    for k in range(3): a(c['every']+k*14,'k0' if k%2==0 else 'k1',f'code line {k+1}'); a(c['every']+k*14+7,'k1' if k%2==0 else 'k0',f'code line {k+1}b',-4)
    a(c['code']+10,'sw1','reel fills from code',-6); a(c['code'],'badge','rendered from code'); [a(c['every']+30+5*k,'chip',f'file chip {k+1}',-9) for k in range(3)]
    # S3
    a(c['not_']-3,'sw6','AI card in'); a(c['not_']+3,'ps2','code card in'); a(c['video']-2,'scr','red X draws'); a(c['model']+3,'done','check on code',-18); a(c['video']+4,'stamp','NOT AI-GENERATED')
    # S4
    b1=c['b1']; a(b1+8,'pop1','bubble'); a(b1+14,'ps3','phone'); a(c['think'],'sel','? appears'); a(c['slop']-4,'stamp2','SLOP? sticker'); a(c['doesnt'],'sw2','bubble leaves'); a(c['doesnt']+4,'done','check'); a(c['follows']-4,'pg1','skill card in')
    a(c['nsm'],'badge','skill name',-6)
    for k in range(5): a(c['nsm']+8+5*k,'chip' if k%2==0 else 'chip2',f'banned item {k+1}',-3)
    for k in range(5):
        t=round(c['list_']+(c['using']+4-c['list_'])*k/4); a(t,'pen' if k%2==0 else 'scr',f'strike {k+1}',-1)
    [a(x,'pen',f'red circle {i+1}',-2) for i,x in enumerate([c['think']+8,c['think']+15,c['slop']-8])]
    a(c['s2']+12,'k1','render command typed',-3)
    # S5a
    b2=c['b2']; a(b2+8,'pop2','bubble'); a(b2+12,'ps1','editor window'); a(c['hard']-2,'err','Render failed'); a(c['hard']-1,'thud','error lands',-2); a(c['hard']+2,'sel2','? appears',-3)
    # S5b
    a(c['but']-3,'sw4','chat in'); import random; rnd=random.Random(6); PR='make a reel about why Claude runs out of messages'.split(' '); pw=c['promptWords']; lastk=-1
    for i,w in enumerate(PR):
        at=pw[i]-1; end=min((pw[i+1] if i+1<len(pw) else pw[i]+14)-1,at+8)
        if i: a(at-1+rnd.choice([0,0,1]),'key%d'%rnd.choice([2,3,5]),f'space {i}',-3+rnd.choice([-2,0,1]))
        for j in range(len(w)):
            t=at+(end-at)*(j+1)/len(w)+rnd.choice([-1,0,0,1])
            kk=rnd.choice([x for x in range(6) if x!=lastk]); lastk=kk
            a(int(round(t)),'key%d'%kk,f'type {w} {j+1}',rnd.choice([-3,-2,-1,0,1]))
    a(c['and4']-5,'key6','enter key',-1); a(c['and4']-4,'click','send click',-2); a(c['and4']-4,'send','send',-6); 
    # S5c
    a(c['and4']+2,'sw5','phone + checklist in'); a(c['and4']+6,'pop3','checklist')
    for i,t in enumerate([c['records'],c['animates'],c['renders'],c['file']]): a(t,'tick' if i%2 else 'tick2',f'step {i+1} done')
    for i,t in enumerate([c['writes'],c['records'],c['animates'],c['renders']]): a(t+3,'chip',f'step {i+1} starts',-4)
    a(c['file']+2,'badge2','reel ready',-22); a(c['renders']+6,'ps2','reel fills phone')
    # S6a
    b3=c['b3']; a(b3+8,'pop1','bubble'); [a(b3+14+5*k,['pop2','pop3','pop1'][k],f'phone {k+1}') for k in range(3)]; a(b3+22,'tick3','= signs'); a(c['same']-4,'sel','? appears'); a(c['dont'],'stamp','not equal'); a(c['dont']+2,'sw2','phones split',-3)
    # S6b
    e5=c['every5']; a(e5-6,'sw3','reference phone'); a(e5-2,'pop2','our phone'); a(e5+4,'scr','decoding scan',-4); a(c['copies'],'sw5','arrow'); a(c['copies']+12,'badge','same beats')
    for k in range(6): a(c['structure']+3*k,'chip' if k%2==0 else 'chip2',f'beat marker {k+1}',-4)
    a(c['viral']-4,'stamp','276K badge'); [a(c['structure']+16+5*k,'tick' if k%2==0 else 'tick2',f'beat check {k+1}',-6) for k in range(6)]
    # S6c
    a(c['and5']-4,'ps3','blurred phone'); a(c['checks']-2,'sw6','phone out')
    for k in range(6): a(c['checks']+4*k,'sel' if k%2==0 else 'sel2',f'frame tile {k+1}',-3)
    a(c['checks']+6,'ps1','timeline panel'); a(c['frames']+4,'err','weak frames flagged',-3); a(c['frames']+8,'badge2','WEAK tags'); a(c['fixes']+2,'done','fixed 1'); a(c['fixes']+9,'tick2','fixed 2')
    a(c['off']-2,'badge','12/12 OK',-8); a(c['fixes']+6,'sel','playhead',-9)
    # S7
    a(c['cm']-4,'sw1','comment box'); [a(c['kw']-2+2*k,'k0' if k%2==0 else 'k1',f'key {k+1}') for k in range(5)]; a(c['kw']+12,'send','send',-6); a(c['kw']+18,'ps1','comments list'); a(c['send'],'ping','reply lands')
    [a(t,'pop%d'%(i%3+1),f'chip {i+1}',-1) for i,t in enumerate([c['brief'],c['brief']+10,c['skills'],c['skills']+8])]
    a(T-2,'pop1','loop lands')
    C.sort(key=lambda d:d['t'])
    json.dump({'duration':round(T/30,3),'keep_audio':'yes','base_audio':[os.path.abspath(f'../../remotion/public/v6v/mix_{p}.wav')],'cues':C},open(f'sheet_{p}.json','w'),indent=0)
    print(p,len(C),'cues',T)
