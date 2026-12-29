import sys,glob
from PIL import Image
n,out,c=sys.argv[1],sys.argv[2],int(sys.argv[3]);f=sorted(glob.glob(f'stills/{n}_*.jpg'));w,h=360,640
s=Image.new('RGB',(w*c,h*-(-len(f)//c)))
for i,p in enumerate(f):s.paste(Image.open(p).resize((w,h)),((i%c)*w,i//c*h))
s.save(out,quality=88)
