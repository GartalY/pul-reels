# phone script: one chapter per phone screen, biggest type that fits; yellow = face sentences
import re,html
from playwright.sync_api import sync_playwright
from script import LONG,SHORT,TITLE
def body(t):
    ps=[html.escape(p) for p in t.split('\n\n')]; o=[];on=False
    for p in ps:
        r='<b>' if on else ''
        for c in p:
            if c=='*': r+='</b>' if on else '<b>'; on=not on
            else: r+=c
        o.append('<p>'+r+('</b>' if on else '')+'</p>')
    return ''.join(o)
pg=[f'''<section class="c"><h1>{TITLE}</h1><p><b>Yellow = your face is on screen.</b> Look into the camera.</p><p>White = only your voice is used. Say it on camera too, in the same clip.</p>
<p>7 chapters = 7 clips, about 1 minute each.</p><p>Phone horizontal, eye level, 4K 30 fps, facing a window. Hands visible, you in the middle.</p><p>A mistake? Say the sentence again and go on.</p><p>Send the original files here, not through WhatsApp.</p><p><b>By Sunday 3 January, 23:00 Baku</b></p></section>''']
pg+=[f'<section><h2>{i+1} / {len(LONG)}</h2><div>{body(t)}</div></section>' for i,(a,t) in enumerate(LONG)]
pg+=[f'''<section class="c"><h1>Extra: a one-minute short</h1><p>Only if you want to. A different subject, Yardımlı.</p><p><b>Phone vertical</b>, one clip.</p></section>''',f'<section><h2>Short</h2><div>{body(SHORT[1])}</div></section>']
H='''<meta charset=utf-8><style>@page{size:390px 780px;margin:0}*{box-sizing:border-box;margin:0}body{background:#0b0f14;font-family:Inter;-webkit-print-color-adjust:exact}
section{width:390px;height:780px;padding:18px 16px;color:#fff;background:#0b0f14;page-break-after:always;overflow:hidden;font-weight:600;line-height:1.27}section:last-child{page-break-after:auto}
h2{font-size:14px;color:#8fa3b5;margin-bottom:8px}p{margin-bottom:.5em}b{color:#ffd54a;font-weight:700}.c{font-size:22px;padding-top:44px}.c h1{font-size:34px;line-height:1.1;margin-bottom:24px}</style>'''+''.join(pg)
with sync_playwright() as p:
    b=p.chromium.launch();q=b.new_page(viewport={'width':390,'height':780});q.set_content(H);q.wait_for_timeout(400)
    print(q.evaluate('''()=>[...document.querySelectorAll('section')].map(s=>{const d=s.querySelector('div');if(!d)return s.scrollHeight;let f=30;do{f-=.25;d.style.fontSize=f+'px'}while(s.scrollHeight>780);return f})'''))
    q.pdf(path='Palciq_vulkanlari_ssenari.pdf',prefer_css_page_size=True,print_background=True);b.close()
