# M-1 events (frames) from src/m1timing_<p>.json -> src/m1events_<p>.json. Used by M1.tsx AND the SFX sheet (one source).
import json, re
R='/home/claude/the-exact-method/workspace/remotion/src/'
n=lambda w: re.sub(r"[^a-z0-9\-]",'',w.lower())
for p in ['ig','tt']:
    T=json.load(open(R+f'm1timing_{p}.json')); T['total']=T['end']+30; json.dump(T,open(R+f'm1timing_{p}.json','w')); L={l['id']:l for l in T['lines']}
    def w(i,word,k=0):
        hits=[x for x in L[i]['words'] if n(x['w']).startswith(word)]
        assert hits, (i,word,[x['w'] for x in L[i]['words']]); return hits[k]['s']
    def we(i,word,k=0): return [x for x in L[i]['words'] if n(x['w']).startswith(word)][k]['e']
    s={i:L[i]['start'] for i in L}
    E={'s':s,'LS':T['total']-8,'T':T['total']}
    E['zap']=max(10,w('01','killed')-12)
    E['ctd']=w('03','comment'); E['free']=w('03','free')
    E['cmt']=w('04','comments'); E['word']=w('04','word'); E['about']=w('04','about'); E['later']=w('04','later')
    E['dmIn']=w('04','bot'); E['link4']=w('04','link')
    E['wrote']=w('06','wrote')
    E['st7']=s['07']; k0=w('07','build'); k1=L['07']['end']
    E['keys7']=list(range(k0,k1,2)); E['enter7']=k1+2; E['free7']=w('07','free')
    E['st8']=s['08']; E['meta']=w('08','meta'); E['token']=w('08','token'); E['cf']=w('08','cloudflare')
    x0=w('09','eleven'); E['x9']=[x0+2*i for i in range(11)]
    f0=w('09','wrote'); f1=max(L['09']['end']+4,f0+24); E['fix9']=[round(f0+(f1-f0)*i/10) for i in range(11)]
    E['st10']=s['10']; E['kw10']=w('10','keyword'); E['link10']=w('10','link'); E['done']=w('10','done')
    E['free12']=w('12','free'); E['p25']=w('12','twenty'); E['p39']=w('12','thirty'); E['zero']=w('12','zero')
    b=w('14','bot'); E['keys14']=[b,b+3,b+6]; E['send14']=b+10; E['dm14']=w('14','how'); E['ev14']=w('14','everything')
    nxt={'02':'03','05':'06','11':'12','13':'14'}; E['close']=[[L[i]['start']-2,max(L[i]['end']+3,L[nxt[i]]['start']-4)] for i in ['02','05','11','13']]
    json.dump(E,open(R+f'm1events_{p}.json','w'))
    print(p,{k:v for k,v in E.items() if k not in('keys7','s')})
