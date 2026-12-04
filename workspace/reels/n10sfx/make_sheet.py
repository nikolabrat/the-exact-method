# N-10 sound sheet: a sound on everything new, real library sounds only (L-1 palette + uisfx)
import json,glob,os
src=open('../l1sfx/make_sheet.py').read()
exec(src[:src.index("for k,(f,_,_) in S.items()")])
S.update({
 'tapstep':ov('tap','step-wav',[0,0.25],-18),'tapb':ov('tap','bullet',[0,0.2],-20),
 'd1':ui('drop','soft',-18),'d2':ui('drop','organic',-18),'d3':ui('drop','glass',-19),
 'pr1':ui('press','soft',-20),'pr2':ui('press','rubber',-20),
 'bub1':el('pop.wav',-15),'bub2':ui('select','glass',-17),'cta':ui('select','soft',-17),
 'msg':ui('receive','soft',-19),'msg2':ui('receive','glass',-22),
 'ding':ov('notification','ui-sound-approval',[0,0.9],-16),'ding2':ui('success','glass',-20),
 'sl':ov('paper_slide','archive-cabinet',[0,0.5],-17),
 'thick':ov('swish','knife-swish-2',[0,0.5],-16),'zip':ov('whoosh','swing-1-5',[0,0.45],-18),
 'grow':ov('whoosh','digital-whoosh-soft',[0,0.9],-22),
 'rev':ov('whoosh','wooden-stick',[0,0.5],-19),'rbell':ui('swipe','soft',-24),
 'key0':ui('typing','mechanical',-22,[0,0.14]),'key1':ui('typing','soft',-22,[0,0.14]),'key2':ui('typing','organic',-22,[0,0.14]),
 'chip':ui('progress-step','soft',-19),'greenline':ov('swish','bamboo',[0,0.9],-18),
})
for k,(f,_,_) in S.items(): assert os.path.exists(f),(k,f)
HIT={'stamp','stamp2','wall','shake'}; UIK={k for k,(f,_,_) in S.items() if '/uisfx/' in f}
C=[]
def c(fr,k,label,dg=0):
    f,sl,g=S[k]; d={'t':round(max(fr,1)/30,3),'label':label,'file':f,'role':'hit' if k in HIT else 'ui' if k in UIK else 'foley','gain_db':g+3+dg}
    if sl: d['slice']=sl
    if k in HIT: d['highpass']=170
    C.append(d)
S['ptick']=ui('check','minimal',-19)
c(0,'whoosh','soft whoosh'); c(42,'sw2','red line swish'); c(44,'bub1','pin pop'); c(60,'mark','marker sweep')
c(64,'bub2','bubble pop'); c(83,'bub1','bubble pop',-1)
c(111,'whoosh','headline whoosh'); c(113,'chip','UI tick',-3); c(141,'ptick','soft paper tick',0); c(172,'coin2','card label pop')
c(209,'msg','chat message pop'); c(233,'ding','bright ding pin pulses')
c(281,'sw3','whoosh'); c(283,'chip3','tick',-3); c(285,'sl','panel slides in',-3)
for fr,k in zip([283,290,303,308,319,328,340,354],['l1','d1','tapstep','l2','d2','l3','d3','pr1']): c(fr,k,f'thumbs-up card {fr}',-2)
c(319,'grow','bar fill swell 319-346',-2)
c(371,'sw6','whoosh'); c(373,'chip','tick',-3); c(375,'sl','input box slides in',-3)
for k in range(20): c(380+2*k,['key0','key1','key2'][k%3],f'key {k+1}',-1)
for fr,k in zip([395,401,407],['slap1','slap3','l3']): c(fr,k,f'paper tag drops {fr}',-2)
c(423,'greenline','green line rising swish 423-461'); c(429,'send','send click'); c(460,'ding2','success chime')
c(462,'sw3','whoosh'); c(462,'pl','card slides in',-4); c(464,'cta','soft pop',-2); c(470,'bub2','small red label pop')
for fr,k,dg in zip([527,560,598],['stamp','stamp2','wall'],[3,3,3]): c(fr,k,f'impact hit {fr}',dg)
c(644,'shake','crack snap',5); c(644,'thick','crack swish',-4)
c(680,'whoosh','CTA whoosh'); c(680,'cta','CTA button pop'); c(682,'tick','tick'); c(700,'tick','very soft tick',-9)
c(769,'loop','soft reverse whoosh loop',-2)
C.sort(key=lambda d:d['t'])
json.dump({'duration':round(777/30,3),'keep_audio':'yes','base_audio':[os.path.abspath('../../remotion/public/n10v/mix_ig.wav')],'cues':C},open('sheet_ig.json','w'),indent=0)
print(len(C),'cues')
