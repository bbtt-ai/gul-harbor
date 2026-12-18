# python tools/cut_ui.py — режет кнопки/ленты/иконки из листа page_26 в assets/ui2/ (прозрачный фон)
import numpy as np,os,scipy.ndimage as nd
from PIL import Image
os.makedirs('assets/ui2',exist_ok=True)
a=np.array(Image.open('assets/page_26.jpg').convert('RGB')).astype(int);bg=np.array([253,246,236])
B={'gear':(441,603,497,664),'gift':(504,603,560,664),'cart':(567,603,623,664),'bag':(630,603,686,664),'undo':(694,603,750,664),'ok':(758,603,814,664),'close':(821,603,879,664),
'bar_green':(33,584,209,630),'bar_yellow':(33,639,209,683),'bar_red':(220,584,416,630),'bar_blue':(220,639,416,683),
'rib_brown':(246,720,412,774),'rib_red':(248,779,412,839),'rib_pink':(423,721,578,772),'rib_teal':(423,779,578,828),'chest':(584,736,672,808),'gifts':(684,731,782,818),'shop_a':(31,722,127,828),'shop_b':(138,722,234,828),'stall':(790,730,880,822)}
for n,(x0,y0,x1,y1) in B.items():
    s=a[y0:y1,x0:x1];d=np.abs(s-bg).sum(axis=2);m=d<26
    lab,_=nd.label(m);edge=set(lab[0])|set(lab[-1])|set(lab[:,0])|set(lab[:,-1]);edge.discard(0)
    out=np.isin(lab,list(edge));al=np.where(out,0,255).astype(float);al=nd.gaussian_filter(al,.7).clip(0,255)
    Image.fromarray(np.dstack([s.astype(np.uint8),al.astype(np.uint8)]),'RGBA').save(f'assets/ui2/{n}.png')
print('ok')
