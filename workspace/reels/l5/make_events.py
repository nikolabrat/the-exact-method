# L-5 events (frames) -> src/l5events_<p>.json. Used by L5.tsx AND the SFX sheet.
import json, re
R='/home/claude/the-exact-method/workspace/remotion/src/'
n=lambda w: re.sub(r"[^a-z0-9\-]",'',w.lower())
for p in ['ig','tt']:
    T=json.load(open(R+f'l5timing_{p}.json')); L={l['id']:l for l in T['lines']}
    def w(i,word,k=0):
        h=[x for x in L[i]['words'] if n(x['w']).startswith(word)]; assert h,(i,word,[x['w'] for x in L[i]['words']]); return h[k]['s']
    s={i:L[i]['start'] for i in L}; e={i:L[i]['end'] for i in L}
    E={'s':s,'e':e,'T':T['total'],'LS':T['total']-14}
    E['limit1']=w('01','limit'); E['paying1']=w('01','paying'); E['thinking1']=w('01','thinking'); E['need1']=w('01','need')
    E['ext2']=w('02','extended'); E['default2']=w('02','default'); E['rename2']=w('02','rename'); E['eats2']=w('02','eats')
    E['effort3']=w('03','effort'); E['down3']=w('03','down'); E['easy3']=w('03','easy'); E['high3']=w('03','high'); E['hard3']=w('03','hard')
    E['anth4']=w('04','anthropic'); E['billed4']=w('04','billed'); E['tens4']=w('04','tens'); E['req4']=w('04','request')
    E['same5']=w('05','same'); E['more5']=w('05','more'); E['wall5']=w('05','wall')
    E['lim6']=w('06','limit'); E['keys6']=[E['lim6']+i*3 for i in range(5)]; E['send6']=E['lim6']+16; E['play6']=w('06','playbook')
    json.dump(E,open(R+f'l5events_{p}.json','w')); print(p,E['T'],E['LS'],E)
