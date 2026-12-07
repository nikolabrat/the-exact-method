# V-6: src/v6cues_<p>.json = every word-anchored frame used by V6.tsx AND by the sfx sheet (single source)
import json, re
R='/home/claude/the-exact-method/workspace/remotion/src/'
for p in ['ig','tt']:
    T=json.load(open(R+f'v6timing_{p}.json')); L={l['id']:l for l in T['lines']}
    def wd(i,w,n=0,end=False):
        nz=lambda t:re.sub(r'[^a-z0-9\'-]','',t.lower())
        ws=[x for x in L[i]['words'] if nz(x['w'])==nz(w)]
        return ws[n]['e' if end else 's']
    le=lambda i:L[i]['end']; ls=lambda i:L[i]['start']
    b1=(le('02')+ls('03'))//2; b2=(le('03')+ls('04'))//2; b3=(le('04')+ls('05'))//2
    c=dict(TOTAL=T['total'],END=T['end'],L=[l['start'] for l in T['lines']],
      b1=b1,b2=b2,b3=b3,b4=T['end']+6,
      claude=wd('01','claude'),makes=wd('01','makes'),reels=wd('01','reels'),like1=wd('01','like'),one=wd('01','one,'),anyw=wd('01','any'),style=wd('01','style.'),
      s2=ls('02')-12,let=ls('02'),works=wd('02','works.'),every=wd('02','every'),code=wd('02','code,'),s3=wd('02','not')-6,not_=wd('02','not'),ai2=wd('02','ai'),video=wd('02','video'),model=wd('02','model.'),
      first=ls('03'),think=wd('03','think'),slop=wd('03','slop.'),doesnt=wd('03','doesn\'t,'),it3=wd('03','it',1),follows=wd('03','follows'),skill=wd('03','skill'),nsm=wd('03','no-slop-motion,'),list_=wd('03','list'),moves=wd('03','moves'),banned=wd('03','banned'),using=wd('03','using.'),using_e=wd('03','using.',0,True),
      second=ls('04'),hard=wd('04','hard'),use=wd('04','use.'),but=wd('04','but'),type_=wd('04','type'),line=wd('04','line,'),mk=wd('04','"make'),msgs=wd('04','messages",'),msgs_e=wd('04','messages",',0,True),and4=wd('04','and'),writes=wd('04','writes'),records=wd('04','records'),animates=wd('04','animates'),renders=wd('04','renders'),file=wd('04','file.'),file_e=wd('04','file.',0,True),
      third=ls('05'),same=wd('05','same.'),dont=wd('05','don\'t,'),every5=wd('05','every'),copies=wd('05','copies'),structure=wd('05','structure'),viral=wd('05','viral.'),and5=wd('05','and'),before=wd('05','before'),anything=wd('05','anything,'),checks=wd('05','checks'),frames=wd('05','frames'),fixes=wd('05','fixes'),off=wd('05','off.'),off_e=wd('05','off.',0,True),
      cm=ls('06'),kw=wd('06','video,'),and6=wd('06','and'),send=wd('06','send'),brief=wd('06','brief'),skills=wd('06','skills'),uses=wd('06','uses.'))
    # all typed words of the one-line prompt ("make a reel about why Claude runs out of messages") with their start frames
    c['promptWords']=[x['s'] for x in L['04']['words'] if L['04']['words'].index(x)>=[y['w'] for y in L['04']['words']].index('"make') and L['04']['words'].index(x)<=[y['w'] for y in L['04']['words']].index('messages",')]
    json.dump(c,open(R+f'v6cues_{p}.json','w'),indent=0)
    print(p,{k:v for k,v in c.items() if k not in('L','promptWords')},c['promptWords'])
