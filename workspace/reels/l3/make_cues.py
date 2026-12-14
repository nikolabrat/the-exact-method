# L-3 SFX cue list: every new thing on screen (frame, what, suggested sound family). Source of truth = src/l3events_<p>.json + L3.tsx.
import json
R='/home/claude/the-exact-method/workspace/remotion/src/'
for p in ['ig','tt']:
    E=json.load(open(R+f'l3events_{p}.json')); s=E['s']; e=E['e']
    c=[]
    a=lambda fr,what,fam: c.append([int(fr),what,fam])
    for i,z in enumerate(E['zaps']): a(z-3,f'laser beam {i+1}','zap/whoosh'); a(z,f'token eater {i+1} bursts','impact/shatter')
    a(max(E['killed'],E['zaps'][2]+8),'KILLED stamp','big stamp')
    a(E['twenty1']-3,'Claude Pro $20/mo plan card pops','card pop')
    for i in range(5): a(E['plan1']-2+i*2,f'coin {i+1} drops on plan card','coin')
    a(s['05']+4,'Claude orb pops under the model card','pop'); a(E['opus5'],'scribble circle around Opus 5.5','marker scribble')
    for k,(x,y) in [('02',E['close'][0]),('10',E['close'][1])]: a(x,f'close-up cut + rays ({k})','whoosh in'); a(x+1,f'speech bubble ({k})','bubble pop'); a(y,f'back to wide ({k})','whoosh out')
    a(s['03']-3,'scale appears','paper slide'); a(E['file3']-4,'file drops onto the scale','drop/thud'); a(E['fix3'],'scale tips + "fixed" stamp','stamp + wood creak')
    for i in range(4): a(s['04']-2+i*9,f'task card {i+1} pops','card pop'); a(s['04']+2+i*9,f'Opus badge {i+1}','tiny tick')
    for k in ['04','13','17','19']: a(E['small'][k][0]+1,f'small speech bubble ({k})','soft bubble pop')
    a(s['05']-2,'model picker card','ui open');
    for i in range(3): a(E['help6']-2+i*4,f'helper card {i+1}','card flip')
    for i in range(3): a(E['opus6']+i*3,f'Opus stamp {i+1}','stamp small')
    a(E['search7']-3,'search helper zooms in','whoosh'); a(E['files7'],'BIG Opus stamp','big stamp')
    a(E['anth8']-2,'quote card','paper slide'); a(E['opus8']-2,'Opus coin column rises','coins pour'); a(E['sonnet8']-2,'Sonnet column','coins'); a(E['haiku9']-2,'Haiku column (small)','coin'); a(E['haiku9'],'scribble circle on Haiku','marker scribble')
    a(E['sub11']-2,'terminal opens + burst','reveal whoosh + ui open')
    for k in E['keys12']: a(k,'keystroke','keyboard key')
    a(E['haiku12'],'model: haiku glows + scribble','success chime + scribble')
    a(E['intern13']-3,'intern tag drops','drop/pop')
    a(s['14']-3,'two lanes appear','paper slide')
    for i,k in enumerate(E['chips14']): a(k-4,f'chore chip {i+1} lands in Haiku lane','check tick')
    a(s['14']+4,'hard thinking card (Opus lane)','card')
    a(E['messy15']-2,'log pile falls','paper stack thud')
    a(E['sum16'],'summary note pops','pop'); a(E['sum16']+2,'summary slides to Opus','swish')
    a(s['17']-2,'usage card','ui open')
    for i,k in enumerate(E['ticks18']): a(k,f'chore tick {i+1}','soft tick')
    a(E['wall18']-3,'the wall appears','brick thud'); a(E['wall18'],'way more room pill','badge')
    a(s['20']-3,'phone appears','whoosh in')
    for k in E['keys20']: a(k,'keystroke (keyword)','keyboard key')
    a(E['send20'],'send','send whoosh'); a(E['dm21'],'DM lands','notification ping'); a(E['file21'],'free guide stamp','stamp')
    a(E['LS'],'loop back to frame 0 (eaters return)','reverse whoosh')
    # chip label changes
    for fr,lab in [(s['03']-3,'chip'),(s['05']-3,'chip'),(s['08']-3,'chip'),(s['11']-3,'chip'),(s['14']-3,'chip'),(s['17'],'chip'),(s['20']-3,'chip')]: a(fr,'top status chip flips','ui chip')
    c.sort()
    json.dump(c,open(f'/home/claude/the-exact-method/workspace/reels/l3/cues_{p}.json','w'),indent=0)
    print(p,len(c),'cues; total frames',E['T'])
