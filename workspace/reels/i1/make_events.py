# I-1 events (frames) from src/i1timing_<p>.json -> src/i1events_<p>.json (used by I1.tsx and the SFX sheet)
import json, re
R='/home/claude/the-exact-method/workspace/remotion/src/'
n=lambda w: re.sub(r"[^a-z0-9\-]",'',w.lower())
for p in ['ig','tt']:
    T=json.load(open(R+f'i1timing_{p}.json'))
    L={l['id'][:2]:l for l in T['lines']}
    def w(i,word,k=0):
        hits=[x for x in L[i]['words'] if n(x['w']).startswith(word)]
        assert hits,(i,word,[x['w'] for x in L[i]['words']]); return hits[k]['s']
    s={i:L[i]['start'] for i in L}
    E={'s':s,'T':T['total'],'LS':T['total']-8}
    E.update(claude01=w('01','claude'),four01=w('01','four'),without=w('01','without'),fraction=w('01','fraction'),
      thousand=w('03','thousand'),gmail=w('03','gmail'),insta=w('03','instagram'),gum=w('03','gumroad'),free3=w('03','free'),
      emails=w('04','emails'),stats=w('04','stats'),single=w('04','single'),
      reads=w('06','reads'),clicks=w('06','clicks'),types=w('06','types'),forms=w('06','forms'),
      paid=w('07','paid'),asks=w('07','asks'),sensitive=w('07','sensitive'),
      more=w('08','more'),tell=w('09','tell'),already=w('09','already'),installs=w('09','installs'),yes=w('09','yes'),
      nine=w('10','nine'),afternoon=w('10','afternoon'),
      short=w('12','short'),trimmed=w('12','trimmed'),filler=w('12','filler'),
      cmt13=w('13','comment') if p=='ig' else w('13','dm'),kw13=w('13','install'),four13=w('13','four'))
    json.dump(E,open(R+f'i1events_{p}.json','w')); print(p,E['T'],E['LS'])
