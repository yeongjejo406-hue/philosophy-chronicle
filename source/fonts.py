import json,re,os,glob,subprocess
base='node_modules/@expo-google-fonts/'
txt=''.join(open(f,encoding='utf8').read() for f in ['site/data.js','site/app.js','site/index.html'])
ch=set(txt)|set(map(chr,range(32,127)))
han={c for c in ch if '\u3400'<=c<='\u9fff'}
greek={c for c in ch if '\u0370'<=c<='\u03ff' or '\u1f00'<=c<='\u1fff'}
dev={c for c in ch if '\u0900'<=c<='\u097f'}|{' ','\u200d','\u200c',','}
ar={c for c in ch if '\u0600'<=c<='\u06ff'}
rest=ch-han-greek-dev-ar|set(' ,')
def one(fam,w):return glob.glob(base+f'{fam}/{w}/*.ttf')[0]
jobs=[('hahmlet-600',one('hahmlet','600SemiBold'),rest),('plex-400',one('ibm-plex-sans-kr','400Regular'),rest),('plex-600',one('ibm-plex-sans-kr','600SemiBold'),rest),
('han',one('noto-serif-kr','600SemiBold'),han),('greek',one('noto-serif','500Medium'),greek|set('āīūśṣṇʾōēŚ ')),('deva',one('noto-serif-devanagari','500Medium'),dev),('arab',one('noto-naskh-arabic','500Medium'),ar),('math',one('noto-sans-math','400Regular'),set('⊢□'))]
os.makedirs('site/fonts',exist_ok=True)
for n,src,cs in jobs:
    open('/tmp/u.txt','w').write(','.join('U+%04X'%ord(c) for c in cs))
    subprocess.run(['pyftsubset',src,'--unicodes-file=/tmp/u.txt','--layout-features=*','--flavor=woff2',f'--output-file=site/fonts/{n}.woff2'],check=True)
    print(n,len(cs),os.path.getsize(f'site/fonts/{n}.woff2')//1024,'KB')
