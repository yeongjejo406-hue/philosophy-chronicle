set -e
node build.mjs; node --check site/app.js; python3 fonts.py
python3 - <<'P'
import hashlib,os,json
fs=[]
for d,_,n in os.walk('site'):
    for x in n:
        r=os.path.relpath(os.path.join(d,x),'site')
        if x!='sw.js' and not x.endswith(('.md','.txt')) and '.git' not in r: fs.append(r)
fs.sort();h=hashlib.sha256(b''.join(open('site/'+f,'rb').read() for f in fs)).hexdigest()[:10]
s=open('sw.tpl.js').read().replace('__V__',h).replace('__F__',json.dumps(['./']+[f for f in fs if f!='index.html']))
open('site/sw.js','w').write(s);print('sw',h,len(fs))
P
du -sh site
