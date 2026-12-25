import asyncio,os,re
from playwright.async_api import async_playwright
D=os.path.dirname(os.path.abspath(__file__)); g=re.search(r'<svg[^>]*>(.*)</svg>',open(D+'/depan.svg').read(),re.S)[1]
def svg(vb,bg,r=0): x,y,w=vb; return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x} {y} {w} {w}" width="100%" height="100%">'+(f'<rect x="{x}" y="{y}" width="{w}" height="{w}" rx="{r}" fill="#0b4f8a"/>' if bg else '')+g+'</svg>'
J=[('ikon-180.png',180,(16,14,76),1,0),('ikon-192.png',192,(16,14,76),1,16),('ikon-512.png',512,(16,14,76),1,16),('ikon-maskable-512.png',512,(4,2,100),1,0)]
for d,k in [('mdpi',1),('hdpi',1.5),('xhdpi',2),('xxhdpi',3),('xxxhdpi',4)]:
    J+=[(f'../android/res/mipmap-{d}/ic_launcher.png',int(48*k),(16,14,76),1,16),(f'../android/res/mipmap-{d}/ic_depan.png',int(108*k),(0,-2,108),0,0)]
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for f,n,vb,bg,r in J:
            os.makedirs(os.path.dirname(D+'/'+f),exist_ok=True); pg=await b.new_page(viewport={'width':n,'height':n}); await pg.set_content(f'<body style="margin:0;height:{n}px">{svg(vb,bg,r)}</body>'); await pg.screenshot(path=D+'/'+f,omit_background=True); await pg.close()
        await b.close()
asyncio.run(m())
