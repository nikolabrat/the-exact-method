# L-2 event frames (single source for L2.tsx and the SFX sheet), derived from l2timing_<p>.json
import json,re
R='/home/claude/the-exact-method/workspace/remotion/src/'
for p in ['ig','tt']:
    T=json.load(open(R+f'l2timing_{p}.json')); L={l['id']:l for l in T['lines']}
    def wd(i,word,n=0):
        ws=[w for w in L[i]['words'] if re.sub(r'[^A-Za-z0-9%$./\-]','',w['w']).rstrip('.').lower()==word]
        return ws[n]['s']
    E={'TOTAL':T['total'],'END':T['end'],'LS':T['total']-8}
    E['s']=[0]+[L[i]['start'] for i in ['02','03','04','05','06']]
    E['kw']=L['06']['words'][-1]['s']
    # S1 landings
    E['s1']={'bite':[4,12,20,28,36],'out':wd('01','out'),'land':[wd('01','opus'),wd('01','every'),wd('01','step'),wd('01','easy')],'ones':wd('01','ones')}
    E['s2']={'built':wd('02','built-in'),'fix':wd('02','fix'),'turn':wd('02','turn'),'called':wd('02','called'),'advisor':wd('02','advisor')}
    E['s3']={'sonnet':wd('03','sonnet'),'everyday':wd('03','everyday'),'drops':[wd('03','reading'),wd('03','running'),wd('03','small')],'land':[wd('03','files'),wd('03','tests'),wd('03','edits')]}
    E['s4']={'hard':wd('04','hard'),'plan':wd('04','plan'),'bug':wd('04','bug'),'crack':wd('04','crack'),'asks':wd('04','asks'),'opus':wd('04','opus'),'then':wd('04','then'),'back':wd('04','back'),'work':wd('04','work')}
    m=wd('05','/model'); a=wd('05','/advisor'); o=wd('05','opus',-1)
    t1=[m+3*i for i in range(13)]            # '/model sonnet'
    t2=[a+3*i for i in range(9)]+[o+3*i for i in range(4)]   # '/advisor ' then 'opus' on the spoken word
    E['s5']={'calls':wd('05','calls'),'chores':wd('05','chores'),'type1':t1,'enter1':wd('05','then'),'type2':t2,'enter2':t2[-1]+7,'low':o}
    E['s5']['res']=E['s5']['enter2']+3
    E['s6']={'comment':L['06']['words'][4]['s'],'setup':wd('06','setup')}
    json.dump(E,open(R+f'l2events_{p}.json','w'),indent=0)
    print(p,json.dumps({k:E[k] for k in ['s','kw','TOTAL']}),E['s5']['enter2'],E['s5']['res'])
