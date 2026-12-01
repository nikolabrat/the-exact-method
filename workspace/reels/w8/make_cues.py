# W-8: named cue frames from the forced-alignment timing -> src/w8cues_<p>.json (used by W8.tsx and the sound sheet)
import json
R='/home/claude/the-exact-method/workspace/remotion/src/'
for p in ['ig','tt']:
    T=json.load(open(R+f'w8timing_{p}.json')); Ls=T['lines']
    L=[l['words'][0]['s'] for l in Ls]; w=lambda a,b: Ls[a]['words'][b]['s']
    ig=p=='ig'
    c=dict(
      total=T['end']+4, end=T['end'],
      face=w(0,5), bg=w(0,11), headOut=L[1]-10,
      s1In=L[1]-6, wipeA=w(1,2)-2, wipeB=w(1,4)+8, t1=w(1,6), t2=w(1,8), t3=w(1,10),
      s2In=L[2]-6, hlOne=w(2,3), hlStay=w(2,11),
      s3In=L[3]-6, tags=[w(3,0),w(3,1),w(3,2),w(3,4),w(3,5),w(3,7)],
      s4In=L[4]-6, redraw=w(4,2), protect=w(4,9), grabs=w(4,13),
      s5In=L[5]-5, crazy=w(5,2),
      s6In=L[6]-6, typeA=w(6,2), sent=w(6,10)+2, refused=w(6,12),
      hlPose=w(7,5), untouched=w(7,10),
      s8In=L[8]-6, lastLine=w(8,2), wayOut=w(8,11), strike=w(8,17), guess=w(8,19),
      s9In=L[9]-6, tickEdit=w(9,4), tickFace=w(9,11),
      s10In=L[10]-6, exact=w(10,4), kw=w(10,8) if ig else w(10,9), post=(w(10,9) if ig else w(10,10)), dm=(w(10,10) if ig else w(10,11)),
      L=L)
    c['backAt']=T['end']-13
    json.dump(c,open(R+f'w8cues_{p}.json','w'))
    print(p,{k:v for k,v in c.items() if k!='L'})
