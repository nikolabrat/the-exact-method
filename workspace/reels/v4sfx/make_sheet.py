# V-4 sound sheet: a sound on every new element (reference: click per list item), real sounds only
import json,glob,os,re
UI='/root/.claude/skills/real-sfx/vendor/node_modules/uisfx/sounds/'
OV=os.path.expanduser('~/sfx-library/openverse-cc0/'); EL=os.path.expanduser('~/sfx-library/elevenlabs/')
def ov(cat,part,sl=None,g=-11): return (glob.glob(f'{OV}{cat}/*{part}*')[0],sl,g)
def ui(n,style='organic',g=-14,sl=None): return (f'{UI}{style}/{n}.mp3',sl,g)
def el(n,g=-11,sl=None): return (EL+n,sl,g)
S={'f0':ov('pop','brush-wav',[0,0.4],-16),'sweep':ov('paper_slide','underlining-stroke',[0,0.5],-14),'strike':el('scratch.wav',-12),'nudge':ov('drop','wood-knock_1938',[0,0.25],-17),
 'paste':ov('paper_stack','es-papershuffle',[0.03,0.5],-14),'chip':ui('progress-step','soft',-19),'ring':ov('pencil_scratch','scribbling',[0,0.4],-13),'caret':ui('typing','mechanical',-22),
 'cut':ov('whoosh','swing-1-9',[0,0.4],-14),'thump':ov('drop','wood-knock-clean',[0,0.25],-14),'squig':ov('pencil_scratch','scribbling',[0.4,0.9],-16),
 'k0':ui('typing','mechanical',-15),'k1':ui('press','glass',-16),'k2':ui('typing','soft',-15),
 'icons':ui('badge','soft',-21),'glitch':el('glitch.wav',-18),'whoosh':ov('whoosh','digital-whoosh-soft',[0,0.4],-17),'whoosh2':ov('swish','swish-5',[0,0.4],-18),'whoosh3':ov('whoosh','swing-1-5',[0,0.4],-18),'cutline':el('scratch.wav',-16),
 'push':ov('drop','wood-knock_4f35',[0,0.25],-17),'type':ov('keyboard','typing',[0.0,1.6],-16),'ring1':ov('pen_tick','sharpie',[0,0.4],-13),'ring3':ov('pen_tick','pen-writing',[0,0.5],-14),
 'tag':ui('badge','glass',-24),'wipe':ov('swish','knife-swish-1',None,-15),'tick1':ui('check','soft',-17),'tick2':ui('check','organic',-18),'tick3':ui('check','glass',-17),
 'page':ov('paper_flip','page-turn-04',[0,0.5],-12),'kw':ui('typing','mechanical',-14),'send':ui('send','glass',-14),'dm':ov('notification','ping-wav',[0,0.6],-17),'loop':ov('whoosh','wooden-stick',[0,0.5],-16)}
for k,(f,_,_) in S.items(): assert os.path.exists(f),(k,f)
HIT={'thump','nudge'}; UIK={k for k,(f,_,_) in S.items() if '/uisfx/' in f}
for p in ['ig','tt']:
    T=json.load(open(f'../../remotion/src/v4timing_{p}.json')); L={l['id']:l for l in T['lines']}
    def wd(i,word,n=0): return [w['s'] for w in L[i]['words'] if re.sub('[^a-z]','',w['w'].lower())==word][n]
    items=[]
    for i in ['03','04','05','06']:
        nxt=True
        for w in L[i]['words']:
            if nxt: items.append(w['s'])
            nxt=w['w'].endswith('.')
    assert len(items)==13
    prof=wd('01','professional'); typing=wd('01','typing'); paste=L['02']['start']; lst=wd('02','list'); cut=L['03']['start']
    ask=L['07']['start']; glows=wd('08','glows'); dark=wd('08','dark'); zoom=wd('08','zoom'); same=L['09']['start']
    al=wd('09','all'); th=wd('09','three'); gone=wd('09','gone'); cta=L['10']['start']; kw=L['10']['words'][2]['s']; total=T['total']
    C=[]
    def c(fr,k,label):
        f,sl,g=S[k]; d={'t':round(max(fr,1)/30,3),'label':label,'file':f,'role':'hit' if k in HIT else 'ui' if k in UIK else 'foley','gain_db':g+3}
        if sl: d['slice']=sl
        if k in HIT: d['highpass']=170
        C.append(d)
    c(1,'f0','frame 0'); c(typing,'sweep','marker sweep'); c(prof+1,'strike','strike professional'); c(prof+9,'nudge','card nudge')
    c(paste,'paste','list bounce'); c(paste+1,'chip','chip ban list'); c(paste+9,'caret','caret'); c(lst-2,'ring','ring the glow')
    c(cut,'cut','cut'); c(cut+1,'thump','cut thump'); c(cut+3,'squig','squiggle redraw')
    for n,t in enumerate(items): c(t,f'k{n%3}',f'item {n+1}')
    c(items[6]+2,'glitch','glitch example')
    for k,wk in enumerate(['whoosh','whoosh2','whoosh3']): c(items[11]+k*9+5,wk,f'example whoosh {k+1}')
    c(items[12]+8,'cutline','voice cut line')
    c(ask,'push','proof'); c(ask+1,'chip','chip proof'); c(ask+5,'type','prompt typing')
    c(glows,'ring1','ring glow'); c(glows+2,'tag','tag glows'); c(dark,'ring3','corner brackets'); c(zoom+2,'tag','tag zoom')
    c(same+4,'wipe','wipe to run B'); c(same+7,'chip','chip list pasted')
    for k,(t,tk) in enumerate([(al,'tick1'),(th,'tick2'),(gone,'tick3')]): c(t+1,tk,f'tag struck {k+1}')
    c(cta-2,'page','CTA card'); c(cta+1,'chip','chip CTA'); c(kw,'kw','keyword typed'); c(kw+18,'send','send'); c(kw+20,'dm','lands in DMs')
    c(total-8,'loop','fold back to frame 0')
    C.sort(key=lambda d:d['t'])
    json.dump({'video':os.path.abspath(f'../../remotion/out/V4-{p}-raw.mp4'),'keep_audio':'yes','cues':C},open(f'sheet_{p}.json','w'),indent=0)
    print(p,len(C),'cues')
