# B-1 events (frames) from src/b1timing_<p>.json -> src/b1events_<p>.json (used by B1.tsx and the SFX sheet)
import json, re
R='/home/claude/the-exact-method/workspace/remotion/src/'
n=lambda w: re.sub(r"[^a-z0-9\-]",'',w.lower())
for p in ['ig','tt']:
    T=json.load(open(R+f'b1timing_{p}.json')); L={l['id']:l for l in T['lines']}
    def w(i,word,k=0):
        h=[x for x in L[i]['words'] if n(x['w']).startswith(word)]; assert h,(i,word); return h[k]['s']
    s={i:L[i]['start'] for i in L}; e={i:L[i]['end'] for i in L}
    E={'s':s,'e':e,'T':T['total'],'LS':T['total']-22}
    E['killed']=w('01','killed'); E['assist']=w('01','assistant')
    E['749a']=w('02','seven'); E['three2']=w('02','three')
    E['drafts3']=w('03','drafts'); E['how3']=w('03','how')
    E['folder5']=w('05','folder'); E['typos5']=w('05','typos'); E['instr5']=w('05','instructions')
    E['inv6']=w('06','invoice')
    E['three8']=w('08','three'); E['every8']=w('08','every')
    E['gmail10']=w('10','gmail'); E['cal10']=w('10','calendar'); E['min10']=w('10','minute')
    E['but11']=w('11','but'); E['work11']=w('11','work')
    E['skills13']=w('13','skills'); E['brief13']=w('13','daily'); E['drafts13']=w('13','draft'); E['weekly13']=w('13','weekly'); E['sent13']=w('13','then'); E['eight13']=w('13','eight')
    E['749b']=w('14','seven')
    E['four15']=w('15','four'); E['logos15']=w('15','jordans'); E['sam15']=w('15','sam'); E['refund15']=w('15','hannahs')
    E['real16']=w('16','real'); E['mock16']=w('16','mockup') if any(n(x['w']).startswith('mockup') for x in L['16']['words']) else w('16','not')
    E['dead17']=w('17','dead'); E['drafts17']=w('17','drafts'); E['send17']=w('17','send')
    E['brief18']=w('18','brief'); E['free18']=w('18','free')
    json.dump(E,open(R+f'b1events_{p}.json','w')); print(p,E['T'])
