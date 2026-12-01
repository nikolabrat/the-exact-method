# W-8 sound sheet: a sound on every new element and move (Wi-Fi / tiarnan: click per chip, pop on result, ding on send)
import json,glob,os
UI='/root/.claude/skills/real-sfx/vendor/node_modules/uisfx/sounds/'
OV=os.path.expanduser('~/sfx-library/openverse-cc0/'); EL=os.path.expanduser('~/sfx-library/elevenlabs/')
def ov(cat,part,sl=None,g=-11): return (glob.glob(f'{OV}{cat}/*{part}*')[0],sl,g)
def ui(n,style='organic',g=-14,sl=None): return (f'{UI}{style}/{n}.mp3',sl,g)
def el(n,g=-11,sl=None): return (EL+n,sl,g)
S={
 'f0':ov('pop','brush-wav',[0,0.4],-15),'scan':el('scan.wav',-15),'shutter':el('shutter.wav',-12),'facebox':ui('scanning','glass',-20),
 'lockbadge':ui('lock','glass',-16),'bgflash':ov('pop','brush2',[0,0.4],-15),
 'whipOut':ov('whoosh','digital-whoosh-soft',[0,0.5],-14),'chip':ui('progress-step','soft',-18),
 'wipe':ov('swish','swish-5',None,-14),'ring1':ov('pen_tick','sharpie',[0,0.4],-13),'ring2':ov('pencil_scratch','scribbling',[0,0.3],-14),'ring3':ov('pen_tick','pen-writing',[0,0.5],-13),
 'tick1':ui('check','soft',-18),'tick2':ui('check','organic',-20),'tick3':ui('check','glass',-19),
 'whip2':ov('whoosh','swing-1-9',[0,0.4],-13),'hl1':ov('pen_tick','sharpie',[0,0.4],-14),'hl2':ov('pencil_scratch','signature',[0,0.5],-14),'lbl':ov('paper_slide','paper-slide_7092',[0,0.4],-14),'lbl2':ui('expand','soft',-25),'lbl3':ui('reveal','studio',-17) if os.path.exists(UI+'studio/reveal.mp3') else ui('info','studio',-17),
 'page':ov('paper_flip','page-turn-04',[0,0.5],-10),
 'L0':ui('lock','mechanical',-15),'L1':ui('lock','soft',-15),'L2':ui('lock','studio',-15),'L3':ui('lock','minimal',-15),'L4':ui('lock','organic',-15),'L5':ui('lock','glass',-14),
 'crash':ov('whoosh','swing-1-5',[0,0.5],-13),'glitch':el('glitch.wav',-14),'protect':ui('snap','glass',-14),'lockon':el('click.wav',-8),'scatter':el('scatter.wav',-11),
 'fly':ov('swish','knife-swish-1',None,-15),'riser':el('riser.wav',-19),'impact':el('impact.wav',-14),'squig':ov('pencil_scratch','scribbling',[0.4,0.9],-15),'labels':ui('badge','soft',-22),
 'push':ov('drop','wood-knock-clean',[0,0.25],-17),'type':ov('keyboard','typing',[0.0,1.4],-14),'send':ui('send','glass',-15),
 'refused':ui('blocked','glass',-21),'refStamp':ov('stamp','thump',[0.04,0.34],-14),'hlPose':ui('focus','glass',-16),'scroll':ui('swipe','soft',-18),
 'untouched':el('stamp.wav',-14),'photoIn':el('slide.wav',-13),
 'whip3':ov('whoosh','swing-1-9',[0,0.4],-13),'glow':ov('paper_slide','underlining-stroke',[0,0.4],-12),'door':ui('open','studio',-14),'strike':el('scratch.wav',-13),'tells':ui('success','soft',-27),
 'pull':ov('whoosh','digital-whoosh-soft',[0,0.5],-15),'edit':ov('pop','brush2',[0,0.4],-14),'face':ui('achievement','soft',-21),
 'whip4':ov('swish','knife-swish-2',None,-14),'ticket':ov('paper_stack','es-papershuffle',[0.03,0.5],-14),'kw':ui('typing','mechanical',-14),'post':ui('press','glass',-13),'dm':ov('notification','ping-wav',[0,0.6],-16),
 'shrink':ui('collapse','soft',-16),'loop':ov('whoosh','wooden-stick',[0,0.5],-15),
}
for k,(f,_,_) in S.items(): assert os.path.exists(f),(k,f)
HIT={'refStamp','lockon','impact','untouched'}; UIK={k for k,(f,_,_) in S.items() if '/uisfx/' in f}
for p in ['ig','tt']:
    q=json.load(open(f'../../remotion/src/w8cues_{p}.json')); C=[]
    def c(fr,k,label):
        f,sl,g=S[k]; d={'t':round(max(fr,1)/30,3),'label':label,'file':f,'role':'hit' if k in HIT else 'ui' if k in UIK else 'foley','gain_db':g}
        if sl: d['slice']=sl
        if k in HIT: d['highpass']=170
        d['gain_db']+=3
        C.append(d)
    c(1,'f0','frame 0'); c(5,'scan','scan before'); c(9,'scan','scan after') if False else None
    c(q['face']-4,'facebox','face boxes'); c(q['face']-2,'shutter','same face'); c(q['face']+1,'lockbadge','lock badge pulse')
    c(q['bg']-2,'bgflash','new background flash')
    c(q['s1In'],'whipOut','zoom to same photo'); c(q['s1In']+2,'chip','chip 1 CHANGE')
    c(q['wipeA'],'wipe','kitchen to cafe wipe')
    for i,(t,rk,tk) in enumerate([(q['t1'],'ring1','tick1'),(q['t2'],'ring2','tick2'),(q['t3'],'ring3','tick3')]): c(t-2,rk,f'ring {i+1}'); c(t+1,tk,f'tick {i+1}')
    c(q['s2In'],'whip2','whip to prompt'); c(q['s2In']+4,'chip','chip THE PROMPT')
    c(q['hlOne'],'hl1','highlight one change'); c(q['hlOne']+2,'lbl','label 1'); c(q['hlStay'],'hl2','highlight what stays');
    c(q['s3In'],'page','page turn to locked')
    for i,t in enumerate(q['tags']): c(t-1,f'L{i}',f'lock tag {i+1}')
    c(q['s4In'],'crash','crash to redraw'); c(q['s4In']+4,'chip','chip REDRAWING'); c(q['redraw'],'glitch','tiles scramble')
    c(q['protect'],'protect','face protected'); c(q['protect']+2,'lockon','lock on')
    c(q['grabs'],'scatter','tiles grabbed'); c(q['grabs']+6,'labels','up for grabs label')
    c(q['s5In']-12,'riser','riser'); c(q['s5In'],'fly','card flies'); c(q['s5In']+2,'impact','rehook slam'); c(q['crazy'],'squig','squiggle'); c(q['crazy']+4,'labels','labels')
    c(q['s6In'],'push','chat pushes in'); c(q['s6In']+4,'chip','chip PROMPT 11'); c(q['typeA'],'type','typing ask'); c(q['sent'],'send','send ask')
    c(q['refused']-2,'refused','refused'); c(q['refused']-1,'refStamp','REFUSED stamp'); c(q['hlPose'],'hlPose','pose highlight')
    c(q['untouched']-12,'scroll','chat scrolls'); c(q['untouched']-2,'photoIn','photo slides in'); c(q['untouched']+2,'untouched','UNTOUCHED stamp')
    c(q['s8In'],'whip3','whip to last line'); c(q['s8In']+4,'chip','chip WAY OUT'); c(q['lastLine'],'glow','last line glows')
    c(q['wayOut']-2,'door','way out pill'); c(q['strike']-4,'lbl3','guessing appears'); c(q['guess']-4,'strike','strike guessing'); c(q['guess']+2,'tells','tells you')
    c(q['s9In'],'pull','pull to result'); c(q['s9In']+4,'chip','chip FACE KEPT'); c(q['tickEdit']-2,'edit','edit flash'); c(q['tickEdit']+1,'tick1','tick edit')
    c(q['tickFace']-4,'facebox','face box'); c(q['tickFace']+1,'face','tick face')
    c(q['s10In'],'whip4','whip to CTA'); c(q['s10In']+4,'chip','chip FREE PROMPT'); c(q['exact']-4,'ticket','prompt ticket')
    c(q['kw']-6,'kw','keyword typed'); c(q['post'],'post','post'); c(q['dm'],'dm','DM arrives')
    c(q['backAt'],'shrink','CTA shrinks'); c(q['backAt']+3,'loop','pull back to frame 0')
    C=[d for d in C if d]; C.sort(key=lambda d:d['t'])
    json.dump({'video':os.path.abspath(f'../../remotion/out/W8-{p}-raw.mp4'),'keep_audio':'yes','cues':C},open(f'sheet_{p}.json','w'),indent=0)
    print(p,len(C),'cues')
