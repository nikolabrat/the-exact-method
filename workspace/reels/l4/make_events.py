# L-4 events (frames) -> src/l4events_<p>.json. Used by L4.tsx AND the SFX sheet.
import json, re
R='/home/claude/the-exact-method/workspace/remotion/src/'
n=lambda w: re.sub(r"[^a-z0-9\-]",'',w.lower())
for p in ['ig','tt']:
    T=json.load(open(R+f'l4timing_{p}.json')); L={l['id']:l for l in T['lines']}
    def w(i,word,k=0):
        h=[x for x in L[i]['words'] if n(x['w']).startswith(word)]; assert h,(i,word,[x['w'] for x in L[i]['words']]); return h[k]['s']
    s={i:L[i]['start'] for i in L}; e={i:L[i]['end'] for i in L}
    E={'s':s,'e':e,'T':T['total'],'LS':T['total']-14}
    E["card1"]=24; E["limit1"]=w('01','limit'); E['same1']=w('01','same'); E['over1a']=w('01','over'); E['over1b']=w('01','over',1)
    E['fix2']=w('02','fix')
    E['session3']=w('03','session'); E['day3']=w('03','day'); E['q3']=w('03','one-line'); E['real3']=w('03','realizing')
    E['sends4']=w('04','sends'); E['whole4']=w('04','whole'); E['every4']=w('04','every')
    E['burn5']=w('05','burning'); E['faster5']=w('05','faster')
    E['screen6']=w('06','screen'); E['exactly6']=w('06','exactly'); E['how6']=w('06','heres')
    E['usage7']=w('07','usage'); E['skills7']=w('07','skills'); E['sub7']=w('07','subagents'); E['mcp7']=w('07','mcp')
    E['fixes8']=w('08','fixes'); E['share8']=w('08','share')
    E['docs9']=w('09','docs'); E['md9']=w('09','claudemd'); E['k9']=w('09','49'); E['every9']=w('09','every')
    E['press10']=w('10','press'); E['f10']=w('10','f'); E['applies10']=w('10','applies')
    E['whole11']=w('11','whole'); E['same11']=w('11','same'); E['further11']=w('11','further')
    E['open12']=w('12','open'); E['usage12']=w('12','usage'); E['top12']=w('12','top')
    E['clear13']=w('13','clear'); E['switch13']=w('13','switch')
    E['lim14']=w('14','limit'); E['keys14']=[E['lim14']+i*3 for i in range(5)]; E['send14']=E['lim14']+17; E['play14']=w('14','playbook')
    json.dump(E,open(R+f'l4events_{p}.json','w')); print(p,E['T'],E['LS'])
