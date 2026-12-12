import sys,glob
from PIL import Image,ImageDraw,ImageFont
files=sorted(sys.argv[2:]); out=sys.argv[1]
tw,th=270,480; cols=min(5,len(files)); rows=(len(files)+cols-1)//cols
sheet=Image.new('RGB',(cols*tw,rows*(th+28)),'white'); d=ImageDraw.Draw(sheet)
try: font=ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-Bold.otf',15)
except: font=None
for i,f in enumerate(files):
    im=Image.open(f).convert('RGB').resize((tw,th)); x=(i%cols)*tw; y=(i//cols)*(th+28)
    sheet.paste(im,(x,y)); d.text((x+6,y+th+5),f.split('/')[-1][:-4],fill='black',font=font)
sheet.save(out)
