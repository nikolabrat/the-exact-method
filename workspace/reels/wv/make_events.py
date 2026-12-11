# Welcome video events (frames) from src/wvtiming_<v>.json -> src/wvevents_<v>.json (used by WV.tsx and the SFX sheet)
import json, re
R='/home/claude/the-exact-method/workspace/remotion/src/'
n=lambda w: re.sub(r"[^a-z0-9\-']",'',w.lower())
for v in ['a','b']:
    T=json.load(open(R+f'wvtiming_{v}.json')); L={l['id'][:2]:l for l in T['lines']}
    def w(i,word,k=0):
        hits=[x for x in L[i]['words'] if n(x['w']).startswith(word)]
        assert len(hits)>k,(i,word,[x['w'] for x in L[i]['words']]); return hits[k]['s']
    s={i:L[i]['start'] for i in L}; e={i:L[i]['end'] for i in L}
    E={'s':s,'e':e,'T':T['total'],
       'claude':w('01','claude'),'camera':w('01','camera'),'editor':w('01','editor'),
       'last':w('02','last'),'reels':w('02','reels'),'every':w('02','every'),'tested':w('02','tested'),'copy':w('02','copy'),
       'tutorials':w('03','tutorials'),'possible':w('03','possible'),'break':w('03','break'),'yourself':w('03','yourself'),
       'ourselves':w('04','ourselves'),'bot':w('04','bot'),'setup4':w('04','setup'),'skills':w('04','skills'),'prompt4':w('04','prompt'),
       'how':w('05','how'),'prompts':w('05','prompts'),'setup5':w('05','setup'),'vote':w('05','vote'),
       'dollars':w('06','dollars'),'join':w('06','join'),'drop':w('06','drop')}
    json.dump(E,open(R+f'wvevents_{v}.json','w')); print(v,E['T'],s)
