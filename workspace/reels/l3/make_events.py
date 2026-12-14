# L-3 events (frames) from src/l3timing_<p>.json -> src/l3events_<p>.json. Used by L3.tsx AND the SFX sheet (one source).
import json, re
R='/home/claude/the-exact-method/workspace/remotion/src/'
n=lambda w: re.sub(r"[^a-z0-9\-]",'',w.lower())
for p in ['ig','tt']:
    T=json.load(open(R+f'l3timing_{p}.json')); T['total']=T['end']+30; json.dump(T,open(R+f'l3timing_{p}.json','w')); L={l['id']:l for l in T['lines']}
    def w(i,word,k=0):
        hits=[x for x in L[i]['words'] if n(x['w']).startswith(word)]
        assert hits, (i,word,[x['w'] for x in L[i]['words']]); return hits[k]['s']
    s={i:L[i]['start'] for i in L}; e={i:L[i]['end'] for i in L}
    E={'s':s,'e':e,'LS':T['total']-8,'T':T['total']}
    E['zaps']=[6,11,16]                       # copy of ref: villains die by 0.6 s
    E['killed']=w('01','killed'); E['twenty1']=w('01','twenty'); E['plan1']=w('01','plan')
    E['file3']=w('03','file'); E['fix3']=w('03','fixes')
    E['opus5']=w('05','opus')
    E['help6']=w('06','helper'); E['opus6']=w('06','opus')
    E['search7']=w('07','searches'); E['files7']=w('07','files')
    E['anth8']=w('08','anthropic'); E['opus8']=w('08','opus'); E['sonnet8']=w('08','sonnet')
    E['haiku9']=w('09','haiku')
    E['sub11']=w('11','subagent'); E['file11']=w('11','file')
    E['line12']=w('12','line'); E['model12']=w('12','model'); E['haiku12']=w('12','haiku')
    E['keys12']=list(range(E['model12'],e['12'],2))
    E['intern13']=w('13','intern')
    E['find14']=w('14','finding'); E['logs14']=w('14','logs'); E['haiku14']=w('14','haiku')
    E['chips14']=[E['find14']+k*5 for k in range(6)]
    E['messy15']=w('15','messy'); E['intern15']=w('15','intern')
    E['sum16']=w('16','summary'); E['opus16']=w('16','opus')
    E['same18']=w('18','same'); E['work18']=w('18','work'); E['wall18']=w('18','wall')
    E['ticks18']=[E['work18']+k*4 for k in range(6)]
    E['lim20']=w('20','limit'); E['keys20']=[E['lim20']+k*3 for k in range(5)]; E['send20']=E['lim20']+17
    E['dm21']=w('21','send'); E['file21']=w('21','file')
    E['close']=[[s['02']-2,e['02']+4],[s['10']-2,e['10']+4]]
    E['small']={k:[s[k]-2,e[k]+6] for k in ['04','13','17','19']}
    json.dump(E,open(R+f'l3events_{p}.json','w'))
    print(p,'total',T['total']/30)
