# Y-1 events (frames) from src/y1timing_<p>.json -> src/y1events_<p>.json (used by Y1.tsx and the SFX sheet)
import json, re
R='/home/claude/the-exact-method/workspace/remotion/src/'
n=lambda w: re.sub(r"[^a-z0-9\-']",'',w.lower())
for p in ['ig','tt']:
    T=json.load(open(R+f'y1timing_{p}.json')); L={l['id'][:2]:l for l in T['lines']}
    def w(i,word,k=0):
        hits=[x for x in L[i]['words'] if n(x['w']).startswith(word)]
        assert hits,(i,word,[x['w'] for x in L[i]['words']]); return hits[k]['s']
    s={i:L[i]['start'] for i in L}
    E={'s':s,'T':T['total'],'LS':T['total']-8,
       'absol':w('01','absolutely'),'keep':w('01','keep'),'why':w('01','why'),'claude':w('01','claude'),'telling':w('01','telling'),'learned':w('02','learned'),'rated':w('02','rated'),'agreed':w('02','agreed'),'higher':w('02','higher'),'shortcut':w('03','shortcut'),'score':w('03','score'),
       'anth':w('04',"anthropic"),'five':w('04','five'),'syc':w('04','sycophancy'),'retrain':w('05','retrain'),'oneline':w('05','one'),
       'settings':w('05','settings'),'every':w('05','every'),'cmt':w('06','comment') if p=='ig' else w('06','dm'),'kw':w('06','plain')}
    json.dump(E,open(R+f'y1events_{p}.json','w')); print(p,E['T'])
