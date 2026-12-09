"""Optional zero-AI social visuals. Requires Pillow and system fonts."""
import json,pathlib,sys,textwrap
from PIL import Image,ImageDraw,ImageFont,ImageOps
ROOT=pathlib.Path('dist');
def font(size,bold=False):
 for name in ('/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf' if bold else '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf','/usr/share/fonts/truetype/liberation2/LiberationSerif-Bold.ttf' if bold else '/usr/share/fonts/truetype/liberation2/LiberationSans-Regular.ttf'):
  if pathlib.Path(name).is_file():return ImageFont.truetype(name,size)
 return ImageFont.load_default(size=size)
def wrap(draw,text,f,width):
 lines=[];line=''
 for word in text.split():
  candidate=(line+' '+word).strip()
  if draw.textlength(candidate,font=f)>width and line:lines.append(line);line=word
  else:line=candidate
 if line:lines.append(line)
 return lines
for p in ROOT.glob('editions/*/edition.json'):
 d=json.loads(p.read_text());dest=p.parent/'share';dest.mkdir(exist_ok=True)
 for e in d['editions']:
  if e['horizon']==0:continue
  a=e['articles'][0];im=Image.new('RGB',(1200,630),'#f7f5ef');dr=ImageDraw.Draw(im);accent='#7040ad' if e['reality']=='alternate' else '#a31220';im.paste(ImageOps.fit(Image.open(ROOT/a['image']).convert('RGB'),(620,630)),(580,0));dr.rectangle((0,0,580,630),fill='#f7f5ef');dr.rectangle((28,32,552,39),fill=accent);dr.text((28,54),'PARALLEL TIMES',font=font(37,True),fill='#171713');year=int(d['date'][:4])+e['horizon'];dr.text((28,110),f'{year}  /  FICTION PROSPECTIVE',font=font(20),fill=accent);size=48
  while size>24:
   f=font(size,True);lines=wrap(dr,a['title'],f,520)
   if len(lines)*(size+8)<340:break
   size-=2
  y=160
  for l in lines[:7]:dr.text((28,y),l,font=f,fill='#171713');y+=size+8
  dr.line((28,544,552,544),fill=accent,width=2);dr.text((28,565),'THE WORLD AHEAD  •  '+('AUTRE FUTUR (ET SI…)' if e['reality']=='alternate' else 'SCÉNARIO PRINCIPAL'),font=font(18),fill=accent);im.save(dest/f"{e['reality']}-{e['horizon']}.jpg",quality=88,optimize=True)
print('Cartes sociales créées dans dist/editions/.../share/ (sans IA)')
