# python tools/slice_sprites.py page_11.pdf  (нужен pdftoppm + Pillow) — режет спрайт-лист на assets/items/
import sys,glob,subprocess;from PIL import Image
subprocess.run(['pdftoppm','-png','-r','130','-f','11','-l','11',sys.argv[1],'/tmp/hi']);im=Image.open(glob.glob('/tmp/hi-*.png')[0]).convert('RGB');k=im.size[0]/924
ys=[442,505,568,631,688,750,811,872];cnt=[12,11,12,6,12,7,12,6]
for r,y in enumerate(ys):
    for c in range(cnt[r]):
        x=70+71*c;h=29;im.crop((int((x-h)*k),int((y-h)*k),int((x+h)*k),int((y+h)*k))).save(f'assets/items/r{r}c{c}.png')
