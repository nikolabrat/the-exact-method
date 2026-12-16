# B-1 v2 events (frames) -> src/b1events_<p>.json
import json, re
R='/home/claude/the-exact-method/workspace/remotion/src/'
n=lambda w: re.sub(r"[^a-z0-9\-]",'',w.lower())
for p in ['ig','tt']:
    T=json.load(open(R+f'b1timing_{p}.json')); L={l['id']:l for l in T['lines']}
    def w(i,word,k=0):
        h=[x for x in L[i]['words'] if n(x['w']).startswith(word)]; assert h,(i,word); return h[k]['s']
    s={i:L[i]['start'] for i in L}; e={i:L[i]['end'] for i in L}
    E={'s':s,'e':e,'T':T['total'],'LS':T['total']-22}
    E['killed']=w('01','killed'); E['assist']=w('01','assistants')
    E['inbox2']=w('02','inbox'); E['cal2']=w('02','calendar'); E['day2']=w('02','whole')
    E['replies3']=w('03','replies'); E['how3']=w('03','how')
    E['gmail5']=w('05','gmail'); E['cal5']=w('05','calendar'); E['plus5']=w('05','plus'); E['switch5']=w('05','switch')
    E['business7']=w('07','business'); E['typos7']=w('07','typos'); E['instr7']=w('07','instructions')
    E['learn8']=w('08','learn'); E['emails8']=w('08','emails'); E['voice8']=w('08','voice'); E['inv8']=w('08','invoice')
    E['but9']=w('09','but'); E['work9']=w('09','work')
    E['skills11']=w('11','skills'); E['brief11']=w('11','daily'); E['drafts11']=w('11','draft'); E['weekly11']=w('11','weekly'); E['then11']=w('11','then'); E['eight11']=w('11','eight')
    E['real12']=w('12','real'); E['not12']=w('12','not')
    E['dead13']=w('13','dead'); E['drafts13']=w('13','drafts'); E['decide13']=w('13','decide')
    E['brief14']=w('14','brief'); E['setup14']=w('14','setup')
    json.dump(E,open(R+f'b1events_{p}.json','w')); print(p,E['T'],s)
