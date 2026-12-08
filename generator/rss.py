"""Parse bounded RSS/Atom data received from explicitly configured HTTPS feeds."""
import sys,json,xml.etree.ElementTree as ET, html,re
raw=sys.stdin.buffer.read(2_000_001)
if len(raw)>2_000_000 or re.search(br'<!\s*(DOCTYPE|ENTITY)',raw,re.I): raise ValueError('Unsafe XML')
root=ET.fromstring(raw)
def local(t):return t.split('}')[-1]
def get(node,*names):
 for child in node:
  if local(child.tag) in names:
   if local(child.tag)=='link' and child.attrib.get('href'):return child.attrib['href']
   return ''.join(child.itertext())
 return ''
def clean(x):return re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',x))).strip()
print(json.dumps([{'title':clean(get(n,'title'))[:400],'url':get(n,'link').strip(),'publishedAt':get(n,'pubDate','published','updated'),'summary':clean(get(n,'description','summary','content'))[:1600]} for n in root.iter() if local(n.tag) in ('item','entry')][:100],ensure_ascii=False))
