# P-7 sound sheet: a sound on every move and change; library + uisfx + ElevenLabs, nearly no repeats
import json,glob,os
UI='/root/.claude/skills/real-sfx/vendor/node_modules/uisfx/sounds/'
OV=os.path.expanduser('~/sfx-library/openverse-cc0/'); EL=os.path.expanduser('~/sfx-library/elevenlabs/')
def ov(cat,part,sl=None,g=-11): return (glob.glob(f'{OV}{cat}/*{part}*')[0],sl,g)
def ui(n,style='organic',g=-12,sl=None): return (f'{UI}{style}/{n}.mp3',sl,g)
def el(n,g=-11,sl=None): return (EL+n,sl,g)
S={
 'match':ov('pop','brush-wav',[0,0.4],-14),'push':ov('whoosh','digital-whoosh-soft',[0,0.5],-15),
 'nine':el('stamp.wav',-11),'ninetick':el('tick.wav',-12),
 'scan':el('scan.wav',-12),'puff':ov('pop','brush2',[0,0.4],-14),'zero':ui('bonus','soft',-22),'stamp0':ov('stamp','thump',[0,0.3],-12),
 'grow':ov('whoosh','digital-whoosh-soft',[0,0.4],-15),'label':ov('paper_slide','paper-slide_7092',[0,0.4],-13),
 'whipA':ov('swish','swing-1-9',[0,0.4],-13) if glob.glob(f'{OV}swish/*swing-1-9*') else ov('whoosh','swing-1-9',[0,0.4],-13),
 'emoji':ov('pen_tick','sharpie',[0,0.4],-12),'b1':ov('pen_tick','sharpie',[0,0.4],-12),'b2':ov('pencil_scratch','scribbling',[0,0.35],-13),'b3':ov('paper_slide','underlining-stroke',[0,0.4],-11),
 'x1':ui('select','glass',-14),'x2':ui('check','glass',-14),'x3':ui('copy','glass',-14),'x4':ui('connect','glass',-14),'x5':ui('complete','glass',-14),
 'nineShake':ov('drop','thud-pint',[0,0.3],-15),
 'turn':ov('paper_flip','page-turn-04',[0,0.5],-10),'badge':ui('badge','soft',-24),'vertigo':ov('whoosh','swing-1-5',[0,0.5],-13),
 'marksB':ov('pencil_scratch','scribbling',[0.5,1.0],-14),'seven':ui('blocked','glass',-15),'sevenShake':el('impact.wav',-14),
 'pushIn':ov('drop','wood-knock-clean',[0,0.25],-18),'type':ov('keyboard','typing',[0.0,0.9],-13),'send':ui('press','mechanical',-12),
 'crumple':el('crumple.wav',-11),'toss':ov('swish','swish-5',None,-14),'riser':el('riser.wav',-19),
 's1':el('stamp.wav',-13),'s2':ov('drop','wood-knock_1938',[0,0.3],-14),'s3':ov('drop','thud-pint',[0,0.3],-15),'s4':el('impact.wav',-10),
 'cIn':el('slide.wav',-12),'stampC':ov('stamp','thump',[0,0.3],-12),
 'whipE':ov('whoosh','swing-1-9',[0,0.4],-13),'kw':ui('typing','mechanical',-13),'post':ui('press','glass',-12),'dm':ov('notification','ping-wav',[0,0.6],-16),
 'tick1':ui('check','soft',-16),'tick2':ui('check','organic',-23),'fix':ov('paper_slide','sliding-envelope',[0,0.4],-12),'free':ov('notification','approval-high',[0,0.6],-18),'freeSt':ov('stamp','thump',[0,0.3],-14),
 'shrink':ui('collapse','soft',-15),'loop':ov('swish','swish-5',None,-13),
}
for k,(f,_,_) in S.items(): assert os.path.exists(f),(k,f)
for p in ['ig','tt']:
    T=json.load(open(f'../../remotion/src/p7timing_{p}.json'))
    L=[l['words'][0]['s'] for l in T['lines']]; w=lambda li,wi:T['lines'][li]['words'][wi]['s']
    ig=p=='ig'
    C=[]
    def c(fr,k,label):
        f,sl,g=S[k]; d={'t':round(max(fr,1)/30,3),'label':label,'file':f,'role':'foley','gain_db':g}
        if sl: d['slice']=sl
        if k in ('nine','stamp0','s1','s2','s3','s4','stampC','freeSt','sevenShake','nineShake'): d['role']='hit'; d['highpass']=160
        if k in ('zero','badge','x1','x2','x3','x4','x5','seven','send','kw','post','tick1','tick2','shrink'): d['role']='ui'
        OV2={'x5':('foley',-27),'nineShake':('foley',-27),'s1':('foley',-19),'s2':('foley',-19),'s3':('foley',-20),'grow':('foley',-21),'seven':('foley',-20),'fix':('foley',-18)}
        if k in OV2: d['role'],d['gain_db']=OV2[k]
        C.append(d)
    zeroAt=w(0,10); BACKAT=L[9]-8
    c(1,'match','frame 0'); c(w(0,4)-4,'push','camera push'); c(w(0,6)-1,'nine','9 pill pop')
    c(w(0,9)-2,'scan','scan A into C'); c(zeroAt,'zero','0 pill'); c(zeroAt+1,'stamp0','0 GIVEAWAYS stamp')
    c(L[1]-8,'whipA','whip out of frame 0'); c(L[1]-2,'badge','chip THE REQUEST'); c(w(1,0),'type','typing request'); sR=w(1,6)+2
    c(sR,'send','send request'); c(sR+3,'label','reply slides in')
    c(L[2]-6,'grow','whip to run A'); c(L[2]-4,'ninetick','chip 9')
    cA=w(2,0)+2
    for i in range(5): c(cA+i*4,f'x{i+1}',f'marks cascade {i+1}')
    c(cA+16,'nineShake','9 shake')
    c(w(2,3)-2,'emoji','EMOJI label'); c(w(2,4)-2,'b1','BOLD label'); c(w(2,7)-2,'b3','EXCL label')
    c(L[3]-6,'turn','page turn to B'); c(w(3,5)-2,'b2','rules label'); c(w(3,7)-2,'pushIn','same request label')
    c(L[4]-4,'marksB','7 marks'); c(L[4],'seven','chip still 7'); c(w(4,1)-2,'sevenShake','STILL 7 stamp')
    c(L[5]-6,'vertigo','crash into the catch'); c(L[5]+2,'tick1','quote in'); c(w(5,6)-2,'fix','email view slides'); c(w(5,11)-2,'stampC','IGNORED stamp')
    c(L[6]-6,'whipE','whip to one line'); c(w(6,2),'type','typing fix'); c(w(6,5),'b1','underline mistakes'); s=w(6,10)+2
    c(s,'post','send fix'); c(s+4,'crumple','B crumples'); c(s+12,'toss','B tossed')
    sm=L[7]-12; c(sm-14,'riser','riser')
    for i,(dt,k) in enumerate([(0,'s1'),(5,'s2'),(9,'s3'),(12,'s4')]): c(sm+dt,k,f'smash {i+1}')
    c(L[7]+8,'cIn','C slides in'); c(L[7]+10,'freeSt','0 LEFT stamp')
    c(L[8]-6,'whipA','whip to CTA'); c(w(8,4)-2,'label','labels'); kw=w(8,11) if ig else w(8,12); post=w(8,12) if ig else w(8,13); dm=w(8,14) if ig else w(8,15)
    c(w(8,7)-2,'cIn','exact line slides in'); c(kw-4,'kw','keyword'); c(post,'send','post'); c(dm,'dm','DM arrives'); c(dm+8,'tick2','tick rules'); c(dm+14,'tick1','tick line'); c(dm+18,'free','FREE')
    c(BACKAT,'shrink','CTA shrinks'); c(BACKAT+3,'loop','pull back to frame 0')
    C.sort(key=lambda d:d['t'])
    json.dump({'video':os.path.abspath(f'../../remotion/out/P7-{p}-raw.mp4'),'keep_audio':'yes','cues':C},open(f'sheet_{p}.json','w'),indent=0)
    print(p,len(C),'cues')
