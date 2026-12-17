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
