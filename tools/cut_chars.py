# python tools/cut_chars.py — вырезает персонажей из листов page_02/05/10/17 в assets/chars/*.png (прозрачный фон)
import numpy as np, os, scipy.ndimage as nd
from PIL import Image
os.makedirs('assets/chars',exist_ok=True)
def cut(page,names,dil=14,minarea=4000,order='xy'):
    im=Image.open(f'assets/page_{page}.jpg').convert('RGB');a=np.array(im).astype(int)
    d=255-a.min(axis=2)  # насколько пиксель не белый
    fg=d>22
    fg=nd.binary_opening(fg,iterations=1)
    lab,n=nd.label(nd.binary_dilation(fg,iterations=dil))
    boxes=[]
    for i,sl in enumerate(nd.find_objects(lab),1):
        m=(lab[sl]==i)&fg[sl]
        if m.sum()<minarea: continue
        boxes.append(sl)
    # сортировка: ряды сверху вниз, внутри слева направо
    boxes.sort(key=lambda s:(round((s[0].start+s[0].stop)/2/250),s[1].start))
    print(page,len(boxes),[(b[1].start,b[0].start,b[1].stop,b[0].stop) for b in boxes])
    for nm,sl in zip(names,boxes):
        pad=8;y0=max(sl[0].start-pad,0);y1=min(sl[0].stop+pad,a.shape[0]);x0=max(sl[1].start-pad,0);x1=min(sl[1].stop+pad,a.shape[1])
        sub=a[y0:y1,x0:x1];sf=fg[y0:y1,x0:x1]
        # заливка внутренностей: берём только компонент, связанный с объектом (убирает белый фон снаружи, но не белое внутри)
        bg=~nd.binary_fill_holes(nd.binary_closing(sf,iterations=3))
        # мягкий альфа-канал по «белизне» снаружи
        alpha=np.clip((255-sub.min(axis=2)-6)*10,0,255)
        alpha=np.where(bg,np.minimum(alpha,0),255).astype(np.uint8)
        alpha=nd.gaussian_filter(alpha.astype(float),0.8).clip(0,255).astype(np.uint8)
        out=np.dstack([sub.astype(np.uint8),alpha]);Image.fromarray(out,'RGBA').save(f'assets/chars/{nm}.png')
cut('02',['p_quinn','p_captain','p_rose','p_cole','p_lily','p_chef'],dil=10)
cut('10',['quinn_sad','quinn_side','kid_sad','kid_side'],dil=10)
cut('05',['g1','g2','g3','g4','g5'],dil=6,minarea=2000)
cut('17',['f_mom','f_dad','f_grandma','f_surfer','f_girl'],dil=1,minarea=3000)
