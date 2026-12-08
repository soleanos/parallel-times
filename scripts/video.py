"""Generate a 30-second vertical video from published hero cards. No AI, no voice.
Requires ffmpeg, Pillow and its local fonts. Output intentionally outside dist.
"""
import json,pathlib,subprocess,tempfile
from PIL import Image,ImageDraw,ImageFont,ImageOps
root=pathlib.Path('dist');d=json.loads((root/'editions/latest.json').read_text());edition=json.loads((root/d['path']).read_text());out=pathlib.Path('exports');out.mkdir(exist_ok=True)
with tempfile.TemporaryDirectory() as td:
 p=pathlib.Path(td);clips=[]
 for i,h in enumerate((1,5,25,60)):
  e=next(x for x in edition['editions'] if x['horizon']==h and x['reality']=='main');a=e['articles'][0];im=Image.new('RGB',(720,1280),'#11191e');dr=ImageDraw.Draw(im);f='/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf';small=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',24);title=ImageFont.truetype(f,47);dr.text((32,42),'PARALLEL TIMES',font=title,fill='#ffffff');dr.text((32,110),'FICTION PROSPECTIVE · '+str(int(edition['date'][:4])+h),font=small,fill='#ffb7ba');im.paste(ImageOps.fit(Image.open(root/a['image']).convert('RGB'),(720,580)),(0,180));y=804;line=''
  for w in a['title'].split():
   t=(line+' '+w).strip()
   if dr.textlength(t,font=title)>656 and line:dr.text((32,y),line,font=title,fill='white');y+=61;line=w
   else:line=t
  if line:dr.text((32,y),line,font=title,fill='white')
  dr.text((32,1210),'THE WORLD AHEAD · SCÉNARIO IMAGINÉ',font=small,fill='#ffb7ba');png=p/f'{i}.png';im.save(png);mp4=p/f'{i}.mp4';subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-loop','1','-i',str(png),'-t','7.5','-r','24','-c:v','libx264','-preset','fast','-pix_fmt','yuv420p',str(mp4)],check=True);clips.append(mp4)
 listing=p/'clips.txt';listing.write_text('\n'.join("file '"+str(x)+"'" for x in clips));subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','concat','-safe','0','-i',str(listing),'-c','copy','-movflags','+faststart',str(out/f"parallel-times-{edition['date']}.mp4")],check=True)
print('Vidéo verticale créée dans exports/ (aucun appel IA)')
