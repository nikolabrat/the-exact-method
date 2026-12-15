# F-1 events (frames) from src/f1timing_<p>.json -> src/f1events_<p>.json. Used by F1.tsx AND the SFX sheet.
import json, re
R='/home/claude/the-exact-method/workspace/remotion/src/'
n=lambda w: re.sub(r"[^a-z0-9\-]",'',w.lower())
for p in ['ig','tt']:
    T=json.load(open(R+f'f1timing_{p}.json')); T['total']=T['end']+30; json.dump(T,open(R+f'f1timing_{p}.json','w')); L={l['id']:l for l in T['lines']}
    def w(i,word,k=0):
        hits=[x for x in L[i]['words'] if n(x['w']).startswith(word)]
        assert hits,(i,word,[x['w'] for x in L[i]['words']]); return hits[k]['s']
    s={i:L[i]['start'] for i in L}; e={i:L[i]['end'] for i in L}
    E={'s':s,'e':e,'LS':T['total']-8,'T':T['total']}
    E['fix1']=w('01','fix'); E['free1']=w('01','free')
    E['open2']=w('02','open'); E['slash2']=w('02','slash'); E['keys2']=list(range(E['slash2'],E['slash2']+12,2))
    E['eat3']=w('03','eating')
    E['skill4']=w('04','skill'); E['sub4']=w('04','subagent'); E['plug4']=w('04','plugin'); E['pct4']=w('04','percent')
    E['opus5']=w('05','opus'); E['opstamps5']=[E['opus5']+i*3 for i in range(4)]
    E['types6']=w('06','types'); E['code6']=w('06','code')
    E['anth7']=w('07','anthropic'); E['opus7']=w('07','opus'); E['several7']=w('07','several'); E['sonnet7']=w('07','sonnet')
    E['slash8']=w('08','slash'); E['op8']=w('08','opus'); E['keys8']=list(range(E['slash8'],E['slash8']+30,2))
    E['shift9']=w('09','shift'); E['maps9']=w('09','maps'); E['ticks9']=[E['maps9']+i*6 for i in range(3)]
    E['appr10']=w('10','approve'); E['son10']=w('10','sonnet'); E['type10']=w('10','typing')
    E['thinks11']=w('11','thinks'); E['work11']=w('11','work')
    E['same12']=w('12','same'); E['work12']=w('12','work'); E['wall12']=w('12','wall')
    E['craz13']=w('13','craziest')
    E['in14']=w('14','inside'); E['inst14']=w('14','install'); E['buy14']=w('14','buy')
    k='15'
    E['lim15']=w(k,'limit'); E['keys15']=[E['lim15']+i*3 for i in range(5)]; E['send15']=E['lim15']+17; E['guide15']=w(k,'guide')
    json.dump(E,open(R+f'f1events_{p}.json','w'))
    print(p,E['T'],E['LS'])
